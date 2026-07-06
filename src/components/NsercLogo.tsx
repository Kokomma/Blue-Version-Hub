/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const NsercLogo: React.FC<LogoProps> = ({ className = "", size = 48, showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Vector Seal of NSERC - High-fidelity match to the official logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 select-none"
      >
        {/* Background Circle */}
        <circle cx="50" cy="50" r="49" fill="white" />

        {/* Outer Circular Band (Vibrant Blue) */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="#0b7bae" strokeWidth="8" />
        
        {/* White Ring Separator */}
        <circle cx="50" cy="50" r="41" fill="none" stroke="white" strokeWidth="0.75" />
        <circle cx="50" cy="50" r="37.5" fill="none" stroke="#0b7bae" strokeWidth="0.75" />

        {/* Curved Text on Path: "NIGER STATE ELECTRICITY REGULATORY COMMISSION" */}
        {/* We use a clockwise arc for the top text */}
        <path
          id="nsercLogoTextPath"
          d="M 12.5 50 A 37.5 37.5 0 1 1 87.5 50"
          fill="none"
          stroke="none"
        />
        <text fill="white" fontSize="4" fontWeight="bold" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.25">
          <textPath href="#nsercLogoTextPath" startOffset="50%" textAnchor="middle">
            NIGER STATE ELECTRICITY REGULATORY COMMISSION
          </textPath>
        </text>

        {/* Inner Circle Area (White Background) */}
        <circle cx="50" cy="50" r="37" fill="white" />

        {/* Rising Sun (Yellow Sun with Red Rays) */}
        {/* Sun Disk */}
        <circle cx="50" cy="27" r="4.5" fill="#ffd54f" />
        {/* Sun Rays */}
        <path
          d="
            M 50 21.5 L 50 17
            M 46.5 23 L 43.5 19
            M 53.5 23 L 56.5 19
            M 44.5 26.5 L 40 24.5
            M 55.5 26.5 L 60 24.5
            M 43.5 31 L 38.5 31
            M 56.5 31 L 61.5 31
          "
          stroke="#e53935"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Three Transmission Towers (Pylons) */}
        
        {/* Central Tall Pylon */}
        <g stroke="#263238" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Main Frame */}
          <path d="M 45 54 L 49.2 27 L 50.8 27 L 55 54" />
          {/* Internal Cross Lattice */}
          <path d="M 45 54 L 54.4 46 M 55 54 L 45.6 46" />
          <path d="M 45.6 46 L 50 46 H 45.6 M 50 46 L 54.4 46" strokeWidth="0.8" />
          <path d="M 45.6 46 L 53.5 38 M 54.4 46 L 46.5 38" />
          <path d="M 46.5 38 H 53.5" strokeWidth="0.8" />
          <path d="M 46.5 38 L 52.3 31.5 M 53.5 38 L 47.7 31.5" />
          <path d="M 47.7 31.5 H 52.3" strokeWidth="0.8" />
          <path d="M 47.7 31.5 L 50 27 M 52.3 31.5 L 50 27" />
          
          {/* Cross Arms (Horizontal Beams) */}
          <path d="M 42 31.5 H 58" strokeWidth="0.8" />
          <path d="M 40 38 H 60" strokeWidth="0.8" />
          <path d="M 43 45 H 57" strokeWidth="0.8" />

          {/* Insulators / Dangles */}
          <path d="M 43 31.5 V 33.5 M 57 31.5 V 33.5 M 41 38 V 40 M 59 38 V 40 M 44 45 V 47 M 56 45 V 47" strokeWidth="0.5" />
        </g>

        {/* Left Smaller Pylon */}
        <g stroke="#37474f" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 34 54 L 37.2 36 L 38.8 36 L 42 54" />
          <path d="M 34 54 L 41.5 48 M 42 54 L 34.5 48" />
          <path d="M 34.5 48 H 41.5" strokeWidth="0.6" />
          <path d="M 34.5 48 L 41 42 M 41.5 48 L 35 42" />
          <path d="M 35 42 H 41" strokeWidth="0.6" />
          <path d="M 35 42 L 38 36 M 41 42 L 38 36" />
          <path d="M 32 42 H 44" strokeWidth="0.7" />
          <path d="M 33 48 H 43" strokeWidth="0.7" />
          {/* Insulators */}
          <path d="M 33 42 V 43.5 M 43 42 V 43.5" strokeWidth="0.4" />
        </g>

        {/* Right Smaller Pylon */}
        <g stroke="#37474f" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 58 54 L 61.2 36 L 62.8 36 L 66 54" />
          <path d="M 58 54 L 65.5 48 M 66 54 L 58.5 48" />
          <path d="M 58.5 48 H 65.5" strokeWidth="0.6" />
          <path d="M 58.5 48 L 65 42 M 65.5 48 L 59 42" />
          <path d="M 59 42 H 65" strokeWidth="0.6" />
          <path d="M 59 42 L 62 36 M 65 42 L 62 36" />
          <path d="M 56 42 H 68" strokeWidth="0.7" />
          <path d="M 57 48 H 67" strokeWidth="0.7" />
          {/* Insulators */}
          <path d="M 57 42 V 43.5 M 67 42 V 43.5" strokeWidth="0.4" />
        </g>

        {/* Concrete Dam Structure */}
        {/* Dam Background Base (Darker Grey for depth behind cascading water) */}
        <rect x="31.5" y="54" width="37" height="19" fill="#78909c" />

        {/* Three Spillways - Flowing Blue Water */}
        {/* Cascading Water columns */}
        <path d="M 34.5 54 Q 34 64 31.5 73 L 38.5 73 Q 39 64 39.5 54 Z" fill="#00b0ff" />
        <path d="M 45.5 54 Q 45 64 43 73 L 51 73 Q 52 64 52.5 54 Z" fill="#00b0ff" />
        <path d="M 57.5 54 Q 57 64 55 73 L 62.5 73 Q 63 64 63.5 54 Z" fill="#00b0ff" />

        {/* White foaming highlight lines inside water */}
        <path
          d="
            M 35 54 Q 34.5 64 32.5 73
            M 38 54 Q 37.5 64 36.5 73
            M 46.5 54 Q 46 64 44.5 73
            M 50.5 54 Q 50 64 49 73
            M 58.5 54 Q 58 64 56.5 73
            M 61.5 54 Q 61 64 60.5 73
          "
          stroke="#e0f7fa"
          strokeWidth="0.5"
          opacity="0.85"
          fill="none"
        />

        {/* Slanted Concrete Piers (Gravity dam blocks) */}
        {/* Pier 1 Leftmost */}
        <polygon points="31,54 34.5,54 31.5,73 28,73" fill="#cfd8dc" stroke="#455a64" strokeWidth="0.4" />
        {/* Pier 2 */}
        <polygon points="39.5,54 43,54 40.5,73 37,73" fill="#cfd8dc" stroke="#455a64" strokeWidth="0.4" />
        {/* Pier 3 */}
        <polygon points="52.5,54 55.5,54 53.5,73 50.5,73" fill="#cfd8dc" stroke="#455a64" strokeWidth="0.4" />
        {/* Pier 4 Rightmost */}
        <polygon points="63.5,54 67,54 65,73 61.5,73" fill="#cfd8dc" stroke="#455a64" strokeWidth="0.4" />

        {/* Concrete Bridge Deck (Horizontal Slab on top of dam) */}
        <rect x="29" y="52.5" width="41.5" height="2" fill="#eceff1" stroke="#37474f" strokeWidth="0.4" />

        {/* Splashing Reservoir Pool / Waves at the bottom */}
        <ellipse cx="50" cy="74.5" rx="22" ry="4" fill="#0288d1" />
        <ellipse cx="50" cy="76" rx="24" ry="3.5" fill="#00b0ff" opacity="0.8" />
        <path d="M 24 74 C 34 71 44 76 50 74 C 56 72 66 76 76 74" stroke="white" strokeWidth="0.6" fill="none" opacity="0.9" />
        <path d="M 27 76 C 36 74 42 77 50 76.5 C 58 76 68 78 73 76" stroke="#b3e5fc" strokeWidth="0.4" fill="none" opacity="0.7" />

        {/* Lower Red Ribbon / Banner curved wrapping the bottom */}
        <path
          d="M 23.5 83.5 C 31.5 88.5 40.5 91 50 91 C 59.5 91 68.5 88.5 76.5 83.5 L 71.5 93 C 65 96 57.5 97 50 97 C 42.5 97 35 96 28.5 93 Z"
          fill="#e53935"
          stroke="white"
          strokeWidth="0.75"
        />

        {/* NSERC Text inside Red Banner */}
        <text
          x="50"
          y="90.5"
          fill="white"
          fontSize="6.8"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          textAnchor="middle"
          dominantBaseline="middle"
          letterSpacing="0.2"
        >
          NSERC
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col text-brand-ink">
          <span className="font-serif text-sm font-semibold tracking-tight uppercase text-brand-blue leading-none">
            NSERC
          </span>
          <span className="text-[10px] font-medium tracking-wider text-brand-muted uppercase leading-tight font-sans">
            Niger State Electricity<br />Regulatory Commission
          </span>
        </div>
      )}
    </div>
  );
};
