/** @type {import('next').NextConfig} */
const nextConfig = {
  // Désactive SWC et utilise Babel à la place
  swcMinify: false,
  compiler: {
    // Désactive le compilateur SWC
    removeConsole: false,
  },
  // Configuration pour environnement restreint
  experimental: {
    esmExternals: false,
  },
}

module.exports = nextConfig