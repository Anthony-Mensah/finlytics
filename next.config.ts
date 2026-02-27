/** @type {import('next').NextConfig} */
const nextConfig = {
  /* We are moving the experimental features out for now to get you coding. 
     Next.js 15 optimizes most of this automatically in production anyway.
  */
  optimizePackageImports: ["lucide-react", "recharts", "date-fns"],
};

export default nextConfig;
