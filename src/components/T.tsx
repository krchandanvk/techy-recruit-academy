// Bilingual text. Both versions are in the HTML; CSS shows the one matching
// <html data-lang>, so pages stay static and switching has no flash.
export function T({ hi, en }: { hi: React.ReactNode; en: React.ReactNode }) {
  return (
    <>
      <span className="t-hi">{hi}</span>
      <span className="t-en">{en}</span>
    </>
  );
}
