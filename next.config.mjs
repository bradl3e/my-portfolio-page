/** @type {import('next').NextConfig} */
const nextConfig = {
  // Baut reine HTML/CSS/JS-Dateien in den Ordner out/ (nötig für GitHub Pages)
  output: "export",
  // Ohne Server kann Next.js keine Bilder zur Laufzeit optimieren
  images: { unoptimized: true },
};

export default nextConfig;
