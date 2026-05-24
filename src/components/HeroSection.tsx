import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroVideo from "@/assets/hero-diriyah.mp4.asset.json";
import heritageVideo from "@/assets/heritage-clip.mp4.asset.json";

const clips = [heroVideo.url, heritageVideo.url];

const HeroSection = () => {
  const { lang } = useLanguage();
  const t = content[lang].hero;
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    v.play().catch(() => {});
  }, [index]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={clips[index]}
          autoPlay
          muted
          playsInline
          onEnded={() => setIndex((i) => (i + 1) % clips.length)}
          className="h-full w-full object-cover"
          aria-label="Saudi heritage montage"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
      </div>


      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="mb-6 gold-divider mx-auto w-24" />
          <h1 className="font-arabic text-5xl font-bold leading-[1.6] pb-2 text-primary md:text-7xl lg:text-8xl">
            {t.title}
          </h1>
          <div className="mt-6 gold-divider mx-auto w-24" />
        </motion.div>

        <motion.p
          className="mx-auto mt-8 max-w-2xl text-lg text-foreground/70 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <a
            href="#story"
            className="inline-flex flex-col items-center gap-2 text-sm text-primary/70 transition-colors hover:text-primary"
          >
            {t.scroll}
            <ChevronDown className="h-5 w-5 animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
