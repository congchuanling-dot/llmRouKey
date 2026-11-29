import { contextBridge, ipcRenderer } from "electron";

// 渲染进程通过 window.api 访问主进程能力
contextBridge.exposeInMainWorld("api", {
  health: (): Promise<string> => ipcRenderer.invoke("health"),
});
