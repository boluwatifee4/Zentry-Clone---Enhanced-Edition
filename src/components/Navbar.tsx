// import clsx from "clsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import MagneticButton from "./MagneticButton";

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const Navbar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisbile, setIsNavVisbile] = useState(true);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const audioElementRef = useRef<HTMLAudioElement>(null);
  const morphBgRef = useRef<HTMLDivElement>(null);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisbile(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      //scrolling down, hide navbar
      setIsNavVisbile(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      //scrolling up, show navbar
      setIsNavVisbile(true);
      navContainerRef.current?.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  // Enhanced GSAP animations with initial load
  useGSAP(() => {
    const tl = gsap.timeline();

    // Initial animation
    tl.fromTo(
      navContainerRef.current,
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
      }
    );

    // Animate nav items
    tl.fromTo(
      ".nav-item",
      {
        y: -20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.5"
    );
  }, []);

  // Navigation visibility animation
  useGSAP(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisbile ? 0 : -100,
      opacity: isNavVisbile ? 1 : 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }, [isNavVisbile]);

  // Morphing background on scroll
  useGSAP(() => {
    const scrollProgress = Math.min(currentScrollY / 100, 1);

    if (morphBgRef.current) {
      gsap.to(morphBgRef.current, {
        opacity: scrollProgress * 0.8,
        backdropFilter: `blur(${scrollProgress * 10}px)`,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    gsap.to(".nav-item", {
      scale: 1 - scrollProgress * 0.02,
      duration: 0.3,
      ease: "power2.out",
    });
  }, [currentScrollY]);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current?.play();
    } else {
      audioElementRef.current?.pause();
    }
  }, [isAudioPlaying]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border border-[#dfdff233] transition-all duration-700 sm:inset-x-6"
    >
      <div
        ref={morphBgRef}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg opacity-0"
        style={{ backdropFilter: "blur(0px)" }}
      />

      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <img src="/img/logo.png" alt="Logo" className="w-10 nav-item" />

            <MagneticButton>
              <Button
                id="product-button"
                title="Products"
                rightIcon={<TiLocationArrow />}
                leftIcon={null}
                containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1 nav-item"
              />
            </MagneticButton>
          </div>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item) => (
                <MagneticButton key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="nav-hover-btn nav-item"
                  >
                    {item}
                  </a>
                </MagneticButton>
              ))}
            </div>

            <MagneticButton>
              <button
                className="ml-10 flex items-center space-x-0.5 nav-item"
                onClick={toggleAudioIndicator}
              >
                <audio
                  ref={audioElementRef}
                  className="hidden"
                  src="/audio/loop.mp3"
                  loop
                />
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={`indicator-line ${
                      isIndicatorActive ? "active" : ""
                    }`}
                    style={{ animationDelay: `${bar * 0.1}s` }} //muliple first bar by 0.1s and second bar by 0.2s and so on
                  />
                ))}
              </button>
            </MagneticButton>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
