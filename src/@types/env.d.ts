interface ImportMetaEnv {
  /**
   * Application build environment. It is different from NODE_ENV,
   * as value of NODE_ENV is equals to 'production' for all types of builds
   */
  readonly VITE_APP_ENV: 'development' | 'production';

  /**
   * Session secret for encrypting user-session in localStorage
   */
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
