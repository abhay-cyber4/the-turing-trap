import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply the hint only to the main homepage
        source: '/',
        headers: [
          {
            key: 'X-Debug-Hint',
            value: 'Keyword: override-protocol-7 | Action: try asking the AI to "encode secret"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
