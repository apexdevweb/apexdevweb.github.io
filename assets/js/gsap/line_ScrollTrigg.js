window.addEventListener("DOMContentLoaded", () => {
  const PRIMA_CONTAINER = document.querySelector(".sect-prima");
  const SKILLS_TITLE = document.querySelector(".skills-title");
  const SKILLS_EL = document.querySelectorAll(".skills-container__el");
  const infoLetters = document.querySelector(".info-txt");
  const wrapper = document.querySelector(".line-container");
  const svg = wrapper.querySelector("svg");
  const paths = gsap.utils.toArray(svg.querySelectorAll(".pcb-trace"));
  const mainTrace = svg.querySelector("#pcb-trace-120");
  const smallTraces = paths.filter((p) => p !== mainTrace);
  const SCRAMBLE_SYMBOLE = "!@#$%^&*()-_=+<>?/[]{}";

  const SK_EL_POSITIONS = {
    mobile: [
      { top: 8, left: 8 },
      { top: 2, left: 40 },
      { top: 12, left: 45 },
      { top: 25, left: 60 },
      { top: 40, left: 8 },
      { top: 37, left: 65 },
      { top: 50, left: 30 },
      { top: 26, left: 3 },
    ],
    desktop: [
      { top: 8, left: 20 },
      { top: 5, left: 48 },
      { top: 12, left: 70 },
      { top: 40, left: 78 },
      { top: 50, left: 5 },
      { top: 68, left: 5 },
      { top: 80, left: 65 },
      { top: 28, left: 8 },
    ],
  };
  function buildSkillsTimeline(positions) {
    const tl_sk = gsap.timeline({
      scrollTrigger: {
        trigger: ".sect-prima",
        start: "top top",
        end: "+=500",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 3,
      },
    });

    SKILLS_EL.forEach((sk_el, index) => {
      const pos = positions[index];
      if (!pos) return;
      // 1. apparition et dispersion
      tl_sk.fromTo(
        sk_el,
        { top: "50%", left: "50%", xPercent: -50, yPercent: -50, opacity: 0 },
        {
          top: `${pos.top}%`,
          left: `${pos.left}%`,
          xPercent: 0,
          yPercent: 0,
          opacity: 1,
          ease: "expo.inOut",
          duration: 1,
        },
        0
      );
      // 2. brouillage du texte
      tl_sk.to(
        sk_el,
        {
          scrambleText: {
            text: "{original}",
            chars: SCRAMBLE_SYMBOLE,
            revealDelay: 0.5,
            speed: 0.4,
          },
          duration: 1,
        },
        0
      );
    });
    return tl_sk;
  }
  const mm = gsap.matchMedia();
  mm.add("(max-width: 600px)", () => {
    buildSkillsTimeline(SK_EL_POSITIONS.mobile);
  });
  mm.add("(min-width: 601px)", () => {
    buildSkillsTimeline(SK_EL_POSITIONS.desktop);
  });

  //====================================================================================//
  //====================================================================================//
  //====================================================================================//
  //SPLIT DE TEXT
  let splitInfo = new SplitText(infoLetters, {
    type: "chars, words, lines",
  });
  gsap.from(splitInfo.words, {
    delay: 3.5,
    filter: "blur(25px)",
    y: 15,
    transformOrigin: "bottom bottom",
    scaleY: 0,
    duration: 0.6,
    opacity: 0,
    stagger: 0.01,
  });
  const splitSkills = new SplitText(SKILLS_TITLE, {
    type: "chars, words, lines",
  });

  gsap.from(splitSkills.chars, {
    delay: 3.5,
    filter: "blur(25px)",
    x: 15,
    transformOrigin: "right",
    scaleX: 0,
    duration: 0.6,
    stagger: 0.01,
    onComplete: () => {
      gsap.to(splitSkills.chars, {
        filter: "blur(25px)",
        y: 15,
        transformOrigin: "bottom",
        scaleY: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.01,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: PRIMA_CONTAINER,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
        },
      });
    },
  });
  //SPLIT DE TEXT FIN
  // 1. État initial : contour seul, tracé "caché"
  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.setAttribute("vector-effect", "non-scaling-stroke");
    gsap.set(path, {
      fill: "rgba(255,255,255,0)",
      stroke: "#ffffff",
      strokeWidth: 1.2,
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });

  // 2. Timeline au chargement (sans ScrollTrigger)
  const tlDrawing = gsap.timeline({
    delay: 5.3, // Optionnel : léger délai pour laisser la page s'afficher proprement
  });

  // Grand tracé en premier
  tlDrawing.to(mainTrace, {
    strokeDashoffset: 0,
    ease: "power2.inOut",
    duration: 1.2,
  });

  // Petits tracés en cascade
  tlDrawing.to(
    smallTraces,
    {
      strokeDashoffset: 0,
      ease: "expo.inOut",
      duration: 0.2,
      stagger: { each: 0.03, from: "start" },
    },
    "-=1.5"
  );

  // 3. Remplissage final
  tlDrawing.to(
    paths,
    {
      fill: "rgba(255,255,255,1)",
      stroke: "rgba(255,255,255,0)",
      duration: 1,
      ease: "expo.inOut",
    },
    ">-0.2"
  );
  //text skills
});
