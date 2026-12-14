"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Hero background photo stage that reacts to global `ehrt-ignition` and
 * `ehrt-ignition-stop` events with warm halogen garage spotlight illumination.
 */
export default function HeroIgnitionBackdrop() {
  const [lightsOn, setLightsOn] = useState(false);

  useEffect(() => {
    const onStart = () => setLightsOn(true);
    const onStop = () => setLightsOn(false);
    window.addEventListener("ehrt-ignition", onStart);
    window.addEventListener("ehrt-ignition-stop", onStop);
    return () => {
      window.removeEventListener("ehrt-ignition", onStart);
      window.removeEventListener("ehrt-ignition-stop", onStop);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Image
        src="/images/workshop/e30-mtech-putih.jpg"
        alt="BMW E30 M-Tech II Putih hasil garapan EHRT Garage di Cibadak, Sukabumi"
        fill
        sizes="100vw"
        priority
        className={`object-cover object-[60%_55%] film-grade transition-all duration-700 ease-out ${
          lightsOn
            ? "opacity-75 scale-[1.035] brightness-110"
            : "opacity-55 scale-[1.02]"
        }`}
      />

      {/* Base Charcoal & Asphalt Vignette (relaxes slightly when ignition turns on) */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-garage-bg via-garage-bg/80 to-garage-bg/30 transition-opacity duration-700 ${
          lightsOn ? "opacity-80" : "opacity-100"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-garage-bg via-transparent to-garage-bg/80" />

      {/* Warm Halogen Headlight & Garage Pit-Lamp Beam when Engine Started */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          lightsOn ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(620px circle at 64% 58%, rgba(255, 196, 112, 0.22), rgba(255, 107, 0, 0.1) 42%, transparent 72%)",
        }}
      />
    </div>
  );
}
