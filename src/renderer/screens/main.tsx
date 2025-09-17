import {
  EthernetPort,
  Power,
  PowerOff,
  Server,
  Terminal,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Toaster } from "../components/ui/sonner";

import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "renderer/components/ui/alert";
import { toast } from "sonner";
import { StatusResponse } from "shared/types";
import { Button } from "renderer/components/ui/button";
import { Switch } from "renderer/components/ui/switch";
import { setServers } from "dns";

const { App } = window;

export function MainScreen() {
  const [status, setStatus] = useState<StatusResponse | null>(null);
  const [server, setServer] = useState(true);

  useEffect(() => {}, [status]);

  async function toggleServer() {
    setServer(!server);
    console.log(server);
    if (server === true) {
      const data = await App.serverOn();
      toast("Server ON: " + data.message, {
        icon: data.isSuccess ? (
          <Server className="text-green-500 mr-2" />
        ) : (
          <Server className="text-destructive mr-2" />
        ),
      });
      setStatus(data);
    } else {
      const data = await App.serverOff();
      toast("Server OFF: " + data.message, {
        icon: data.isSuccess ? (
          <Server className="text-green-500 mr-2" />
        ) : (
          <Server className="text-destructive mr-2" />
        ),
      });
    }
  }

  console.log(App.onClientConnected());
  console.log(App.onClientDisconnected());

  return (
    <main className="flex flex-col items-center justify-center h-screen p-8">
      <Toaster />
      <Alert className="mt-5 bg-transparent border-transparent text-accent w-fit">
        <AlertTitle className="text-5xl text-teal-400">MQTT Broker</AlertTitle>

        <AlertDescription className="flex items-center gap-2 text-lg">
          <span className="text-gray-400">
            Feito por: Daniel Sávio <br />
          </span>
        </AlertDescription>
      </Alert>
      <div className="items-center w-full">
        <div className="flex items-center gap-2">
          <Switch checked={!server} onClick={toggleServer} />
        </div>

        <h1 className="flex items-center gap-2 text-lg font-bold">
          Server Status:{" "}
          {server ? (
            <PowerOff className="text-destructive" />
          ) : (
            <Power className="text-green-500" />
          )}
        </h1>
        {!server && status && (
          <div className="mt-2  ">
            <h1 className="mt-2 font-bold ">Endereço IP:</h1>
            <div className="space-y-2">
              {status.ipAddress?.wifi !== "" && (
                <div className="flex items-center gap-2">
                  <Wifi />
                  <p>{status.ipAddress?.wifi}</p>
                </div>
              )}
              {status.ipAddress?.ethernet !== "" && (
                <div className="flex items-center gap-2">
                  <EthernetPort />
                  <p>{status.ipAddress?.ethernet}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="p-8 w-full">
        <Terminal className="size-6 text-fuchsia-300" />
        <section className="m-3 bg-gray-900 p-2 w-full rounded"></section>
      </div>
    </main>
  );
}
