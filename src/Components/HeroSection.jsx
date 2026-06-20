import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const textRef = useRef(null);
  const cursorRef = useRef(null);

  useGSAP(() => {
    const line1 = "ARE YOU DRINKING";
    const line2 = "PURE MILK ??";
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

      tl.to({}, {
        duration: gsap.utils.random(0.04, 0.08),
      });
    }

    tl.to({}, {
      duration: 0.35,
    });

    for (let i = 0; i <= line2.length; i++) {
      tl.call(() => {
        textRef.current.textContent =
          `${line1}\n${line2.slice(0, i)}`;
      });

      tl.to({}, {
        duration: gsap.utils.random(0.04, 0.08),
      });
    }

    tl.to({}, {
      duration: 0.5,
    });

    tl.call(() => {
      blink.kill();
    });

    tl.set(cursorRef.current, {
      opacity: 0,
    });

  }, []);

  return (
    <section className="md:px-30 md:py-20 bg-paperpro">
      <div>
        <h1
          className="
            font-heading
            text-[60px]
            leading-[0.9]
            whitespace-pre-line
            text-primary
          "
        >
          <span ref={textRef}></span>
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
      <div>
        <p className="font-body md:py-6 text-[15px]">
          Detect milk adulteration in Seconds.
        </p>
      </div>
    </section>
  );
}