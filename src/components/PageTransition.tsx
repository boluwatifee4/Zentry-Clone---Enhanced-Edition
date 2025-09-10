import { useEffect, useRef } from "react";
import gsap from "gsap";

const PageTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const logo = logoRef.current;

    if (!overlay || !logo) return;

    const tl = gsap.timeline();

    // Show transition
    tl.set(overlay, { display: "flex" })
      .fromTo(
        overlay,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.inOut",
          transformOrigin: "left center",
        }
      )
      .fromTo(
        logo,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      )
      .to(logo, {
        rotation: 360,
        duration: 1,
        ease: "power2.inOut",
      })
      .to(logo, {
        opacity: 0,
        scale: 0.5,
        duration: 0.3,
      })
      .to(overlay, {
        scaleX: 0,
        duration: 0.8,
        ease: "power3.inOut",
        transformOrigin: "right center",
      })
      .set(overlay, { display: "none" });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="page-transition-overlay"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#000",
        zIndex: 10000,
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        transformOrigin: "left center",
      }}
    >
      <div
        ref={logoRef}
        className="transition-logo"
        style={{
          width: "100px",
          height: "100px",
          backgroundImage: "url(/img/logo.png)",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      />
    </div>
  );
};

export default PageTransition;
