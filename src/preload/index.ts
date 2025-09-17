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

  onClientConnected: () =>
    ipcRenderer.on(IPC.BROKER.CONNECTED, (_event, id) => {
      return id;
    }),

  onClientDisconnected: () =>
    ipcRenderer.on(IPC.BROKER.DISCONNECTED, (_event, id) => {
      return id;
    }),
};

contextBridge.exposeInMainWorld("App", API);
