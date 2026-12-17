import Image from "next/image";
import szene from "@/assets/homepage-szene.jpeg";

export default function HomePage() {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center gap-4 phone-landscape:flex-row tablet:gap-6">
      <div className="space-y-2 text-center phone-landscape:flex-1 phone-landscape:text-left desktop:space-y-6">
        <h1 className="text-hero motion-safe:animate-erscheinen">
          Hallo, ich bin <span className="text-highlight">Brad</span>
        </h1>
        <p className="mx-auto max-w-[720px] text-lead text-balance text-secondary italic desktop:max-w-none motion-safe:animate-erscheinen motion-safe:[animation-delay:150ms]">
          Ich bin Student an der Berner Fachhochschule und bin gerade an meinem
          Bachelor in Wirtschaftsinformatik dran
        </p>
      </div>
      {/* Ab Tablet füllt das Bild die restliche Höhe (grow basis-0) und wird kleiner, wenn sie knapp ist */}
      <Image
        src={szene}
        alt="Pixel-Art: Brad sitzt am Schreibtisch vor zwei Monitoren, daneben schläft eine weisse Katze"
        loading="eager"
        className="aspect-[1376/726] w-full object-cover phone-landscape:w-[54%] tablet:max-h-[min(726px,48vw)] tablet:min-h-0 tablet:w-auto tablet:grow tablet:basis-0 motion-safe:animate-erscheinen motion-safe:[animation-delay:300ms]"
      />
    </div>
  );
}
