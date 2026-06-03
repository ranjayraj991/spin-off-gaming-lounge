import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Trophy, Coffee, Gamepad2, Instagram } from "lucide-react";
import { BookingEngine } from "@/components/customer/booking-engine";
import { SiteHeader } from "@/components/customer/site-header";

const features = [
  {
    title: "01. The Arena",
    icon: Gamepad2,
    copy: "Two premium pool tables, dual PS5 setups, classic Carrom, and a curated stack of board games for the ultimate crew hangout."
  },
  {
    title: "02. Fuel Station",
    icon: Coffee,
    copy: "Power your play. Freshly brewed coffee, hot snacks, Lays, Kurkure, iced energy drinks, Pepsi, Cola, and Red Bull."
  },
  {
    title: "03. Showdowns",
    icon: Trophy,
    copy: "Weekly tournaments, weekend community events, and high-stakes local leaderboard challenges. Step up or spectate."
  }
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate grid min-h-[calc(100vh-4.5rem)] items-center gap-8 overflow-hidden px-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,32rem)] lg:px-16">
          <Image src="/assets/spinoff-lounge.png" alt="" fill priority className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120526f5] via-[#1f0b4bd4] to-[#1f0b4b80]" />
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-pink-300/40 bg-abyss/60 px-4 py-3 text-sm font-black text-pink-100 shadow-neon">
              Neon tables. Console nights. Crew energy.
            </div>
            <h1 className="mt-5 text-[clamp(3.4rem,12vw,10rem)] font-black leading-[0.84] tracking-normal text-white drop-shadow-[0_0_42px_rgba(255,61,148,0.82)]">
              SPIN-OFF
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-black leading-relaxed text-fuchsia-50">
              Your Ultimate Gaming & Pool Lounge. Secure your spot instantly below.
            </p>
          </div>
          <BookingEngine />
        </section>

        <section id="amenities" className="bg-gradient-to-b from-[#21084b] to-[#160631] px-4 py-20 lg:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black text-white lg:text-6xl">Inside The Lounge</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg font-semibold leading-8 text-fuchsia-100/75">
              Pool tables, PS5 setups, board games, snacks, coffee, and a social floor designed for long sessions.
            </p>
          </div>
          <div className="glass-panel neon-border mx-auto mt-10 max-w-6xl overflow-hidden rounded-[1.8rem]">
            <Image src="/assets/spinoff-lounge.png" alt="3D SPIN-OFF lounge interior with pool tables, PlayStation area, and carrom board" width={1600} height={900} className="aspect-video w-full object-cover" />
          </div>
        </section>

        <section id="features" className="bg-[#160631] px-4 py-20 lg:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black text-white lg:text-6xl">Pick Your Play</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg font-semibold leading-8 text-fuchsia-100/75">
              Three ways SPIN-OFF keeps the night moving, from relaxed hangs to leaderboard pressure.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="group glass-panel neon-border rounded-clay p-6 transition duration-300 hover:-translate-y-2">
                <div className="mb-6 grid h-36 place-items-center">
                  <div className="grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br from-white via-pink-100 to-purple-300 text-abyss shadow-glass transition duration-500 group-hover:-translate-y-4 group-hover:rotate-[-4deg]">
                    <feature.icon size={44} />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white">{feature.title}</h3>
                <p className="mt-4 font-semibold leading-7 text-fuchsia-100/80">{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-gradient-to-b from-[#160631] to-[#120526] px-4 py-20 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <aside className="glass-panel rounded-[1.8rem] p-7">
              <div className="mb-8 grid h-44 w-32 place-items-center rounded-[2rem] border-[10px] border-pink-200 bg-gradient-to-br from-[#30236a] to-[#120526] text-5xl text-mint shadow-neon">
                <Phone size={52} />
              </div>
              <h2 className="text-4xl font-black">Connect With Us</h2>
              <div className="mt-6 grid gap-4 text-sm font-black text-fuchsia-100">
                <Link href="tel:+919497882369" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Phone size={18} /> Booking Number: +91 94978 82369</Link>
                <Link href="mailto:spinoffsnookerclub@gmail.com" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Mail size={18} /> spinoffsnookerclub@gmail.com</Link>
                <Link href="https://www.instagram.com/spinoff.snookerclub?igsh=cnpzNmhlcnE1eGJv" target="_blank" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Instagram size={18} /> @spinoff.snookerclub</Link>
              </div>
            </aside>

            <section id="location" className="glass-panel cyber-grid relative min-h-[28rem] overflow-hidden rounded-[1.8rem] p-7">
              <h2 className="text-4xl font-black lg:text-5xl">Find The Spin-Off</h2>
              <p className="relative z-10 mt-4 max-w-md text-lg font-bold leading-8 text-fuchsia-100/80">
                44C5+RP5, Rajiv Gandhi Bypass, Patterkulam, Manjeri, Kerala 676122
              </p>
              <Link href="https://www.google.com/maps/search/?api=1&query=44C5%2BRP5%2C%20Rajiv%20Gandhi%20Bypass%2C%20Patterkulam%2C%20Manjeri%2C%20Kerala%20676122" target="_blank" className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full bg-strawberry px-5 py-3 text-sm font-black text-white shadow-neon">
                <MapPin size={18} /> Open in Google Maps
              </Link>
              <div className="absolute -bottom-20 left-[25%] right-[-10%] top-36 rotate-[-16deg] rounded-[2rem] border border-mint/20 bg-[#15052e] shadow-neon [transform:perspective(800px)_rotateX(55deg)_rotateZ(-16deg)]">
                <div className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-t-full rounded-bl-full bg-strawberry shadow-neon" />
              </div>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}
