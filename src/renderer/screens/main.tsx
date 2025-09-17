import {
  CircleQuestionMark,
  Clipboard,
  EthernetPort,
  Network,
  Power,
  PowerOff,
  Server,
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
import type { StatusResponse } from "shared/types";
import { Switch } from "renderer/components/ui/switch";
import { Log } from "../components/log";
import { Button } from "renderer/components/ui/button";
import { Tooltip, TooltipContent } from "renderer/components/ui/tooltip";
import { TooltipTrigger } from "@radix-ui/react-tooltip";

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
      toast("Server ON: ", {
        icon: data.isSuccess ? (
          <Server className="text-green-500 mr-2" />
        ) : (
          <Server className="text-destructive mr-2" />
        ),
        description: "Desligue e ligue o server: " + data.message,
        duration: 5000,
      });
      setStatus(data);
    } else {
      const data = await App.serverOff();
      toast("Server OFF: ", {
        icon: data.isSuccess ? (
          <Server className="text-green-500 mr-2" />
        ) : (
          <Server className="text-destructive mr-2" />
        ),
        description: data.message,
      });
    }
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    toast("Copiado para a área de transferência", {
      icon: <Clipboard className="text-green-500 mr-2" />,
    });
  }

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
      <div className="w-full flex gap-8 items-baseline-last">
        <div className="space-y-">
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
        </div>

        {!server && status && (
          <div className="mt-2  ">
            <h1 className="mt-2 font-bold flex gap-2">
              Endereço IP:{" "}
              <Tooltip>
                <TooltipTrigger asChild>
                  <CircleQuestionMark />
                </TooltipTrigger>
                <TooltipContent className="max-w-40">
                  <p className="">
                    Aqui são apresetnadas as informações a respeito de{" "}
                    <strong className="bold">todos</strong> os adaptadores de
                    rede do dispositivo. Para mais informações, abra o terminal
                    e digite <strong className="bold">ipconfig</strong>
                  </p>
                </TooltipContent>
              </Tooltip>
            </h1>
            <div className="grid grid-cols-2 gap-4">
              {status.ipAddress?.wifi !== "" && (
                <div className="flex items-center gap-2">
                  <Wifi />
                  <p>{status.ipAddress?.wifi}:1883</p>
                  <Button
                    className="rounded-full"
                    onClick={() =>
                      copyToClipboard(`${status.ipAddress?.wifi}:1883`)
                    }
                    size="icon"
                    variant="ghost"
                  >
                    <Clipboard />
                  </Button>
                </div>
              )}
              {status.ipAddress?.ethernet !== "" && (
                <div className="flex items-center gap-2">
                  <EthernetPort />
                  <p>{status.ipAddress?.ethernet}:1883</p>
                  <Button
                    className="rounded-full"
                    onClick={() =>
                      copyToClipboard(`${status.ipAddress?.ethernet}:1883`)
                    }
                    size="icon"
                    variant="ghost"
                  >
                    <Clipboard />
                  </Button>
                </div>
              )}
              {status.ipAddress?.others.map((other) => (
                <div className="flex items-center gap-2" key={other}>
                  <Network />
                  <p>{other}:1883</p>
                  <Button
                    className="rounded-full"
                    onClick={() => copyToClipboard(`${other}:1883`)}
                    size="icon"
                    variant="ghost"
                  >
                    <Clipboard />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Log />
    </main>
  );
}
