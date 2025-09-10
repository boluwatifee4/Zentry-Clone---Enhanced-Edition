import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextAnimationProps {
  children: string;
  className?: string;
  animation?: "fadeIn" | "slideUp" | "typewriter" | "wave" | "rotate";
  trigger?: "scroll" | "load";
  delay?: number;
  stagger?: number;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}

const SplitTextAnimation = ({
  children,
  className = "",
  animation = "fadeIn",
  trigger = "scroll",
  delay = 0,
  stagger = 0.02,
  onHoverStart,
  onHoverEnd,
}: SplitTextAnimationProps) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Create spans for each character manually
    const text = children;
    const chars = text.split("").map((char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char; // Use non-breaking space
      span.style.display = "inline-block";
      span.classList.add("char");
      return span;
    });

    // Clear element and add character spans
    element.innerHTML = "";
    chars.forEach((char) => element.appendChild(char));

    // Skip animations if reduced motion is preferred
    if (prefersReducedMotion) {
      chars.forEach((char) => {
        char.style.opacity = "1";
        char.style.transform = "none";
      });
      return;
    }

    // Set initial state based on animation type
    const getInitialState = () => {
      switch (animation) {
        case "slideUp":
          return { y: 100, opacity: 0 };
        case "typewriter":
          return { opacity: 0, scaleX: 0, transformOrigin: "left" };
        case "wave":
          return { y: 50, opacity: 0, rotation: 10 };
        case "rotate":
          return { opacity: 0, rotation: 90, scale: 0.5 };
        default:
          return { opacity: 0 };
      }
    };

    const getAnimation = () => {
      switch (animation) {
        case "slideUp":
          return { y: 0, opacity: 1, ease: "back.out(1.7)" };
        case "typewriter":
          return { opacity: 1, scaleX: 1, ease: "power2.out" };
        case "wave":
          return {
            y: 0,
            opacity: 1,
            rotation: 0,
            ease: "elastic.out(1, 0.3)",
            repeat: 1,
            yoyo: true,
            duration: 0.6,
          };
        case "rotate":
          return {
            opacity: 1,
            rotation: 0,
            scale: 1,
            ease: "back.out(1.7)",
          };
        default:
          return { opacity: 1, ease: "power2.out" };
      }
    };

    gsap.set(chars, getInitialState());

    const createAnimation = () => {
      return gsap.to(chars, {
        ...getAnimation(),
        duration: animation === "wave" ? 0.6 : 0.8,
        stagger: {
          amount: stagger * chars.length,
          from: "start",
        },
        delay,
      });
    };

    if (trigger === "scroll") {
      ScrollTrigger.create({
        trigger: element,
        start: "top 80%",
        animation: createAnimation(),
        toggleActions: "play none none reverse",
      });
    } else {
      createAnimation();
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [children, animation, trigger, delay, stagger]);

  return (
    <div
      ref={textRef}
      className={`split-text ${className}`}
      style={{
        overflow: "hidden",
        display: "inline-block",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {children}
    </div>
  );
};

export default SplitTextAnimation;
