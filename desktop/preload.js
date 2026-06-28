const { contextBridge, ipcRenderer } = require("electron");

function subscribe(channel, callback) {
  const listener = (_event, payload) => callback(payload);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
}

contextBridge.exposeInMainWorld("tidesDesktop", Object.freeze({
  isDesktop: true,
  platform: process.platform,
  quit: () => ipcRenderer.send("app:quit"),
  lan: Object.freeze({
    startHost: options => ipcRenderer.invoke("lan:start-host", options),
    join: options => ipcRenderer.invoke("lan:join", options),
    disconnect: () => ipcRenderer.invoke("lan:disconnect"),
    publish: game => ipcRenderer.send("lan:publish", game),
    onWelcome: callback => subscribe("lan:welcome", callback),
    onState: callback => subscribe("lan:state", callback),
    onStatus: callback => subscribe("lan:status", callback),
    onError: callback => subscribe("lan:error", callback)
  })
}));
