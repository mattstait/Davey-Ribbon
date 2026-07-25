import { motion, useScroll, useTransform } from 'framer-motion';
import darkCribLogo from '@assets/Dark_Crib_Publishing_1_1784410749777.jpg';
import coverImage from "@assets/MTAIT_DAVEYRIBBON_2_1784175032409.jpg";
import inkIllustration from "@assets/Davey_Ribbon_4_1784175049097.jpg";
import heroArt from "@assets/Ribbon_2_1784176637545.jpg";
import parkStatue from "@assets/Park_1784184135766.jpg";
import { useEffect } from 'react';
import NewsClippingModal from '@/components/NewsClippingModal';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, delay, ease: [0.2, 0.65, 0.3, 0.9] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  useEffect(() => {
    // Force dark mode class on html just in case
    document.documentElement.classList.add('dark');
  }, []);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-accent/30 selection:text-white">
      {/* Texture Overlays */}
      <div className="noise-overlay" />
      <div className="vignette" />

      {/* 1. HERO SECTION */}
      <section className="relative h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-20">
        {/* Hero background — spooky artwork */}
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroArt})` }}
          />
          {/* Dark veil: heavy at top and bottom, lighter in centre so the figure shows */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
          {/* Side fades to blend into page */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        </motion.div>

        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.25em' }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          >
            <p className="text-accent uppercase text-xs md:text-sm tracking-widest mb-12 font-medium">
              A Novel by Matthew Tait
            </p>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="font-serif text-5xl md:text-8xl lg:text-[10rem] font-bold text-white leading-none tracking-tighter mb-8"
          >
            DAVEY
            <br />
            RIBBON
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 2 }}
            className="max-w-2xl mx-auto"
          >
            <p className="text-xl md:text-2xl text-muted-foreground font-serif italic mb-8">
              "Some towns have ghost stories. <br className="hidden md:block" />
              <span className="text-foreground/90">Cyclone Cove has Davey Ribbon.</span>"
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2.8 }}
            className="uppercase tracking-[0.3em] text-xs md:text-sm font-medium mb-16"
            style={{ color: 'hsl(5 70% 62%)' }}
          >
            Arriving October, 2026
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="animate-bounce"
          >
            <div className="w-[1px] h-16 bg-gradient-to-b from-muted-foreground/0 via-muted-foreground/50 to-muted-foreground/0" />
          </motion.div>
        </div>
      </section>

      {/* 2. EVIDENCE (COVER & BUY) */}
      <section className="relative z-10 py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <FadeIn>
              <div className="relative aspect-[2/3] max-w-md mx-auto group">
                <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <img 
                  src={coverImage} 
                  alt="Davey Ribbon Cover" 
                  className="w-full h-full object-cover shadow-2xl shadow-black/80 ring-1 ring-white/10 grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </FadeIn>
            
            <div className="flex flex-col justify-center space-y-12">
              <FadeIn delay={0.2}>
                <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
                  The Legend Returns
                </h2>
                <div className="w-12 h-[1px] bg-accent mb-8" />
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                  Hidden among the windswept sheoaks of Cyclone Cove lies Wyvern Way, where decades ago a young boy witnessed something no child ever should. What happened that day should have been forgotten. Instead, it became a legend.
                </p>
                <div className="flex items-center justify-center px-6 py-4 border border-foreground/10 uppercase tracking-widest text-sm text-muted-foreground/40 cursor-default select-none">
                  Available October 2026
                </div>

                {/* Award nomination */}
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex-1 h-[1px] bg-foreground/10" />
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 text-center leading-relaxed">
                    Nominated · Best Novel<br />
                    Australasian Shadows Awards 2014
                  </p>
                  <div className="flex-1 h-[1px] bg-foreground/10" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PULL QUOTE */}
      <section className="relative py-32 md:py-48 px-6 bg-black/50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <FadeIn>
            <span className="font-serif text-8xl text-accent/40 absolute -top-12 -left-8 md:-left-16 leading-none">"</span>
            <blockquote className="font-serif text-2xl md:text-4xl lg:text-5xl text-foreground/90 leading-tight md:leading-tight italic">
              Everyone in Cyclone Cove knows the story of Davey Ribbon.<br className="hidden md:block" />
              <span className="text-foreground/70">Nobody tells it the same way twice.</span>
            </blockquote>
          </FadeIn>
        </div>
      </section>

      {/* 3b. READ THE REPORT trigger */}
      <div className="relative z-10">
        <NewsClippingModal />
      </div>

      {/* 4. SYNOPSIS CONTINUED & INK ART */}
      <section className="relative py-24 md:py-40 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="md:col-span-5 order-2 md:order-1">
              <FadeIn>
                <div className="sticky top-24 relative ring-1 ring-white/5 bg-background p-2">
                  <img 
                    src={inkIllustration} 
                    alt="Davey Ribbon Interior Art" 
                    className="w-full h-auto grayscale opacity-80 mix-blend-lighten"
                  />
                  <p className="mt-4 text-xs tracking-widest text-muted-foreground uppercase text-center font-serif">
                    Exhibit A: Recovered Sketch
                  </p>
                </div>
              </FadeIn>
            </div>
            
            <div className="md:col-span-7 order-1 md:order-2 space-y-8 text-lg text-muted-foreground leading-relaxed">
              <FadeIn>
                <p>
                  Now the quiet coastal town lives beneath the shadow of old secrets. The powerful Azarcheal Systems Conglomerate has transformed Cyclone Cove into one of Australia's most technologically advanced communities, while rumours of strange happenings continue to drift through its streets like sea mist.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p>
                  From the hilltop mansion of the enigmatic Norman Perks to the whispered stories shared by local children, one name refuses to disappear.
                </p>
                <p className="mt-4 font-serif italic text-2xl text-foreground/90">
                  Davey Ribbon.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <p>
                  Some believe he was a gifted child. Others insist he never truly left Wyvern Way. As the Drowned Coast Carnival arrives and the past begins to stir, the lives of children and adults alike are drawn towards a reckoning decades in the making.
                </p>
                <p className="mt-6 text-foreground font-serif italic text-xl">
                  Because every town has its ghost story. Cyclone Cove has Davey Ribbon.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REVIEWS */}
      <section className="relative py-24 px-6 bg-black">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <h3 className="text-xs tracking-[0.3em] uppercase text-center text-muted-foreground mb-16">
              Critical Reception
            </h3>
          </FadeIn>
          
          <div className="grid md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-foreground/10">
            {[
              {
                quote: "In a plot as tangled as the ribbons flowing from Davey Ribbon's hands, Matthew Tait takes the reader on a roller coaster ride through the secrets of Cyclone Cove. All will be revealed by the story's climatic end. I believe Davey Ribbon is Matthew Tait's best work to date, a page-turner from start to finish.",
                author: ""
              },
              {
                quote: "It begins with a gruesome murder and a very strange boy. What follows is a gentle stroll down a path with many forks. By the time you realise you are in very dark woods, it's too late.\n\nCharacter rich, well written and delightfully chilling. Davey Ribbon is a must read for fans of Matthew Tait.",
                author: ""
              },
              {
                quote: "Great read! It has all the hallmarks of small-town gone bad that reminds me of one of King's small-town horrors. Highly recommended!",
                author: ""
              }
            ].map((review, i) => (
              <FadeIn key={i} delay={i * 0.2} className="pt-12 md:pt-0 md:px-12 first:pt-0 first:px-0">
                <blockquote className="space-y-6 flex flex-col h-full justify-between">
                  <div className="font-serif text-xl md:text-2xl text-foreground/80 italic leading-snug space-y-4">
                    {review.quote.split('\n\n').map((para, j) => (
                      <p key={j}>{j === 0 ? `"${para}` : para}{j === review.quote.split('\n\n').length - 1 ? '"' : ''}</p>
                    ))}
                  </div>
                  {review.author && (
                    <footer className="text-xs uppercase tracking-widest text-accent font-medium">
                      — {review.author}
                    </footer>
                  )}
                </blockquote>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AUTHOR INTERVIEW */}
      <section className="relative py-32 md:py-48 px-6 overflow-hidden">
        {/* Subtle background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${parkStatue})` }}
        />
        <div className="absolute inset-0 bg-background/82" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="relative z-10 container mx-auto max-w-3xl">
          <FadeIn>
            <div className="mb-20 text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">A Conversation with Matthew Tait</h2>
              <div className="w-12 h-[1px] bg-primary mx-auto" />
            </div>
          </FadeIn>

          <div className="space-y-16">
            {[
              {
                q: "Where did the idea of the book come from?",
                a: "Years ago (I think this may have been as far back as 2006), my younger brother and I decided to brainstorm a collaborative effort of dark fiction. We are both cut from similar creative cloth (he a talented illustrator), myself having a life-long fixation with the horror genre. It was a brief session … but he provided me with a few illustrations that would eventually germinate into what would become %%Davey Ribbon%%. Mainly, this was an ambitious attempt to pay homage to the stories I grew up with featuring small town myths. I had already pursued a world-building path with the broader arc of a story called %%The Hope of Kinfold%%. Now it was time to scale the canvas down — to use a modern Australian town and its populace as the setting for a bubbling cauldron. The trick was sculpting a worthy antagonist … creating a fiend almost child-like in its sense of manipulating humans."
              },
              {
                q: "What genre does your book fall under?",
                a: "Old school Horror Fiction."
              },
              {
                q: "What actors would you choose to play the part in a movie rendition?",
                a: "I wouldn't want to give away the title character with an image … or others, for that matter. The beauty of the written word is that it creates a lens that is entirely at the discretion of the reader. If you had gone to see %%The Shining%% before actually reading the book, chances are you would see nobody else but Jack Nicholson's face strutting around on those pages. For me, that's limiting.\n\nAll that said, I could easily imagine Timothy Hutton playing Sean Hunt … and perhaps a younger Max Von Sydow playing Norman Perks. If she was at all interested, I'd let Amy Lee of Evanescence play Samara Reagan."
              },
              {
                q: "What is the one sentence synopsis of your book?",
                a: "Nobody tells the story of Davey Ribbon above a whisper."
              },
              {
                q: "How long did it take you to write the first draft of the manuscript?",
                a: "The first, uncertain version of Davey Ribbon was composed in 2013. In early 2026, I went back to the drawing board with the entire project, re-drafting every line in longhand (almost 700 pages) over a seven month period."
              },
              {
                q: "What other books would you compare this to within your genre?",
                a: "The initial seeds were probably planted with King's %%Needful Things%%. But after that, it kind of morphed into more of a ghost story along the lines of the film %%Darkness Falls%%."
              },
              {
                q: "Who or what inspired you to write this book?",
                a: "No one thing, really. Just that it was time to try and dig something big out of the sand."
              },
              {
                q: "What else about the book might pique a reader's interest?",
                a: "For those people who have read and enjoyed %%Ghosts In A Desert World%%, this is Tait shifting gears into the novel format. Although a lot of the story here can be classified as homage, there is also plenty of stuff from my own life — something I'll always try to instil. %%Davey Ribbon%% is about wrongs being made right, but it's also how myths and legends are born … and how they're manipulated over time to be given a second life."
              },
            ].map(({ q, a }, i) => (
              <FadeIn key={i}>
                <div className="space-y-4 border-l border-primary/30 pl-6 md:pl-10">
                  <h4 className="text-xs uppercase tracking-widest text-accent font-bold">{q}</h4>
                  <div className="space-y-4">
                    {a.split('\n\n').map((para, j) => (
                      <p key={j} className="text-lg text-muted-foreground leading-relaxed">
                        {para.split(/(%%[^%]+%%)/g).map((chunk, k) =>
                          chunk.startsWith('%%') && chunk.endsWith('%%')
                            ? <em key={k}>{chunk.slice(2, -2)}</em>
                            : chunk
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="relative py-16 px-6 border-t border-foreground/5 bg-black">
        <div className="container mx-auto max-w-6xl flex flex-col items-center gap-10">

          {/* Logo */}
          <a href="https://matthewtaitauthor.com" target="_blank" rel="noopener noreferrer">
            <img
              src={darkCribLogo}
              alt="Dark Crib Publications"
              className="w-36 md:w-44 opacity-80 hover:opacity-100 transition-opacity duration-500 invert"
            />
          </a>

          {/* Name + copyright */}
          <div className="text-center">
            <p className="font-serif text-2xl text-foreground mb-2">Matthew Tait</p>
            <a
              href="https://matthewtaitauthor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-accent tracking-widest uppercase transition-colors duration-300"
            >
              matthewtaitauthor.com
            </a>
            <p className="text-xs text-muted-foreground/40 tracking-widest uppercase mt-3">
              © {new Date().getFullYear()} All Rights Reserved.
            </p>
          </div>

          {/* External links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs tracking-widest uppercase">
            <a
              href="https://differentmasks.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/60 hover:text-accent transition-colors duration-300"
            >
              Blog
            </a>
            <a
              href="https://matthewtaitauthor.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/60 hover:text-accent transition-colors duration-300"
            >
              Official Site
            </a>
            <a
              href="https://www.facebook.com/mattstait/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/60 hover:text-accent transition-colors duration-300"
            >
              Facebook
            </a>
          </div>

        </div>
      </footer>
    </div>
  );
}
