import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconShield } from './icons';

const KEY = 'alluvi-consent';

/** Privacy / cookie consent banner — shows once until dismissed. */
export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!localStorage.getItem(KEY)) setShow(true);
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  function dismiss() {
    localStorage.setItem(KEY, '1');
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 left-3 right-3 z-[59] mx-auto max-w-md lg:bottom-6 lg:left-6 lg:right-auto"
        >
          <div className="glass flex items-start gap-3 rounded-2xl p-4">
            <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
            <div className="flex-1">
              <p className="text-[0.82rem] leading-relaxed text-ink-soft">
                We use essential cookies to run this research catalogue and
                improve your experience.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={dismiss}
                  className="btn btn-primary px-4 py-2 text-xs"
                >
                  Accept
                </button>
                <button
                  onClick={dismiss}
                  className="btn btn-ghost px-4 py-2 text-xs"
                >
                  Essential only
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
