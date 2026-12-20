import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { playGtaSound } from '@/lib/gtaSound';

export default function NotFound() {
  useEffect(() => {
    playGtaSound('wasted');
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black text-white px-4 overflow-hidden">
      {/* Desaturated red vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.18)_0%,rgba(0,0,0,0.94)_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-scanlines opacity-40" />

      {/* Cinema letterbox bars */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 inset-x-0 h-10 sm:h-16 bg-black" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 inset-x-0 h-10 sm:h-16 bg-black" />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-2xl text-center py-10 px-6 border-y-2 border-vice-red/70 bg-black/75 backdrop-blur-sm"
      >
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/60 mb-2">
          Error 404 · Signal Lost
        </p>

        <h1 className="font-display text-[clamp(3.75rem,18vw,8.5rem)] uppercase tracking-wider text-vice-red gta-text-outline leading-none">
          Wasted
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-white/80 font-medium">
          The page you’re looking for doesn’t exist or moved outside Vice City limits.
        </p>

        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="rounded-none border-2 border-black bg-vice-gold text-black hover:bg-vice-orange font-display text-xl uppercase tracking-wider px-8 h-12 shadow-[4px_4px_0_#000]"
          >
            <Link href="/" onClick={() => playGtaSound('click')}>
              <RotateCcw className="mr-2 h-5 w-5" />
              Respawn at Portfolio
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
