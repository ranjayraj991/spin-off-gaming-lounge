import { BookingEngine } from "@/components/customer/booking-engine";
import { SiteHeader } from "@/components/customer/site-header";

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen px-4 py-16 lg:px-16">
        <div className="mx-auto max-w-2xl">
          <BookingEngine />
        </div>
      </main>
    </>
  );
}
