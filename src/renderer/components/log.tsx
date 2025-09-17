import { ScrollArea } from "./ui/scroll-area";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { LogEntry } from "shared/types";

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
      <ScrollArea className="m-3 bg-gray-900 p-2 w-full rounded h-32 overflow-y-auto">
        {log.map((entry, index) => (
          <div
            className={`w-full flex gap-1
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
            key={index}
          >
            <strong className="font-bold ">[{`${entry.clientId}`}]</strong>

            {entry.type === "published" && (
              <>
                <p className="text-muted-foreground">[Publicou:]</p>
                <p className="text-muted-foreground">{entry.topic}</p>
                <p className="ml-2 text-muted-foreground">{entry.payload}</p>
              </>
            )}

            {entry.type === "subscribed" && (
              <>
                <p className="text-muted-foreground direction-reverse">
                  [Se inscreveu em]
                </p>
                <p className="text-muted-foreground">{entry.topic}</p>
              </>
            )}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}
