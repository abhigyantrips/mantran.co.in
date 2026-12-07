import { withContentCollections } from '@content-collections/next';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default withContentCollections(nextConfig);
