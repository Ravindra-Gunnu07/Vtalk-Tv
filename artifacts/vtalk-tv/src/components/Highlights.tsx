import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlightsData = [
  {
    title: "23K+ YouTube Subscribers",
    description: "A rapidly growing community of highly engaged viewers tuning in daily.",
    accent: "bg-red-500",
  },
  {
    title: "50+ Live Shows Aired",
    description: "Consistent, high-quality broadcast programming covering the topics that matter.",
    accent: "bg-blue-500",
  },
  {
    title: "100+ Public Personalities",
    description: "Exclusive interviews with political figures, thought leaders, and industry experts.",
    accent: "bg-indigo-500",
  },
  {
    title: "5 Years of Excellence",
    description: "Half a decade of delivering trusted news and uncompromising journalistic integrity.",
    accent: "bg-purple-500",
  },
  {
    title: "Nationwide Reach",
    description: "Broadcasting to audiences across all 50 states via digital and cable syndication.",
    accent: "bg-teal-500",
  },
  {
    title: "Award-Winning Journalism",
    description: "Recognized by industry peers for outstanding investigative reporting and coverage.",
    accent: "bg-amber-500",
  },
];

export default function Highlights() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
    inViewThreshold: 0.7,
  });
  
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setPrevBtnEnabled(emblaApi.canScrollPrev());
      setNextBtnEnabled(emblaApi.canScrollNext());
    };

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi]);

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <section id="highlights" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">Our Impact</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground">By The Numbers</h3>
          </motion.div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:bg-muted"
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              data-testid="button-carousel-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:bg-muted"
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              data-testid="button-carousel-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex backface-hidden -ml-4">
              {highlightsData.map((highlight, index) => (
                <div key={index} className="flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 min-w-0">
                  <Card className="h-full border-border bg-background hover:shadow-lg transition-shadow overflow-hidden relative group">
                    <div className={`absolute top-0 left-0 right-0 h-2 ${highlight.accent} transform origin-left group-hover:scale-y-150 transition-transform`} />
                    <CardContent className="p-6 pt-8 flex flex-col h-full justify-between gap-4">
                      <div>
                        <h4 className="text-2xl font-bold text-foreground mb-3 leading-tight">
                          {highlight.title}
                        </h4>
                        <p className="text-muted-foreground">
                          {highlight.description}
                        </p>
                      </div>
                      <div className="w-10 h-1 bg-border rounded-full mt-4 group-hover:bg-primary/50 transition-colors" />
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
