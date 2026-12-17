import Image from "next/image";
import szene from "@/assets/homepage-szene.jpeg";

export default function HomePage() {
  return (
    <>
      <h1 className="mb-6 text-display">
        Hallo, ich bin <span className="text-highlight">Brad</span>
      </h1>
      <p className="mb-6 text-center text-lead text-secondary italic">
        Ich bin Student an der Berner Fachhochschule und bin gerade an meinem
        Bachelor in Wirtschaftsinformatik dran
      </p>
      <Image
        src={szene}
        alt="Pixel-Art: Brad sitzt am Schreibtisch vor zwei Monitoren, daneben schläft eine weisse Katze"
        loading="eager"
        className="aspect-[1376/726] max-h-[726px] min-h-0 w-auto flex-1 object-cover"
      />
    </>
  );
}
