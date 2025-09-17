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
    width: 800,
    height: 673,
    show: false,
    center: true,
    movable: true,
    resizable: true,
    alwaysOnTop: false,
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
    window.webContents.send("log", {
      type: "connected",
      clientId: client.id,
      timestamp: Date.now(),
    });
    console.log(`[CLIENT_CONNECTED] Client ID: ${client.id}`);
  });

  broker.on("clientDisconnect", async (client: Client) => {
    window.webContents.send(IPC.BROKER.LOG, {
      type: "disconnected",
      clientId: client.id,
      timestamp: Date.now(),
    });
    console.log(`[CLIENT_DISCONNECTED] Client ID: ${client.id}`);
  });

  broker.on("publish", (packet: PublishPacket, client: Client | null) => {
    if (client) {
      window.webContents.send(IPC.BROKER.LOG, {
        type: "published",
        clientId: client.id,
        topic: packet.topic,
        payload: packet.payload.toString(),
        timestamp: Date.now(),
      });
      console.log(
        `[MESSAGE_PUBLISHED] Client ID: ${client.id}, Topic: ${
          packet.topic
        }, Payload: ${packet.payload.toString()}`
      );
    }
  });

  broker.on("subscribe", (subscriptions, client: Client) => {
    window.webContents.send(IPC.BROKER.LOG, {
      type: "subscribed",
      clientId: client.id,
      topic: subscriptions.map((s) => s.topic).join(", "),
      timestamp: Date.now(),
    });
    console.log(`[SUBSCRIBED] Client ID: ${client.id},`);
  });

  return window;
}
