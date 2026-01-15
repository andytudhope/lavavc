'use client';

import { useEffect, useState } from 'react';
import Footer from '@/components/Footer';

export default function Home() {
  const [diagonalLength, setDiagonalLength] = useState(3000);
  const [triangleSize, setTriangleSize] = useState(50);
  const [isMobile, setIsMobile] = useState(false);
  
  const content = [
    "LAVA invests where frontier markets meet frontier technology.",
    "We back exceptional founders using Web3 and AI to reshape finance and trust in Africa.",
    "Our capital fuels the building blocks of tomorrow's economy."
  ];
  
  useEffect(() => {
    const updateDimensions = () => {
      // Calculate diagonal length of viewport
      const width = window.innerWidth;
      const height = window.innerHeight;
      const diagonal = Math.sqrt(width * width + height * height);
      // Add some padding to ensure full coverage
      setDiagonalLength(diagonal * 1.2);
      
      // Check if mobile
      setIsMobile(width < 640);
      
      // Responsive triangle sizes
      if (width < 640) {
        setTriangleSize(40);
      } else if (width < 1024) {
        // Tablet
        setTriangleSize(42);
      } else {
        // Desktop
        setTriangleSize(50);
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);
  
  const triangleHeight = Math.sqrt(3) * (triangleSize / 2);
  const spacing = triangleSize * 0.85;
  
  // Calculate number of triangles needed to span the diagonal
  const triangleCount = Math.ceil(diagonalLength / spacing) + 2;
  const totalWidth = triangleCount * spacing;
  
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        {/* Single Diagonal Line of Triangles */}
        <div 
          className="absolute inset-0"
          style={{ 
            transform: isMobile ? 'rotate(0deg)' : 'rotate(-30deg)',
            transformOrigin: 'center',
          }}
        >
          <svg 
            width="100%" 
            height="100%" 
            viewBox={`${-totalWidth / 2} ${-diagonalLength / 2} ${totalWidth} ${diagonalLength}`}
            preserveAspectRatio="none"
            style={{ width: '100%', height: '100%' }}
          >
            {Array.from({ length: triangleCount }).map((_, index) => {
              const patternIndex = index % 3;
              const x = (index - triangleCount / 2) * spacing;
              const y = 0;
              
              if (patternIndex === 0) {
                // Upward pointing white triangle (solid)
                return (
                  <path
                    key={index}
                    d={`M ${x},${y} L ${x + triangleSize},${y} L ${x + triangleSize / 2},${y - triangleHeight} Z`}
                    fill="white"
                  />
                );
              } else if (patternIndex === 1) {
                // Downward pointing black triangle 
                return (
                  <path
                    key={index}
                    d={`M ${x},${y} L ${x + triangleSize},${y} L ${x + triangleSize / 2},${y + triangleHeight} Z`}
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  />
                );
              } else {
                // Upward pointing red triangle (solid)
                return (
                  <path
                    key={index}
                    d={`M ${x},${y} L ${x + triangleSize},${y} L ${x + triangleSize / 2},${y - triangleHeight} Z`}
                    fill="#ef4444"
                  />
                );
              }
            })}
          </svg>
        </div>

        {/* Heading - Left side above triangle */}
        <div className={`absolute ${isMobile ? 'left-1/2 -translate-x-1/2 top-[30%] text-center' : 'left-4 md:left-[12%] top-[25%]'} z-10`}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            <div>Investing</div>
            <div>at the</div>
          </h1>
        </div>

        {/* Heading - Right side below triangle */}
        <div className={`absolute ${isMobile ? 'left-1/2 -translate-x-1/2 bottom-[35%] text-center' : 'right-4 md:right-[12%] bottom-[25%]'} z-10`}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Frontier
          </h1>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <svg
            className="animate-bounce w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#ef4444"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          <span className="text-gray-400 text-sm font-medium">SCROLL</span>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6 sm:space-y-8 text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-relaxed">
            {content.map((sentence, index) => (
              <p key={index}>
                {sentence}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Principles and Focus Areas Section */}
      <section className="relative bg-black px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Left Column - Principles */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-white">Principles</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">1. Seek truth</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Investing is an opportunity to learn and be humbled. We welcome both with open arms. By actively cultivating humility and an open mind, we try to see things as they really are, rather than what they are being sold as, or how we would prefer them to be. We value data, we value being able to verify claims ourselves, we value clear communication.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">2. Be honest</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Honesty is primarily about courage. We seek to be courageous in the decisions we take, the founders we back, the markets we enter. We start by practicing honesty with ourselves. We did not start LAVA until we could answer the question, "Is this the most valuable thing we can do with our time and energy?" with a clear "YES". We apply what we learn by being honest with ourselves to every interaction with the people whom we come into contact.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">3. Collaborate</h3>
                  <p className="text-gray-400 leading-relaxed">
                    In the final analysis, truth and honesty are not purely objective. Though our internal verification and diligence can establish which founders, companies and markets are likely to succeed, we know that being fully honest and finding the most valuable, meaningful, world-shifting truths always requires collaborators: people who listen and feel and reflect what we miss. We actively seek the most excellent people in the world to conspire with.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Focus Areas */}
            <div className="space-y-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-white">Beliefs</h2>

              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">Simple Finance: The Eruption</h3>
                <p className="text-gray-400 leading-relaxed">
                  Africa has fertile soil: a median age of 19, a doubling population, and the world's fastest-growing economies. We leapfrogged landlines for mobile phones and traditional banking for mobile money ($1T/year in transactions). Stablecoins and associated infrastructure are now enabling people who have been systematically excluded uto access global markets.
                </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">Trust Infrastructure: New Territories</h3>
                <p className="text-gray-400 leading-relaxed">
                  Part of the promise of Web3 is to eliminate unnecessary intermediaries. While some speak of how this can make the systems society runs on "trustless", we are interested in systems that are more "trustworthy". We think that cutting out counterparty risk, eliminating  colonialist bureaucracy, and helping people craft the tools to govern themselves represent an enormous and virtually unexplored opportunity.
                </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">Builders: The Unstoppable Force</h3>
                <p className="text-gray-400 leading-relaxed">
                  It takes exceptional builders with unwavering drive and vision to transform economies. This is especially true in frontier markets, where the challenges are as great as the opportunities. It's a long game, but those who persist end up building generational companies and changing the course of history.
                </p>
                <p className="text-gray-400 leading-relaxed mt-4">
                  LAVA exists to back such builders. Find our portfolio companies here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
