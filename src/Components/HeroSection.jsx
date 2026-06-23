import { useRef } from "react";
import gsap from "gsap";
import { LuArrowRight } from "react-icons/lu";
import { useGSAP } from "@gsap/react";
import PaperProKit from '../assets/Images/testing kit.png'
import PaperProCard from '../assets/Images/final card.png'
import Dropper from '../assets/Images/dropper_new-removebg-preview.png'
import users from '../Data/trustedPeople'
import demo1 from '../assets/Images/demo1.jpg'

export default function Hero() {
  const textRef = useRef(null);
  const milkRef = useRef(null);
  const pureRef = useRef(null);
  const cursorRef = useRef(null);
  const cardRef = useRef(null);
  const dropperRef = useRef(null);
  const BoxRef = useRef(null);


  useGSAP(() => {
    const line1 = "ARE YOU DRINKING";
    const pure = "PURE "
    const milk = "MILK ??"
    const blink = gsap.to(cursorRef.current, {
      opacity: 0,
      repeat: -1,
      yoyo: true,
      duration: 0.6,
      ease: "none",
    });

    const tl = gsap.timeline();

    for (let i = 0; i <= line1.length; i++) {
  tl.call(() => {
    textRef.current.textContent = line1.slice(0, i);
  });
  tl.to({}, { duration: 0.05 });
}

for (let i = 0; i <= pure.length; i++) {
  tl.call(() => {
    pureRef.current.textContent = pure.slice(0, i);
  });
  tl.to({}, { duration: 0.05 });
}

for (let i = 0; i <= milk.length; i++) {
  tl.call(() => {
    milkRef.current.textContent = milk.slice(0, i);
  });
  tl.to({}, { duration: 0.05 });
}

  }, []);

  useGSAP(()=>{
    const t1 = gsap.timeline();

    t1.from(BoxRef.current,{
      x:250,
      opacity:0,
      duration:1.2,
      scale:1,
      ease:"power3.out"
    })
    .from(cardRef.current,{
      x:250,
      opacity:0,
      rotate:20,
      duration:1,
      ease:"power3.out"
    })
    .from(dropperRef.current,{
      x:350,
      opacity:0,
      rotate:-40,
      duration:1.2,
      ease:"power3.out"
    })
  },[])

  return (
    <section className="px-10 py-10 md:px-30 md:py-20 md:flex gap-8 bg-paperpro paperpro-noise overflow-hidden">
      <section className="flex-1 min-w-0">

        {/* heading */}
        <div>
          <h1
            className="
              font-heading
              text-[60px]
              leading-[0.9]
              whitespace-pre-line
              text-heading
            "
          >
            <span ref={textRef}></span>
            <br/>
            <span ref={pureRef} className="bg-linear-to-r from-emerald-500 via-green-600 to-emerald-400 bg-clip-text text-transparent" ></span>
            <span ref={milkRef} ></span>
            <span
              ref={cursorRef}
              className="
                inline-block
                ml-1
                align-baseline
              "
            >
              ▋
            </span>
          </h1>
        </div>
        {/* subHeading */}
        <div>
          <p className="font-body text-body md:py-6 text-lg text-neutral-600 leading-relaxed">
            Detect harmful milk adulterants in under 2 minutes<br/>
            with scientifically validated strip testing technology.
          </p>
        </div>
        {/* important button (watch demo, Buy Products) */}
        <div className="flex gap-6" >
          <div className="flex items-center gap-2 btn-primary px-6 py-3 rounded-2xl cursor-pointer ">
            <button>
              Explore Product
            </button>
            <LuArrowRight />
          </div>
          <button className="btn-primary px-6 py-3 rounded-2xl cursor-pointer ">
            Watch Demo
          </button>
        </div>
        {/* trust lines */}
        <div className="py-6">
          <p className="text-sm font-medium text-slate-600 mb-3 ">
            Trusted by 1000+ Families, Dairies & Laboratories
          </p>

          <div className="flex items-center gap-2">
            <div className="flex space-x-3">
              {users.map((user) =>(
                 <img 
                   src={demo1}
                   key={user.id}
                   alt="images"
                   className=" w-10 h-10 rounded-full border-2 border-white object-cover transition-all duration-300 hover:translate-y-1 hover:scale-105"
                  />
              ))}
            </div>
            <div className=" ml-4 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/40 shadow-sm text-sm font-semibold text-slate-700">
              +1k
            </div>
          </div>
        </div>
      </section>
      {/* left side Product showcase */}
      <section  className="md:px-5 flex-1 min-w-0 ">
        <div className="relative w-175 h-125">
          <img ref={BoxRef} src={PaperProKit} alt="paperproKit" className="absolute left-0 top-0 z-10 w-150 " />
          <img ref={cardRef} src={PaperProCard} alt="paperproCard" className="absolute right-39 top-45 z-30  w-72.5" />
          <img ref={dropperRef} src={Dropper} alt="paperproCard" className="absolute right-15 bottom-26 z-30 w-75" />
        </div>
      </section>
    </section>
  );
}