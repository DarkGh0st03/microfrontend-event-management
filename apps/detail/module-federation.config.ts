import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'detail',
  exposes: {
    './Routes': 'apps/detail/src/app/remote-entry/entry.routes.ts',
  },
};

export default config;
