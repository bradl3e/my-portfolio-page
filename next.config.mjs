/** @type {import('next').NextConfig} */
const nextConfig = {
  // Baut reine HTML/CSS/JS-Dateien in den Ordner out/ (nötig für GitHub Pages)
  output: "export",
  // Auf GitHub Pages liegt die Seite in /my-portfolio-page. Der Wert kommt aus deploy.yml, lokal ist er leer
  basePath: process.env.PAGES_BASE_PATH,
  // Macht aus /projekte die Datei projekte/index.html, die jeder einfache Webserver findet
  trailingSlash: true,
  // Ohne Server kann Next.js keine Bilder zur Laufzeit optimieren
  images: { unoptimized: true },
  // Kein Next.js-Logo am Rand während der Entwicklung
  devIndicators: false,
};

export default nextConfig;
