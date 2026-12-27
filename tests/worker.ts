import { parentPort, workerData } from "node:worker_threads";
import { createLanguageServer } from "tsgo-browser-languageserver";
import source wasm from "tsgo-browser-languageserver/tsc.wasm";

const port = parentPort!;
const postMessage = (message: unknown) => port.postMessage(message);
let server: ReturnType<typeof createLanguageServer> | undefined;

port.on("message", async (data) => {
  try {
    server ??= createLanguageServer({
      wasm,
      files: workerData,
      mappers: [],
      enableAPI: true,
      postMessage,
    });
    (await server).send(data);
  } catch (error) {
    if (!data.method || data.id == null) throw error;
    postMessage({
      jsonrpc: "2.0",
      id: data.id,
      error: { code: -32603, message: String(error) },
    });
  }
});
