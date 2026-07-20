/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 외부 이미지를 사용할 경우 아래에 도메인 패턴을 추가하세요.
    remotePatterns: [],
  },
};

export default nextConfig;
