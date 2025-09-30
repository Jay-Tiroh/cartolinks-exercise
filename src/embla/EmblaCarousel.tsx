"use client";
import React, { useCallback, useEffect, useRef } from "react";
import {
  EmblaCarouselType,
  EmblaEventType,
  EmblaOptionsType,
} from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import { DotButton, useDotButton } from "./EmblaCarouselDotButton";

const TWEEN_FACTOR_BASE = 0.2;

type PropType = {
  slides: number[];
  options?: EmblaOptionsType;
};

function SlideVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video?.play();
        } else {
          video?.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="embla__slide__img embla__parallax__img object-cover"
      loop
      muted
      playsInline
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const tweenFactor = useRef(0);
  const tweenNodes = useRef<HTMLElement[]>([]);

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  const setTweenNodes = useCallback((emblaApi: EmblaCarouselType): void => {
    tweenNodes.current = emblaApi.slideNodes().map((slideNode) => {
      return slideNode.querySelector(".embla__parallax__layer") as HTMLElement;
    });
  }, []);

  const setTweenFactor = useCallback((emblaApi: EmblaCarouselType) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * emblaApi.scrollSnapList().length;
  }, []);

  const tweenParallax = useCallback(
    (emblaApi: EmblaCarouselType, eventName?: EmblaEventType) => {
      const engine = emblaApi.internalEngine();
      const scrollProgress = emblaApi.scrollProgress();
      const slidesInView = emblaApi.slidesInView();
      const isScrollEvent = eventName === "scroll";

      emblaApi.scrollSnapList().forEach((scrollSnap, snapIndex) => {
        let diffToTarget = scrollSnap - scrollProgress;
        const slidesInSnap = engine.slideRegistry[snapIndex];

        slidesInSnap.forEach((slideIndex) => {
          if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopItem) => {
              const target = loopItem.target();

              if (slideIndex === loopItem.index && target !== 0) {
                const sign = Math.sign(target);

                if (sign === -1) {
                  diffToTarget = scrollSnap - (1 + scrollProgress);
                }
                if (sign === 1) {
                  diffToTarget = scrollSnap + (1 - scrollProgress);
                }
              }
            });
          }

          const translate = diffToTarget * (-1 * tweenFactor.current) * 100;
          const tweenNode = tweenNodes.current[slideIndex];
          tweenNode.style.transform = `translateX(${translate}%)`;
        });
      });
    },
    []
  );

  const images = [
    { src: "/assets/images/wan.webp" },
    { src: "/assets/images/krea-flux-vid.mp4", video: true },
  ];

  const overlayText = [
    {
      badge: "New Image Model",
      description:
        "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
      name: "WAN 2.2 Image generation",
      shortname: "WAN 2.2",
      cta: "Try",
    },
    {
      badge: "Open-Source Release",
      description:
        "We're making the weights to our FLUX.1 Krea model open-source. Download and run our model weights, read the technical report, or generate with it in Krea Image.",
      name: "FLUX.1 Krea",
      shortname: "FLUX.1",
      cta: "Explore",
    },
    {
      badge: "Coming Soon",
      description: "More exciting features and models will appear here soon.",
      name: "Placeholder Model",
      shortname: "Demo",
      cta: "Learn",
    },
  ];

  useEffect(() => {
    if (!emblaApi) return;

    setTweenNodes(emblaApi);
    setTweenFactor(emblaApi);
    tweenParallax(emblaApi);

    emblaApi
      .on("reInit", setTweenNodes)
      .on("reInit", setTweenFactor)
      .on("reInit", tweenParallax)
      .on("scroll", tweenParallax)
      .on("slideFocus", tweenParallax);
  }, [emblaApi, tweenParallax, setTweenNodes, setTweenFactor]);

  return (
    <div className="embla w-full ">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__parallax">
                <div className="embla__parallax__layer relative">
                  <div
                    className={`overlay absolute top-0 left-0 w-full h-full flex flex-col justify-between p-6 gap-4 z-10 bg-gradient-to-t ${
                      images[index]?.video
                        ? "from-black/70 to-60%"
                        : "from-black/70 to-45%"
                    } dark:from-drk-bg-light/70 to-[rgba(0,0,0,0)] text-white`}
                  >
                    <div className="badge md:text-medium sm:text-small text-large">
                      {overlayText[index]
                        ? overlayText[index]?.badge
                        : overlayText[2]?.badge}
                    </div>
                    <div className="flex justify-between items-center w-full gap-2">
                      <div className="description text-large">
                        <h2 className="text-xlarge uppercase font-semibold mb-2">
                          {overlayText[index]
                            ? overlayText[index]?.name
                            : overlayText[2]?.name}
                        </h2>
                        <p className="text-medium md:text-large sm:block hidden">
                          {overlayText[index]
                            ? overlayText[index]?.description
                            : overlayText[2]?.description}
                        </p>
                      </div>
                      <div className="cta bg-bg-light p-3 rounded-full px-5 text-nowrap text-text md:text-large text-medium font-medium cursor-pointer hover:scale-105 active:scale-95 transition-all duration-150 ease-in-out">
                        {overlayText[index]
                          ? overlayText[index]?.cta +
                            " " +
                            overlayText[index]?.shortname
                          : overlayText[2]?.cta +
                            " " +
                            overlayText[2]?.shortname}
                      </div>
                    </div>
                  </div>

                  {images[index]?.video ? (
                    <SlideVideo src={images[index].src} />
                  ) : (
                    <img
                      className="embla__slide__img embla__parallax__img"
                      src={
                        images[index]
                          ? images[index].src
                          : `https://picsum.photos/600/350?v=${index}`
                      }
                      alt="Your alt text"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={"!mx-1 embla__dot".concat(
                index === selectedIndex ? " embla__dot--selected" : ""
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmblaCarousel;
