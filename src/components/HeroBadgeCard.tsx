"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, KeyRound, MapPin, Power } from "lucide-react";
import {
  GARAGE_INFO,
  GarageWibStatus,
  getGarageWibStatus,
} from "@/data/garage";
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
  const [wibStatus, setWibStatus] = useState<GarageWibStatus | null>(null);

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
    const updateWib = () => setWibStatus(getGarageWibStatus());
    updateWib();
    const wibTimer = setInterval(updateWib, 60000);
    const onExternalIgnition = () => {
      startAnalogIgnitionSweep();
    };
    const onExternalIgnitionStop = () => {
      stopTimers();
      setLightsOn(false);
      setCranking(false);
      setRpm(0);
    };
    window.addEventListener("ehrt-ignition", onExternalIgnition);
    window.addEventListener("ehrt-ignition-stop", onExternalIgnitionStop);
    return () => {
      clearInterval(wibTimer);
      window.removeEventListener("ehrt-ignition", onExternalIgnition);
      window.removeEventListener("ehrt-ignition-stop", onExternalIgnitionStop);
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
      className={`w-full max-w-sm bg-garage-surface/92 backdrop-blur-md border rounded-sm p-4 sm:p-5 shadow-2xl relative overflow-hidden ${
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
      <div className="relative w-40 h-24 sm:w-44 sm:h-28 mx-auto mb-2.5 z-10">
        <Image
          src="/images/logo/ehrt-logo.png"
          alt="Emblem EHRT Garage"
          fill
          sizes="176px"
          className={`object-contain transition-all duration-500 ${
            lightsOn
              ? "drop-shadow-[0_0_22px_rgba(255,146,43,0.65)] scale-[1.03]"
              : "drop-shadow-[0_10px_25px_rgba(0,0,0,0.75)]"
          }`}
          priority
        />
      </div>

      {/* Classic Analog BMW E30 Tachometer */}
      <div className="mb-3 relative z-10">
        <E30AnalogTachometer
          rpm={rpm}
          lightsOn={lightsOn}
          cranking={cranking}
        />
      </div>

      {/* Interactive Ignition / Headlight Toggle */}
      <div className="flex justify-center mb-3 relative z-10">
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

      {/* Compact Live Garage Status & Location Shortcut */}
      <div className="flex items-center justify-between gap-2 border-t border-garage-border pt-2.5 text-[11px] relative z-10">
        {wibStatus ? (
          <span
            className={`inline-flex items-center gap-1.5 font-mono px-2 py-1 rounded-sm border truncate ${
              wibStatus.isOpen
                ? "bg-emerald-950/60 border-emerald-500/35 text-emerald-300"
                : "bg-amber-950/60 border-amber-500/35 text-amber-300"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                wibStatus.isOpen ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span className="truncate">{wibStatus.label}</span>
          </span>
        ) : (
          <span className="font-mono text-garage-sand truncate">
            {GARAGE_INFO.hours.weekdays}
          </span>
        )}

        <a
          href="#lokasi"
          className="inline-flex items-center gap-1 font-mono text-garage-sand hover:text-garage-cluster transition-colors shrink-0"
        >
          <MapPin className="w-3.5 h-3.5 text-garage-red-bright" />
          <span>Cibadak</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
