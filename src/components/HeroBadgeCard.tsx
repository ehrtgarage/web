"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { KeyRound, MapPin, Power, Wrench } from "lucide-react";
import { GARAGE_INFO } from "@/data/garage";
import {
  playStarterSound,
  preloadStarterSound,
  stopStarterSound,
} from "@/lib/starterSound";
import E30AnalogTachometer from "@/components/E30AnalogTachometer";

export default function HeroBadgeCard() {
  const [lightsOn, setLightsOn] = useState(false);
  const [cranking, setCranking] = useState(false);
  const [rpm, setRpm] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const sweepIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimers = useCallback(() => {
    if (sweepIntervalRef.current) {
      clearInterval(sweepIntervalRef.current);
      sweepIntervalRef.current = null;
    }
    if (idleIntervalRef.current) {
      clearInterval(idleIntervalRef.current);
      idleIntervalRef.current = null;
    }
  }, []);

  const startAnalogIgnitionSweep = useCallback(() => {
    stopTimers();
    setLightsOn(true);
    setCranking(true);
    const start = performance.now();
    // Synced to starter crank (0..1.1s) -> catch bark (1.1..2.1s) -> idle (2.1..4.8s) -> rev blip (4.8..6.3s) -> idle (6.3..8.0s)
    const duration = 8000;

    sweepIntervalRef.current = setInterval(() => {
      const elapsed = performance.now() - start;
      const t = Math.min(1, elapsed / duration);
      let nextRpm = 0;
      if (t < 0.14) {
        setCranking(true);
        nextRpm = 750 + 360 * Math.sin(t * 95);
      } else if (t < 0.26) {
        setCranking(false);
        const up = (t - 0.14) / 0.12;
        nextRpm = 1000 + up * 3400;
      } else if (t < 0.58) {
        setCranking(false);
        const settle = (t - 0.26) / 0.32;
        nextRpm = 4400 * (1 - settle) + 940 * settle;
      } else if (t < 0.78) {
        setCranking(false);
        const revUp = (t - 0.58) / 0.2;
        nextRpm = 940 + revUp * 5100;
      } else {
        setCranking(false);
        const revDown = (t - 0.78) / 0.22;
        nextRpm = 6040 * (1 - revDown) + 910 * revDown;
      }

      setRpm(nextRpm);

      if (t >= 1) {
        if (sweepIntervalRef.current) clearInterval(sweepIntervalRef.current);
        sweepIntervalRef.current = null;
        setCranking(false);
        // Subtle live idle breathing around 900 RPM
        idleIntervalRef.current = setInterval(() => {
          setRpm(890 + (Math.random() - 0.5) * 45);
        }, 280);
      }
    }, 30);
  }, [stopTimers]);

  useEffect(() => {
    preloadStarterSound();
    const onExternalIgnition = () => {
      startAnalogIgnitionSweep();
    };
    window.addEventListener("ehrt-ignition", onExternalIgnition);
    return () => {
      window.removeEventListener("ehrt-ignition", onExternalIgnition);
      stopTimers();
    };
  }, [startAnalogIgnitionSweep, stopTimers]);

  const handleIgnition = () => {
    if (!lightsOn) {
      playStarterSound();
      window.dispatchEvent(new CustomEvent("ehrt-ignition"));
    } else {
      stopTimers();
      stopStarterSound();
      setLightsOn(false);
      setCranking(false);
      setRpm(0);
      window.dispatchEvent(new CustomEvent("ehrt-ignition-stop"));
    }
  };

  // Smooth 3D perspective tilt & metallic glare on mouse hover
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 8;
    cardRef.current.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(280px circle at ${(
        px * 100
      ).toFixed(1)}% ${(py * 100).toFixed(
        1
      )}%, rgba(244,239,230,0.12), transparent 65%)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(950px) rotateX(0deg) rotateY(0deg)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transition: "transform 220ms ease-out" }}
      className={`w-full max-w-sm bg-garage-surface/92 backdrop-blur-md border rounded-sm p-5 shadow-2xl relative overflow-hidden ${
        lightsOn
          ? "border-garage-cluster/70 shadow-[0_0_45px_rgba(255,107,0,0.22)]"
          : "border-garage-border"
      }`}
    >
      <div className="absolute top-0 inset-x-0 h-1 m-stripe" />

      {/* Dynamic Metallic Specular Glare */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-20"
      />

      {/* Warm Halogen Backlight when Headlights/Ignition On */}
      <div
        className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-48 rounded-full blur-3xl transition-opacity duration-500 ${
          lightsOn ? "opacity-45 bg-garage-cluster" : "opacity-0"
        }`}
      />

      {/* Interactive Emblem Container */}
      <div className="relative w-44 h-28 mx-auto mb-3 z-10">
        <Image
          src="/images/logo/ehrt-logo.png"
          alt="Emblem EHRT Garage"
          fill
          className={`object-contain transition-all duration-500 ${
            lightsOn
              ? "drop-shadow-[0_0_22px_rgba(255,146,43,0.65)] scale-[1.03]"
              : "drop-shadow-[0_10px_25px_rgba(0,0,0,0.75)]"
          }`}
          priority
        />
      </div>

      {/* Classic Analog BMW E30 Tachometer */}
      <div className="mb-3.5 relative z-10">
        <E30AnalogTachometer
          rpm={rpm}
          lightsOn={lightsOn}
          cranking={cranking}
        />
      </div>

      {/* Interactive Ignition / Headlight Toggle */}
      <div className="flex justify-center mb-3.5 relative z-10">
        <button
          type="button"
          onClick={handleIgnition}
          className={`w-full inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase px-3 py-2.5 rounded-sm border transition-all ${
            lightsOn
              ? "bg-garage-red/20 border-garage-red-bright text-garage-cream shadow-[0_0_16px_rgba(224,36,36,0.35)]"
              : "bg-garage-bg/90 border-garage-cluster/45 text-garage-cluster hover:bg-garage-cluster/15 hover:border-garage-cluster"
          }`}
        >
          {lightsOn ? (
            <>
              <Power className="w-4 h-4 text-garage-red-bright" />
              <span>ENGINE STOP</span>
            </>
          ) : (
            <>
              <KeyRound className="w-4 h-4 text-garage-cluster" />
              <span>ENGINE START</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-2 border-t border-garage-border pt-3 text-xs sm:text-sm relative z-10">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-garage-red-bright shrink-0 mt-0.5" />
          <p className="text-garage-sand leading-snug">{GARAGE_INFO.address}</p>
        </div>
        <div className="flex items-start gap-2.5">
          <Wrench className="w-4 h-4 text-garage-red-bright shrink-0 mt-0.5" />
          <p className="text-garage-sand leading-snug">
            {GARAGE_INFO.hours.weekdays}
          </p>
        </div>
      </div>
    </div>
  );
}
