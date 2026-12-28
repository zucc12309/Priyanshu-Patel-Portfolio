/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: new URL(".", import.meta.url).pathname,
  devIndicators: false,
  async redirects() {
    const projects = ["monitoros", "memory-router", "ridecompare", "lifeadmin-os"];
    return [
      { source: "/retro", destination: "/" },
      { source: "/experience", destination: "/#digit" },
      { source: "/resume/priyanshu-patel-resume.html", destination: "/#recruiter" },
      ...projects.flatMap((slug) => [
        { source: `/projects/${slug}`, destination: `/#builder/${slug}` },
        { source: `/case-studies/${slug}.html`, destination: `/#builder/${slug}` },
      ]),
      { source: "/projects/ai-lifeadmin-os", destination: "/#builder/lifeadmin-os" },
      { source: "/projects/lifepilot", destination: "/#builder/lifeadmin-os/flow" },
      { source: "/projects/memory-router/playground", destination: "/#builder/memory-router" },
      { source: "/projects", destination: "/#builder" },
      { source: "/projects/:slug(lecrec|ai-agent-os|ai-hedge-fund|crm-workflow-automation)", destination: "/#builder" },
      { source: "/case-studies/crm-workflow-automation.html", destination: "/#builder" },
    ].map((rule) => ({ ...rule, permanent: true }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
