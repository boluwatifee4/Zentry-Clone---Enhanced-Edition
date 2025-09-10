import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";
import SplitTextAnimation from "./SplitTextAnimation";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const isMobile = window.innerWidth < 768;

    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: isMobile ? "top 80%" : "top 70%", // Start a bit later on desktop too
        end: isMobile ? "+=100%" : "+=120%", // Shorter duration to avoid overlap
        scrub: isMobile ? 1 : 1.2, // Mild smoothing
        pin: false,
        pinSpacing: false,
        anticipatePin: 1,
      },
    });

    // Set initial state
    gsap.set(".mask-clip-path", {
      width: "80vw",
      height: "80vh",
      borderRadius: "20px",
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      ease: "power3.inOut", // Smoother easing
      duration: 1,
    });

    // Add floating animation to the image
    gsap.to(".about-image img", {
      y: "+=20",
      duration: 2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <SplitTextAnimation
          animation="fadeIn"
          className="font-general uppercase font-sm md:text-[10px] fade-in"
        >
          Welcome to Zentry
        </SplitTextAnimation>

        <AnimatedTitle
          title="Disc<b>o</b>ver the world's <br /> l<b>a</b>rgest shared adventure"
          containerClass="mt-5 !text-black text-center scale-in"
        />

        <div className="about-subtext fade-in">
          <SplitTextAnimation animation="fadeIn" delay={0.2}>
            The Game of Games begins-your life, now an epic MMORPG
          </SplitTextAnimation>
          <SplitTextAnimation animation="fadeIn" delay={0.4}>
            Zentry unites every player from countless games and platforms
          </SplitTextAnimation>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image parallax-slow">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
