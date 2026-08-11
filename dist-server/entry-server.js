import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { useTheme } from "next-themes";
import { Toaster as Toaster$1 } from "sonner";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { clsx } from "clsx";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { AlertCircle, Home as Home$1, AlertTriangle, RotateCcw, Phone, MapPin, Building2, Plane, Shield, Smile, Sparkles, Clock, Star, ChevronLeft, ChevronRight, SprayCan, Search, Trash2, LayoutGrid, KeyRound, Hammer, Boxes, MessageCircle, Loader2, Send, ArrowRight, Cookie, Menu, X } from "lucide-react";
import { useLocation, Link, Router, Switch, Route } from "wouter";
import { Component, createContext, useState, useEffect } from "react";
import { useReducedMotion, motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
const Toaster = ({ ...props }) => {
  const { theme = "system" } = useTheme();
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      theme,
      className: "toaster group",
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)"
      },
      ...props
    }
  );
};
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    TooltipPrimitive.Provider,
    {
      "data-slot": "tooltip-provider",
      delayDuration,
      ...props
    }
  );
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-transparent shadow-xs hover:bg-accent dark:bg-transparent dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function NotFound() {
  const [, setLocation] = useLocation();
  const handleGoHome = () => {
    setLocation("/");
  };
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100", children: /* @__PURE__ */ jsx(Card, { className: "w-full max-w-lg mx-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxs(CardContent, { className: "pt-8 pb-8 text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-red-100 rounded-full animate-pulse" }),
      /* @__PURE__ */ jsx(AlertCircle, { className: "relative h-16 w-16 text-red-500" })
    ] }) }),
    /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold text-slate-900 mb-2", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold text-slate-700 mb-4", children: "Page Not Found" }),
    /* @__PURE__ */ jsxs("p", { className: "text-slate-600 mb-8 leading-relaxed", children: [
      "Sorry, the page you are looking for doesn't exist.",
      /* @__PURE__ */ jsx("br", {}),
      "It may have been moved or deleted."
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        id: "not-found-button-group",
        className: "flex flex-col sm:flex-row gap-3 justify-center",
        children: /* @__PURE__ */ jsxs(
          Button,
          {
            onClick: handleGoHome,
            className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg",
            children: [
              /* @__PURE__ */ jsx(Home$1, { className: "w-4 h-4 mr-2" }),
              "Go Home"
            ]
          }
        )
      }
    )
  ] }) }) });
}
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center min-h-screen p-8 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center w-full max-w-2xl p-8", children: [
        /* @__PURE__ */ jsx(
          AlertTriangle,
          {
            size: 48,
            className: "text-destructive mb-6 flex-shrink-0"
          }
        ),
        /* @__PURE__ */ jsx("h2", { className: "text-xl mb-4", children: "An unexpected error occurred." }),
        /* @__PURE__ */ jsx("div", { className: "p-4 w-full rounded bg-muted overflow-auto mb-6", children: /* @__PURE__ */ jsx("pre", { className: "text-sm text-muted-foreground whitespace-break-spaces", children: this.state.error?.stack }) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => window.location.reload(),
            className: cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg",
              "bg-primary text-primary-foreground",
              "hover:opacity-90 cursor-pointer"
            ),
            children: [
              /* @__PURE__ */ jsx(RotateCcw, { size: 16 }),
              "Reload Page"
            ]
          }
        )
      ] }) });
    }
    return this.props.children;
  }
}
const ThemeContext = createContext(void 0);
function ThemeProvider({
  children,
  defaultTheme = "light",
  switchable = false
}) {
  const [theme, setTheme] = useState(() => {
    if (switchable) {
      const stored = localStorage.getItem("theme");
      return stored || defaultTheme;
    }
    return defaultTheme;
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    if (switchable) {
      localStorage.setItem("theme", theme);
    }
  }, [theme, switchable]);
  const toggleTheme = switchable ? () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  } : void 0;
  return /* @__PURE__ */ jsx(ThemeContext.Provider, { value: { theme, toggleTheme, switchable }, children });
}
function FloatingBubbles() {
  const [bubbles, setBubbles] = useState([]);
  useEffect(() => {
    const generated = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      size: Math.random() * 50 + 30,
      // 30-80px
      left: Math.random() * 90 + 5,
      // 5-95% horizontal
      top: Math.random() * 90 + 5,
      // 5-95% vertical - spread throughout viewport
      duration: Math.random() * 12 + 18,
      // 18-30s gentle oscillation
      delay: -(Math.random() * 20)
      // negative delay = start mid-animation immediately
    }));
    setBubbles(generated);
  }, []);
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 pointer-events-none overflow-hidden z-[1]", "aria-hidden": "true", children: bubbles.map((bubble) => /* @__PURE__ */ jsx(
    "div",
    {
      className: "bubble",
      style: {
        width: `${bubble.size}px`,
        height: `${bubble.size}px`,
        left: `${bubble.left}%`,
        top: `${bubble.top}%`,
        animationDuration: `${bubble.duration}s`,
        animationDelay: `${bubble.delay}s`
      }
    },
    bubble.id
  )) });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { style: { backgroundColor: "#43566b" }, className: "text-white/80", children: [
    /* @__PURE__ */ jsxs("div", { className: "container py-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-12", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "/manus-storage/logo_7fd8cea4.png",
              alt: "Polished Maids",
              className: "h-24 w-auto mb-6 brightness-0 invert"
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "text-white/60 text-sm leading-relaxed max-w-xs", children: "Licensed, insured, and committed to excellence. Your go-to for a pristine, polished finish every time." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-white font-sans text-sm font-semibold tracking-[0.1em] uppercase mb-6", children: "Quick Links" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsx(Link, { href: "/", onClick: () => window.scrollTo(0, 0), className: "text-white/60 hover:text-gold transition-colors text-sm", children: "Home" }),
            /* @__PURE__ */ jsx(Link, { href: "/about", onClick: () => window.scrollTo(0, 0), className: "text-white/60 hover:text-gold transition-colors text-sm", children: "About" }),
            /* @__PURE__ */ jsx(Link, { href: "/services", onClick: () => window.scrollTo(0, 0), className: "text-white/60 hover:text-gold transition-colors text-sm", children: "Services" }),
            /* @__PURE__ */ jsx(Link, { href: "/contact", onClick: () => window.scrollTo(0, 0), className: "text-white/60 hover:text-gold transition-colors text-sm", children: "Contact" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-white font-sans text-sm font-semibold tracking-[0.1em] uppercase mb-6", children: "Contact" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxs("a", { href: "tel:+13302427203", className: "flex items-center gap-3 text-white/60 hover:text-gold transition-colors text-sm", children: [
              /* @__PURE__ */ jsx(Phone, { size: 16, className: "text-gold", strokeWidth: 1.5 }),
              "(330) 242-7203"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3 text-white/60 text-sm", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-gold mt-0.5", strokeWidth: 1.5 }),
              "Serving all of Northeast Ohio"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3", children: [
        /* @__PURE__ */ jsx(Link, { href: "/privacy", onClick: () => window.scrollTo(0, 0), className: "text-white/55 hover:text-gold transition-colors text-sm", children: "Privacy Policy" }),
        /* @__PURE__ */ jsx(Link, { href: "/terms", onClick: () => window.scrollTo(0, 0), className: "text-white/55 hover:text-gold transition-colors text-sm", children: "Terms of Service" }),
        /* @__PURE__ */ jsx(Link, { href: "/accessibility", onClick: () => window.scrollTo(0, 0), className: "text-white/55 hover:text-gold transition-colors text-sm", children: "Accessibility" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-white/40 text-xs", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Polished Maids Cleaning Service. Serving Northeast Ohio with pride since 2018."
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-white/40 text-xs", children: [
          "Website by",
          " ",
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "https://adamloomismarketing.com",
              target: "_blank",
              rel: "noopener",
              className: "text-white/60 hover:text-gold transition-colors",
              children: "Adam Loomis Marketing"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "h-16 md:hidden" })
  ] });
}
const EASE = [0.22, 1, 0.36, 1];
const animations = {
  fadeUp: {
    initial: { opacity: 0, y: 48, filter: "blur(10px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }
  },
  fadeIn: {
    initial: { opacity: 0, filter: "blur(8px)" },
    whileInView: { opacity: 1, filter: "blur(0px)" }
  },
  slideLeft: {
    initial: { opacity: 0, x: -70, filter: "blur(8px)" },
    whileInView: { opacity: 1, x: 0, filter: "blur(0px)" }
  },
  slideRight: {
    initial: { opacity: 0, x: 70, filter: "blur(8px)" },
    whileInView: { opacity: 1, x: 0, filter: "blur(0px)" }
  },
  scale: {
    initial: { opacity: 0, scale: 0.94, filter: "blur(10px)" },
    whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" }
  },
  stagger: {
    initial: { opacity: 0, y: 36, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }
  }
};
function AnimatedSection({
  children,
  className = "",
  delay = 0,
  animation = "fadeUp"
}) {
  const reduce = useReducedMotion();
  const anim = animations[animation];
  const initial = reduce ? { opacity: 0 } : anim.initial;
  const whileInView = reduce ? { opacity: 1 } : anim.whileInView;
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      initial,
      whileInView,
      viewport: { once: true, margin: "-90px" },
      transition: {
        duration: reduce ? 0.4 : 0.9,
        delay,
        ease: EASE
      },
      className,
      children
    }
  );
}
function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}
const REVIEWS = [
  {
    name: "Adam Loomis",
    text: "I've had the pleasure of having Polished Maids clean my home, and I couldn't be happier with their service! From start to finish, they were professional, thorough, and incredibly detail-oriented. My house has never looked better.",
    stars: 5
  },
  {
    name: "Sean & Sylvia Bradford",
    text: "Jess has been cleaning our home for almost 2.5 years and we are very happy with the services. She is flexible and often works around my work schedule since I work from home. The price is reasonable as well.",
    stars: 5
  },
  {
    name: "Stephen Schmidt",
    text: "Jess and her team have been cleaning our home since we moved to Medina a little over a year and a half ago. They are always friendly, professional, and efficient, and their pricing is very reasonable.",
    stars: 5
  },
  {
    name: "Casandra Morgan",
    text: "I reached out to Polished Maids when I moved into my new house. Jess was quick to respond and come by the house to share what her team can do, while understanding what we wanted done. From the first clean to every one after, outstanding.",
    stars: 5
  },
  {
    name: "Rachel Kilgore",
    text: "We switched to Polished Maids about 3 months ago and we could not be happier! Their attention to detail and thoroughness is top notch. They are professional, friendly and great at communicating. Cleaning day is one of our favorite days!",
    stars: 5
  },
  {
    name: "Denise Krivach",
    text: "Jess and Shelby are absolute gems! Very personal and professional. They are not afraid of hard work and do a phenomenal job keeping our house looking polished. We highly recommend Polished Maids!",
    stars: 5
  },
  {
    name: "Cody Grimm",
    text: "Jess and her team are the best cleaning service my family has used since moving to Medina. We are on a bi-weekly schedule and we wouldn't change a thing. The team is meticulous and accommodating.",
    stars: 5
  },
  {
    name: "nick herman",
    text: "Jess and her team provided an amazing experience. She is on time and starts working immediately. Her team is very respectful. She left the house smelling amazing and spotless. I highly recommend.",
    stars: 5
  },
  {
    name: "Rebbecca Oxley",
    text: "We had Polished Maids out to deep clean our house before our wedding and we were so happy with how detailed they were. Prompt to show up and super professional. Everything was fantastic.",
    stars: 5
  },
  {
    name: "Amanda Woltz",
    text: "Jess and her team have been working with us for 6 months and we could not be happier with their quality of work. They are thorough and have excellent attention to detail.",
    stars: 5
  },
  {
    name: "Darin Ellinger",
    text: "Wish I could give her 10 stars. So impressed. Jess did such an amazing job. My kitchen has never looked better! Highly recommend.",
    stars: 5
  },
  {
    name: "Greg Palya",
    text: "We found Polished Maids and they have been perfect. They show up every time. The owner is very responsive with any questions we have. They are affordable and do a great job.",
    stars: 5
  }
];
const RATING_SUMMARY = { value: 5, count: REVIEWS.length };
const serviceAreas = [
  "Medina",
  "Fairlawn",
  "Wooster",
  "Akron",
  "Canton",
  "Cleveland",
  "Brecksville",
  "Broadview Heights",
  "Brunswick",
  "Wadsworth",
  "Strongsville",
  "North Royalton",
  "Copley",
  "Bath"
];
function Home() {
  const [currentReview, setCurrentReview] = useState(0);
  const [reviews, setReviews] = useState(REVIEWS);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 220]);
  const heroScale = useTransform(scrollY, [0, 900], [1, 1.18]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, 80]);
  const heroTextOpacity = useTransform(scrollY, [0, 420], [1, 0]);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/google-reviews").then((r) => r.ok ? r.json() : null).then((d) => {
      if (cancelled || !d || d.source !== "google" || !Array.isArray(d.reviews) || d.reviews.length === 0) return;
      setReviews(d.reviews);
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 6e3);
    return () => clearInterval(timer);
  }, [reviews.length]);
  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(
      PageMeta,
      {
        title: "Polished Maids Cleaning Service | Northeast Ohio Residential & Commercial Cleaning",
        description: "Professional residential and commercial cleaning services in Northeast Ohio. Polished Maids serves Medina, Akron, Cleveland, Canton, and surrounding areas. Insured, detail-oriented, and trusted since 2018. Get your free quote today."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "relative h-screen flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsx(
        motion.video,
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          style: { y: heroY, scale: heroScale },
          className: "absolute inset-0 w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/hero-video_d4100d82.mp4", type: "video/mp4" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-white/65" }),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          style: { y: heroTextY, opacity: heroTextOpacity },
          className: "relative z-10 text-center px-4",
          children: /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 40 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
              children: [
                /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight", style: { color: "#43566b" }, children: "We Love a Mess." }),
                /* @__PURE__ */ jsx("p", { className: "mt-6 text-xl md:text-2xl font-sans tracking-wide", style: { color: "#43566b" }, children: "Residential & Commercial Cleaning Services in Northeast Ohio" }),
                /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4", children: [
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: "/contact",
                      onClick: () => window.scrollTo(0, 0),
                      className: "px-8 py-4 bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300",
                      children: "Get Your Free Quote"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: "/services",
                      onClick: () => window.scrollTo(0, 0),
                      className: "px-8 py-4 border font-sans font-medium text-sm tracking-[0.08em] uppercase hover:border-gold hover:text-gold transition-all duration-300",
                      style: { borderColor: "#43566b", color: "#43566b" },
                      children: "Our Services"
                    }
                  )
                ] })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 1.5 },
          className: "absolute bottom-8 left-1/2 -translate-x-1/2",
          children: /* @__PURE__ */ jsx(
            motion.div,
            {
              animate: { y: [0, 8, 0] },
              transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              className: "w-[1px] h-12 bg-gradient-to-b from-transparent via-gold to-transparent"
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl text-center", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "scale", children: [
      /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-gold mx-auto mb-10" }),
      /* @__PURE__ */ jsx("p", { className: "text-xl md:text-2xl leading-relaxed", style: { color: "#5a7089" }, children: "Welcome to Polished Maids, your trusted cleaning partner in Northeast Ohio. Our professional cleaning services are customized to cater to your unique needs, ensuring that your space is not just cleaned, but polished to perfection." })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-14 md:py-20", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx(AnimatedSection, { animation: "fadeUp", children: /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl text-center mb-20", style: { color: "#43566b" }, children: "What We Do" }) }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12", children: [
        {
          title: "Residential & Commercial",
          description: "From homes to offices, we deliver spotless results tailored to your space.",
          icon: Home$1
        },
        {
          title: "New Construction",
          description: "Post-build cleaning that makes your new space move-in ready.",
          icon: Building2
        },
        {
          title: "AIRBNB & Vacation Rentals",
          description: "Quick turnovers that keep your property guest-ready at all times.",
          icon: Plane
        }
      ].map((service, i) => /* @__PURE__ */ jsx(AnimatedSection, { delay: i * 0.15, animation: "fadeUp", children: /* @__PURE__ */ jsxs("div", { className: "text-center group", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative inline-block mb-6", children: [
          /* @__PURE__ */ jsx(service.icon, { size: 44, strokeWidth: 1.1, className: "mx-auto", style: { color: "#43566b" } }),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "absolute -inset-4 border border-gold/20 rounded-full",
              initial: { scale: 0.8, opacity: 0 },
              whileInView: { scale: 1, opacity: 1 },
              viewport: { once: true },
              transition: { delay: 0.3 + i * 0.15, duration: 0.5 }
            }
          )
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl mb-4 font-semibold", style: { color: "#43566b" }, children: service.title }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed font-sans", style: { color: "#5a7089" }, children: service.description }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 w-8 h-[1px] bg-gold mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500" })
      ] }) }, service.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 md:py-16", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx(AnimatedSection, { animation: "scale", children: /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden aspect-video max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video3_c674800e.mp4", type: "video/mp4" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#43566b]/40 to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-8 right-8", children: /* @__PURE__ */ jsx("p", { className: "text-white font-serif text-2xl md:text-3xl", children: "Attention to detail in every corner." }) })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20", style: { backgroundColor: "#f8f9fa" }, children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12", children: [
      { icon: Shield, label: "Insured" },
      { icon: Smile, label: "Friendly & Professional" },
      { icon: Sparkles, label: "Premium Materials" },
      { icon: Clock, label: "On-Time, Every Time" }
    ].map((badge, i) => /* @__PURE__ */ jsx(AnimatedSection, { delay: i * 0.1, animation: "fadeUp", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx(badge.icon, { size: 32, className: "mx-auto text-gold mb-4", strokeWidth: 1.3 }),
      /* @__PURE__ */ jsx("p", { className: "font-sans text-sm font-medium", style: { color: "#43566b" }, children: badge.label })
    ] }) }, badge.label)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsxs("div", { className: "container max-w-4xl", children: [
      /* @__PURE__ */ jsxs(AnimatedSection, { animation: "fadeUp", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl text-center mb-4", style: { color: "#43566b" }, children: "What Our Clients Say" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-1 mb-16", children: [
          [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, { size: 18, className: "text-gold fill-gold" }, i)),
          /* @__PURE__ */ jsx("span", { className: "ml-2 text-sm font-sans", style: { color: "#5a7089" }, children: "5.0 on Google" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            transition: { duration: 0.5, ease: "easeInOut" },
            className: "text-center px-8 md:px-16",
            children: [
              /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center gap-1 mb-6", children: [...Array(reviews[currentReview].stars)].map((_, i) => /* @__PURE__ */ jsx(Star, { size: 14, className: "text-gold fill-gold" }, i)) }),
              /* @__PURE__ */ jsxs("blockquote", { className: "text-xl md:text-2xl leading-relaxed italic", style: { color: "#5a7089" }, children: [
                '"',
                reviews[currentReview].text,
                '"'
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-8 text-sm font-sans font-medium tracking-wide", style: { color: "#43566b" }, children: reviews[currentReview].name })
            ]
          },
          currentReview
        ) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: prevReview,
            className: "absolute left-0 top-1/2 -translate-y-1/2 p-2 hover:text-gold transition-colors duration-300",
            style: { color: "#43566b" },
            "aria-label": "Previous review",
            children: /* @__PURE__ */ jsx(ChevronLeft, { size: 24, strokeWidth: 1.5 })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: nextReview,
            className: "absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:text-gold transition-colors duration-300",
            style: { color: "#43566b" },
            "aria-label": "Next review",
            children: /* @__PURE__ */ jsx(ChevronRight, { size: 24, strokeWidth: 1.5 })
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center gap-2 mt-10", children: reviews.map((_, i) => /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setCurrentReview(i),
            className: `w-2 h-2 rounded-full transition-all duration-300 ${i === currentReview ? "bg-gold w-6" : "bg-[#43566b]/20"}`,
            "aria-label": `Go to review ${i + 1}`
          },
          i
        )) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-14 md:py-20", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsx(AnimatedSection, { animation: "slideLeft", children: /* @__PURE__ */ jsx("div", { className: "relative", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/manus-storage/owner-jess_9c8b77f2.jpg",
          alt: "Jess, owner of Polished Maids",
          className: "w-full max-w-md aspect-[3/4] object-cover object-top"
        }
      ) }) }),
      /* @__PURE__ */ jsxs(AnimatedSection, { animation: "slideRight", delay: 0.15, children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-8", style: { color: "#43566b" }, children: "Meet Jess" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-6", style: { color: "#5a7089" }, children: "I'm Jess and I am the owner of Polished Maids, a Residential and Commercial Cleaning Service. I started my business in 2018 and have been serving the Northeast Ohio community ever since." }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-8", style: { color: "#5a7089" }, children: "Consistency and attention to detail is what sets us apart. With Polished Maids you will get the same team every time with myself included." }),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/about",
            onClick: () => window.scrollTo(0, 0),
            className: "inline-block text-sm font-sans font-medium tracking-[0.08em] uppercase text-gold border-b border-gold/30 pb-1 hover:border-gold transition-colors duration-300",
            children: "Read Our Story"
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx(AnimatedSection, { animation: "scale", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden aspect-video", children: /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video2_fc351e20.mp4", type: "video/mp4" })
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden aspect-video", children: /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video4_b7d26901.mp4", type: "video/mp4" })
        }
      ) })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx(AnimatedSection, { animation: "fadeUp", children: /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsx(MapPin, { size: 36, strokeWidth: 1.2, className: "mx-auto text-gold mb-6" }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-4", style: { color: "#43566b" }, children: "Serving All of Northeast Ohio" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl max-w-2xl mx-auto", style: { color: "#5a7089" }, children: "From Medina to Cleveland, Akron to Canton, our team brings the Polished Maids standard to homes and businesses across the region." })
      ] }) }),
      /* @__PURE__ */ jsxs(AnimatedSection, { animation: "fadeUp", delay: 0.2, children: [
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto", children: serviceAreas.map((city, i) => /* @__PURE__ */ jsx(
          motion.span,
          {
            initial: { opacity: 0, scale: 0.9 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { delay: i * 0.05, duration: 0.4 },
            className: "px-5 py-2.5 border text-sm font-sans font-medium transition-all duration-300 hover:border-gold hover:text-gold",
            style: { borderColor: "#43566b20", color: "#43566b" },
            children: city
          },
          city
        )) }),
        /* @__PURE__ */ jsxs("p", { className: "text-center mt-10 text-sm font-sans", style: { color: "#5a7089" }, children: [
          "Don't see your city? We likely serve your area too.",
          " ",
          /* @__PURE__ */ jsx(Link, { href: "/contact", onClick: () => window.scrollTo(0, 0), className: "text-gold hover:underline", children: "Contact us" }),
          " to find out."
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", style: { backgroundColor: "#f8f9fa" }, children: /* @__PURE__ */ jsx("div", { className: "container max-w-2xl text-center", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "scale", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-6", style: { color: "#43566b" }, children: "Ready for a Spotless Space?" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-10", style: { color: "#5a7089" }, children: "Discover the Polished Maids difference for yourself. Contact us today for a free, no-obligation quote and step into a cleaner, brighter space tomorrow." }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: "/contact",
          onClick: () => window.scrollTo(0, 0),
          className: "inline-block px-10 py-4 bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300",
          children: "Request a Quote"
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function About() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", id: "main-content", children: [
    /* @__PURE__ */ jsx(
      PageMeta,
      {
        title: "About Polished Maids | Meet Jess - Owner & Founder | NE Ohio Cleaning",
        description: "Meet Jess, the owner of Polished Maids Cleaning Service. Serving Northeast Ohio since 2018 with consistent, detail-oriented residential and commercial cleaning. Same team every visit, always led by the owner."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "pt-36 pb-12 md:pt-48 md:pb-16", children: /* @__PURE__ */ jsx("div", { className: "container text-center", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
        children: [
          /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-5xl lg:text-6xl", style: { color: "#43566b" }, children: [
            "Cleaning Excellence in",
            /* @__PURE__ */ jsx("br", {}),
            "Northeast Ohio"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-gold mx-auto mt-8" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-start", children: [
      /* @__PURE__ */ jsx(AnimatedSection, { animation: "slideLeft", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/manus-storage/owner-jess_9c8b77f2.jpg",
          alt: "Jess, owner of Polished Maids",
          className: "w-full max-w-lg aspect-[3/4] object-cover object-top"
        }
      ) }),
      /* @__PURE__ */ jsx(AnimatedSection, { delay: 0.15, animation: "slideRight", children: /* @__PURE__ */ jsxs("div", { className: "md:pt-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-8", style: { color: "#43566b" }, children: "Hey There!" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6 text-lg leading-relaxed", style: { color: "#5a7089" }, children: [
          /* @__PURE__ */ jsx("p", { children: "As most of you know me personally, I wanted to formally introduce myself to our new followers. I'm Jess and I am the owner of Polished Maids a Residential and Commercial Cleaning Service. I have been a 'Sevillian' for 7 years. I love our community but mostly the people." }),
          /* @__PURE__ */ jsx("p", { children: "I started my business in 2018 focusing solely on medical offices. I enjoyed the cleaning part but felt I needed a change. After Covid, I received an abundance of residential clients. I started building relationships with my clientele and decided residential cleaning was a better fit as it was rewarding and fulfilling." }),
          /* @__PURE__ */ jsx("p", { children: "I have a small team that has been with me since the beginning. Consistency and attention to detail is what sets us apart from other cleaning services. With Polished Maids you will get the same team every time with myself included." }),
          /* @__PURE__ */ jsx("p", { children: "If you're looking for a one time deep clean or bi-weekly's, we can accommodate you. Create your own package with us and have us do the chores you dread!" })
        ] })
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx(AnimatedSection, { animation: "scale", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden aspect-video", children: /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video2_fc351e20.mp4", type: "video/mp4" })
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden aspect-video", children: /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video4_b7d26901.mp4", type: "video/mp4" })
        }
      ) })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20 md:py-28", style: { backgroundColor: "#f8f9fa" }, children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl", children: /* @__PURE__ */ jsx(AnimatedSection, { animation: "fadeUp", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-10", style: { color: "#43566b" }, children: "About Polished Maids" }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6 text-lg leading-relaxed", style: { color: "#5a7089" }, children: [
        /* @__PURE__ */ jsx("p", { children: "At Polished Maids, we're not just about cleaning - we're about creating a spotless, comfortable environment where you can relax and thrive. Our expert team, rooted in the heart of Ohio, extends its services to Medina, Fairlawn, and Wooster, delivering a suite of top-quality cleaning solutions." }),
        /* @__PURE__ */ jsx("p", { children: "From the meticulous detail of our deep cleaning to the transformative touch we bring to AIRBNB & rentals, new constructions, small offices, and beyond, we ensure every space we encounter is left gleaming." }),
        /* @__PURE__ */ jsx("p", { children: "We specialize in not only general and deep cleaning but also offer specialized organizing solutions, junk removal, and regular maintenance with weekly, bi-weekly, and monthly schedules." }),
        /* @__PURE__ */ jsx("p", { className: "font-medium", style: { color: "#43566b" }, children: "Licensed, insured, and committed to excellence, Polished Maids is your go-to for a pristine, polished finish every time." })
      ] })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsx("div", { className: "container max-w-2xl text-center", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "scale", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-6", style: { color: "#43566b" }, children: "Ready to Experience the Difference?" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-10", style: { color: "#5a7089" }, children: "Contact us today for a free, no-obligation quote and step into a cleaner, brighter space tomorrow." }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: "/contact",
          onClick: () => window.scrollTo(0, 0),
          className: "inline-block px-10 py-4 bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300",
          children: "Request a Quote"
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
const services = [
  {
    title: "General Cleaning",
    description: "Perfect for maintaining the sparkle in your home or office. Our team will dust, vacuum, mop, and sanitize your space, leaving it fresh and inviting.",
    icon: SprayCan
  },
  {
    title: "Deep Cleaning",
    description: "Ideal for those times when your space needs some extra attention. We'll tackle the hard-to-reach places and give your property the thorough cleaning it deserves.",
    icon: Search
  },
  {
    title: "AIRBNB & Rentals",
    description: "Impress your guests with impeccable cleanliness. We provide quick and efficient cleaning between rentals to ensure your property is always guest-ready.",
    icon: Home$1
  },
  {
    title: "New Construction",
    description: "After the builders have left, we come in to make your new space move-in ready. We remove all traces of construction residue, dust, and debris.",
    icon: Building2
  },
  {
    title: "Commercial Cleaning",
    description: "A clean office is a productive office. Our discreet and efficient cleaning services will keep your workspace neat and professional without disrupting your work.",
    icon: Sparkles
  },
  {
    title: "Junk Removal",
    description: "Clutter-free space is just a call away. We'll help you dispose of unwanted items responsibly, leaving you with a tidy and organized environment.",
    icon: Trash2
  },
  {
    title: "Organizing Solutions",
    description: "Let us help you find harmony in your space. Our organizing experts can create custom solutions to keep your home or office ordered and serene.",
    icon: LayoutGrid
  }
];
function Services() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", id: "main-content", children: [
    /* @__PURE__ */ jsx(
      PageMeta,
      {
        title: "Cleaning Services | Residential, Commercial & AIRBNB | Polished Maids NE Ohio",
        description: "Explore our full range of cleaning services: residential, commercial, new construction, AIRBNB turnovers, deep cleaning, and more. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "pt-36 pb-12 md:pt-48 md:pb-16", children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl text-center", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
        children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl lg:text-6xl mb-8", style: { color: "#43566b" }, children: "Our Services" }),
          /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed", style: { color: "#5a7089" }, children: "Ready for a spotless space? Get your free, personalized cleaning quote from Polished Maids today - because clean shouldn't be complicated." }),
          /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-gold mx-auto mt-10" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-8", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx(AnimatedSection, { animation: "scale", children: /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden aspect-[21/9] max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsx(
        "video",
        {
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          className: "w-full h-full object-cover",
          children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video3_c674800e.mp4", type: "video/mp4" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#43566b]/50 to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center px-8 md:px-16", children: /* @__PURE__ */ jsx("p", { className: "text-white font-serif text-2xl md:text-4xl max-w-md", children: "Every detail matters." }) })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-14 md:py-20", children: /* @__PURE__ */ jsx("div", { className: "container max-w-5xl", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20", children: services.map((service, i) => /* @__PURE__ */ jsx(AnimatedSection, { delay: i * 0.08, animation: i % 2 === 0 ? "slideLeft" : "slideRight", children: /* @__PURE__ */ jsx("div", { className: "group", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "flex-shrink-0 w-14 h-14 flex items-center justify-center border rounded-full transition-all duration-300 group-hover:border-gold group-hover:bg-gold/5", style: { borderColor: "#43566b30" }, children: /* @__PURE__ */ jsx(service.icon, { size: 24, strokeWidth: 1.3, style: { color: "#43566b" }, className: "group-hover:text-gold transition-colors duration-300" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "text-2xl mb-3 font-semibold", style: { color: "#43566b" }, children: service.title }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed font-sans", style: { color: "#5a7089" }, children: service.description }),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/contact",
            onClick: () => window.scrollTo(0, 0),
            className: "inline-block mt-4 text-xs font-sans font-medium tracking-[0.1em] uppercase text-gold opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300",
            children: "Get a Quote"
          }
        )
      ] })
    ] }) }) }, service.title)) }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20", style: { backgroundColor: "#f8f9fa" }, children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl text-center", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "scale", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm font-sans font-medium tracking-[0.15em] uppercase text-gold mb-4", children: "Special Offer" }),
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-6", style: { color: "#43566b" }, children: "Exclusive $99 Appliance Cleaning Package" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-10", style: { color: "#5a7089" }, children: "Give your kitchen appliances the deep clean they deserve. Our specialized appliance cleaning package covers ovens, refrigerators, and more." }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: "/contact",
          onClick: () => window.scrollTo(0, 0),
          className: "inline-block px-10 py-4 bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300",
          children: "Book Now"
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 md:py-24", children: /* @__PURE__ */ jsx("div", { className: "container max-w-2xl text-center", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "fadeUp", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl mb-6", style: { color: "#43566b" }, children: "Ready for a Spotless Space?" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed mb-10", style: { color: "#5a7089" }, children: "Get your free, personalized cleaning quote from Polished Maids today - because clean shouldn't be complicated." }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: "/contact",
          onClick: () => window.scrollTo(0, 0),
          className: "inline-block px-10 py-4 bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300",
          children: "Get Your Free Quote"
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function FloatField({
  name,
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  rows = 5,
  idPrefix = "f"
}) {
  const id = `${idPrefix}-${name}`;
  const input = "peer w-full bg-transparent px-4 pt-6 pb-2 font-sans text-[#43566b] text-base placeholder-transparent outline-none";
  const labelCls = "pointer-events-none absolute left-4 top-4 origin-left font-sans text-base text-[#8a96a5] transition-all duration-200 peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-medium peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-[#43566b] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:text-[#5a7089]";
  return /* @__PURE__ */ jsxs("div", { className: "group relative rounded-lg border border-[#43566b]/15 bg-[#f7f8fa] transition-all duration-300 focus-within:border-gold/60 focus-within:bg-white focus-within:shadow-[0_10px_30px_-14px_rgba(67,86,107,0.45)]", children: [
    textarea ? /* @__PURE__ */ jsx(
      "textarea",
      {
        id,
        name,
        rows,
        required,
        placeholder: " ",
        value,
        onChange,
        className: `${input} resize-none`
      }
    ) : /* @__PURE__ */ jsx(
      "input",
      {
        id,
        type,
        name,
        required,
        placeholder: " ",
        value,
        onChange,
        className: input
      }
    ),
    /* @__PURE__ */ jsxs("label", { htmlFor: id, className: labelCls, children: [
      label,
      required && /* @__PURE__ */ jsx("span", { className: "ml-1 text-gold", children: "*" })
    ] }),
    /* @__PURE__ */ jsx(
      "span",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute bottom-0 left-1/2 h-0.5 w-[calc(100%-2rem)] -translate-x-1/2 scale-x-0 bg-gold transition-transform duration-300 peer-focus:scale-x-100"
      }
    )
  ] });
}
function SuccessCheck() {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 52 52", className: "h-16 w-16", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx(
      "circle",
      {
        cx: "26",
        cy: "26",
        r: "24",
        fill: "none",
        stroke: "#43566b",
        strokeWidth: "3",
        strokeDasharray: "151",
        strokeDashoffset: "151",
        style: { animation: "draw-check 0.6s ease forwards" }
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M15 27 l7 7 l15 -16",
        fill: "none",
        stroke: "#43566b",
        strokeWidth: "4",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeDasharray: "40",
        strokeDashoffset: "40",
        style: { animation: "draw-check 0.4s 0.5s ease forwards" }
      }
    )
  ] });
}
const encode = (data) => Object.keys(data).map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k])).join("&");
const SERVICE_OPTIONS = [
  { value: "General Cleaning", label: "General Cleaning", icon: Home$1 },
  { value: "Deep Cleaning", label: "Deep Cleaning", icon: SprayCan },
  { value: "AIRBNB & Rentals", label: "Airbnb & Rentals", icon: KeyRound },
  { value: "New Construction", label: "New Construction", icon: Hammer },
  { value: "Commercial Cleaning", label: "Commercial", icon: Building2 },
  { value: "Junk Removal", label: "Junk Removal", icon: Trash2 },
  { value: "Organizing Solutions", label: "Organizing", icon: Boxes },
  { value: "Other", label: "Something else", icon: MessageCircle }
];
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const firstName = formData.name.trim().split(" ")[0];
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...formData })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmittedName(firstName);
      setSubmitted(true);
      setFormData({ name: "", phone: "", service: "", message: "" });
    } catch {
      alert("Something went wrong. Please call us directly at (330) 242-7203.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", id: "main-content", children: [
    /* @__PURE__ */ jsx(
      PageMeta,
      {
        title: "Contact Polished Maids | Free Cleaning Quote | Northeast Ohio",
        description: "Request your free cleaning quote from Polished Maids. Call (330) 242-7203 or fill out our contact form. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "pt-40 pb-12 md:pt-52 md:pb-16", children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl text-center", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
        children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl lg:text-6xl mb-6", style: { color: "#43566b" }, children: "We Love a Mess." }),
          /* @__PURE__ */ jsx("p", { className: "text-lg", style: { color: "#5a7089" }, children: "Get Your Customized Quote Today!" }),
          /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-gold mx-auto mt-8" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 md:py-20", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxs(AnimatedSection, { animation: "slideLeft", children: [
        /* @__PURE__ */ jsxs("form", { name: "contact", "data-netlify": "true", "netlify-honeypot": "bot-field", hidden: true, children: [
          /* @__PURE__ */ jsx("input", { type: "text", name: "name" }),
          /* @__PURE__ */ jsx("input", { type: "tel", name: "phone" }),
          /* @__PURE__ */ jsx("input", { type: "text", name: "service" }),
          /* @__PURE__ */ jsx("textarea", { name: "message" })
        ] }),
        submitted ? /* @__PURE__ */ jsxs(
          "div",
          {
            className: "rounded-xl border border-[#43566b]/10 bg-white p-10 md:p-12 text-center shadow-[0_24px_60px_-34px_rgba(67,86,107,0.5)]",
            style: { animation: "rise 0.8s cubic-bezier(0.16,1,0.3,1) both" },
            children: [
              /* @__PURE__ */ jsx(
                "span",
                {
                  className: "mx-auto mb-6 flex h-20 w-20 items-center justify-center",
                  style: { animation: "pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both" },
                  children: /* @__PURE__ */ jsx(SuccessCheck, {})
                }
              ),
              /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-4xl mb-3", style: { color: "#43566b" }, children: submittedName ? `Thank You, ${submittedName}!` : "Thank You!" }),
              /* @__PURE__ */ jsx("p", { className: "font-sans text-base font-light mb-8 max-w-md mx-auto", style: { color: "#5a7089" }, children: "Your request is on its way to our team. We'll be in touch within 24 hours. Need us sooner? Give us a call and we'll take care of you today." }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: "tel:+13302427203",
                    className: "group relative inline-flex items-center gap-2 overflow-hidden bg-gold text-white font-sans text-xs font-medium tracking-[0.14em] uppercase px-8 py-4 rounded-lg hover:bg-gold/90 transition-all duration-300",
                    children: [
                      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/30 blur-md group-hover:[animation:sheen_0.9s_ease]" }),
                      /* @__PURE__ */ jsx(Phone, { size: 16 }),
                      " (330) 242-7203"
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => {
                      setSubmitted(false);
                      setSubmittedName("");
                    },
                    className: "font-sans text-sm font-medium border-b pb-0.5 transition-colors",
                    style: { color: "#43566b", borderColor: "rgba(67,86,107,0.4)" },
                    children: "Send another message"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxs(
          "form",
          {
            name: "contact",
            method: "POST",
            "data-netlify": "true",
            "netlify-honeypot": "bot-field",
            onSubmit: handleSubmit,
            className: "space-y-8",
            children: [
              /* @__PURE__ */ jsx("input", { type: "hidden", name: "form-name", value: "contact" }),
              /* @__PURE__ */ jsx("p", { className: "hidden", children: /* @__PURE__ */ jsxs("label", { children: [
                "Don’t fill this out if you’re human: ",
                /* @__PURE__ */ jsx("input", { name: "bot-field" })
              ] }) }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsx(FloatField, { name: "name", label: "Name", value: formData.name, onChange: handleChange, required: true }),
                /* @__PURE__ */ jsx(FloatField, { name: "phone", label: "Phone", type: "tel", value: formData.phone, onChange: handleChange })
              ] }),
              /* @__PURE__ */ jsxs("fieldset", { children: [
                /* @__PURE__ */ jsx("legend", { className: "mb-3 block font-sans text-xs font-medium tracking-[0.12em] uppercase", style: { color: "#43566b" }, children: "Service Needed" }),
                /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5", children: SERVICE_OPTIONS.map((o) => {
                  const active = formData.service === o.value;
                  const Icon = o.icon;
                  return /* @__PURE__ */ jsxs(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": active,
                      onClick: () => setFormData((prev) => ({ ...prev, service: active ? "" : o.value })),
                      className: `flex flex-col items-start gap-2 rounded-lg border px-3.5 py-3.5 text-left font-sans text-sm transition-all duration-200 active:scale-[0.98] ${active ? "border-gold bg-gold text-white shadow-[0_10px_24px_-12px_rgba(190,154,74,0.8)]" : "border-[#43566b]/15 bg-[#f7f8fa] text-[#43566b] hover:border-gold hover:bg-white"}`,
                      children: [
                        /* @__PURE__ */ jsx(Icon, { size: 22, className: active ? "text-white" : "text-gold", strokeWidth: 1.75 }),
                        /* @__PURE__ */ jsx("span", { className: "font-medium leading-tight", children: o.label })
                      ]
                    },
                    o.value
                  );
                }) })
              ] }),
              /* @__PURE__ */ jsx(FloatField, { name: "message", label: "Tell us about your space and cleaning needs", value: formData.message, onChange: handleChange, textarea: true, rows: 4 }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  className: "group relative flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden bg-gold text-white font-sans font-medium text-sm tracking-[0.08em] uppercase px-10 py-4 rounded-lg hover:bg-gold/90 transition-all duration-300 active:scale-[0.99] disabled:opacity-60",
                  children: [
                    /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/30 blur-md group-hover:[animation:sheen_0.9s_ease]" }),
                    submitting ? /* @__PURE__ */ jsxs(Fragment, { children: [
                      /* @__PURE__ */ jsx(Loader2, { size: 16, className: "animate-spin" }),
                      " Sending"
                    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                      /* @__PURE__ */ jsx(Send, { size: 14 }),
                      " Request a Quote ",
                      /* @__PURE__ */ jsx(ArrowRight, { size: 15, className: "transition-transform duration-300 group-hover:translate-x-1" })
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsx(AnimatedSection, { delay: 0.2, animation: "slideRight", children: /* @__PURE__ */ jsxs("div", { className: "space-y-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xl mb-6", style: { color: "#43566b" }, children: "Get in Touch" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-5", children: [
            { icon: Phone, label: "(330) 242-7203", href: "tel:+13302427203" },
            { icon: MapPin, label: "Serving all of Northeast Ohio" },
            { icon: Clock, label: "Mon - Sat: 8am - 6pm" }
          ].map((item, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 group", children: [
            /* @__PURE__ */ jsx(item.icon, { size: 18, className: "text-gold flex-shrink-0", strokeWidth: 1.5 }),
            item.href ? /* @__PURE__ */ jsx("a", { href: item.href, className: "text-base font-sans hover:text-gold transition-colors duration-300", style: { color: "#5a7089" }, children: item.label }) : /* @__PURE__ */ jsx("span", { className: "text-base font-sans", style: { color: "#5a7089" }, children: item.label })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "w-full h-[1px]", style: { backgroundColor: "#43566b15" } }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xl mb-4", style: { color: "#43566b" }, children: "Why Choose Us" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-3 text-base font-sans", style: { color: "#5a7089" }, children: [
            "Licensed & Insured",
            "Same team every visit",
            "Eco-friendly products",
            "Flexible scheduling",
            "Free, no-obligation quotes"
          ].map((item) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" }),
            item
          ] }, item)) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden aspect-video", children: /* @__PURE__ */ jsx(
          "video",
          {
            autoPlay: true,
            muted: true,
            loop: true,
            playsInline: true,
            className: "w-full h-full object-cover",
            children: /* @__PURE__ */ jsx("source", { src: "/manus-storage/video4_b7d26901.mp4", type: "video/mp4" })
          }
        ) }) })
      ] }) }) })
    ] }) }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function PolicyLayout({
  title,
  metaTitle,
  metaDescription,
  lastUpdated,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(PageMeta, { title: metaTitle, description: metaDescription }),
    /* @__PURE__ */ jsx("section", { className: "pt-40 pb-10 md:pt-52 md:pb-14", children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl text-center", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
        children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl mb-5", style: { color: "#43566b" }, children: title }),
          /* @__PURE__ */ jsxs("p", { className: "text-base", style: { color: "#5a7089" }, children: [
            "Last updated ",
            lastUpdated
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-16 h-[1px] bg-gold mx-auto mt-8" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsx("section", { className: "pb-24", children: /* @__PURE__ */ jsx("div", { className: "container max-w-3xl", children: /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
        className: "policy-prose",
        children
      }
    ) }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function Privacy() {
  return /* @__PURE__ */ jsxs(
    PolicyLayout,
    {
      title: "Privacy Policy",
      metaTitle: "Privacy Policy | Polished Maids Cleaning Service",
      metaDescription: "How Polished Maids Cleaning Service collects, uses, and protects your personal information.",
      lastUpdated: "May 24, 2026",
      children: [
        /* @__PURE__ */ jsx("p", { children: 'Polished Maids Cleaning Service ("Polished Maids," "we," "us," or "our") respects your privacy. This Privacy Policy explains what information we collect through our website at polished-maids.netlify.app (the "Site"), how we use it, and the choices you have. By using the Site, you agree to the practices described here.' }),
        /* @__PURE__ */ jsx("h2", { children: "Information We Collect" }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Information you give us." }),
          " When you submit our contact or quote form, we collect the details you provide — typically your name, phone number, the type of service you're interested in, and any message you include."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Information collected automatically." }),
          " Like most websites, our hosting provider may log basic technical data such as your browser type, device, and the pages you visit. This information is used in aggregate to keep the Site running reliably and is not used to identify you personally."
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "How We Use Your Information" }),
        /* @__PURE__ */ jsxs("ul", { children: [
          /* @__PURE__ */ jsx("li", { children: "To respond to your inquiries and provide a cleaning quote;" }),
          /* @__PURE__ */ jsx("li", { children: "To schedule and deliver the services you request;" }),
          /* @__PURE__ */ jsx("li", { children: "To communicate with you about your service or appointment;" }),
          /* @__PURE__ */ jsx("li", { children: "To maintain, secure, and improve our Site." })
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "How We Share Information" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "We do ",
          /* @__PURE__ */ jsx("strong", { children: "not" }),
          " sell or rent your personal information. We may share it only with trusted service providers who help us operate the Site and deliver our services (for example, our website host, which processes form submissions and forwards them to us by email), or when required by law."
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Cookies & Analytics" }),
        /* @__PURE__ */ jsx("p", { children: "We use minimal cookies necessary for the Site to function. We do not use them to build advertising profiles. Most browsers let you refuse or delete cookies through their settings." }),
        /* @__PURE__ */ jsx("h2", { children: "Data Retention" }),
        /* @__PURE__ */ jsx("p", { children: "We keep contact-form submissions only as long as needed to respond to your request and provide our services, after which we delete or de-identify them, unless a longer period is required by law." }),
        /* @__PURE__ */ jsx("h2", { children: "Your Choices & Rights" }),
        /* @__PURE__ */ jsx("p", { children: "You may request access to, correction of, or deletion of the personal information you have shared with us by contacting us using the details below. You can also opt out of further communications at any time." }),
        /* @__PURE__ */ jsx("h2", { children: "Children's Privacy" }),
        /* @__PURE__ */ jsx("p", { children: "Our Site is intended for adults. We do not knowingly collect personal information from children under 13. If you believe a child has provided us information, please contact us and we will remove it." }),
        /* @__PURE__ */ jsx("h2", { children: "Changes to This Policy" }),
        /* @__PURE__ */ jsx("p", { children: 'We may update this Privacy Policy from time to time. Changes take effect when posted here, with the "Last updated" date revised accordingly.' }),
        /* @__PURE__ */ jsx("h2", { children: "Contact Us" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Questions about this policy? Reach us at",
          " ",
          /* @__PURE__ */ jsx("a", { href: "mailto:polishedmaidsohio@gmail.com", children: "polishedmaidsohio@gmail.com" }),
          " or",
          " ",
          /* @__PURE__ */ jsx("a", { href: "tel:+13302427203", children: "(330) 242-7203" }),
          ". Polished Maids Cleaning Service serves Northeast Ohio."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "policy-note", children: "This Privacy Policy is provided for general informational purposes and is not legal advice. Please review it with your own legal counsel to confirm it fits your specific situation." })
      ]
    }
  );
}
function Terms() {
  return /* @__PURE__ */ jsxs(
    PolicyLayout,
    {
      title: "Terms of Service",
      metaTitle: "Terms of Service | Polished Maids Cleaning Service",
      metaDescription: "The terms that govern your use of the Polished Maids Cleaning Service website.",
      lastUpdated: "May 24, 2026",
      children: [
        /* @__PURE__ */ jsx("p", { children: 'These Terms of Service ("Terms") govern your use of the website at polished-maids.netlify.app (the "Site"), operated by Polished Maids Cleaning Service ("Polished Maids," "we," "us," or "our"). By accessing or using the Site, you agree to these Terms. If you do not agree, please do not use the Site.' }),
        /* @__PURE__ */ jsx("h2", { children: "Our Services" }),
        /* @__PURE__ */ jsx("p", { children: "The Site provides information about our residential and commercial cleaning services and a way to request a quote. Booking and delivery of cleaning services are arranged separately and are subject to the specific scope, pricing, and scheduling agreed upon between you and Polished Maids." }),
        /* @__PURE__ */ jsx("h2", { children: "Quotes & Estimates" }),
        /* @__PURE__ */ jsx("p", { children: "Quotes provided through the Site or in response to your inquiry are estimates based on the information you provide. Final pricing may vary depending on the actual condition, size, and scope of the space to be cleaned. A quote does not constitute a binding contract until confirmed by both parties." }),
        /* @__PURE__ */ jsx("h2", { children: "Acceptable Use" }),
        /* @__PURE__ */ jsxs("ul", { children: [
          /* @__PURE__ */ jsx("li", { children: "Use the Site only for lawful purposes;" }),
          /* @__PURE__ */ jsx("li", { children: "Do not submit false, misleading, or another person's information without permission;" }),
          /* @__PURE__ */ jsx("li", { children: "Do not attempt to disrupt, damage, or gain unauthorized access to the Site." })
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Intellectual Property" }),
        /* @__PURE__ */ jsx("p", { children: "The content on this Site — including text, logos, images, and video — is owned by or licensed to Polished Maids and is protected by applicable laws. You may not copy, reproduce, or reuse it without our written permission." }),
        /* @__PURE__ */ jsx("h2", { children: "Disclaimer of Warranties" }),
        /* @__PURE__ */ jsx("p", { children: 'The Site is provided "as is" and "as available" without warranties of any kind, whether express or implied. We do not guarantee that the Site will be uninterrupted, error-free, or free of harmful components.' }),
        /* @__PURE__ */ jsx("h2", { children: "Limitation of Liability" }),
        /* @__PURE__ */ jsx("p", { children: "To the fullest extent permitted by law, Polished Maids will not be liable for any indirect, incidental, or consequential damages arising from your use of the Site. Nothing in these Terms limits liability that cannot be limited under applicable law." }),
        /* @__PURE__ */ jsx("h2", { children: "Third-Party Links" }),
        /* @__PURE__ */ jsx("p", { children: "The Site may link to third-party websites or services that we do not control. We are not responsible for their content or practices, and your use of them is at your own risk." }),
        /* @__PURE__ */ jsx("h2", { children: "Governing Law" }),
        /* @__PURE__ */ jsx("p", { children: "These Terms are governed by the laws of the State of Ohio, without regard to its conflict-of-law rules." }),
        /* @__PURE__ */ jsx("h2", { children: "Changes to These Terms" }),
        /* @__PURE__ */ jsx("p", { children: 'We may update these Terms from time to time. Changes take effect when posted here, with the "Last updated" date revised accordingly.' }),
        /* @__PURE__ */ jsx("h2", { children: "Contact Us" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Questions about these Terms? Reach us at",
          " ",
          /* @__PURE__ */ jsx("a", { href: "mailto:polishedmaidsohio@gmail.com", children: "polishedmaidsohio@gmail.com" }),
          " or",
          " ",
          /* @__PURE__ */ jsx("a", { href: "tel:+13302427203", children: "(330) 242-7203" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "policy-note", children: "These Terms are provided for general informational purposes and are not legal advice. Please review them with your own legal counsel to confirm they fit your specific situation." })
      ]
    }
  );
}
function Accessibility() {
  return /* @__PURE__ */ jsxs(
    PolicyLayout,
    {
      title: "Accessibility Statement",
      metaTitle: "Accessibility Statement | Polished Maids Cleaning Service",
      metaDescription: "Polished Maids is committed to making its website accessible to everyone, built to WCAG 2.1 AA standards.",
      lastUpdated: "June 2026",
      children: [
        /* @__PURE__ */ jsx("h2", { children: "Our commitment" }),
        /* @__PURE__ */ jsx("p", { children: "This site is built to WCAG 2.1 AA, the standard referenced by the ADA for web accessibility. We review and update our accessibility practices on an ongoing basis." }),
        /* @__PURE__ */ jsx("h2", { children: "What we have done" }),
        /* @__PURE__ */ jsx("p", { children: "We have taken the following steps to make this site usable for as many people as possible:" }),
        /* @__PURE__ */ jsxs("ul", { children: [
          /* @__PURE__ */ jsx("li", { children: "We include skip links so keyboard and screen reader users can bypass navigation and get straight to the main content." }),
          /* @__PURE__ */ jsx("li", { children: "A visible outline appears on every interactive element when navigated by keyboard, so focus is always clear." }),
          /* @__PURE__ */ jsx("li", { children: "Text colors meet the 4.5:1 minimum contrast ratio for readability by people with low vision." }),
          /* @__PURE__ */ jsx("li", { children: "All form fields, buttons, and interactive elements have descriptive labels readable by screen readers." }),
          /* @__PURE__ */ jsx("li", { children: "Animations automatically reduce for users who have the Reduce Motion preference enabled on their device." })
        ] }),
        /* @__PURE__ */ jsx("h2", { children: "Report an issue" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "If you encounter any accessibility barrier on this site, please contact us and we will address it promptly. You can reach us by phone at",
          " ",
          /* @__PURE__ */ jsx("a", { href: "tel:+13302427203", children: "(330) 242-7203" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "policy-note", children: "This statement is provided for general informational purposes and is not legal advice. Please review it with your own legal counsel to confirm it fits your specific situation." })
      ]
    }
  );
}
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}
function MobileCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "fixed bottom-4 left-4 right-4 z-50 md:hidden", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#43566b]/95 backdrop-blur-md p-2.5 shadow-[0_18px_40px_-12px_rgba(67,86,107,0.7)]", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "tel:+13302427203",
          className: "flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-sans font-medium tracking-[0.05em] uppercase text-white backdrop-blur-sm transition-all duration-300 active:scale-[0.97]",
          children: [
            /* @__PURE__ */ jsx(Phone, { size: 16, strokeWidth: 1.75 }),
            "Call"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: "/contact",
          onClick: () => window.scrollTo(0, 0),
          className: "group relative flex flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-gold py-3 text-sm font-sans font-semibold tracking-[0.05em] uppercase text-white shadow-[0_8px_20px_-6px_rgba(190,154,74,0.8)] glow-pulse transition-all duration-300 active:scale-[0.97]",
          children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/30 blur-md group-active:[animation:sheen_0.9s_ease]" }),
            "Get a Quote",
            /* @__PURE__ */ jsx(ArrowRight, { size: 15, strokeWidth: 2 })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: `fixed bottom-6 right-6 z-50 hidden md:block transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`,
        children: /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/contact",
            onClick: () => window.scrollTo(0, 0),
            className: "group relative flex items-center gap-2.5 overflow-hidden rounded-full bg-gold px-7 py-4 text-sm font-sans font-semibold tracking-[0.06em] uppercase text-white shadow-[0_16px_36px_-10px_rgba(190,154,74,0.85)] glow-pulse transition-all duration-300 hover:bg-gold/90 active:scale-[0.98]",
            children: [
              /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/30 blur-md group-hover:[animation:sheen_0.9s_ease]" }),
              "Get a Free Quote",
              /* @__PURE__ */ jsx(ArrowRight, { size: 16, strokeWidth: 2, className: "transition-transform duration-300 group-hover:translate-x-1" })
            ]
          }
        )
      }
    )
  ] });
}
const STORAGE_KEY = "cookie-consent";
function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 700);
        return () => clearTimeout(t);
      }
    } catch {
      setVisible(true);
    }
  }, []);
  const respond = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
    }
    setVisible(false);
  };
  return /* @__PURE__ */ jsx(AnimatePresence, { children: visible && /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 60 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 60 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      className: "fixed bottom-24 left-4 right-4 md:left-6 md:right-auto md:bottom-6 md:max-w-md z-[70]",
      role: "region",
      "aria-label": "Cookie consent",
      children: /* @__PURE__ */ jsx("div", { className: "bg-white shadow-[0_12px_40px_rgba(67,86,107,0.18)] border border-[#43566b]/10 rounded-2xl p-6 md:p-7", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center bg-gold/10", children: /* @__PURE__ */ jsx(Cookie, { size: 22, strokeWidth: 1.5, className: "text-gold" }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold mb-1.5", style: { color: "#43566b" }, children: "Pardon the crumbs." }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm leading-relaxed mb-4", style: { color: "#5a7089" }, children: [
            "We use a few cookies to keep this site running smoothly. Don't worry about the mess — tidying up crumbs is kind of our whole thing.",
            " ",
            /* @__PURE__ */ jsx(
              Link,
              {
                href: "/privacy",
                onClick: () => window.scrollTo(0, 0),
                className: "text-gold underline underline-offset-2 hover:opacity-75 transition-opacity",
                children: "See our Privacy Policy"
              }
            ),
            "."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-5", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => respond("accepted"),
                className: "px-6 py-2.5 bg-gold text-white font-sans font-medium text-xs tracking-[0.08em] uppercase hover:bg-gold/90 transition-all duration-300 rounded-sm",
                children: "Sounds Good"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => respond("declined"),
                className: "text-xs font-sans tracking-wide hover:text-gold transition-colors",
                style: { color: "#5a7089" },
                children: "No Thanks"
              }
            )
          ] })
        ] })
      ] }) })
    }
  ) });
}
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" }
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(67,86,107,0.1)]" : "bg-transparent"}`,
        children: [
          /* @__PURE__ */ jsx("a", { href: "#main-content", className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:text-gray-900", children: "Skip to content" }),
          /* @__PURE__ */ jsxs("nav", { className: "container flex items-center justify-between py-4", children: [
            /* @__PURE__ */ jsx(Link, { href: "/", className: "flex items-center gap-3", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/manus-storage/logo_7fd8cea4.png",
                alt: "Polished Maids",
                className: "h-24 w-auto md:h-28"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-10", children: [
              navLinks.map((link) => /* @__PURE__ */ jsx(
                Link,
                {
                  href: link.href,
                  onClick: () => window.scrollTo(0, 0),
                  className: "text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 hover:text-gold",
                  style: { color: location === link.href ? void 0 : "#43566b" },
                  children: /* @__PURE__ */ jsx("span", { className: location === link.href ? "text-gold" : "", children: link.label })
                },
                link.href
              )),
              /* @__PURE__ */ jsx(
                Link,
                {
                  href: "/contact",
                  onClick: () => window.scrollTo(0, 0),
                  className: "ml-4 px-6 py-2.5 border border-gold text-gold text-sm font-medium tracking-[0.05em] uppercase hover:bg-gold hover:text-white transition-all duration-300",
                  children: "Get a Quote"
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setMobileOpen(true),
                className: "md:hidden p-2",
                style: { color: "#43566b" },
                "aria-label": "Open menu",
                "aria-expanded": mobileOpen,
                children: /* @__PURE__ */ jsx(Menu, { size: 26 })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx(AnimatePresence, { children: mobileOpen && /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "md:hidden fixed inset-0 z-[60]",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.25 },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Menu",
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Close menu",
              onClick: () => setMobileOpen(false),
              className: "absolute inset-0 bg-[#43566b]/70 backdrop-blur-sm"
            }
          ),
          /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { x: "100%" },
              animate: { x: 0 },
              exit: { x: "100%" },
              transition: { type: "tween", duration: 0.32, ease: [0.4, 0, 0.2, 1] },
              className: "absolute right-0 top-0 h-full w-[88%] max-w-sm bg-[#43566b] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.5)] flex flex-col overflow-y-auto",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-6 pt-6 pb-4", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: "/manus-storage/logo_7fd8cea4.png",
                      alt: "Polished Maids",
                      className: "h-16 w-auto brightness-0 invert"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      onClick: () => setMobileOpen(false),
                      "aria-label": "Close menu",
                      className: "flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10",
                      children: /* @__PURE__ */ jsx(X, { size: 20 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "mx-6 mb-6 flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5", children: [
                  /* @__PURE__ */ jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
                    /* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" }),
                    /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" })
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: "font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-white/80", children: "Licensed & Insured. Booking now." })
                ] }),
                /* @__PURE__ */ jsx("nav", { className: "flex flex-col px-6", children: navLinks.map((link, i) => {
                  const active = location === link.href;
                  return /* @__PURE__ */ jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, x: 24 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.12 + i * 0.06, duration: 0.3 },
                      children: /* @__PURE__ */ jsxs(
                        Link,
                        {
                          href: link.href,
                          onClick: () => window.scrollTo(0, 0),
                          className: "group flex items-center justify-between border-b border-white/10 py-4",
                          children: [
                            /* @__PURE__ */ jsx(
                              "span",
                              {
                                className: `font-serif text-2xl tracking-wide uppercase transition-colors duration-200 ${active ? "text-gold" : "text-white group-hover:text-gold"}`,
                                children: link.label
                              }
                            ),
                            /* @__PURE__ */ jsx(
                              ArrowRight,
                              {
                                size: 20,
                                className: `transition-all duration-200 ${active ? "text-gold" : "text-white/40 group-hover:translate-x-1 group-hover:text-gold"}`
                              }
                            )
                          ]
                        }
                      )
                    },
                    link.href
                  );
                }) }),
                /* @__PURE__ */ jsxs("div", { className: "px-6 pt-6 flex flex-col gap-3", children: [
                  /* @__PURE__ */ jsxs(
                    "a",
                    {
                      href: "tel:+13302427203",
                      className: "flex items-center justify-center gap-2.5 rounded-lg bg-gold py-4 font-sans text-sm font-semibold tracking-[0.06em] uppercase text-white transition-all duration-300 active:scale-[0.98]",
                      children: [
                        /* @__PURE__ */ jsx(Phone, { size: 17, strokeWidth: 1.75 }),
                        "Call (330) 242-7203"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: "/contact",
                      onClick: () => window.scrollTo(0, 0),
                      className: "flex items-center justify-center gap-2 rounded-lg border border-white/30 py-4 font-sans text-sm font-medium tracking-[0.06em] uppercase text-white transition-all duration-300 hover:bg-white/10 active:scale-[0.98]",
                      children: "Get a Free Quote"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "mt-auto px-6 py-7 space-y-4", children: [
                  /* @__PURE__ */ jsx("div", { className: "h-[1px] w-full bg-white/10" }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-white/65", children: [
                    /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-gold flex-shrink-0", strokeWidth: 1.75 }),
                    /* @__PURE__ */ jsx("span", { className: "font-sans text-sm", children: "Serving all of Northeast Ohio" })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-white/65", children: [
                    /* @__PURE__ */ jsx(Clock, { size: 16, className: "text-gold flex-shrink-0", strokeWidth: 1.75 }),
                    /* @__PURE__ */ jsx("span", { className: "font-sans text-sm", children: "Mon - Sat: 8am - 6pm" })
                  ] })
                ] })
              ]
            }
          )
        ]
      }
    ) })
  ] });
}
function AppRoutes() {
  return /* @__PURE__ */ jsxs(Switch, { children: [
    /* @__PURE__ */ jsx(Route, { path: "/", component: Home }),
    /* @__PURE__ */ jsx(Route, { path: "/about", component: About }),
    /* @__PURE__ */ jsx(Route, { path: "/services", component: Services }),
    /* @__PURE__ */ jsx(Route, { path: "/contact", component: Contact }),
    /* @__PURE__ */ jsx(Route, { path: "/privacy", component: Privacy }),
    /* @__PURE__ */ jsx(Route, { path: "/terms", component: Terms }),
    /* @__PURE__ */ jsx(Route, { path: "/accessibility", component: Accessibility }),
    /* @__PURE__ */ jsx(Route, { path: "/404", component: NotFound }),
    /* @__PURE__ */ jsx(Route, { component: NotFound })
  ] });
}
function App({ ssrPath }) {
  return /* @__PURE__ */ jsx(ErrorBoundary, { children: /* @__PURE__ */ jsx(ThemeProvider, { defaultTheme: "light", children: /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs(Router, { ssrPath, children: [
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "#main-content",
        className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg",
        style: { color: "#43566b" },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ jsx(FloatingBubbles, {}),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(ScrollToTop, {}),
    /* @__PURE__ */ jsx(Navigation, {}),
    /* @__PURE__ */ jsx(
      "main",
      {
        id: "main-content",
        tabIndex: -1,
        className: "relative z-[2] focus:outline-none",
        children: /* @__PURE__ */ jsx(AppRoutes, {})
      }
    ),
    /* @__PURE__ */ jsx(MobileCTA, {}),
    /* @__PURE__ */ jsx(CookieBanner, {})
  ] }) }) }) });
}
const SITE_URL = "https://polished-maids.netlify.app";
const OG_IMAGE = "/manus-storage/owner-jess_9c8b77f2.jpg";
const abs = (p) => `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`;
const pageUrl = (path) => abs(path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`);
const ALL_ROUTES = [
  "/",
  "/about",
  "/services",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility"
];
const SERVICE_AREAS = [
  "Medina",
  "Fairlawn",
  "Wooster",
  "Akron",
  "Canton",
  "Cleveland",
  "Brecksville",
  "Broadview Heights",
  "Brunswick",
  "Wadsworth",
  "Strongsville",
  "North Royalton",
  "Copley",
  "Bath",
  "Seville"
];
const SERVICES_OFFERED = [
  "General Cleaning",
  "Deep Cleaning",
  "AIRBNB & Rentals",
  "New Construction",
  "Commercial Cleaning",
  "Junk Removal",
  "Organizing Solutions"
];
const BUSINESS_ID = `${SITE_URL}/#business`;
function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: "Polished Maids Cleaning Service",
    alternateName: "Polished Maids",
    url: SITE_URL,
    image: abs(OG_IMAGE),
    logo: abs("/manus-storage/logo_7fd8cea4.png"),
    telephone: "+1-330-242-7203",
    email: "polishedmaidsohio@gmail.com",
    priceRange: "$$",
    foundingDate: "2018",
    slogan: "We Love a Mess.",
    description: "Residential and commercial cleaning across Northeast Ohio since 2018. Consistent, detail-oriented service from the same team every visit, always led by the owner.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Seville",
      addressRegion: "OH",
      postalCode: "44273",
      addressCountry: "US"
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: `${city}, OH`
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning Services",
      itemListElement: SERVICES_OFFERED.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s }
      }))
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING_SUMMARY.value,
      reviewCount: RATING_SUMMARY.count,
      bestRating: 5,
      worstRating: 1
    },
    review: REVIEWS.map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.stars,
        bestRating: 5,
        worstRating: 1
      },
      author: { "@type": "Person", name: r.name },
      reviewBody: r.text
    }))
  };
}
function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Polished Maids Cleaning Service",
    publisher: { "@id": BUSINESS_ID }
  };
}
function breadcrumbSchema(path, label) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl(path) }
    ]
  };
}
function getPageMeta(path) {
  const base = { canonical: pageUrl(path), ogImage: abs(OG_IMAGE) };
  switch (path) {
    case "/about":
      return {
        ...base,
        title: "About Polished Maids | Meet Jess, Owner & Founder | NE Ohio Cleaning",
        description: "Meet Jess, the owner of Polished Maids Cleaning Service. Serving Northeast Ohio since 2018 with consistent, detail-oriented residential and commercial cleaning. Same team every visit, always led by the owner.",
        jsonLd: [breadcrumbSchema("/about", "About")]
      };
    case "/services":
      return {
        ...base,
        title: "Cleaning Services | Residential, Commercial & AIRBNB | Polished Maids NE Ohio",
        description: "Explore our full range of cleaning services: residential, commercial, new construction, AIRBNB turnovers, deep cleaning, and more. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio.",
        jsonLd: [breadcrumbSchema("/services", "Services")]
      };
    case "/contact":
      return {
        ...base,
        title: "Contact Polished Maids | Free Cleaning Quote | Northeast Ohio",
        description: "Request your free cleaning quote from Polished Maids. Call (330) 242-7203 or fill out our contact form. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio.",
        jsonLd: [breadcrumbSchema("/contact", "Contact")]
      };
    case "/privacy":
      return {
        ...base,
        title: "Privacy Policy | Polished Maids Cleaning Service",
        description: "How Polished Maids Cleaning Service collects, uses, and protects your personal information.",
        jsonLd: [breadcrumbSchema("/privacy", "Privacy Policy")]
      };
    case "/terms":
      return {
        ...base,
        title: "Terms of Service | Polished Maids Cleaning Service",
        description: "The terms that govern your use of the Polished Maids Cleaning Service website.",
        jsonLd: [breadcrumbSchema("/terms", "Terms of Service")]
      };
    case "/accessibility":
      return {
        ...base,
        title: "Accessibility Statement | Polished Maids Cleaning Service",
        description: "Polished Maids is committed to making its website accessible to everyone, built to WCAG 2.1 AA standards.",
        jsonLd: [breadcrumbSchema("/accessibility", "Accessibility")]
      };
    default:
      return {
        ...base,
        title: "Polished Maids Cleaning Service | Northeast Ohio Residential & Commercial Cleaning",
        description: "Professional residential and commercial cleaning services in Northeast Ohio. Polished Maids serves Medina, Akron, Cleveland, Canton, and surrounding areas. Insured, detail-oriented, and trusted since 2018. Get your free quote today.",
        jsonLd: [businessSchema(), websiteSchema()]
      };
  }
}
function render(path) {
  return renderToString(/* @__PURE__ */ jsx(App, { ssrPath: path }));
}
export {
  ALL_ROUTES,
  SITE_URL,
  getPageMeta,
  render
};
