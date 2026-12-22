const dev = process.env.NODE_ENV !== 'production';
// Next.js cần inline script nên script-src phải có 'unsafe-inline'
const csp = `default-src 'self'; script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self'; base-uri 'self'; form-action 'none'`;

export default {
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'Content-Security-Policy', value: csp }] }];
  },
  async redirects() {
    return [
      { source: '/src/views/workspace/agents.html', destination: '/agents', permanent: true },
      { source: '/src/views/workspace/noho.html', destination: '/noho', permanent: true },
      { source: '/public/:path*', destination: '/:path*', permanent: true },
    ];
  },
};
