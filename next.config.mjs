
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/tools/google-veo-3-1",
        destination: "/tools/veo-3-1",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
