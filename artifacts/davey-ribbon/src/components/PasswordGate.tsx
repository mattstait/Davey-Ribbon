import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PASSWORD = 'DAVEYRIBBON';
const SESSION_KEY = 'dr_unlocked';

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      setUnlocked(true);
    }
    setReady(true);
  }, []);

  const attempt = () => {
    if (input.trim().toUpperCase() === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setInput('');
    }
  };

  if (!ready) return null;
  if (unlocked) return <>{children}</>;

  return (
    <AnimatePresence>
      <motion.div
        key="gate"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      >
        {/* Noise + vignette */}
        <div className="noise-overlay" />
        <div className="vignette" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="relative z-10 flex flex-col items-center gap-8 px-6 text-center"
        >
          <p className="text-accent uppercase tracking-[0.3em] text-xs font-medium">
            Restricted Access
          </p>

          <h1 className="font-serif text-4xl md:text-6xl text-foreground/90 leading-none">
            Davey Ribbon
          </h1>

          <div className="w-12 h-[1px] bg-accent/60" />

          <p className="text-muted-foreground text-sm tracking-widest uppercase max-w-xs">
            Enter the password to continue
          </p>

          <div className="flex flex-col items-center gap-4 w-full max-w-xs">
            <input
              type="password"
              value={input}
              onChange={e => { setInput(e.target.value); setError(false); }}
              onKeyDown={e => e.key === 'Enter' && attempt()}
              autoFocus
              placeholder="••••••••••••"
              className="w-full bg-transparent border border-foreground/20 focus:border-accent outline-none px-4 py-3 text-center text-foreground tracking-widest font-serif text-lg placeholder:text-muted-foreground/40 transition-colors duration-300"
              data-testid="input-password"
            />

            <AnimatePresence>
              {error && (
                <motion.p
                  key="err"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-accent text-xs tracking-widest uppercase"
                >
                  Incorrect password
                </motion.p>
              )}
            </AnimatePresence>

            <button
              onClick={attempt}
              data-testid="button-enter"
              className="w-full px-6 py-3 border border-foreground/20 hover:border-accent hover:bg-accent/10 hover:text-white transition-all duration-500 uppercase tracking-widest text-sm text-foreground/80"
            >
              Enter
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
