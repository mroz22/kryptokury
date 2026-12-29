/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statický export do out/: žádný server, middleware ani optimalizace obrázků.
  output: "export",
  images: { unoptimized: true },
  // Stránky jako slozka/index.html, aby je statické úložiště servírovalo bez přepisu adres.
  trailingSlash: true,
};

export default nextConfig;
