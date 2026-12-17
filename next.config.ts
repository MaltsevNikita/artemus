import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Доступ к dev-серверу с других устройств (телефон в той же сети / Tailscale).
  // Next по умолчанию блокирует кросс-доменные запросы к dev-ресурсам.
  allowedDevOrigins: ['100.108.129.23'],
};

export default nextConfig;
