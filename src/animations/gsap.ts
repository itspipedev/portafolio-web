import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- HERO ANIMATIONS ---
export const animateHero = () => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    // Initial State Set
    gsap.set(".reveal-text", { y: "110%", skewY: 7 });
    gsap.set(".hero-fade", { y: 40, opacity: 0 });


    // Timeline
    // Timeline
    const heroImg = document.querySelector(".hero-img-mask");
    
    let startX = 0;
    let startY = 0;
    
    if (heroImg) {
        // Clear previous transforms to get accurate layout position
        gsap.set(heroImg, { clearProps: "all" });
        
        const rect = heroImg.getBoundingClientRect();
        
        // FIX: Use clientWidth to exclude scrollbar width for perfect alignment
        const centerX = document.documentElement.clientWidth / 2;
        const centerY = document.documentElement.clientHeight / 2;
        
        // Calculate distance from screen center to element center
        startX = centerX - (rect.left + rect.width / 2);
        startY = centerY - (rect.top + rect.height / 2);
    }

    // STAGE 1: Appear & Zoom at Center (Matching Sharingan)
    tl.fromTo(".hero-img-mask", 
        {
            x: startX,
            y: startY,
            scale: 0.5,
            opacity: 0,
            rotation: -15, 
        },
        {
            x: startX, // Stay at center
            y: startY,
            scale: 1.15, // Match Sharingan size (approx 500px)
            opacity: 1,
            rotation: 0,
            duration: 1.5,
            ease: "back.out(1.2)" 
        }
    )
    // STAGE 2: Fly to Layout Position
    .to(".hero-img-mask", {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: "power4.inOut" // Smooth, epic travel
    })
    .to(".reveal-text", {
        y: "0%",
        skewY: 0,
        duration: 1.2, // Faster text reveal
        stagger: 0.1,
        ease: "power3.out"
    }, "-=1.0") // Text starts appearing as image lands
    .to(".hero-fade", {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.8");

    // Parallax & Mouse Drift
    const heroSection = document.querySelector("#hero");
    if (heroSection) {
        gsap.to(".hero-parallax", {
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.5
            },
            y: (i, target) => -target.dataset.speed * 200 || -100,
            ease: "none"
        });

        // Magnetic Mouse Effect (Singleton Pattern to prevent duplicate listeners)
        if (!(window as any).mouseParallaxInitialized) {
            (window as any).mouseParallaxInitialized = true; // Attach to window to persist across hot reloads/nav
            
            document.addEventListener("mousemove", (e) => {
                const { clientX, clientY } = e;
                const x = (clientX / window.innerWidth - 0.5) * 30;
                const y = (clientY / window.innerHeight - 0.5) * 30;
    
                gsap.to(".hero-drift", {
                    x: x,
                    y: y,
                    duration: 2.5,
                    ease: "power2.out"
                });
                
                // Subtle tilt for image
                const imgContainer = document.querySelector('.hero-img-mask');
                if (imgContainer) {
                     gsap.to(imgContainer, {
                        rotationY: x * 0.2,
                        rotationX: -y * 0.2,
                        duration: 2,
                        ease: "power2.out",
                        transformPerspective: 1000
                    });
                }
            });
        }
    }
};

// --- SECTION TITLE REVEAL with Stagger ---
export const animateSectionTitle = (trigger: string) => {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: trigger,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    tl.fromTo(`${trigger} .section-title`, 
        { y: 80, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }
    );
};

// --- ADVANCED FADE IN GRID ---
export const animateStaggerGrid = (selector: string, trigger?: string) => {
    const trig = trigger || selector;
    
    ScrollTrigger.batch(selector, {
        start: "top 85%",
        onEnter: (batch) => {
            gsap.fromTo(batch, 
                { y: 60, opacity: 0, scale: 0.9 }, 
                { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.8, ease: "back.out(1.2)" }
            );
        },
        onLeaveBack: (batch) => {
            gsap.to(batch, { opacity: 0, y: 60, duration: 0.5 });
        }
    });
};

// --- PROJECTS 3D REVEAL ---
export const animateProjects = () => {
    const projects = document.querySelectorAll('.project-card');
    
    projects.forEach((card, i) => {
        const direction = i % 2 === 0 ? -50 : 50;
        
        gsap.fromTo(card, 
            { y: 100, opacity: 0, rotationX: 10 },
            {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1.2,
                ease: "power3.out"
            }
        );
    });
};

// --- TIMELINE DRAW & ITEMS ---
export const animateTimeline = () => {
    // Line draw
    gsap.fromTo(".timeline-line", 
        { height: "0%" },
        {
            scrollTrigger: {
                trigger: "#education",
                start: "top 60%",
                end: "bottom 90%",
                scrub: 1.5
            },
            height: "100%",
            ease: "none"
        }
    );

    // Items
    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item, i) => {
        gsap.fromTo(item,
            { x: i % 2 === 0 ? -30 : 30, opacity: 0, scale: 0.95 },
            {
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%"
                },
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.5)"
            }
        );
    });
};

// --- GENERIC FADE IN ---
export const animateFadeInUp = (selector: string, trigger?: string, stagger = 0.1) => {
    const trig = trigger || selector;
    gsap.fromTo(selector, 
        { y: 60, opacity: 0 },
        {
            scrollTrigger: {
                trigger: trig,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: stagger,
            ease: "power3.out"
        }
    );
};

// --- GTA VI STYLE REVEAL (Clip Path) ---
export const animateGtaReveal = (selector: string) => {
    gsap.fromTo(selector,
        { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", scale: 1.1 },
        {
            scrollTrigger: {
                trigger: selector,
                start: "top 80%",
                end: "top 20%",
                scrub: 1,
            },
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            scale: 1,
            ease: "power2.inOut"
        }
    );
};

// --- MARQUEE / BOUNCING TEXT (Horizontal Scroll) ---
export const animateMarquee = (selector: string, duration = 10, reverse = false) => {
    const target = document.querySelector(selector);
    if (!target) return;
    
    // Duplicate content for seamless loop
    const clone = target.innerHTML;
    target.innerHTML += clone;
    
    gsap.to(selector, {
        x: reverse ? "0%" : "-50%",
        startAt: { x: reverse ? "-50%" : "0%" },
        duration: duration,
        ease: "none",
        repeat: -1
    });
};

// --- DEEP PARALLAX ---
export const animateDeepParallax = (selector: string, speed = 100) => {
    gsap.to(selector, {
        y: (i, target) => -speed,
        ease: "none",
        scrollTrigger: {
            trigger: selector,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
};
