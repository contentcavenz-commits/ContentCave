
import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, 
  DollarSign, 
  TrendingDown, 
  Zap, 
  Coins, 
  Target, 
  MessageSquare, 
  Cpu, 
  Rocket, 
  Check, 
  ChevronDown, 
  ArrowRight,
  Instagram,
  Facebook,
  Mail,
  Play,
  Pause
} from 'lucide-react';

// --- Types ---

interface FAQItemProps {
  question: string;
  answer: string;
}

interface StepProps {
  number: string;
  title: string;
  body: string;
  icon: React.ReactNode;
}

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  body: string;
}

interface VideoCardProps {
  label: string;
  videoUrl: string;
}

// --- Constants ---
const BOOKING_PHONE = "tel:+64272762351";

// --- Components ---

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto mt-4 rounded-full">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-gradient-to-br from-cyanAccent to-primary rounded-lg flex items-center justify-center font-display font-bold text-white">C</div>
      <span className="font-display text-xl font-bold tracking-tight">ContentCave</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium">
      <a href="#problem" className="hover:text-cyanAccent transition-colors">The Problem</a>
      <a href="#how-it-works" className="hover:text-cyanAccent transition-colors">How it Works</a>
      <a href="#examples" className="hover:text-cyanAccent transition-colors">Examples</a>
      <a href="#pricing" className="hover:text-cyanAccent transition-colors">Pricing</a>
    </div>
    <a 
      href={BOOKING_PHONE}
      className="bg-brightCyan hover:bg-cyanAccent text-primary font-bold px-5 py-2 rounded-full text-sm transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-cyanAccent/20"
    >
      Book Call
    </a>
  </nav>
);

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-6 text-left hover:text-cyanAccent transition-colors group"
      >
        <span className="font-display text-lg md:text-xl">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <p className="text-slateGray leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const Step: React.FC<StepProps> = ({ number, title, body, icon }) => (
  <div className="relative group p-8 rounded-3xl transition-all duration-500">
    <span className="absolute -top-4 -left-2 font-display text-7xl font-bold text-cyanAccent/10 select-none group-hover:text-cyanAccent/20 transition-colors">{number}</span>
    <div className="relative z-10 flex flex-col gap-4">
      <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-cyanAccent mb-4 shadow-xl shadow-cyanAccent/10 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-display text-2xl font-bold">{title}</h3>
      <p className="text-slateGray leading-relaxed">{body}</p>
    </div>
  </div>
);

const FeatureCard: React.FC<FeatureProps> = ({ icon, title, body }) => (
  <div className="glass p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 border border-white/5 hover:border-cyanAccent/30 group">
    <div className="mb-6 text-cyanAccent group-hover:animate-pulse-slow">
      {icon}
    </div>
    <h3 className="font-display text-2xl font-bold mb-4">{title}</h3>
    <p className="text-slateGray leading-relaxed">{body}</p>
  </div>
);

const VideoCard: React.FC<VideoCardProps> = ({ label, videoUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(true);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        // Save the play promise to handle potential rapid toggle interrupts
        const playPromise = video.play();
        playPromiseRef.current = playPromise;
        
        await playPromise;
        // Only update UI state if this was the last play request initiated
        if (playPromiseRef.current === playPromise) {
          setIsPaused(false);
        }
      } catch (e) {
        // Play was interrupted by a pause() or other reason
        console.warn("Playback prevented or interrupted:", e);
      }
    } else {
      // If a play is still pending, we wait for it to settle before calling pause()
      // as per Chrome/WebKit recommendations to avoid the interruption error.
      if (playPromiseRef.current) {
        try {
          await playPromiseRef.current;
        } catch (e) {
          // Play failed, which is fine, we just want to ensure it's settled
        }
      }
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="flex flex-col gap-4 group cursor-pointer" onClick={togglePlay}>
      <div className="aspect-[9/16] relative overflow-hidden rounded-3xl glass shadow-2xl group-hover:shadow-cyanAccent/20 group-hover:-translate-y-2 transition-all duration-500">
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700"
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPaused ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <div className="w-16 h-16 bg-brightCyan rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
            {isPaused ? <Play className="w-8 h-8 text-primary fill-primary ml-1" /> : <Pause className="w-8 h-8 text-primary fill-primary" />}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-darkBg/80 via-transparent to-transparent opacity-60 pointer-events-none" />
      </div>
      <span className="text-center font-medium text-slateGray group-hover:text-white transition-colors">{label}</span>
    </div>
  );
};

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`md:hidden fixed bottom-6 left-6 right-6 z-50 transition-all duration-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
      <a 
        href={BOOKING_PHONE} 
        className="w-full bg-brightCyan text-primary font-bold py-4 rounded-full flex items-center justify-center gap-2 shadow-2xl shadow-cyanAccent/40 active:scale-95 transition-transform"
      >
        Book Discovery Call <ArrowRight className="w-5 h-5" />
      </a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <StickyCTA />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-40 flex flex-col items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 bg-gradient-x opacity-20 bg-gradient-to-br from-primary via-darkBg to-cyanAccent blur-3xl" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl aspect-square bg-cyanAccent/10 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Subtle Background Logo Watermark */}
        <img 
          src="input_file_3.png" 
          alt="Watermark" 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] opacity-[0.03] pointer-events-none select-none mix-blend-screen scale-150 blur-sm" 
        />

        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-white/10 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-successGreen animate-pulse" />
            <span className="text-sm font-medium">Accepting 5 more NZ brands this month</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1]">
            Professional Content Ads in <span className="text-gradient">72 Hours</span>, Not 3 Weeks
          </h1>
          
          <p className="text-xl md:text-2xl text-slateGray max-w-3xl mb-12 leading-relaxed">
            AI-powered UGC for NZ ecommerce stores. Test content that converts—without the wait and crazy costs.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 mb-16 w-full md:w-auto">
            <a 
              href={BOOKING_PHONE}
              className="px-10 py-5 bg-brightCyan hover:bg-cyanAccent text-primary font-bold rounded-full text-lg shadow-2xl shadow-cyanAccent/20 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Book Discovery Call <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#examples"
              className="px-10 py-5 glass border border-white/10 hover:border-white/30 text-white font-bold rounded-full text-lg transition-all flex items-center justify-center gap-2"
            >
              See Examples ↓
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 text-sm text-slateGray/80 font-mono">
            <span>• 48-72 hour delivery</span>
            <span className="hidden md:inline">•</span>
            <span>• No contracts</span>
            <span className="hidden md:inline">•</span>
            <span>• Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 md:py-40 bg-darkerBg relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-darkBg to-transparent pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">The Creative Bottleneck Killing Your ROAS</h2>
            <p className="text-xl text-slateGray leading-relaxed">Most NZ brands fail not because of their product, but because they can't feed the algorithm enough fresh creative.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-10 rounded-3xl group border border-white/5 hover:border-red-500/20 transition-all">
              <Clock className="w-12 h-12 text-cyanAccent mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-2xl font-bold mb-4">Creators take 2-3 weeks</h3>
              <p className="text-slateGray leading-relaxed">By the time you get the video, your competitor has tested 10 different angles and dominated the auction.</p>
            </div>
            <div className="glass p-10 rounded-3xl group border border-white/5 hover:border-red-500/20 transition-all">
              <DollarSign className="w-12 h-12 text-cyanAccent mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-2xl font-bold mb-4">$300-500 per video</h3>
              <p className="text-slateGray leading-relaxed">Traditional UGC pricing kills your testing budget. You need volume to find winners, not expensive one-off experiments.</p>
            </div>
            <div className="glass p-10 rounded-3xl group border border-white/5 hover:border-red-500/20 transition-all">
              <TrendingDown className="w-12 h-12 text-cyanAccent mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-2xl font-bold mb-4">Can't test enough to win</h3>
              <p className="text-slateGray leading-relaxed">Meta rewards fresh creative. Running the same 3 ads for 6 months on repeat tanks your performance and spikes your CPMs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 md:py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-darkBg to-darkBg" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">AI-Generated UGC. <br/><span className="text-gradient">Fast. Affordable. Ready.</span></h2>
            <p className="text-xl text-slateGray leading-relaxed">We solve the creative bottleneck so you can test more, find winners faster, and scale profitably.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-14 h-14" />}
              title="48-Hour Turnaround"
              body="From brief to finished ad in 3 days, not 3 weeks. Test concepts while they're still trending and relevant to your audience."
            />
            <FeatureCard 
              icon={<Coins className="w-14 h-14" />}
              title="Test-Friendly Pricing"
              body="Get 5 high-converting video ads for just $399. That's $79 per video vs $300+ with traditional creator marketplaces."
            />
            <FeatureCard 
              icon={<Target className="w-14 h-14" />}
              title="Built for Performance"
              body="Vertical format, hook-focused, and platform-optimized. We make ads that stop the scroll, not just vanity content."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 md:py-40 bg-darkerBg relative overflow-hidden">
        {/* Subtle Background Logo Left */}
        <img 
          src="input_file_3.png" 
          alt="Watermark" 
          className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 opacity-[0.02] pointer-events-none select-none mix-blend-screen blur-sm rotate-12" 
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">How It Works</h2>
            <div className="w-24 h-1 bg-brightCyan mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Desktop Connector Lines */}
            <div className="hidden md:block absolute top-1/4 left-[33%] w-[33%] border-t border-dashed border-cyanAccent/30" />
            <div className="hidden md:block absolute top-1/4 left-[66%] w-[33%] border-t border-dashed border-cyanAccent/30" />
            
            <Step 
              number="01"
              title="Tell us your product"
              body="What are you selling? What's your core angle? Submit your product URL and we handle the rest."
              icon={<MessageSquare className="w-7 h-7" />}
            />
            <Step 
              number="02"
              title="We generate AI UGC"
              body="Our system creates 2 hook variations per concept to ensure you have the best chance of finding a winner."
              icon={<Cpu className="w-7 h-7" />}
            />
            <Step 
              number="03"
              title="You test & scale"
              body="Download and launch in your ad account. Watch the ROAS climb as you finally have the volume to win."
              icon={<Rocket className="w-7 h-7" />}
            />
          </div>

          <div className="mt-20 glass p-8 rounded-3xl text-center max-w-4xl mx-auto border border-white/10">
            <p className="text-lg md:text-xl font-medium">No meetings. No revision drama. No 2-week waits. Just fast creative you can test tomorrow.</p>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-24 md:py-40">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">What We Create</h2>
              <p className="text-xl text-slateGray leading-relaxed">AI-generated UGC ads for NZ ecommerce brands. All delivered in vertical format, ready for Meta and TikTok.</p>
            </div>
            <a href={BOOKING_PHONE} className="text-brightCyan flex items-center gap-2 font-bold hover:underline mb-2">
              Book a call to see more examples <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <VideoCard label="Supplement: ProBio Ad" videoUrl="input_file_0.mp4" />
            <VideoCard label="Skincare: Glownz Serum" videoUrl="input_file_1.mp4" />
            <VideoCard label="Beauty: Makeup Eraser" videoUrl="input_file_2.mp4" />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 md:py-40 bg-darkerBg relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl aspect-[2/1] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Simple, Transparent Pricing</h2>
            <p className="text-xl text-slateGray leading-relaxed">One plan. No hidden fees. No long-term contracts. Just growth.</p>
          </div>

          <div className="max-w-xl mx-auto">
            <div className="glass p-10 md:p-14 rounded-[40px] border-2 border-cyanAccent/30 glow-cyan relative overflow-hidden group">
              {/* Premium Badge */}
              <div className="absolute top-8 right-8 bg-brightCyan text-primary px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Popular</div>
              
              <div className="mb-10">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-display text-7xl md:text-8xl font-bold">$399</span>
                  <span className="text-2xl text-slateGray">/mo</span>
                </div>
                <p className="text-slateGray">The perfect testing budget for growing brands.</p>
              </div>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">5 AI-generated UGC video ads per month</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">48-72 hour turnaround per video</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">Vertical format (9:16 optimized)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">2 variations per concept</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">Minor revisions included</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-cyanAccent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-cyanAccent" />
                  </div>
                  <span className="font-medium">Email support (4-hour response)</span>
                </div>
              </div>

              <a 
                href={BOOKING_PHONE}
                className="w-full bg-brightCyan hover:bg-cyanAccent text-primary font-bold py-6 rounded-2xl text-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-cyanAccent/20 group-hover:scale-[1.02]"
              >
                Book Discovery Call <ArrowRight className="w-6 h-6" />
              </a>

              <p className="text-center text-slateGray text-sm mt-8">No lock-in contract • Cancel anytime • Pause any month</p>
            </div>
          </div>

          <div className="mt-16 text-center text-slateGray">
            <p>Join multiple NZ brands testing smarter, not harder.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Common Questions</h2>
              <p className="text-xl text-slateGray leading-relaxed mb-10">Everything you need to know about our AI UGC service. Still have questions? Book a call.</p>
              <div className="glass p-8 rounded-3xl border border-white/5">
                <p className="font-bold mb-4">Want more than 5 videos?</p>
                <p className="text-slateGray mb-6">We can create custom high-volume packages for established brands running $50k+/mo in spend.</p>
                <a href="mailto:hello@contentcave.co.nz" className="text-brightCyan font-bold flex items-center gap-2">Contact Sales <ArrowRight className="w-4 h-4" /></a>
              </div>
            </div>
            
            <div className="flex flex-col">
              <FAQItem 
                question="Is this really AI-generated?" 
                answer="Yes. We use cutting-edge generative AI to create UGC-style videos. It's the perfect solution for testing ad angles at volume before investing in high-end creator production."
              />
              <FAQItem 
                question="Will my customers notice it's AI?" 
                answer="Most won't notice in a 0.5-second scroll. We optimize for high-performing hooks and visual interest, not perfect cinematic realism. Use us to find winners, then double down with real creators if needed."
              />
              <FAQItem 
                question="How do I know this will work for my brand?" 
                answer={`Book a discovery call. We'll show you examples specific to your industry and discuss your current creative strategy to see if our speed and volume approach is a fit.`}
              />
              <FAQItem 
                question="Can I cancel anytime?" 
                answer="Yes. We don't do lock-in contracts. You can cancel with 7 days notice before your next billing cycle. We're confident you'll see the value in the testing volume."
              />
              <FAQItem 
                question="Do you work with brands outside NZ?" 
                answer="We currently focus on NZ and AU ecommerce brands to ensure we understand the local market nuances and delivery expectations."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-cyanAccent animate-gradient-x" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 text-white">Ready to Break Your Creative Bottleneck?</h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Book a 15-minute discovery call. We'll show you examples specific to your industry and get you set up this week.
          </p>
          
          <div className="flex flex-col items-center gap-8">
            <a 
              href={BOOKING_PHONE}
              className="px-12 py-6 bg-white text-primary hover:bg-lightGray font-bold rounded-full text-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              Book Discovery Call Now <ArrowRight className="w-7 h-7" />
            </a>
            
            <div className="flex flex-col gap-4">
              <p className="text-white/80">Or email us at <a href="mailto:contentcave.nz@gmail.com" className="underline font-bold">contentcave.nz@gmail.com</a></p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm text-white/70 font-mono">
                <span>• 2-hour response time (NZ business hours)</span>
                <span className="hidden md:inline">•</span>
                <span>• No pressure, just a friendly chat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-darkBg border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-cyanAccent to-primary rounded-lg flex items-center justify-center font-display font-bold text-white">C</div>
                <span className="font-display text-2xl font-bold tracking-tight">ContentCave</span>
              </div>
              <p className="text-slateGray leading-relaxed mb-8">Video ads that convert. Fast. Built for NZ ecommerce brands who need to test creative at speed.</p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/contentcave.nz" target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-all text-lightGray">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/contentcave.nz" target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-all text-lightGray">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="mailto:contentcave.nz@gmail.com" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-all text-lightGray">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white mb-2">Company</h4>
                <a href="#problem" className="text-slateGray hover:text-white transition-colors">Problem</a>
                <a href="#how-it-works" className="text-slateGray hover:text-white transition-colors">How it Works</a>
                <a href="#pricing" className="text-slateGray hover:text-white transition-colors">Pricing</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white mb-2">Legal</h4>
                <a href="#" className="text-slateGray hover:text-white transition-colors">Privacy Policy</a>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border border-white/5">
              <h4 className="font-bold text-white mb-4">NZ Built & Operated</h4>
              <p className="text-slateGray text-sm leading-relaxed mb-6">Your creative stays confidential. We're a local team focused on the ANZ ecommerce landscape.</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-slateGray uppercase tracking-widest">
                🇳🇿 Wellington, New Zealand 6021
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 text-center text-slateGray text-sm">
            <p>© 2025 ContentCave. Built for NZ ecommerce brands who need to test fast.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
