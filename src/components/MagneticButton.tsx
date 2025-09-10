import type { HTMLAttributes, PropsWithChildren } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type MagneticButtonProps = PropsWithChildren<
  {
    className?: string;
  } & HTMLAttributes<HTMLDivElement>
>;

const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = "",
  ...props
}) => {
  const magneticRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const magnetic = magneticRef.current;
    const text = textRef.current;

    if (!magnetic || !text) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = magnetic.getBoundingClientRect();
      const x = e.clientX - (left + width / 2);
      const y = e.clientY - (top + height / 2);

      gsap.to(magnetic, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(text, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(magnetic, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });

      gsap.to(text, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    magnetic.addEventListener("mousemove", handleMouseMove);
    magnetic.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      magnetic.removeEventListener("mousemove", handleMouseMove);
      magnetic.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={magneticRef}
      className={`magnetic-button ${className}`}
      {...props}
    >
      <span ref={textRef} className="magnetic-text">
        {children}
      </span>
    </div>
  );
};

export default MagneticButton;
