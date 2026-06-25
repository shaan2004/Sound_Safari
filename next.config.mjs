// Polyfill process.getBuiltinModule for older Node.js versions (< 20.16.0)
// to prevent BSON/MongoDB static initialization errors during Next.js page collection.
if (typeof process !== 'undefined' && !process.getBuiltinModule) {
  process.getBuiltinModule = function () {
    return {};
  };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    serverComponentsExternalPackages: ['mongoose'],
  }
};

export default nextConfig;
