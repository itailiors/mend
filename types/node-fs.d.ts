// The project has no @types/node; vite.config.ts only needs this one call.
declare module 'node:fs' {
  export function readFileSync(path: URL | string): Uint8Array;
}
