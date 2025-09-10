import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CursorFollower = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const [trails] = useState(Array(5).fill(null));
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const velocityRef = useRef({ x: 0, y: 0 });
  const prevPositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || "ontouchstart" in window;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Hide cursor on mobile devices
    if (isMobile) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    let rafId: number;
    let lastTime = performance.now();

    const updateVelocity = (
      currentX: number,
      currentY: number,
      time: number
    ) => {
      const deltaTime = time - lastTime;
      if (deltaTime === 0) return;

      const prevX = prevPositionRef.current.x;
      const prevY = prevPositionRef.current.y;

      velocityRef.current = {
        x: (currentX - prevX) / deltaTime,
        y: (currentY - prevY) / deltaTime,
      };

      prevPositionRef.current = { x: currentX, y: currentY };
      lastTime = time;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Update velocity
      updateVelocity(mouseX, mouseY, performance.now());

      // Calculate velocity-based rotation
      const rotation =
        (Math.atan2(velocityRef.current.y, velocityRef.current.x) * 180) /
        Math.PI;
      const speed = Math.sqrt(
        velocityRef.current.x ** 2 + velocityRef.current.y ** 2
      );

      // Animate main cursor
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        rotation: rotation,
        duration: 0.1,
        ease: "power2.out",
      });

      // Animate follower with elastic effect
      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        rotation: rotation * 0.5,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });

      // Animate trails with staggered delay
      trailsRef.current.forEach((trail, i) => {
        if (trail) {
          gsap.to(trail, {
            x: mouseX,
            y: mouseY,
            duration: 0.5 + i * 0.1,
            ease: "power4.out",
            opacity: 0.2 - i * 0.03,
            scale: 1 - i * 0.1,
          });
        }
      });

      // Scale based on velocity
      gsap.to([cursor, follower], {
        scaleX: 1 + Math.min(speed * 0.05, 0.5),
        scaleY: 1 - Math.min(speed * 0.05, 0.3),
        duration: 0.2,
      });
    };

    const handleMouseEnter = () => {
      gsap.to([cursor, follower, ...trailsRef.current], {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        stagger: 0.02,
      });
    };

    const handleMouseLeave = () => {
      gsap.to([cursor, follower, ...trailsRef.current], {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        stagger: 0.02,
      });
    };

    const handleHoverElement = (e: MouseEvent) => {
      const target = e.target as Element;
      if (
        target?.closest(
          '.magnetic-button, button, a, [role="button"], .bento-card'
        )
      ) {
        setIsHovered(true);

        // Morph cursor shape
        gsap.to(cursor, {
          scale: 0.5,
          borderRadius: "4px",
          duration: 0.3,
        });

        // Create magnetic effect on follower
        gsap.to(follower, {
          scale: 2.5,
          borderRadius: "8px",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          duration: 0.3,
        });

        // Spread out trails
        trailsRef.current.forEach((trail, i) => {
          if (trail) {
            gsap.to(trail, {
              scale: 1.5 + i * 0.2,
              rotation: i * 30,
              borderRadius: "8px",
              duration: 0.3,
            });
          }
        });
      }
    };

    const handleLeaveElement = () => {
      setIsHovered(false);

      // Reset cursor shape
      gsap.to(cursor, {
        scale: 1,
        borderRadius: "50%",
        duration: 0.3,
      });

      // Reset follower
      gsap.to(follower, {
        scale: 1,
        borderRadius: "50%",
        backgroundColor: "transparent",
        duration: 0.3,
      });

      // Reset trails
      trailsRef.current.forEach((trail) => {
        if (trail) {
          gsap.to(trail, {
            scale: 1,
            rotation: 0,
            borderRadius: "50%",
            duration: 0.3,
          });
        }
      });
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (isHovered) {
        // Add subtle oscillation when hovering
        gsap.to(cursor, {
          scale: 0.5 + Math.sin(Date.now() * 0.005) * 0.1,
          duration: 0.1,
        });
      }
    };

    rafId = requestAnimationFrame(animate);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleHoverElement);
    document.addEventListener("mouseout", handleLeaveElement);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleHoverElement);
      document.removeEventListener("mouseout", handleLeaveElement);
    };
  }, [isHovered, isMobile]);

  useEffect(() => {
    // Initialize trail elements with refs
    trails.forEach((_, i) => {
      if (trailsRef.current[i]) return;
      const trail = document.createElement("div");
      trail.className =
        "fixed pointer-events-none z-50 w-2 h-2 bg-white rounded-full mix-blend-difference opacity-20";
      document.body.appendChild(trail);
      trailsRef.current[i] = trail;
    });

    // Store a reference to the current trails for cleanup
    const currentTrails = [...trailsRef.current];

    return () => {
      currentTrails.forEach((trail) => {
        if (trail && trail.parentNode) {
          trail.parentNode.removeChild(trail);
        }
      });
    };
  }, [trails]);

  // Don't render cursor on mobile devices
  if (isMobile) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 w-4 h-4 bg-white rounded-full mix-blend-difference"
      />
      <div
        ref={followerRef}
        className="fixed pointer-events-none z-50 w-8 h-8 border border-white rounded-full mix-blend-difference"
        style={{
          backdropFilter: isHovered ? "blur(4px)" : "none",
          transition: "all 0.3s ease",
          willChange: "transform, border-radius, backdrop-filter",
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  );
};

export default CursorFollower;
