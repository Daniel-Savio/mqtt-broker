export const ENVIRONMENT = {
  IS_DEV: process.env.NODE_ENV === "development",
};

export const PLATFORM = {
  IS_MAC: process.platform === "darwin",
  IS_WINDOWS: process.platform === "win32",
  IS_LINUX: process.platform === "linux",
};

export const IPC = {
  SERVER: {
    ON: "server-on",
    OFF: "server-off",
  },
  BROKER: {
    CONNECTED: "client-connected",
    DISCONNECTED: "client-disconnected",
    PUBLISH: "published-message",
    LOG: "log",
  },
};
