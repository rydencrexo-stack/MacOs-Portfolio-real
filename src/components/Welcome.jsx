import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

const setupTextHover = (container, type) => {
  if (!container) return () => {};

  const letters = container.querySelectorAll("span");
  const { min, max } = FONT_WEIGHTS[type];

  const setters = Array.from(letters).map((letter) => ({
    letter,
    setter: gsap.quickSetter(letter, "fontVariationSettings", "string"),
  }));

  const handleMouseMove = (e) => {
    const { left, width } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;

    setters.forEach(({ letter, setter }) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      const letterCenterX = l + w / 2;
      const distance = Math.abs(mouseX - letterCenterX);
      const radius = width / 2;
      const intensity = Math.max(0, 1 - distance / radius);

      setter(`'wght' ${Math.round(min + (max - min) * intensity)}`);
    });
  };
  const handleMouseLeave = () =>
    letters.forEach((letter) => animateLetter(letter, base, 0.3));

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseLeave", handleMouseLeave);

  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseLeave", handleMouseLeave);
  };
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
    const titleCleanup = setupTextHover(titleRef.current, "title");
    const subtitleCleanup = setupTextHover(subtitleRef.current, "subtitle");

    return () => {
      subtitleCleanup();
      titleCleanup();
    };
  }, []);

  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText(
          "Hey, I'm Atharva A. Deshmukh!! Welcome to my",
          "text-3xl font-georama",
          100,
        )}{" "}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("portfolio", "text-9xl italic font-georama")}
      </h1>

      <div className="small-screen">
        <p>This Portfolio is designed for desktop/tablet screens only.</p>
      </div>
    </section>
  );
};

export default Welcome;

// 52:00 on youtube to again add it to the main branch as i have added the code to a branch.
