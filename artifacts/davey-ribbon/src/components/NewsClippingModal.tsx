import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import parkStatue from '@assets/ChatGPT_Image_Jul_19,_2026,_07_38_25_AM_1784412665931.jpg';

export default function NewsClippingModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Trigger — newspaper clipping card */}
      <div className="flex justify-center mt-16 mb-4 px-4">
        <motion.button
          onClick={() => setOpen(true)}
          data-testid="button-read-report"
          whileHover={{ scale: 1.02, y: -4 }}
          initial={{}}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="group relative w-full max-w-sm text-left cursor-pointer"
          style={{
            background: 'hsl(40 18% 11%)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.7), 0 2px 8px rgba(0,0,0,0.5)',
          }}
        >
          {/* Paper grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
          {/* Top accent */}
          <div className="h-[2px] bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

          <div className="px-6 pt-4 pb-5 space-y-3">
            {/* Masthead */}
            <p className="text-accent/70 uppercase tracking-[0.3em] text-[9px] font-medium border-b border-foreground/10 pb-2">
              Cyclone Cove Coastal Register · Special Report
            </p>

            {/* Headline */}
            <h3 className="font-serif text-foreground/90 text-lg leading-snug">
              The Legend of Davey Ribbon
            </h3>

            {/* Teaser */}
            <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
              In the small New South Wales town of Cyclone Cove, the statue in June Park is the reminder of a dark and terrible past…
            </p>

            {/* CTA */}
            <div className="flex items-center gap-2 pt-1">
              <span className="uppercase tracking-[0.25em] text-[10px] font-medium text-accent group-hover:text-accent/80 transition-colors duration-300">
                Read the Report
              </span>
              <span className="text-accent/60 group-hover:translate-x-1 transition-transform duration-300 text-xs">→</span>
            </div>
          </div>

          {/* Bottom accent */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        </motion.button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="clipping-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-sm"
            onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <motion.div
              key="clipping-panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="relative w-full max-w-2xl max-h-[85vh] flex flex-col"
              style={{ background: 'hsl(40 18% 10%)' }}
            >
              {/* Paper grain overlay */}
              <div
                className="pointer-events-none absolute inset-0 z-10 opacity-[0.06]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Top border accent */}
              <div className="shrink-0 h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

              {/* Header */}
              <div className="shrink-0 px-8 pt-8 pb-6 border-b border-foreground/10">
                <p className="text-accent uppercase tracking-[0.3em] text-[10px] font-medium mb-3">
                  Cyclone Cove Coastal Register · Special Report
                </p>
                <h2 className="font-serif text-2xl md:text-3xl text-foreground/90 leading-tight">
                  The Legend of Davey Ribbon
                </h2>
                <p className="text-muted-foreground text-xs tracking-widest uppercase mt-2">
                  A Town That Cannot Forget
                </p>
              </div>

              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                data-testid="button-close-report"
                className="absolute top-5 right-5 z-20 text-muted-foreground hover:text-white transition-colors duration-300"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable body */}
              <div className="overflow-y-auto flex-1 px-8 py-8 space-y-6 text-base text-foreground/70 leading-relaxed font-sans scrollbar-thin scrollbar-track-transparent scrollbar-thumb-foreground/10">

                <p>
                  In the small New South Wales town of Cyclone Cove, this statue in June Park is the reminder of a dark and terrible past. Anonymously conceived and built, it stands as a true testament to the legend of Davey Ribbon — a boy who went missing (presumed murdered) over forty years ago.
                </p>

                <figure className="my-2">
                  <img
                    src={parkStatue}
                    alt="The anonymous statue in June Park, Cyclone Cove"
                    className="w-full object-cover grayscale contrast-[1.1] brightness-90"
                    style={{ maxHeight: '580px', objectPosition: 'center top' }}
                  />
                  <figcaption className="text-center text-[10px] tracking-widest uppercase text-muted-foreground/60 mt-2">
                    Anonymous statue, June Park — photographer unknown
                  </figcaption>
                </figure>

                <p>
                  In a shocking crime that remains largely unsolved, a farmer in his seventies named Reginald Avery raped and murdered local school girl Janice Capeshaw. What the perpetrator did not initially know, however, was that his crime had a silent witness: David Ribera — a young boy with a rare form of autism who was known to the populace of Cyclone Cove as Davey Ribbon. This was due to his outward infatuation with the material — a product his mother sold as decorative wares. According to Reginald, this young and handicapped boy wandered into his sadistic fun and games. Consequently, Reginald killed him also — torturing the innocent after impaling him on a nearby tree. Despite Reginald's repeated and often graphic confessions, no remains of the boy were ever found — and this mystery only compounds a series of mysteries that have given rise to a local urban legend.
                </p>

                <p>
                  For there was another witness to Reginald's depravity that night: Angus Fischer. Mr. Fischer, who was a young man at the time, had made a desperate attempt to save the poor girl's life before her fate was dealt. Although this heroic act no doubt cost him his life, Reginald swears the boy escaped, plunging deep into the woods as a memorable storm plowed through town — a storm that caused severe flash flooding and is still talked about by those who remember after a few pints at the Delta Bronze.
                </p>

                <Confession>
                  He never would have gotten away if it wasn't for the storm, Reginald proclaims in his confession. It came out of nowhere. I'm a good hunter in these parts, folks know that — and folks know I'd never let anything out of my sight before catching it and killing it. That young boy wasn't any different. Except…
                </Confession>

                <p className="italic text-muted-foreground text-sm">
                  Here the killer pauses and needs to be urged on by an unseen detective.
                </p>

                <Confession>
                  Except that boy… I swear he hypnotized me somehow. And I had to finish him off.
                </Confession>

                <p className="italic text-muted-foreground text-sm">
                  In the videotaped confession, Reginald's eyes glaze over and he looks away from the camera.
                </p>

                <Confession>
                  I finished him by sticking a tree branch right through his chest. I speared that little son of a bitch like he was a vampire. The boy was dead, and there isn't anything you can tell me to make me think otherwise.
                </Confession>

                <p>
                  And so we come full circle and back to the heart of the mystery: what happened to Davey Ribbon and Angus Fischer on that terrible night in 1969?
                </p>

                <Divider />

                <p>
                  In the aftermath of Janice's body being discovered, Reginald Avery had eventually come to the authorities of his own violation, declaring his guilt. But it wasn't a festering conscience or remorse that finally led him to a single cell to await judgement — it was simple curiosity. For not only had he strangled Janice, but he also had taken the life of a child with an intellectual disability.
                </p>

                <p className="font-serif italic text-foreground/80 text-lg">
                  Where was the boy's body now?
                </p>

                <p>
                  Later, he would accompany local law enforcement personnel up to the scene of the crime: an ominous circle of land inside Wyvern Way strangely untouched by the greenery prevalent everywhere else. It was here, among skeletal Sheoaks and withered grassland, where the entire drama played out. Surefooted and confident, a man soon to be on death row had described in clinical detail his version of events — beginning with an abduction and ending with a futile chase through Wyvern Way.
                </p>

                <Confession>
                  I'd been watching her for a while, of course — but you already know that. Had this place picked out a few weeks back, too. Seemed perfect what with those natural boundaries of dead grass and all — almost like a circle made for a sacrifice, you know, like they used to do in primitive times? Anyway, I drove into town just like I do every Friday morning for supplies and there she was coming out of a store like a gift, all dolled up like usual and smiling at me flirtatious like — as if she knew all the fantasies I'd been having and secretly wanted me to go through with it all.
                </Confession>

                <p className="italic text-muted-foreground text-sm">
                  We should note here the delusional nature of Reginald's own mental illness — the way certain individuals will perceive a skewed reality. With a relatively small population in 1969, most of Cyclone Cove's citizens were aware of each other — and Janice Capeshaw's reputation was in good standing. Liked by all and president of her student body, she had yet to express any notable interest in dating and was certainly not prone to amorous behaviour.
                </p>

                <Confession>
                  I drove back to her school later that day after the bell rang and followed her home in my truck. Most nights, she has at least one friend trailing along with her — but not this Friday. No siree. You can be sure the gods were smiling down on me on this particular night. And was it easy? You betcha! As easy as asking her for directions. When she leaned in… well, you know all the rest. I saw in the papers how one reporter got a shot of her school books scattered all over the footpath and street. Kind of poetic, wasn't it? If that young fella doesn't win some kind of award I will be disappointed…
                </Confession>

                <p>
                  It's at this part of the story we can abstain from the particulars — for there are no adequate words to make sense of a young girl's innocence lost in such tragic circumstances.
                </p>

                <Confession>
                  I didn't see the other fella, Angus, until after I was done and it started raining. He was crouching by one of the logs the joggers use for sittin', just as scared as you please. Pulled him out by the scruff of his neck and kicked him to the ground, right beside Janice. We went through a silly game of him pleading his case — but I couldn't let him live, of course. Not after what he seen me do — and I was just about to go through with it, too… but then that boy walked out of them woods.
                </Confession>

                <p className="italic text-muted-foreground text-sm">
                  It should be noted here that all forensic evidence gathered after the event points to Reginald Avery being true to his word. The science used at the time — although primitive by modern standards — still tells a revealing picture. Not only are Angus Fischer's footprints legible in the dirt, there are also smaller ones befitting a younger male: tread marks identical to the sneaker pattern worn by Davey Ribbon on the night in question.
                </p>

                <Confession>
                  At first I couldn't get over what I was seeing — him covered in all those blue ribbons like that. They were everywhere! I thought to myself this had to be some kind of crazy dream — and not a good one, either. What were the chances of two strangers being up in the hills on that night? Davey's eyes were wide, like he was staring straight into my soul. And my concentration, it slipped…
                </Confession>

                <p>
                  According to Reginald, this brief lapse gave his captive a window of time to make an escape, bolting away from the scene and into the outlying woods. After a small chase ensued, Reginald gave up and returned to the boy who stood still in the clearing, oblivious to his predicament.
                </p>

                <Confession>
                  Was I mad? You bet I was. Fuming. Damn kids ruining my plans and now I was probably going to jail, for sure. It was raining harder than ever by then — but I could still see the kid clearly through the downpour — covered in all those ribbons, waving his fingers, and grinning at me like an idiot. I didn't start out to do him any harm, you understand — it wasn't like that. But there was something weird about his eyes… and I had to snuff out that light.
                </Confession>

                <p>
                  We can only imagine what Davey went through next — but as an act of evil it has reverberated through time to be whispered about around campfires — and even brought to stunning life in this clay sculpture. If we are to believe Reginald's story, this gross act of impaling wasn't even the final insult. For his urge to 'snuff out Davey's light' would ultimately prove to be a literal act.
                </p>

                <Confession>
                  I took out his eyes. Reginald is quoted as saying, pointing to the exact tree where he did his deed. God help me, I took out the boy's eyes so he couldn't look at me like that anymore.
                </Confession>

                <Divider />

                <p>
                  So where does this leave us now? Despite the absence of two bodies, one was positively identified — and on the 10th of August 1977, Reginald Avery died in a strange car accident while being transferred between jail cells. Secreted into legend, the mystery of Davey's whereabouts — and of Angus Fischer's — still plays on the psyche of this small but wealthy Australian town.
                </p>

                <p>
                  Put on the map by Arzachel Systems Conglomerate — the digital software fortress built by computer magnate Samara Reagan — Cyclone Cove seems to balance precariously between archaic superstition and modern rationality. For many citizens still believe in Davey's legacy. And they express this not just in portraits, graffiti, or macabre sculptures — they believe he's coming back to the town that abandoned him.
                </p>

                <blockquote className="border-l-2 border-accent/50 pl-5 py-1 font-serif italic text-foreground/80 text-lg">
                  "He's returning," says 75-year-old Mrs. Herzberg, now a retired high school teacher. Although Mrs. Herzberg grew up with stories of Davey Ribbon from a young age, her sentiments seem to be echoed by a broad spectrum. "Make no mistake. He's coming back to Cyclone Cove — and all will be punished."
                </blockquote>

                {/* Bottom breathing room */}
                <div className="h-4" />
              </div>

              {/* Bottom border accent */}
              <div className="shrink-0 h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Confession({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-primary/40 pl-5 py-1 text-foreground/60 italic">
      {children}
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <span className="text-accent/50 tracking-widest text-xs">✦ ✦ ✦</span>
    </div>
  );
}
