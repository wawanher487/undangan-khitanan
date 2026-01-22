"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function HeroSection() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleOpen = () => {
    setOpen(true);

    // tunggu animasi selesai baru pindah halaman
    setTimeout(() => {
      router.push("/invitation");
    }, 900);
  };

  return (
    <>
      {/* SPLIT OVERLAY */}
      <div className={`split-screen ${open ? "open" : ""}`}>
        <div className="split-left" />
        <div className="split-right" />
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/bg_hero.png"
          alt="Undangan Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <Container >
          <div className="relative z-10 flex flex-col items-center text-center gap-6 text-white">

            {/* Avatar */}
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white/40 shadow-lg">
              <Image
                src="/keynote.png"
                alt="Muhammad Raysan"
                fill
                className="object-cover"
              />
            </div>

            {/* Title */}
            <h1 className="text-3xl font-semibold tracking-wide">
              Undangan Khitanan
            </h1>

            <h2 className="text-lg text-[var(--color-primary)] font-medium">
              Muhammad Raysan
            </h2>

            <p className="text-sm text-white/80">
              Kamis, 05 February 2026
            </p>

            {/* CTA */}
            <div className="mt-6">
              <Button open={open} onClick={handleOpen}>
                Buka Undangan
              </Button>
            </div>

          </div>
        </Container>
      </section>
    </>
  );
}
