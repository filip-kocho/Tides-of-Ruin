const http = require("http");
const os = require("os");
const crypto = require("crypto");
const { Server } = require("socket.io");
const { io: createClient } = require("socket.io-client");

const defaultPort = 41721;
const maxGameBytes = 8 * 1024 * 1024;

function localAddresses() {
  const addresses = [];
  Object.values(os.networkInterfaces()).flat().forEach(address => {
    if (address && address.family === "IPv4" && !address.internal) addresses.push(address.address);
  });
  return [...new Set(addresses)];
}

function createLanController(sendToRenderer) {
  let httpServer = null;
  let ioServer = null;
  let clientSocket = null;
  let latestGame = null;
  let mode = "local";
  const clientToken = crypto.randomUUID();
  const seatsByToken = new Map();
  const participants = new Map();

  function emit(channel, payload) {
    sendToRenderer(channel, payload);
  }

  function participantList() {
    return [...participants.values()].sort((a, b) => a.playerId - b.playerId);
  }

  function broadcastStatus() {
    const payload = { mode, participants: participantList() };
    emit("lan:status", payload);
    ioServer?.emit("lan:status", { ...payload, mode: "client" });
  }

  function firstFreeSeat() {
    const occupied = new Set(seatsByToken.values());
    for (let playerId = 1; playerId < 4; playerId += 1) {
      if (!occupied.has(playerId)) return playerId;
    }
    return null;
  }

  async function stop() {
    if (clientSocket) {
      clientSocket.removeAllListeners();
      clientSocket.disconnect();
      clientSocket = null;
    }
    if (ioServer) {
      await new Promise(resolve => ioServer.close(resolve));
      ioServer = null;
    }
    if (httpServer?.listening) {
      await new Promise(resolve => httpServer.close(resolve));
    }
    httpServer = null;
    latestGame = null;
    seatsByToken.clear();
    participants.clear();
    mode = "local";
  }

  async function startHost(options = {}) {
    await stop();
    const port = Math.max(1024, Math.min(65535, Number(options.port) || defaultPort));
    mode = "host";
    seatsByToken.set("host", 0);
    participants.set("host", {
      token: "host",
      playerId: 0,
      name: String(options.name || "Host").slice(0, 40),
      connected: true
    });

    httpServer = http.createServer((request, response) => {
      response.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
      response.end(JSON.stringify({ game: "Tides of Ruin", status: "LAN host available" }));
    });
    ioServer = new Server(httpServer, {
      serveClient: false,
      maxHttpBufferSize: maxGameBytes,
      cors: { origin: false },
      connectionStateRecovery: { maxDisconnectionDuration: 2 * 60 * 1000 }
    });

    ioServer.on("connection", socket => {
      const token = String(socket.handshake.auth?.token || crypto.randomUUID());
      let playerId = seatsByToken.get(token);
      if (playerId === undefined) {
        playerId = firstFreeSeat();
        if (playerId === null) {
          socket.emit("lan:error", { message: "This LAN game already has four connected seats." });
          socket.disconnect(true);
          return;
        }
        seatsByToken.set(token, playerId);
      }
      participants.set(token, {
        token,
        playerId,
        name: String(socket.handshake.auth?.name || `Player ${playerId + 1}`).slice(0, 40),
        connected: true
      });
      socket.data.lanToken = token;
      socket.data.playerId = playerId;
      socket.emit("lan:welcome", { mode: "client", playerId, port });
      if (latestGame) socket.emit("lan:state", { game: latestGame, sourcePlayerId: 0 });
      broadcastStatus();

      socket.on("lan:publish", payload => {
        if (!payload?.game || socket.data.playerId === undefined) return;
        if (
          latestGame?.phase === "workerPlacement" &&
          Number(latestGame.currentPlayerIndex) !== Number(socket.data.playerId)
        ) {
          socket.emit("lan:error", { message: "The host rejected an action sent outside your turn." });
          socket.emit("lan:state", { game: latestGame, sourcePlayerId: 0 });
          return;
        }
        latestGame = payload.game;
        emit("lan:state", { game: latestGame, sourcePlayerId: socket.data.playerId });
        socket.broadcast.emit("lan:state", { game: latestGame, sourcePlayerId: socket.data.playerId });
      });

      socket.on("disconnect", () => {
        const participant = participants.get(token);
        if (participant) participant.connected = false;
        broadcastStatus();
      });
    });

    await new Promise((resolve, reject) => {
      const onError = error => reject(error);
      httpServer.once("error", onError);
      httpServer.listen(port, "0.0.0.0", () => {
        httpServer.removeListener("error", onError);
        resolve();
      });
    });

    const result = { mode, playerId: 0, port, addresses: localAddresses() };
    emit("lan:welcome", result);
    broadcastStatus();
    return result;
  }

  async function join(options = {}) {
    await stop();
    const rawHost = String(options.host || "").trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
    if (!rawHost) throw new Error("Enter the host computer's local IP address.");
    const endpoint = rawHost.includes(":") ? `http://${rawHost}` : `http://${rawHost}:${defaultPort}`;
    mode = "client";

    return new Promise((resolve, reject) => {
      let settled = false;
      clientSocket = createClient(endpoint, {
        transports: ["websocket"],
        reconnection: true,
        timeout: 8000,
        auth: {
          token: clientToken,
          name: String(options.name || "LAN Player").slice(0, 40)
        }
      });

      clientSocket.on("lan:welcome", payload => {
        emit("lan:welcome", payload);
        if (!settled) {
          settled = true;
          resolve(payload);
        }
      });
      clientSocket.on("lan:state", payload => emit("lan:state", payload));
      clientSocket.on("lan:status", payload => emit("lan:status", payload));
      clientSocket.on("lan:error", payload => emit("lan:error", payload));
      clientSocket.on("connect_error", error => {
        emit("lan:error", { message: `Could not connect to ${endpoint}: ${error.message}` });
        if (!settled) {
          settled = true;
          reject(error);
        }
      });
      clientSocket.on("disconnect", reason => {
        emit("lan:status", { mode: "client", disconnected: true, reason, participants: [] });
      });
    });
  }

  function publish(game) {
    if (!game || mode === "local") return;
    if (mode === "host") {
      latestGame = game;
      ioServer?.emit("lan:state", { game: latestGame, sourcePlayerId: 0 });
      return;
    }
    clientSocket?.emit("lan:publish", { game });
  }

  return { startHost, join, publish, stop, getMode: () => mode };
}

module.exports = { createLanController, defaultPort };
