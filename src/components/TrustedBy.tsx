import { useEffect, useRef } from "react";
import gsap from "gsap";
import { companies } from "../lib/constents";

export default function TrustedBy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const totalWidth = container.scrollWidth; // Half, because we duplicate logos

    gsap.to(container, {
      x: -totalWidth,
      duration: 20,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <section className="py-12 bg-white">
      <h2 className="text-center text-3xl font-bold mb-8 text-dark-500">
        Trusted by the World’s Best
      </h2>
      <div className="overflow-hidden">
        <div
          ref={containerRef}
          className="flex gap-16 w-max"
        >
          {[...companies, ...companies].map((company, index) => (
            <img
              key={index}
              src={company.logo}
              alt={company.name}
              className="h-12 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
