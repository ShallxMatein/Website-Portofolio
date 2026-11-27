/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: process.env.GITHUB_ACTIONS ? '/Website-Portofolio' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
