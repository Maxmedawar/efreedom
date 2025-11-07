"use client"

import { RealResults } from "@/components/real-results"

export default function CaseStudiesClient() {
  return (
    // <CHANGE> Changed background from navy to black
    <main className="min-h-screen bg-black pt-16 relative overflow-hidden">
      {/* <CHANGE> Added floating particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <section className="py-20 px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Real Results from Real Businesses</h1>
          <p className="text-xl text-white/80">
            See how we've helped businesses transform their marketing and grow their revenue with eFreedom.
          </p>
        </div>
      </section>

      <RealResults />

      <section className="py-20 px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Get Similar Results?</h2>
          <p className="text-lg text-white/80 mb-8">
            Let's discuss how we can help your business achieve these kinds of outcomes.
          </p>
          <a
            href="https://api.leadconnectorhq.com/widget/booking/wNbNNXiKqWge7kOsK8RH"
            target="_blank"
            rel="noopener noreferrer"
            // <CHANGE> Changed button from gold to white with black text
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-all duration-300 shadow-lg"
          >
            Book Your Free Strategy Call
          </a>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          50% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0.2;
          }
          90% {
            opacity: 0.1;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </main>
  )
}
