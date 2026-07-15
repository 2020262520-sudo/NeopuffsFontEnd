/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: [],
    },
    async headers() {
        return [
            {
                source: "/.well-known/:path*",
                headers: [
                    {
                        key: "Access-Control-Allow-Origin",
                        value: "*",
                    },
                    {
                        key: "Access-Control-Allow-Methods",
                        value: "GET, POST, PUT, DELETE, OPTIONS",
                    },
                    {
                        key: "Access-Control-Allow-Headers",
                        value: "Content-Type, Authorization",
                    },
                ],
            },
        ];
    },

    // Webpack configuration for better debugging
    webpack: (config, { dev, isServer }) => {
        if (dev && !isServer) {
            config.devtool = "eval-source-map";
        }
        return config;
    },
};

export default nextConfig;
