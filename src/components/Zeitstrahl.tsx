type ZeitstrahlProps = Readonly<{
  nummer: number; // aktuelle Station, beginnt bei 1
  anzahl: number;
}>;

const senkrecht = "absolute left-1/2 w-0.5 -translate-x-1/2 bg-primary";
const waagrecht = "absolute top-[64%] h-0.5 -translate-y-1/2 bg-primary";

// Linien hinter der Station. Ungerade Stationen: von oben kommend, nach rechts weiter.
// Gerade Stationen: von links kommend, nach unten weiter.
// Für Titel und Stepper wird die senkrechte Linie unterbrochen.
export default function Zeitstrahl({ nummer, anzahl }: ZeitstrahlProps) {
  const isFirst = nummer === 1;
  const isLast = nummer === anzahl;

  if (nummer % 2 === 1) {
    return (
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden tablet:block">
        {isFirst ? (
          <div className={`${senkrecht} top-[34%] bottom-[36%]`} />
        ) : (
          <>
            <div className={`${senkrecht} top-0 h-6 desktop:h-10`} />
            <div className={`${senkrecht} top-36 bottom-[36%] desktop:top-42`} />
          </>
        )}
        {!isLast && <div className={`${waagrecht} right-0 left-1/2`} />}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 hidden tablet:block">
      <div className={`${waagrecht} right-1/2 left-0`} />
      {!isLast && (
        <>
          <div className={`${senkrecht} top-[64%] bottom-29 desktop:bottom-37`} />
          <div className={`${senkrecht} bottom-0 h-6 desktop:h-12`} />
        </>
      )}
    </div>
  );
}
