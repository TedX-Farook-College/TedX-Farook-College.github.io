/** @type {import('next').NextConfig} */
const nextConfig = {
    compress: true,
    poweredByHeader: false,

    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60 * 60 * 24 * 7,
    },

    async headers() {
        const devScriptPolicy = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';
        const devConnectPolicy = process.env.NODE_ENV === 'development' ? ' ws: wss:' : '';
        const contentSecurityPolicy = [
            "default-src 'self'",
            `script-src 'self' 'unsafe-inline'${devScriptPolicy} https://checkout.razorpay.com https://www.googletagmanager.com https://www.google-analytics.com`,
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "img-src 'self' data: blob:",
            "font-src 'self' data: https://fonts.gstatic.com",
            `connect-src 'self'${devConnectPolicy} https://api.makemypass.com https://*.makemypass.com https://checkout.razorpay.com https://api.razorpay.com https://lumberjack.razorpay.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com`,
            "frame-src 'self' https://checkout.razorpay.com https://www.google.com https://maps.google.com",
            "form-action 'self' https://formsubmit.co",
            "object-src 'none'",
            "base-uri 'self'",
            "frame-ancestors 'none'",
        ].join('; ');

        return [{
            source: '/:path*',
            headers: [
                { key: 'Content-Security-Policy', value: contentSecurityPolicy },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'X-Frame-Options', value: 'DENY' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(), payment=(self "https://checkout.razorpay.com")' },
            ],
        }];
    },
};

export default nextConfig;
