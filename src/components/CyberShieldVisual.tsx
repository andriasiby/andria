import { motion, useReducedMotion } from 'framer-motion';
import { Lock, Radar, Shield, Terminal } from 'lucide-react';

const FLOATING_NODES = [
  { id: 'n1', top: '10%', left: '12%', label: 'SOC', delay: 0 },
  { id: 'n2', top: '18%', right: '8%', label: 'LINUX', delay: 0.6 },
  { id: 'n3', bottom: '18%', left: '6%', label: 'AI+SEC', delay: 1.2 },
  { id: 'n4', bottom: '10%', right: '14%', label: 'NET', delay: 1.8 },
];

export function CyberShieldVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center select-none">
      {/* Soft coffee-amber radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(166,107,66,0.22)_0%,rgba(81,51,33,0.12)_48%,transparent_74%)] blur-2xl"
      />

      {/* SVG Network Connections & Orbital Rings */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="coffeeRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A27E" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#A66B42" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#C9A27E" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Outer dashed telemetry ring */}
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="rgba(201,162,126,0.16)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* Middle architectural ring */}
        <circle
          cx="200"
          cy="200"
          r="138"
          fill="none"
          stroke="url(#coffeeRingGrad)"
          strokeWidth="1.5"
        />

        {/* Inner radar ring */}
        <circle
          cx="200"
          cy="200"
          r="96"
          fill="rgba(33,21,15,0.45)"
          stroke="rgba(201,162,126,0.2)"
          strokeWidth="1"
        />

        {/* Subtle network connection lines */}
        <line x1="65" y1="78" x2="145" y2="145" stroke="rgba(201,162,126,0.18)" strokeWidth="1" />
        <line x1="335" y1="88" x2="255" y2="145" stroke="rgba(201,162,126,0.18)" strokeWidth="1" />
        <line x1="58" y1="312" x2="145" y2="255" stroke="rgba(201,162,126,0.18)" strokeWidth="1" />
        <line x1="330" y1="320" x2="255" y2="255" stroke="rgba(201,162,126,0.18)" strokeWidth="1" />
      </svg>

      {/* Controlled gentle orbital arc */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-[15%] rounded-full border border-transparent border-t-[#C9A27E]/45 border-r-[#A66B42]/20"
        />
      )}

      {/* Center Security Core */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="coffee-glass relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full shadow-[0_0_60px_-15px_rgba(166,107,66,0.38)] sm:h-48 sm:w-48"
      >
        <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9A27E]/30 bg-[#170F0B]/90 text-[#C9A27E]">
          <Shield className="h-7 w-7" />
        </div>
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#C9A27E] uppercase">
          DEFENSE CORE
        </span>
        <span className="mt-1 font-display text-sm font-bold text-[#F1E6D8]">
          SOC &amp; AI LAB
        </span>
        <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-[#C9A27E]/20 bg-[#170F0B]/80 px-2.5 py-0.5 text-[10px] font-mono text-[#B5A394]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A66B42]" />
          MONITORING
        </div>
      </motion.div>

      {/* Floating telemetry badges */}
      {FLOATING_NODES.map((node) => (
        <motion.div
          key={node.id}
          style={{
            top: node.top,
            bottom: node.bottom,
            left: node.left,
            right: node.right,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -6, 0] }
          }
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: node.delay,
          }}
          className="coffee-glass absolute z-20 flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-mono text-[#F1E6D8] shadow-lg"
        >
          {node.label === 'SOC' && <Radar className="h-3.5 w-3.5 text-[#C9A27E]" />}
          {node.label === 'LINUX' && <Terminal className="h-3.5 w-3.5 text-[#C9A27E]" />}
          {node.label === 'AI+SEC' && <Shield className="h-3.5 w-3.5 text-[#C9A27E]" />}
          {node.label === 'NET' && <Lock className="h-3.5 w-3.5 text-[#C9A27E]" />}
          <span>{node.label}</span>
        </motion.div>
      ))}

      {/* Terminal-inspired decorative bottom bar */}
      <div className="coffee-glass absolute -bottom-2 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-xl px-4 py-2 text-[11px] font-mono text-[#B5A394] sm:flex">
        <span className="text-[#C9A27E]">$</span>
        <span className="whitespace-nowrap">
          status: <span className="text-[#F1E6D8]">learning &amp; building</span>
        </span>
      </div>
    </div>
  );
}
