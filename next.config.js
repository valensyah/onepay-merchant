const execSync = require("child_process").execSync;

const lastCommitCommand = "git rev-parse HEAD";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,
  webpack5: true,
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },
  async generateBuildId() {
    return execSync(lastCommitCommand).toString().trim();
  },
  env: {
    POSTMAN_DOCUMENTATION: process.env.POSTMAN_DOCUMENTATION,
    LIMIT_EXPORT_DATA: process.env.LIMIT_EXPORT_DATA
  }
};

module.exports = nextConfig;
