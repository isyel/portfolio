/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old single-page anchors and paths from the previous portfolio.
  async redirects() {
    return [{ source: "/projects", destination: "/case-studies", permanent: true }];
  },
};
export default nextConfig;
