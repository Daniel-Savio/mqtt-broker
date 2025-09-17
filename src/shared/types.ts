import type { BrowserWindow, IpcMainInvokeEvent } from "electron";

import type { registerRoute } from "lib/electron-router-dom";

export type BrowserWindowOrNull = Electron.BrowserWindow | null;

type Route = Parameters<typeof registerRoute>[0];

export interface WindowProps extends Electron.BrowserWindowConstructorOptions {
  id: Route["id"];
  query?: Route["query"];
}

export interface WindowCreationByIPC {
  channel: string;
  window(): BrowserWindowOrNull;
  callback(window: BrowserWindow, event: IpcMainInvokeEvent): void;
}

export interface StatusResponse {
  isSuccess: boolean;
  message: string;
  ipAddress?: { wifi: string; ethernet: string; others: string[] };
  serverStatus?: string;
}

export interface LogEntry {
  type: "connected" | "disconnected" | "subscribed" | "published";
  clientId: string;
  topic?: string;
  payload?: string;
  timestamp: number;
}
