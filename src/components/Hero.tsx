import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import MagneticButton from "./MagneticButton";
import SplitTextAnimation from "./SplitTextAnimation";
import AdvancedLoader from "./AdvancedLoader";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVidoes, setLoadedVidoes] = useState(0);

  const totalVidoes = 4; //total videos
  const nextVideoRef = useRef<HTMLVideoElement>(null); //used to target a specific DOM element

  const handleVideoLoad = () => {
    setLoadedVidoes((prev) => prev + 1);
  };

  // 0 % 4 = 0 + 1 => 1
  // 1 % 4 = 1 + 1 => 2
  // 2 % 4 = 2 + 1 => 3
  // 3 % 4 = 3 + 1 => 4
  // 4 % 4 = 0 + 1 => 1
  const upcomingVideoIndex = (currentIndex % totalVidoes) + 1;

  const handleMiniVdClick = () => {
    setHasClicked(true);

    setCurrentIndex(upcomingVideoIndex);
  };

  useEffect(() => {
    // Expect 3 video elements on the page to report readiness
    const expectedLoads = 3;
    if (loadedVidoes >= expectedLoads) {
      setIsLoading(false);
    }
  }, [loadedVidoes]);

  // Safety timeout so the loader cannot get stuck due to network/autoplay quirks
  useEffect(() => {
    if (!isLoading) return;
  // On iOS Safari, media events can be unreliable; use a shorter fallback
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const timeout = isIOS ? 5000 : 10000;
  const id = setTimeout(() => setIsLoading(false), timeout);
    return () => clearTimeout(id);
  }, [isLoading]);

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => {
            if (nextVideoRef.current) {
              nextVideoRef.current.play().catch(console.error);
            }
          },
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    // Set up scroll-linked animation for the video frame
    const isMobile = window.innerWidth < 768;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#video-frame",
        start: "top top",
        end: isMobile ? "+=100%" : "bottom top", // ensure pin releases before next section
        scrub: isMobile ? 1 : 1.5, // Less smoothing on mobile for better performance
        pin: true,
        anticipatePin: 1,
        pinSpacing: true,
        refreshPriority: isMobile ? 1 : 0, // Higher priority refresh on mobile
      },
    });

    // Initial state
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 10%",
    });

    // Smooth transition animation
    tl.fromTo(
      "#video-frame",
      {
        clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
        borderRadius: "0 0 40% 10%",
      },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        borderRadius: "0 0 0 0",
        ease: "power2.inOut",
        duration: 1,
      }
    );
  });

  const getVideoSrc = (index: number) => `videos/hero-${index}.mp4`;

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      <AdvancedLoader
        isLoading={isLoading}
        onComplete={() => setIsLoading(false)}
      />

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <div
              onClick={handleMiniVdClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
                preload="auto"
                playsInline
                onLoadedMetadata={handleVideoLoad}
                onCanPlayThrough={handleVideoLoad}
                onError={handleVideoLoad}
              />
            </div>
          </div>

          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            preload="auto"
            playsInline
            onLoadedMetadata={handleVideoLoad}
            onCanPlayThrough={handleVideoLoad}
            onError={handleVideoLoad}
          />

          <video
            src={getVideoSrc(
              currentIndex === totalVidoes - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            className="absolute left-0 top-0 size-full object-cover object-center"
            preload="auto"
            playsInline
            onLoadedMetadata={handleVideoLoad}
            onCanPlayThrough={handleVideoLoad}
            onError={handleVideoLoad}
          />
        </div>

        <h1
          className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75 gaming-text text-4xl sm:text-6xl md:text-7xl"
          onMouseEnter={(e) => {
            const target = e.currentTarget;
            gsap.to(target, {
              color: "#00ff00",
              textShadow: "0 0 10px rgba(0,255,0,0.5)",
              scale: 1.1,
              duration: 0.3,
              ease: "power2.out",
            });
            gsap.to(target, {
              skewX: "15deg",
              duration: 0.1,
              yoyo: true,
              repeat: 3,
              ease: "none",
            });
          }}
          onMouseLeave={(e) => {
            const target = e.currentTarget;
            gsap.to(target, {
              color: "#75a8ff",
              textShadow: "none",
              scale: 1,
              skewX: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          }}
        >
          G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-16 sm:mt-24 px-5 sm:px-10">
            <SplitTextAnimation
              animation="slideUp"
              className="special-font hero-heading text-blue-100 redefine-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
              trigger="load"
              onHoverStart={() => {
                const letters = document.querySelectorAll(
                  ".redefine-text .char"
                );
                letters.forEach((letter, i) => {
                  gsap.to(letter, {
                    y: -20,
                    color: "#ff3e00",
                    textShadow: "0 0 15px rgba(255,62,0,0.5)",
                    duration: 0.2,
                    delay: i * 0.03,
                    ease: "back.out",
                  });
                });
              }}
              onHoverEnd={() => {
                const letters = document.querySelectorAll(
                  ".redefine-text .char"
                );
                letters.forEach((letter, i) => {
                  gsap.to(letter, {
                    y: 0,
                    color: "#e6f0ff",
                    textShadow: "none",
                    duration: 0.2,
                    delay: (letters.length - i) * 0.02,
                    ease: "power2.inOut",
                  });
                });
              }}
            >
              redefine
            </SplitTextAnimation>

            <SplitTextAnimation
              animation="fadeIn"
              className="mb-5 max-w-64 font-robert-regular text-blue-100"
              delay={0.5}
            >
              Enter the Metagame Layer
            </SplitTextAnimation>

            <SplitTextAnimation
              animation="fadeIn"
              className="mb-5 max-w-64 font-robert-regular text-blue-100"
              delay={0.7}
            >
              Unleash the Play Economy
            </SplitTextAnimation>

            <MagneticButton>
              <Button
                id="watch-trailer"
                title="Watch Trailer"
                leftIcon={<TiLocationArrow />}
                rightIcon={null}
                containerClass="!bg-yellow-300 flex-center gap-1"
              />
            </MagneticButton>
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
        G<b>a</b>ming
      </h1>
    </div>
  );
};

export default Hero;
