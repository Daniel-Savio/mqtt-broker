import { contextBridge, ipcRenderer } from "electron";
import { IPC } from "shared/constants";
import { StatusResponse } from "shared/types";

declare global {
  interface Window {
    App: typeof API;
  }
}

const API = {
  sayHelloFromBridge: () => console.log("\nHello from bridgeAPI! 👋\n\n"),
  serverOn(): Promise<StatusResponse> {
    return ipcRenderer.invoke(IPC.SERVER.ON);
  },

  serverOff(): Promise<StatusResponse> {
    return ipcRenderer.invoke(IPC.SERVER.OFF);
  },

  onClientConnected: (callback: (id: string) => void) => {
    const listener = (_event: any, id: string) => callback(id);
    ipcRenderer.on(IPC.BROKER.CONNECTED, listener);
    return () => ipcRenderer.removeListener(IPC.BROKER.CONNECTED, listener);
  },

  onClientDisconnected: (callback: (id: string) => void) => {
    const listener = (_event: any, id: string) => callback(id);
    ipcRenderer.on(IPC.BROKER.DISCONNECTED, listener);
    return () =>
      ipcRenderer.removeListener(IPC.BROKER.DISCONNECTED, listener);
  },

  onLog: (callback: (logEntry: any) => void) => {
    const listener = (_event: any, logEntry: any) => callback(logEntry);
    ipcRenderer.on("log", listener);
    return () => ipcRenderer.removeListener("log", listener);
  },
};

contextBridge.exposeInMainWorld("App", API);
