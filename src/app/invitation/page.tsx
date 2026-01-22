import Image from "next/image";
import { Container } from "../components/ui/Container";

export default function InvitationPage() {
  return (
    <main className="min-h-screen bg-primary-soft">
        {/* ================= HERO IMAGE ================= */}
        <section className="relative min-h-[75vh] flex items-center justify-center text-center overflow-hidden">

            {/* Background Image */}
            <Image
            src="/family.jpg"
            alt="Keluarga"
            fill
            className="object-cover"
            priority
            />

            {/* Gradient Overlay (LEBIH PROFESIONAL) */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />

            {/* Content */}
            <Container>
            <div className="relative z-10 flex justify-center">
                
                {/* GLASS CARD */}
                <div  className=" backdrop-blur-lg bg-black/30 border border-white/20 rounded-3xl px-8 py-10 max-w-md text-white space-y-4 shadow-2xl">

                <p className="text-xs tracking-[0.3em] uppercase text-white/90">
                    Undangan Khitanan
                </p>

                <h1  className="text-4xl md:text-5xl font-semibold leading-tight text-primary drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    Muhammad Raysan
                </h1>

                <div className="h-px bg-white/30 w-16 mx-auto" />

                <p className="text-sm md:text-base text-white/85 leading-relaxed">
                    Dengan memohon rahmat dan ridho Allah SWT,
                    kami mengundang Bapak/Ibu untuk menghadiri
                    acara khitanan putra kami.
                </p>

                </div>

            </div>
            </Container>
        </section>

        {/* ================= DETAIL CARD ================= */}
        <section className="relative -mt-20 md:-mt-10 pb-20">
            <Container>
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 space-y-6 text-center">

                <div>
                <p className="text-sm text-muted">Hari / Tanggal</p>
                <p className="font-semibold text-primary-soft">
                    Kamis, 05 Februari 2026
                </p>
                </div>

                <div className="h-px bg-primary-soft" />

                <div>
                <p className="text-sm text-muted">Waktu</p>
                <p className="font-semibold text-primary-soft">
                    09.00 WIB – selesai
                </p>
                </div>

                <div className="h-px bg-primary-soft" />

                <div>
                <p className="text-sm text-muted">Tempat</p>
                <p className="font-semibold text-primary-soft">
                    Kediaman Bpk. ...
                </p>
                </div>

            </div>
            </Container>
        </section>
    </main>
  );
}
