import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import collectMilk from "../assets/Videos/final collect milk video scroll.mp4";
import steps from "../Data/Steps";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorksSection() {
  const videoRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);

  useGSAP(() => {
    const video = videoRef.current;

    if (!video) return;

    let currentDisplayedStep = 0;

    const initAnimation = () => {
      const videoTween = gsap.to(video, {
        currentTime: video.duration,
        paused: true,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: ".how-it-works",
        start: "top top",
        end: "+=10000",
        pin: true,
        scrub: 1.5,

        onUpdate: (self) => {
          // Drive video progress
          videoTween.progress(self.progress);

          // Calculate current step
          const step = Math.min(
            Math.floor(self.progress * steps.length),
            steps.length - 1
          );

          // Update React only when step changes
          if (step !== currentDisplayedStep) {
            currentDisplayedStep = step;

            gsap.fromTo(
              ".step-content",
              {
                opacity: 0,
                y: 20,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
              }
            );

            setCurrentStep(step);
          }
        },
      });
    };

    if (video.readyState >= 1) {
      initAnimation();
    } else {
      video.addEventListener("loadedmetadata", initAnimation);
    }

    return () => {
      video.removeEventListener("loadedmetadata", initAnimation);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
  return (
    <section className="how-it-works relative min-h-[400vh] bg-paperpro">
      <div className="sticky top-0 h-screen flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 px-6 lg:px-16">
        <div className="w-full lg:w-[60%]  flex justify-center items-center">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className="w-full max-w-225 rounded-3xl lg:rounded-4xl object-cover"
          >
            <source src={collectMilk} type="video/mp4" />
          </video>
        </div>

        <div className="w-full lg:w-[40%] flex justify-center">
          <div className="relative w-full max-w-md overflow-hidden rounded-4xl  border border-white/50 bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(37,184,231,0.08)]">
            <div className="absolute top-0 left-0 h-1 w-full bg-linear-to-r from-sky-400 via-cyan-400 to-green-400" />

            <div className="p-8 lg:p-10">
              <p className="text-xs font-semibold tracking-[0.35em] text-sky-500">
                STEP {steps[currentStep].number}
              </p>

              <h3 className="mt-4 text-3xl lg:text-4xl font-bold text-gray-900">
                {steps[currentStep].title}
              </h3>

              <p className="mt-5 text-gray-600 leading-relaxed text-base lg:text-lg">
                {steps[currentStep].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
