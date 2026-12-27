// The bundle wrapper supplies a host for each mapper connection.
declare const host: import("tsgo-browser-languageserver").MapperHost;

// @mdx-js/content-mapper ships JS handlers without declaration files.
declare module "@mdx-js/content-mapper/lib/requests/initialize.js" {
  export function initialize(): import("tsgo-browser-languageserver").InitializeResult;
}
declare module "@mdx-js/content-mapper/lib/requests/open-project.js" {
  export function openProject(
    params: import("tsgo-browser-languageserver").OpenProjectParams,
  ): Promise<import("tsgo-browser-languageserver").OpenProjectResult>;
}
declare module "@mdx-js/content-mapper/lib/requests/close-project.js" {
  export function closeProject(params: { projectHandle: string }): void;
}
declare module "@mdx-js/content-mapper/lib/requests/transform.js" {
  export function transform(
    params: import("tsgo-browser-languageserver").TransformParams,
  ): import("tsgo-browser-languageserver").TransformResult;
}
