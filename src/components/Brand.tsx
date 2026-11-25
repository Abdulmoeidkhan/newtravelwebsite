export default function Brand({ light: _light }: { light?: boolean } = {}) {
  return (
    <a href="#home" aria-label="Rihla Travel and Tours home" className="brand">
      <img
        src="/rt.webp"
        alt="Rihla Travel and Tours"
        className="h-[42px] md:h-[52px] w-auto object-contain"
      />
    </a>
  );
}
