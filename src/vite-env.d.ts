/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HIANIME_API_URL: string
  readonly VITE_M3U8_PROXY_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
