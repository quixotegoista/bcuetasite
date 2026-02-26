"use client";

import { motion } from "framer-motion";

/**
 * Detailed broken Scale of Justice.
 * — Ornate post with ring details and tick marks
 * — Concentric pivot crown
 * — Left arm raised (lighter pan), right arm dropped (heavier)
 * — Left pan: intact bowl with decorative dots
 * — Right pan: deformed, cracked, chipped
 * — Right chain: one bent/broken link
 * — Hairline fractures on post and beam
 * — Floor debris: 3 small shard triangles
 */
export function BrokenScale() {
  return (
    <motion.div
      className="flex items-center justify-center"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
    >
      <svg
        viewBox="0 0 340 270"
        className="h-40 w-auto sm:h-52 md:h-60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Balança da justiça quebrada"
      >
        {/* ── BASE ── */}
        <rect x="136" y="244" width="68" height="8" rx="1.5"
          stroke="white" strokeWidth=".8" strokeOpacity=".28" />
        <line x1="136" y1="248" x2="204" y2="248"
          stroke="white" strokeWidth="2.4" strokeOpacity=".56" />
        <path d="M136 248 L116 260 L100 260" stroke="white" strokeWidth="2" strokeOpacity=".46" fill="none" />
        <line x1="92" y1="260" x2="108" y2="260" stroke="white" strokeWidth="2.6" strokeOpacity=".42" />
        <rect x="88" y="258" width="22" height="6" rx="1.5"
          stroke="white" strokeWidth=".8" strokeOpacity=".24" />
        <path d="M204 248 L224 260 L240 260" stroke="white" strokeWidth="2" strokeOpacity=".46" fill="none" />
        <line x1="232" y1="260" x2="248" y2="260" stroke="white" strokeWidth="2.6" strokeOpacity=".42" />
        <rect x="228" y="258" width="22" height="6" rx="1.5"
          stroke="white" strokeWidth=".8" strokeOpacity=".24" />

        {/* ── POST ── */}
        <line x1="170" y1="42" x2="170" y2="248" stroke="white" strokeWidth="3" strokeOpacity=".64" />
        {/* Fine side lines */}
        <line x1="167.5" y1="42" x2="167.5" y2="248" stroke="white" strokeWidth=".5" strokeOpacity=".09" />
        <line x1="172.5" y1="42" x2="172.5" y2="248" stroke="white" strokeWidth=".5" strokeOpacity=".09" />
        {/* Decorative rings */}
        <ellipse cx="170" cy="88"  rx="8" ry="4" stroke="white" strokeWidth="1.3" strokeOpacity=".3" />
        <ellipse cx="170" cy="148" rx="8" ry="4" stroke="white" strokeWidth="1.3" strokeOpacity=".22" />
        <ellipse cx="170" cy="204" rx="8" ry="4" stroke="white" strokeWidth="1.2" strokeOpacity=".17" />
        {/* Tick marks */}
        <line x1="166" y1="118" x2="174" y2="118" stroke="white" strokeWidth=".7" strokeOpacity=".16" />
        <line x1="166" y1="178" x2="174" y2="178" stroke="white" strokeWidth=".7" strokeOpacity=".16" />
        {/* Post fractures */}
        <motion.path d="M167 98 L173 112 L168 124 L172 132"
          stroke="white" strokeWidth="1.1" strokeOpacity=".26" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.7, ease: "easeOut" }} />
        <motion.path d="M170 160 L165 168 L169 175"
          stroke="white" strokeWidth=".85" strokeOpacity=".18" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} />

        {/* ── PIVOT CROWN ── */}
        <circle cx="170" cy="42" r="18" stroke="white" strokeWidth=".7" strokeOpacity=".12" />
        <circle cx="170" cy="42" r="13" stroke="white" strokeWidth="1"  strokeOpacity=".25" />
        <circle cx="170" cy="42" r="8"  stroke="white" strokeWidth="1.6" strokeOpacity=".50" />
        <circle cx="170" cy="42" r="3.5" stroke="white" strokeWidth="1.3" strokeOpacity=".66" />
        <circle cx="170" cy="42" r="1.5" fill="white" fillOpacity=".4" />
        {/* Spokes */}
        <line x1="170" y1="24" x2="170" y2="30" stroke="white" strokeWidth="1.2" strokeOpacity=".36" />
        <line x1="188" y1="42" x2="182" y2="42" stroke="white" strokeWidth="1.2" strokeOpacity=".36" />
        <line x1="152" y1="42" x2="158" y2="42" stroke="white" strokeWidth="1.2" strokeOpacity=".36" />
        <line x1="182" y1="30" x2="178" y2="34" stroke="white" strokeWidth=".9" strokeOpacity=".20" />
        <line x1="158" y1="30" x2="162" y2="34" stroke="white" strokeWidth=".9" strokeOpacity=".20" />

        {/* ── BEAM — left raised, right dropped ── */}
        <line x1="28"  y1="62" x2="170" y2="54" stroke="white" strokeWidth="2.3" strokeOpacity=".66" />
        <line x1="170" y1="54" x2="312" y2="76" stroke="white" strokeWidth="2.3" strokeOpacity=".66" />
        {/* Beam end ornaments */}
        <circle cx="28"  cy="62" r="6" stroke="white" strokeWidth="1.6" strokeOpacity=".56" />
        <circle cx="28"  cy="62" r="2.5" fill="white" fillOpacity=".26" />
        <circle cx="312" cy="76" r="6" stroke="white" strokeWidth="1.6" strokeOpacity=".56" />
        <circle cx="312" cy="76" r="2.5" fill="white" fillOpacity=".26" />
        {/* Notch marks on beam */}
        <line x1="100" y1="56" x2="100" y2="62" stroke="white" strokeWidth="1" strokeOpacity=".16" />
        <line x1="240" y1="66" x2="240" y2="72" stroke="white" strokeWidth="1" strokeOpacity=".16" />
        {/* Crack near right end */}
        <motion.path d="M265 70 L271 66 L276 72"
          stroke="white" strokeWidth=".85" strokeOpacity=".24" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: .8, delay: 1.0 }} />

        {/* ── LEFT CHAINS (intact) ── */}
        <line x1="28" y1="68" x2="25" y2="79"  stroke="white" strokeWidth="1.4" strokeOpacity=".46" />
        <ellipse cx="25" cy="83"  rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".40" />
        <line x1="25" y1="88" x2="23" y2="99"  stroke="white" strokeWidth="1.4" strokeOpacity=".46" />
        <ellipse cx="23" cy="103" rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".40" />
        <line x1="23" y1="108" x2="24" y2="119" stroke="white" strokeWidth="1.4" strokeOpacity=".44" />
        <ellipse cx="24" cy="123" rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".38" />
        <line x1="24" y1="128" x2="23" y2="139" stroke="white" strokeWidth="1.4" strokeOpacity=".42" />

        {/* ── LEFT PAN (intact) ── */}
        <line x1="5"  y1="152" x2="23" y2="139" stroke="white" strokeWidth="1.2" strokeOpacity=".46" />
        <line x1="58" y1="148" x2="23" y2="139" stroke="white" strokeWidth="1.2" strokeOpacity=".46" />
        <path d="M4 158 Q6 170 31 174 Q56 178 62 166 L62 156 Q56 150 31 148 Q6 146 4 158 Z"
          stroke="white" strokeWidth="1.8" strokeOpacity=".56" fill="none" />
        <ellipse cx="33" cy="163" rx="18" ry="6" stroke="white" strokeWidth=".7" strokeOpacity=".14" />
        <line x1="4" y1="158" x2="62" y2="156" stroke="white" strokeWidth="1" strokeOpacity=".26" />
        <circle cx="14" cy="157" r="1.3" fill="white" fillOpacity=".18" />
        <circle cx="32" cy="157" r="1.3" fill="white" fillOpacity=".18" />
        <circle cx="52" cy="157" r="1.3" fill="white" fillOpacity=".18" />
        <motion.path d="M22 158 L27 153 L24 150"
          stroke="white" strokeWidth=".9" strokeOpacity=".24" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: .7, delay: 1.4 }} />

        {/* ── RIGHT CHAINS (one bent/broken link) ── */}
        <line x1="312" y1="82" x2="316" y2="93"  stroke="white" strokeWidth="1.4" strokeOpacity=".46" />
        <ellipse cx="316" cy="97"  rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".40" />
        <line x1="316" y1="102" x2="314" y2="113" stroke="white" strokeWidth="1.4" strokeOpacity=".46" />
        <ellipse cx="314" cy="117" rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".40" />
        {/* Bent link */}
        <path d="M314 122 L319 128 L314 136 L309 132"
          stroke="white" strokeWidth="1.2" strokeOpacity=".30" fill="none" />
        <line x1="314" y1="136" x2="314" y2="148" stroke="white" strokeWidth="1.4" strokeOpacity=".40" />
        <ellipse cx="314" cy="152" rx="4" ry="5.5" stroke="white" strokeWidth="1.2" strokeOpacity=".36" />
        <line x1="314" y1="157" x2="314" y2="168" stroke="white" strokeWidth="1.4" strokeOpacity=".38" />

        {/* ── RIGHT PAN (deformed, cracked) ── */}
        <line x1="287" y1="180" x2="314" y2="168" stroke="white" strokeWidth="1.2" strokeOpacity=".46" />
        <line x1="341" y1="184" x2="314" y2="168" stroke="white" strokeWidth="1.2" strokeOpacity=".46" />
        <path d="M285 186 Q288 200 313 204 Q338 208 343 194 L344 184 Q338 178 313 176 Q288 174 285 186 Z"
          stroke="white" strokeWidth="1.8" strokeOpacity=".54" fill="none" />
        <ellipse cx="315" cy="192" rx="19" ry="7" stroke="white" strokeWidth=".7" strokeOpacity=".12" />
        <line x1="285" y1="186" x2="344" y2="184" stroke="white" strokeWidth="1" strokeOpacity=".24" />
        <circle cx="296" cy="185" r="1.3" fill="white" fillOpacity=".16" />
        <circle cx="314" cy="185" r="1.3" fill="white" fillOpacity=".16" />
        <circle cx="332" cy="185" r="1.3" fill="white" fillOpacity=".16" />
        {/* Pan cracks */}
        <motion.path d="M300 185 L295 179 L290 185" stroke="white" strokeWidth=".85" strokeOpacity=".22" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: .6, delay: 1.1 }} />
        <motion.path d="M320 185 L326 179 L330 186 L326 182"
          stroke="white" strokeWidth=".9" strokeOpacity=".24" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: .7, delay: 1.3 }} />
        <motion.path d="M338 185 L342 180 L344 188"
          stroke="white" strokeWidth=".7" strokeOpacity=".18" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: .5, delay: 1.5 }} />

        {/* Falling shard from right pan */}
        <motion.g
          initial={{ opacity: 0, y: 0, rotate: 0 }}
          animate={{ opacity: [0, 0.38, 0.18, 0], y: [0, 14, 30, 52], rotate: [0, 14, 28, 42] }}
          transition={{ duration: 3.2, delay: 2, ease: "easeIn" }}
        >
          <path d="M340 192 L346 196 L343 203 L337 199 Z"
            stroke="white" strokeWidth=".6" fill="white" fillOpacity=".04" strokeOpacity=".2" />
        </motion.g>

        {/* ── FLOOR DEBRIS ── */}
        <path d="M115 262 L122 255 L127 264 Z" stroke="white" strokeWidth=".7" strokeOpacity=".12" />
        <path d="M225 265 L232 258 L236 267 Z" stroke="white" strokeWidth=".65" strokeOpacity=".10" />
        <path d="M76 258 L83 253 L85 260 Z"    stroke="white" strokeWidth=".55" strokeOpacity=".08" />
      </svg>
    </motion.div>
  );
}
