import { BrowserWindow } from "electron";
import { join } from "node:path";

import { createWindow } from "lib/electron-app/factories/windows/create";
import { ENVIRONMENT, IPC } from "shared/constants";
import { displayName } from "~/package.json";
import { broker } from "main/ipc";
import { Client } from "aedes/types/client";
import { PublishPacket } from "aedes";

export async function MainWindow() {
  const window = createWindow({
    id: "main",
    title: displayName,
    width: 700,
    height: 473,
    show: false,
    center: true,
    movable: true,
    resizable: false,
    alwaysOnTop: true,
    autoHideMenuBar: true,

    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
    },
  });

  window.webContents.on("did-finish-load", () => {
    if (ENVIRONMENT.IS_DEV) {
      window.webContents.openDevTools({ mode: "detach" });
    }

    window.show();
  });

  window.on("close", () => {
    for (const window of BrowserWindow.getAllWindows()) {
      window.destroy();
    }
  });

  broker.on("client", async (client: Client) => {
    window.webContents.send(IPC.BROKER.CONNECTED, client.id);
    console.log(`[CLIENT_CONNECTED] Client ID: ${client.id}`);
  });

  broker.on("clientDisconnect", async (client: Client) => {
    window.webContents.send(IPC.BROKER.DISCONNECTED, client.id);
    console.log(`[CLIENT_DISCONNECTED] Client ID: ${client.id}`);
  });

  broker.on("publish", (packet: PublishPacket, client: Client | null) => {
    if (client) {
      console.log(
        `[MESSAGE_PUBLISHED] Client ID: ${client.id}, Topic: ${
          packet.topic
        }, Payload: ${packet.payload.toString()}`
      );
    }
  });

  broker.on("subscribe", (subscriptions, client: Client) => {
    console.log(`[SUBSCRIBED] Client ID: ${client.id},`);
  });

  return window;
}
