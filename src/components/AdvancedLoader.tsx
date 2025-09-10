import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AdvancedLoaderProps {
  isLoading: boolean;
  onComplete?: () => void;
}

const AdvancedLoader = ({ isLoading, onComplete }: AdvancedLoaderProps) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const floatTweenRef = useRef<gsap.core.Tween | null>(null);
  const pulseTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!isLoading && loaderRef.current) {
      // Exit animation
      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
      })
        .to(
          progressRef.current,
          {
            scaleX: 0,
            duration: 0.5,
            ease: "power2.inOut",
          },
          "-=0.3"
        )
        .to(
          logoRef.current,
          {
            scale: 0,
            rotation: 180,
            duration: 0.8,
            ease: "back.in(2)",
          },
          "-=0.2"
        )
        .to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        })
        .set(loaderRef.current, {
          display: "none",
        });

      // Safety: ensure overlay is not interactive even if animations are skipped
      loaderRef.current.style.pointerEvents = "none";

      // Safety timeout in case GSAP doesn't run to completion on some browsers
      const id = window.setTimeout(() => {
        if (loaderRef.current) loaderRef.current.style.display = "none";
      }, 1500);

      return () => window.clearTimeout(id);
    }
  }, [isLoading, onComplete]);

  useEffect(() => {
    if (isLoading && loaderRef.current) {
      // Entry animation
      const tl = gsap.timeline();

      tl.set(loaderRef.current, { display: "flex", opacity: 1 })
        .fromTo(
          logoRef.current,
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
          }
        )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          "-=0.5"
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 2,
            ease: "power2.out",
          },
          "-=0.3"
        );

      // Floating animation for logo
      floatTweenRef.current = gsap.to(logoRef.current, {
        y: "+=10",
        duration: 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Pulse animation for progress bar
      pulseTweenRef.current = gsap.to(progressRef.current, {
        opacity: 0.7,
        duration: 1,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }

    return () => {
      floatTweenRef.current?.kill();
      pulseTweenRef.current?.kill();
      floatTweenRef.current = null;
      pulseTweenRef.current = null;
    };
  }, [isLoading]);

  return (
    <div
      ref={loaderRef}
      className="advanced-loader"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        opacity: isLoading ? 1 : 0,
        pointerEvents: isLoading ? "auto" : "none",
      }}
    >
      <div
        ref={logoRef}
        className="loader-logo"
        style={{
          width: "120px",
          height: "120px",
          backgroundImage: "url(/img/logo.png)",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          marginBottom: "40px",
          filter: "drop-shadow(0 0 30px rgba(93, 63, 211, 0.8))",
        }}
      />

      <div
        ref={textRef}
        className="loader-text"
        style={{
          color: "white",
          fontSize: "18px",
          fontFamily: "General Sans, sans-serif",
          marginBottom: "30px",
          letterSpacing: "2px",
        }}
      >
        LOADING EXPERIENCE
      </div>

      <div
        className="progress-container"
        style={{
          width: "300px",
          height: "2px",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          borderRadius: "1px",
          overflow: "hidden",
        }}
      >
        <div
          ref={progressRef}
          className="progress-bar"
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#5d3fd3",
            transformOrigin: "left",
            borderRadius: "1px",
          }}
        />
      </div>
    </div>
  );
};

export default AdvancedLoader;
