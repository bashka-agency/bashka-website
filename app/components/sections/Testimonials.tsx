"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/app/components/Reveal";
import SectionTitle from "@/app/components/SectionTitle";

type Testimonial = {
  quote: string;
  name: string;
  company: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Kada bih svoj Bashka tim trebala da opišem u 3 reči, rekla bih: kreativni, pouzdani i s dušom. Kod njih ništa nije samo ‚odrađeno‘. U ono završeno uloženo je puno strpljenja, rada i znanja. Ako za svoj biznis želite najbolje, Bashka je pravi izbor za vas 😊",
    name: "Verica Ljuboja",
    company: "Bellezza",
  },
  {
    quote:
      "Nisam želela da propustim priliku da se celom timu od srca zahvalim na izuzetnoj saradnji u proteklih godinu dana. Rad sa vama bio je pravo zadovoljstvo. Hvala vam na profesionalizmu, posvećenosti i sjajnoj energiji koju ste uložili u svaki zajednički projekat. Ponosna sam na sve što smo zajedno postigli.",
    name: "J. Tomašević",
    company: "Marketing & PR menadžer, NT-Bolero DOO",
  },
  {
    quote:
      "Veoma sam zadovoljan vašim timom. Uvek ste bili ažurni, dostupni, odgovorni i spremni za dogovor, kao i da pronađete način da se stvari realizuju. Komunikacija je bila odlična, a cenim i vašu fleksibilnost i želju da izađete u susret kada je bilo potrebno. Hvala vam na svemu i želim vam puno uspeha u daljem radu!",
    name: "Jovan Popović",
    company: "Honey Cosmetics",
  },
  {
    quote:
      "Stvarno ne znam šta da kažem, sem da ste pro pro i da sam prezahvalna što ste me ubacili u raspored da budem vaš saradnik 🙌",
    name: "Slađana Đavlović",
    company: "Saya Massage Studio",
  },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  // Where the carousel is heading; lets quick repeated arrow clicks add up
  // instead of each one starting from the mid-animation position.
  const targetRef = useRef(0);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(TESTIMONIALS.length);

  // Width of one card plus the gap, i.e. how far one step of the carousel scrolls.
  const getStep = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 0;
    return card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const step = getStep();
      if (!step) return;
      const visible = Math.max(1, Math.round(track.clientWidth / step));
      setPages(TESTIMONIALS.length - visible + 1);
      const index = Math.round(track.scrollLeft / step);
      setActive(index);
      // Only a settled position (e.g. after a swipe) resets the arrow target.
      if (Math.abs(track.scrollLeft - index * step) < 2) targetRef.current = index;
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (index: number) => {
    const clamped = Math.min(Math.max(index, 0), pages - 1);
    targetRef.current = clamped;
    trackRef.current?.scrollTo({ left: clamped * getStep(), behavior: "smooth" });
  };

  return (
    <section
      id="utisci"
      className="mx-auto max-w-6xl px-6 py-24"
      aria-roledescription="carousel"
      aria-label="Utisci klijenata"
    >
      <SectionTitle word="utisci">Šta kažu naši klijenti.</SectionTitle>

      <Reveal className="mt-12">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              aria-roledescription="slide"
              aria-label={`${i + 1} od ${TESTIMONIALS.length}`}
              className="flex shrink-0 basis-full snap-start flex-col justify-between rounded-2xl bg-brand/10 p-7 sm:basis-[calc((100%_-_1.5rem)/2)] lg:basis-[calc((100%_-_3rem)/3)]"
            >
              <blockquote className="text-base leading-relaxed text-black/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold">{t.name}</span>
                <span className="text-sm text-black/50">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => goTo(targetRef.current - 1)}
            disabled={active === 0}
            aria-label="Prethodni utisak"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/10 text-lg transition-all hover:border-black/30 hover:bg-black/[.03] disabled:cursor-default disabled:opacity-30 disabled:hover:border-black/10 disabled:hover:bg-transparent"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Idi na utisak ${i + 1}`}
                aria-current={i === active}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-brand-dark" : "w-2 bg-black/15 hover:bg-black/30"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(targetRef.current + 1)}
            disabled={active >= pages - 1}
            aria-label="Sledeći utisak"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/10 text-lg transition-all hover:border-black/30 hover:bg-black/[.03] disabled:cursor-default disabled:opacity-30 disabled:hover:border-black/10 disabled:hover:bg-transparent"
          >
            →
          </button>
        </div>
      </Reveal>
    </section>
  );
}
