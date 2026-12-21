import type { NextConfig } from "next";

const jsonContentType = [
  {
    key: "Content-Type",
    value: "application/json",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: jsonContentType,
      },
      {
        source: "/.well-known/assetlinks.json",
        headers: jsonContentType,
      },
      {
        source: "/app-ads.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
