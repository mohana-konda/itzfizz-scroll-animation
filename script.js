gsap.registerPlugin(ScrollTrigger);

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=1200",
    scrub: true,
    pin: true
  }
});

// Image starts from right side
tl.from(".main-image", {
  x: 400,
  opacity: 0,
  duration: 2
});

// Heading reveal
tl.from(".headline", {
  opacity: 0,
  y: 80,
  duration: 1
}, 0.3);

// Stats reveal
tl.from(".stat", {
  opacity: 0,
  y: 50,
  stagger: 0.3
}, 0.6);