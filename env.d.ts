/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />
/// <reference types="vite-plugin-pwa/vue" />

interface ImportMetaEnv {
  readonly APP_NAME: string;
  readonly APP_VERSION: string;
  readonly APP_DATE: number;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
