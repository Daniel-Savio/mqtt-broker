import { ScrollArea } from "./ui/scroll-area";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import type { LogEntry } from "shared/types";
import { Badge } from "./ui/badge";

const { App } = window;

export function Log() {
  const [log, setLog] = useState<LogEntry[]>([]);

  useEffect(() => {
    const removeLogListener = App.onLog((entry) => {
      setLog((prevLog) => [...prevLog, entry]);
    });

    return () => {
      removeLogListener();
    };
  }, []);

  return (
    <div className="p-8 w-full">
      <Terminal className="size-6 text-fuchsia-300" />
      <ScrollArea className="m-3 bg-gray-900 p-2 w-full rounded h-65 overflow-y-auto">
        {log.map((entry) => (
          <div
            className={`w-full flex gap-1 mb-2
            ${
              entry.type === "connected"
                ? "text-green-500 justify-center my-2"
                : ""
            }
            ${
              entry.type === "disconnected"
                ? "text-red-500 justify-center my-2"
                : ""
            }

            ${
              entry.type === "subscribed"
                ? "text-blue-500  flex-row-reverse w-full justify-end[!important]"
                : ""
            }
            
            `}
            key={entry.timestamp}
          >
            <strong className="font-bold ">[{`${entry.clientId}`}]</strong>

            {entry.type === "connected" && (
              <>
                <p className="text-muted-foreground">[Se conectou!]</p>

                <Badge className="ml-2 text-muted-foreground bg-card rounded-full">
                  {new Date(entry.timestamp).toLocaleString("pt-BR")}
                </Badge>
              </>
            )}

            {entry.type === "disconnected" && (
              <>
                <p className="text-muted-foreground">[Se desconectou]</p>

                <Badge className="ml-2 text-muted-foreground bg-card rounded-full">
                  {new Date(entry.timestamp).toLocaleString("pt-BR")}
                </Badge>
              </>
            )}

            {entry.type === "published" && (
              <>
                <p className="text-muted-foreground">[Publicou:]</p>
                <p className="text-muted-foreground">{entry.topic}</p>
                <p className="ml-2 text-muted-foreground">{entry.payload}</p>

                <Badge className="ml-2 text-muted-foreground bg-card rounded-full">
                  {new Date(entry.timestamp).toLocaleString("pt-BR")}
                </Badge>
              </>
            )}

            {entry.type === "subscribed" && (
              <>
                <p className="text-muted-foreground direction-reverse">
                  [Se inscreveu em]
                </p>
                <p className="text-muted-foreground">{entry.topic}</p>

                <Badge className="ml-2 text-muted-foreground bg-card rounded-full">
                  {new Date(entry.timestamp).toLocaleString("pt-BR")}
                </Badge>
              </>
            )}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}
