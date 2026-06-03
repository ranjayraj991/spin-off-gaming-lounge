import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-pink-300/20 bg-[#14052bcc] px-4 py-4 backdrop-blur-xl lg:grid-cols-[minmax(10rem,1fr)_auto_minmax(10rem,1fr)] lg:px-16">
      <Link href="/" className="text-xl font-black tracking-normal text-white drop-shadow-[0_0_18px_rgba(255,61,148,0.85)] lg:text-3xl">
        SPIN-OFF
      </Link>
      <nav className="hidden items-center gap-8 text-sm font-black text-fuchsia-100/80 lg:flex">
        <Link href="/#features">Features</Link>
        <Link href="/#amenities">Amenities</Link>
        <Link href="/#location">Location</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <Link href="/#booking" className="neon-button justify-self-end rounded-full px-4 py-3 text-xs font-black text-white lg:text-sm">
        BOOK NOW
      </Link>
    </header>
  );
}
