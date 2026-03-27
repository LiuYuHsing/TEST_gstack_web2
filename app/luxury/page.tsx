import AnimatedBackground from "@/components/luxury/AnimatedBackground";
import LiquidGlassCard from "@/components/luxury/LiquidGlassCard";
import { ArrowRight, Star, Shield, Zap, Award } from "lucide-react";

export default function LuxuryLandingPage() {
  return (
    <div className="relative min-h-screen text-foreground font-sans selection:bg-cta/30 selection:text-foreground">
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <header className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tight leading-none text-primary">
              The Art of <br />
              <span className="italic text-cta">Precision Growth</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-secondary font-light">
              Elevating agriculture to an exacting science. Experience the confluence of traditional wisdom and future-forward technology.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-4 bg-primary text-white rounded-full font-medium transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-xl shadow-primary/10 cursor-pointer">
                Explore Collection
              </button>
              <button className="px-10 py-4 bg-white/50 backdrop-blur-md border border-white/20 text-primary rounded-full font-medium transition-all hover:bg-white/80 hover:scale-105 active:scale-95 cursor-pointer">
                Our Story
              </button>
            </div>
          </header>

          <div className="mt-20 relative">
            <LiquidGlassCard className="max-w-5xl mx-auto aspect-video flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-cta/10 text-cta text-xs font-bold tracking-widest uppercase mb-4">
                  Signature Innovation
                </div>
                <h3 className="text-3xl font-serif font-bold text-primary">Molecular Nutrient Synthesis</h3>
                <p className="text-secondary max-w-md mx-auto">
                  Our proprietary formula designed for high-altitude tea plantations and premium citrus groves.
                </p>
              </div>
            </LiquidGlassCard>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cta/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Brand Values / Prestige Grid */}
      <section className="py-24 px-6 bg-white/30 backdrop-blur-sm border-y border-white/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Uncompromising Quality", desc: "Every batch of Azure Aura Lux is tested for molecular purity and environmental harmony." },
              { icon: Star, title: "Curated Excellence", desc: "Selectively available to growers who demand nothing less than perfection in their harvest." },
              { icon: Zap, title: "Precision Agronomy", desc: "Powered by real-time weather data and AI-driven fertilization处方箋." }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <item.icon className="w-8 h-8 text-cta" />
                <h4 className="text-xl font-serif font-bold text-primary">{item.title}</h4>
                <p className="text-secondary font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Storytelling Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
                From the Roots Up: <br />
                <span className="italic">A Legacy of Excellence</span>
              </h2>
              <div className="space-y-6 text-lg text-secondary font-light leading-relaxed">
                <p>
                  Azure Aura Lux was born from a simple realization: that the most precious fruits of the earth deserve nourishment of equal stature. 
                </p>
                <p>
                  Our journey began in the high-altitude tea gardens of Taiwan, where we obsessed over the relationship between soil chemistry and flavor profile. Today, that obsession forms the bedrock of our refined agricultural offerings.
                </p>
              </div>
              <button className="group flex items-center gap-2 text-primary font-bold tracking-wide uppercase text-sm cursor-pointer border-b-2 border-cta/30 pb-1 hover:border-cta font-sans">
                Explore Our Heritage <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            
            <div className="w-full lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <LiquidGlassCard className="h-64 flex items-end">
                    <Award className="w-12 h-12 text-cta mb-2" />
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">TARI Certified</p>
                  </LiquidGlassCard>
                  <div className="h-48 rounded-2xl bg-primary/5 border border-primary/10 overflow-hidden">
                    <img src="/placeholder-soil.jpg" alt="Precision Soil" className="w-full h-full object-cover opacity-50 transition-opacity hover:opacity-100" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-48 rounded-2xl bg-cta/5 border border-cta/10 overflow-hidden">
                     <img src="/placeholder-tea.jpg" alt="Tea Garden" className="w-full h-full object-cover opacity-50 transition-opacity hover:opacity-100" />
                  </div>
                  <LiquidGlassCard className="h-64 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-4xl font-serif text-primary">98%</span>
                      <p className="text-xs text-secondary uppercase tracking-widest">Yield Increase</p>
                    </div>
                  </LiquidGlassCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <LiquidGlassCard className="relative p-12 md:p-20 text-center overflow-hidden">
            {/* Animated Gold Grain Background */}
            <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cta/40 via-transparent to-transparent"></div>
            
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary">The Guild of <span className="italic text-cta">Pure Harvest</span></h2>
              <p className="max-w-xl mx-auto text-lg text-secondary font-light">
                Join an exclusive circle of visionary growers. Receive bespoke fertilization prescriptions, early access to limited batch releases, and private agronomy consultations.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="w-full sm:w-auto px-12 py-5 bg-cta text-white rounded-full font-bold shadow-2xl shadow-cta/20 transition-all hover:bg-cta/90 hover:scale-105 active:scale-95 cursor-pointer">
                  Request Invitation
                </button>
                <p className="text-sm font-light text-secondary italic">Limit 50 new members per quarter.</p>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/20">
        <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8">
          <div className="text-2xl font-serif font-bold text-primary">Azure Aura Lux</div>
          <p className="text-sm text-secondary font-light">© 2026 Azure Aura Lux. A Precision Agronomy Collective.</p>
          <div className="flex gap-6 text-secondary">
             <span className="hover:text-cta cursor-pointer transition-colors">Privacy</span>
             <span className="hover:text-cta cursor-pointer transition-colors">Terms</span>
             <span className="hover:text-cta cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
