"use client";

import { useRef, useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Factory,
  Verified,
  Truck,
} from "lucide-react";

const slides = [
  {
    title: "Get Your Brand on Every Box.",
    description:
      "Custom printed BOPP tapes starting from just 1 box MOQ. Elevate your brand identity with every shipment.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmBCq_MHaAownqzZWxEujYv-Wx8rojNtrW7eTnPrZzV2zVmjDel_KWGsBhgknwcm2CrL8mcaxbxL_4kI4mB_6U95269__579wPj7l1OH-JEGleqXDcn7Ch1e49KKOqNhWyjlfKPQwb7BxzSEKtTszDL41oWtLmaf77sbpnG-E9BtP1hUomGsFFg3GuIJWe6_w-rOobhjZLyGwqzyYIKs9cVcOC2DxT6Fi5X05h5l-YILcX2kKAkUPwC2XT6Vkr62nBkQXOmkQDIw",
    button: "Customize Your Tape",
    icon: <ArrowRight className="w-5 h-5" />,
  },
  {
    title: "FREE DELIVERY ACROSS INDIA",
    description:
      "On minimum MOQ of just 1 box. We ensure your logistics supply chain never stops, no matter where you are.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTqkSizD1QKGOfHlwz6pKsGIPPziBV3mj_n5sNvu5epEY-PLLyilLC42-cmYJ5qljnbS8bfT_0vJu9Pbb6P2kRACPG6OirEkkEVVh0cOKkoH4WnwHt7QV4l_0-nkbUW6rtHENdmiFi3cjVy_rEUa_XBV2vKDW4-RmdpDLJo-ER7Qtcj3iiESciaYpER9Jrc3ZnjGphtJcOXoinore-DzCSHq7M0MhANzDOBFr_L_MWFETKKkes7Bv2FfVlrAJMAFePZdlM5tM3RQ",
    button: "View Shipping Policy",
    icon: <Truck className="w-5 h-5" />,
  },
  {
    title: "We Don't Sell Everything. We Perfect One Thing.",
    description:
      "100% focus on industrial adhesive tapes and printed packaging solutions. Engineering reliability into every roll.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsn_buiSd7KWl8MAniJwfF7U8H8X0Uoy9jjj9ekgQ4JTrBP9btHewZ2E9I_RwAimRM7AA_mGeq9sZNQsY_D5YoOX3n1wiHIG42DTKnniTeXkfZxWqQ8JxP6HDqhXI-jtBQI4yb-iPEfPaRlH3aAr7kzItFA6nv7_T37SBsTcdOf01OxpBF1KxH0o4xOqrum_BBDinD8QeSeUhfn0LXDM_9BOXYxa35BJPUazrKCFJ25y-Ljzu5J3JZI0MHBTd_CdOmTN9d0Cpeg",
    button: "Our Quality Standards",
    icon: <Verified className="w-5 h-5" />,
  },
  {
    title: "Built for Growing Brands.",
    description:
      "Perfect for Meesho sellers, D2C brands, Amazon sellers, retailers, and warehouses looking for professional finishes.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACbqei5ZyUPTirVvSrM7vPpiaG8ElrDaoiCZYQMxLFIxEcejMqnXspt__ZADjlyBEVj3P4kYdahGSiz8U2y-cVyZpm7YiA7Df36BpPKlMHTU9rteDIN_rcJT_0CF1eJJbwJ4MGGwqCQH3KLk3Iyntbhdd_EWoCaGbmlllP-gKry9dnsKaVF_gFARQO003ePDtJjSA5PI8MizSnuYD5cL0JssuGWcm-DmZOBWOMP4PWh-17XQbBwx0wuWg6I8d_soz_A_72VpSNWQ",
    tags: ["Meesho Approved", "Amazon Sellers", "D2C Experts"],
  },
  {
    title: "Manufactured in Hyderabad. Delivered Across India.",
    description:
      "Factory-direct pricing. Fast turnaround. Consistent quality that industrial giants trust daily.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALi4YtK-L6sYlAm2GnDnwDVUXcjiOXl0KDJ9ecVx2-HpiBo4qYWRwLyAc3oowpFdlyw1Crr88j8BYq1c1u5TnJNH4FsYD9ZHTizMB08AxO0F7bjvtZXTI0-P8MpJHJ38FrszC50CbwfPb3erL1LIXovSaJV9gG9bj80pzbg_vbzSYpRN217_IcSYKjzBdMQ1Ktf97o2FHl2P41d3ZW1MHmDUavM7ymDSgI6DDQH3gu0B9swCS5FZWYmPvFzoEbCcfatQwhDQgB7A",
    button: "Visit Our Facility",
    icon: <Factory className="w-5 h-5" />,
  },
];

export default function HeroCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(index);
        },
        { root: carouselRef.current, threshold: 0.5 },
      );
      observer.observe(slide);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scroll = (direction: "left" | "right") => {
    const nextIndex =
      direction === "right"
        ? (activeIndex + 1) % slides.length // wraps last → first
        : (activeIndex - 1 + slides.length) % slides.length; // wraps first → last
    scrollToSlide(nextIndex);
  };

  const scrollToSlide = (index: number) => {
    slideRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden group">
      <div
        ref={carouselRef}
        className="flex overflow-x-auto snap-x snap-mandatory h-full scroll-smooth hide-scrollbar"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className="flex-none w-full h-full snap-start relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-20 h-full max-w-container-max mx-auto px-gutter-desktop flex flex-col justify-center text-on-primary">
              <div className="max-w-2xl">
                <h1 className="font-display-lg text-display-lg mb-4 text-secondary-fixed">
                  {slide.title}
                </h1>
                <p className="font-body-lg text-body-lg mb-8 text-surface-container">
                  {slide.description}
                </p>
                {slide.button && (
                  <button className="bg-secondary-container text-on-surface px-8 py-4 rounded font-label-bold text-label-bold flex items-center gap-2 hover:bg-secondary-fixed-dim transition-all shadow-md active:scale-95">
                    {slide.button}
                    {slide.icon}
                  </button>
                )}
                {slide.tags && (
                  <div className="flex flex-wrap gap-4">
                    {slide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1 bg-primary-container text-on-primary text-label-bold font-label-bold rounded border border-outline"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators — clickable, track active slide */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToSlide(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-12 bg-secondary-container"
                : "w-6 bg-surface-container/40 hover:bg-surface-container/70"
            }`}
          />
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-surface/10 hover:bg-surface/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-surface/10 hover:bg-surface/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
}
