/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reiner statischer Export (out/) – läuft auf jedem Strato-Webhosting ohne Node.js-Server.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
