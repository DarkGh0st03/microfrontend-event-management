import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'aboutus',
  exposes: {
    './Routes': 'apps/aboutus/src/app/remote-entry/entry.routes.ts',
  },
};

export default config;
