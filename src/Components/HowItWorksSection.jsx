import { useRef,useState} from "react"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import collectMilk from '../assets/Videos/final collect milk video.mp4'
import steps from '../Data/Steps'

gsap.registerPlugin(ScrollTrigger);
export default function HowItWorksSection(){
   const videoRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);

  useGSAP(() => {
    const video = videoRef.current;

    if (!video) return;

    video.onloadedmetadata = () => {
      gsap.to(video, {
        currentTime: video.duration,
        ease: "none",
        scrollTrigger: {
          trigger: ".how-it-works",
          start: "top top",
          end: "+=4000",
          scrub: true,
          pin: true,
        },
      });
    };

    ScrollTrigger.create({
      trigger: ".how-it-works",
      start: "top top",
      end: "+=4000",

      onUpdate: (self) => {
        const progress = self.progress;

        if (progress < 0.25) {
          setCurrentStep(0);
        } else if (progress < 0.5) {
          setCurrentStep(1);
        } else if (progress < 0.75) {
          setCurrentStep(2);
        } else {
          setCurrentStep(3);
        }
      },
    });
  }, []);
    return(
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
                    <div className="relative w-full max-w-md overflow-hidden rounded-[32px]  border border-white/50 bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(37,184,231,0.08)]">
                      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-sky-400 via-cyan-400 to-green-400" />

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
    )
}