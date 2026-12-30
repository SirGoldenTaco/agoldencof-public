const { contextBridge, ipcRenderer, webFrame } = require("electron");
const call = (c) => (v) => ipcRenderer.invoke(c, v);
contextBridge.exposeInMainWorld("cof", { info: call("cof-info"), state: call("cof-state"), files: call("cof-files"), save: call("cof-save"), start: call("cof-start"), invite: call("cof-invite"), read: call("cof-read"), paste: call("cof-paste"), join: call("cof-join"), restore: call("cof-restore"), copy: call("cof-copy"), upCheck: call("update-check"), upInstall: call("update-install"), folder: call("cof-folder"), values: call("cof-values"), cheat: call("cof-cheat"), setValues: call("cof-setvalues"),
  zoom: (z) => { const n = Number(z); if (n >= 0.8 && n <= 2) webFrame.setZoomFactor(n); }, onSize: (cb) => ipcRenderer.on("text-size", (_e, k) => cb(k)) });
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
