/// <reference types="vite/client" />

declare module '*.css'
declare module '@fontsource/*'

interface ImportMetaEnv {
  readonly VITE_HASH_ROUTING?: string
  readonly BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
