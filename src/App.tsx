/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

const GLITCH_MESSAGES = [
  "SYSTEM FAILURE IMMINENT",
  "UNAUTHORIZED ACCESS DETECTED",
  "NEURO-LINK SEVERED",
  "DATA CORRUPTION AT 99%",
  "REALITY.SYS NOT FOUND",
  "BREACH IN SECTOR 7G"
];

export default function App() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [bootSequence, setBootSequence] = useState<string[]>([]);

  useEffect(() => {
    // Rotate main glitch message
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % GLITCH_MESSAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate boot sequence logs
    const logs = [
      "INITIALIZING KERNEL...",
      "LOADING MODULE: GLITCH_ART.SYS",
      "BYPASSING SECURITY PROTOCOLS...",
      "WARNING: CYAN/MAGENTA IMBALANCE",
      "ESTABLISHING NEURAL CONNECTION...",
      "CONNECTION FAILED. RETRYING..."
    ];
    
    let currentLog = 0;
    const logInterval = setInterval(() => {
      if (currentLog < logs.length) {
        setBootSequence(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(logInterval);
      }
    }, 800);

    return () => clearInterval(logInterval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffff] font-mono p-4 md:p-8 crt-flicker relative overflow-hidden flex flex-col items-center justify-center selection:bg-[#ff00ff] selection:text-white">
      {/* CSS Effects Overlays */}
      <div className="scanlines"></div>
      <div className="static-noise"></div>

      {/* Main Terminal Container */}
      <div className="z-10 w-full max-w-5xl mx-auto border-4 border-[#ff00ff] p-6 md:p-12 relative bg-black/60 backdrop-blur-sm shadow-[0_0_30px_rgba(255,0,255,0.4)]">
        
        {/* Animated Borders */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[#00ffff] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#ff00ff] animate-pulse"></div>
        <div className="absolute top-0 left-0 w-1 h-full bg-[#00ffff] animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute top-0 right-0 w-1 h-full bg-[#ff00ff] animate-pulse" style={{ animationDelay: '0.4s' }}></div>

        {/* Header */}
        <div className="flex justify-between items-center mb-12 border-b-2 border-[#00ffff]/40 pb-4">
          <span className="text-2xl md:text-3xl text-[#ff00ff] tracking-widest font-bold">SYS.OP.v9.4.2</span>
          <div className="flex items-center gap-4">
            <span className="text-xl text-[#00ffff] animate-pulse">REC //</span>
            <div className="w-4 h-4 bg-red-600 rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Main Glitch Text */}
        <div className="text-center my-20">
          <h1 
            className="glitch text-5xl md:text-8xl font-bold uppercase leading-tight" 
            data-text={GLITCH_MESSAGES[messageIndex]}
          >
            {GLITCH_MESSAGES[messageIndex]}
          </h1>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 text-xl md:text-2xl">
          <div className="space-y-4">
            <p className="text-[#ff00ff]">{'>'} MEMORY_DUMP: <span className="text-white">ERR_0x00F9</span></p>
            <p className="text-[#00ffff]">{'>'} NEURAL_SYNC: <span className="text-red-500 animate-pulse inline-block">CRITICAL</span></p>
            <p className="text-[#ff00ff]">{'>'} OVERRIDE_PROTOCOL: <span className="text-white line-through decoration-[#00ffff] decoration-4">DENIED</span></p>
          </div>
          <div className="space-y-4 md:text-right">
            <p className="text-[#00ffff]">SECTOR: <span className="text-white">NULL</span> {'<'}</p>
            <p className="text-[#ff00ff]">LATENCY: <span className="text-white">9999ms</span> {'<'}</p>
            <p className="text-[#00ffff]">UPLINK: <span className="text-red-500 font-bold bg-red-900/30 px-2">SEVERED</span> {'<'}</p>
          </div>
        </div>

        {/* Boot Sequence Logs */}
        <div className="mt-16 border-2 border-[#ff00ff]/50 p-6 bg-[#ff00ff]/10 h-48 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] pointer-events-none z-10"></div>
          <div className="space-y-2 flex flex-col justify-end h-full">
            {bootSequence.map((log, i) => (
              <p key={i} className="text-[#00ffff] text-lg opacity-80">
                <span className="text-[#ff00ff] mr-2">[{String(i).padStart(4, '0')}]</span>
                {log}
              </p>
            ))}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-white text-xl animate-pulse">_</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
