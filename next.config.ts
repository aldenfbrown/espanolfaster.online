import type { NextConfig } from 'next';

// Leave output unset. `output: 'export'` skips `.next/standalone`, and the
// Cloudflare adapter then fails looking for pages-manifest.json there.
// OpenNext sets NEXT_PRIVATE_STANDALONE during its own build.
const config: NextConfig = {};

export default config;
