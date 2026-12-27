import { createLanguageServer } from "tsgo-browser-languageserver";
import vue from "tsgo-browser-languageserver/vue";
import mdx from "tsgo-browser-languageserver/mdx";
import svelte from "tsgo-browser-languageserver/svelte";
import source wasm from "tsgo-browser-languageserver/tsc.wasm";
import typeFiles from "./types.json" with { type: "json" };
import { sourceFiles } from "./projects";

export default await createLanguageServer({
  wasm,
  files: { ...typeFiles, ...sourceFiles() },
  mappers: [vue, mdx, svelte],
  enableAPI: true,
  onMapperError: (name, method, error) => console.error(name, method, error),
  postMessage: (message) => self.postMessage(message),
});
