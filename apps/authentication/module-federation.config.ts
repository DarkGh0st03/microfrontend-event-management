import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'authentication',
  exposes: {
    './Routes': 'apps/authentication/src/app/remote-entry/entry.routes.ts',
  },
};

export default config;
