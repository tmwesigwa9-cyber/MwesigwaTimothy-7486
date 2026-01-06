import { useState, useEffect } from "react";
import { Link } from "wouter";

const QUOTES = [
  "You're not behind. You're on your own timeline.",
  "It's okay to ask for help. That's how we grow.",
  "Your worth isn't measured by your grades.",
  "Even the toughest days end. You've got this.",
  "Rest is productive too. Take care of yourself.",
  "You belong here. Your voice matters.",
];

const TOPICS = [
  { emoji: "📚", label: "Study Stress", color: "bg-amber-100 text-amber-700" },
  { emoji: "😰", label: "Exam Anxiety", color: "bg-rose-100 text-rose-700" },
  { emoji: "👨‍👩‍👧", label: "Parent Pressure", color: "bg-violet-100 text-violet-700" },
  { emoji: "💭", label: "Mental Health", color: "bg-teal-100 text-teal-700" },
  { emoji: "🎯", label: "Career Confusion", color: "bg-blue-100 text-blue-700" },
  { emoji: "🤝", label: "Social Life", color: "bg-green-100 text-green-700" },
];

function Index() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] via-[#FFF5E6] to-[#FFEFD5] overflow-hidden">
      {/* Soft decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-peach-200/40 to-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-rose-200/30 to-pink-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-gradient-to-br from-teal-100/30 to-cyan-100/20 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className={`relative z-10 flex items-center justify-between px-6 py-5 md:px-12 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200/50">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="font-semibold text-xl text-slate-800 tracking-tight font-['Nunito',sans-serif]">SafeSpace</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors">
            Explore
          </button>
          <button className="px-5 py-2.5 bg-white/80 backdrop-blur-sm text-slate-700 rounded-xl font-medium hover:bg-white hover:shadow-md transition-all duration-300 border border-white/50">
            Sign In
          </button>
          <button className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-amber-300/40 transition-all duration-300 hover:-translate-y-0.5">
            Join Us
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 px-6 md:px-12 pt-12 md:pt-20 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Hero Content */}
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-amber-200/50 mb-8 shadow-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-slate-600 font-medium">12,847 students online now</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 leading-tight tracking-tight font-['Nunito',sans-serif]">
              You're Not Alone
              <span className="block mt-2 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
                In This Journey
              </span>
            </h1>
            
            <p className="mt-8 text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-['Nunito',sans-serif]">
              A safe, judgement-free space where students connect, share their struggles, and lift each other up. 
              Because sometimes the best support comes from those who truly understand.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-white rounded-2xl font-semibold text-lg shadow-xl shadow-amber-300/30 hover:shadow-2xl hover:shadow-amber-400/40 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
                Start Connecting
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/70 backdrop-blur-sm text-slate-700 rounded-2xl font-semibold text-lg border border-slate-200/50 hover:bg-white hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                How It Works
              </button>
            </div>
          </div>

          {/* Daily Quote */}
          <div className={`mt-16 max-w-2xl mx-auto transition-all duration-1000 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative bg-white/50 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/60 shadow-xl shadow-amber-100/20">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full">
                <span className="text-white text-sm font-semibold">✨ Today's Reminder</span>
              </div>
              <p className="text-center text-xl md:text-2xl text-slate-700 font-medium italic leading-relaxed font-['Nunito',sans-serif] transition-opacity duration-500">
                "{QUOTES[quoteIndex]}"
              </p>
            </div>
          </div>

          {/* Topic Pills */}
          <div className={`mt-20 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-center text-slate-500 mb-6 font-medium">Find support for what you're going through</p>
            <div className="flex flex-wrap justify-center gap-3">
              {TOPICS.map((topic, i) => (
                <button
                  key={topic.label}
                  className={`${topic.color} px-5 py-2.5 rounded-full font-medium text-sm hover:scale-105 hover:shadow-md transition-all duration-300 flex items-center gap-2`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <span>{topic.emoji}</span>
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className={`mt-24 grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-600 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <FeatureCard
              icon="💬"
              title="Anonymous Forums"
              description="Share your thoughts openly. No judgement, just understanding from peers who've been there."
              color="from-rose-100 to-pink-50"
            />
            <FeatureCard
              icon="🤗"
              title="Support Groups"
              description="Join private communities based on your struggles. Find your people and grow together."
              color="from-amber-100 to-orange-50"
            />
            <FeatureCard
              icon="📞"
              title="Connect Live"
              description="Chat, call, or video with fellow students. Sometimes you just need someone to talk to."
              color="from-teal-100 to-cyan-50"
            />
          </div>

          {/* Social Proof */}
          <div className={`mt-24 text-center transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex justify-center -space-x-3 mb-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-rose-300 border-3 border-white shadow-md flex items-center justify-center text-white font-bold"
                >
                  {['😊', '🙂', '😄', '🥰', '😌'][i - 1]}
                </div>
              ))}
              <div className="w-12 h-12 rounded-full bg-slate-700 border-3 border-white shadow-md flex items-center justify-center text-white text-xs font-bold">
                +12K
              </div>
            </div>
            <p className="text-slate-600 font-medium">
              Trusted by <span className="text-slate-800 font-bold">12,000+</span> students across universities
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 bg-white/30 backdrop-blur-sm border-t border-white/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-500 font-medium">
            Made with 💛 for students, by students
          </p>
          <p className="text-slate-400 text-sm mt-2">
            You matter. Your struggles are valid. And you're never alone.
          </p>
        </div>
      </footer>

      {/* Font import */}
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </div>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
}

function FeatureCard({ icon, title, description, color }: FeatureCardProps) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-3xl p-8 border border-white/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}>
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-xl font-bold text-slate-800 mb-3 font-['Nunito',sans-serif]">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

export default Index;
