"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Hero background photo stage that reacts to global `ehrt-ignition` and
 * `ehrt-ignition-stop` events with clear workshop lighting & headlight illumination.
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
        className={`object-cover object-[60%_55%] transition-all duration-700 ease-out ${
          lightsOn
            ? "opacity-90 scale-[1.04] brightness-125 contrast-105 saturate-110"
            : "opacity-40 scale-[1.01] brightness-90 saturate-75"
        }`}
      />

      {/* Base Charcoal & Asphalt Vignette — clears dramatically when engine starts */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-garage-bg via-garage-bg/85 to-garage-bg/35 transition-opacity duration-700 ${
          lightsOn ? "opacity-55" : "opacity-100"
        }`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-garage-bg via-transparent to-garage-bg/85 transition-opacity duration-700 ${
          lightsOn ? "opacity-65" : "opacity-100"
        }`}
      />

      {/* Warm Halogen Overhead + Headlamp Glow across the Car when Engine Started */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          lightsOn ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(680px circle at 58% 52%, rgba(255, 210, 130, 0.34), rgba(255, 107, 0, 0.16) 44%, transparent 74%)",
        }}
      />

      {/* Subtle Twin Headlamp Glare on Front Grille Area */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          lightsOn ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(220px circle at 64% 58%, rgba(254, 240, 138, 0.38), transparent 70%)",
        }}
      />
    </div>
  );
}
