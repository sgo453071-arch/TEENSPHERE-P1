import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F172A] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"></div>
          <h1 className="text-2xl font-bold">TeenSphere</h1>
        </div>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-5 py-2 rounded-lg border border-white/20 hover:bg-white/10 transition"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="flex-1">
          <div className="inline-block px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 mb-6">
            Safe Space For Teenagers 💜
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Your Safe Space to
            <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Grow & Feel Better
            </span>
          </h1>

          <p className="mt-8 text-xl text-slate-300 max-w-2xl">
            TeenSphere helps teenagers manage stress, anxiety, confidence,
            friendships, study pressure, and emotional well-being through AI
            support, mood tracking, and a positive community.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/signup"
              className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 transition font-semibold"
            >
              Get Started
            </Link>

            <Link
              href="/resources"
              className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition"
            >
              Explore Resources
            </Link>
          </div>
        </div>

        {/* Hero Card */}
        <div className="flex-1">
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">Today's Wellness</h2>

            <div className="space-y-4">
              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">Mood Score</p>
                <h3 className="text-3xl font-bold">😊 85%</h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">Mood Streak</p>
                <h3 className="text-3xl font-bold">🔥 14 Days</h3>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-400">Resources Read</p>
                <h3 className="text-3xl font-bold">📚 27</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">
          Everything You Need
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-semibold mb-3">🤖 AI Helper</h3>
            <p className="text-slate-400">
              Chat with a friendly AI assistant whenever you need support.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-semibold mb-3">😊 Mood Tracker</h3>
            <p className="text-slate-400">
              Track emotions and understand your mental well-being.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-semibold mb-3">📚 Resources</h3>
            <p className="text-slate-400">
              Learn about stress, anxiety, confidence, and healthy habits.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-semibold mb-3">🌍 Community</h3>
            <p className="text-slate-400">
              Connect with other teens in a positive and supportive space.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-8 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-cyan-500 p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Start Your Wellness Journey Today
          </h2>

          <p className="text-lg mb-8">
            Join thousands of teenagers building healthier habits and stronger
            confidence.
          </p>

          <Link
            href="/signup"
            className="inline-block bg-white text-black px-8 py-4 rounded-xl font-bold"
          >
            Join TeenSphere
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-400">
        © 2026 TeenSphere. Built for Teen Mental Wellness.
      </footer>
    </main>
  );
}