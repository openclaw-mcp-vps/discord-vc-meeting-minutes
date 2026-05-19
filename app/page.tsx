export default function Page() {
  const faqs = [
    {
      q: "Which Discord voice channels can I monitor?",
      a: "Any voice channel in servers where you have admin permissions. Configure per-channel in the dashboard after connecting your Discord account."
    },
    {
      q: "How accurate is the transcription?",
      a: "We use industry-leading speech-to-text with speaker diarization, achieving 95%+ accuracy in clear audio conditions."
    },
    {
      q: "Where are meeting minutes delivered?",
      a: "Directly to your dashboard and optionally via Discord webhook to any channel you choose — automatically after each session ends."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Discord Productivity
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-generate Discord voice channel meeting summaries
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Records your Discord voice channels and produces structured meeting minutes — action items, decisions, and who said what — delivered automatically.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🎙️", label: "Voice Recording", desc: "Captures all participants automatically" },
          { icon: "📝", label: "AI Summaries", desc: "Action items & decisions extracted" },
          { icon: "🔔", label: "Webhook Delivery", desc: "Minutes posted to Discord instantly" }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-medium text-sm mb-1">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for automated meeting minutes</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited voice channel recordings",
              "AI-generated meeting minutes",
              "Speaker identification",
              "Action item extraction",
              "Discord webhook delivery",
              "30-day minute history"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-medium mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        &copy; {new Date().getFullYear()} MeetingMinutes for Discord. All rights reserved.
      </footer>
    </main>
  );
}
