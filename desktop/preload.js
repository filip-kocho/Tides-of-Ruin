const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tidesDesktop", Object.freeze({
  isDesktop: true,
  platform: process.platform,
  quit: () => ipcRenderer.send("app:quit")
}));
