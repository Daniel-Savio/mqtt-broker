import { ipcMain } from "electron";
import { IPC } from "shared/constants";
import { StatusResponse } from "shared/types";
import os from "os";

import aedes from "aedes";
import type { Client, PublishPacket } from "aedes";
import { createServer, Server } from "net";

const port: number = 1883;
export const broker = new aedes();
const server: Server = createServer(broker.handle);

const getIPAddress = () => {
  const interfaces = os.networkInterfaces();
  const addresses = { wifi: "", ethernet: "", others: [] as string[] };
  for (const iface in interfaces) {
    for (const alias of interfaces[iface]!) {
      if (alias.family === "IPv4" && !alias.internal) {
        if (iface.toLowerCase().includes("wi-fi")) {
          addresses.wifi = alias.address;
        } else if (iface.toLowerCase().includes("ethernet")) {
          addresses.ethernet = alias.address;
        } else {
          addresses.others.push(alias.address);
        }
      }
    }
  }
  return addresses;
};

ipcMain.handle(IPC.SERVER.ON, async (): Promise<StatusResponse> => {
  try {
    server.listen(port, () => {
      console.log(`🚀 MQTT Broker started and listening on port ${port}`);
    });
    return {
      isSuccess: true,
      message: `MQTT Broker started and listening on port ${port} 🚀`,
      ipAddress: getIPAddress(),
      serverStatus: "Running",
    };
  } catch (e: any) {
    return { isSuccess: false, message: e.message };
  }
});

ipcMain.handle(IPC.SERVER.OFF, async (): Promise<StatusResponse> => {
  try {
    server.close();
    return {
      isSuccess: true,
      message: `MQTT Broker off`,
      ipAddress: getIPAddress(),
      serverStatus: "Running",
    };
  } catch (e: any) {
    return { isSuccess: false, message: e.message };
  }
});
