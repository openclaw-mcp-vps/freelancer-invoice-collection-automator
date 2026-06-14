export default function Home() {
  const faqs = [
    {
      q: 'How does automatic payment detection work?',
      a: 'We integrate with Plaid to monitor your connected bank accounts. When a payment matching an invoice amount arrives, it is automatically marked as paid and follow-up emails stop immediately.'
    },
    {
      q: 'Can I customize the email sequences?',
      a: 'Yes. You control the timing, tone, and content of each follow-up email. Set gentle reminders for day 1, firmer notices for day 7, and final demands for day 30 — all on autopilot.'
    },
    {
      q: 'Is my banking data secure?',
      a: 'We use Plaid, a bank-level secure API trusted by millions. We only read transaction data — we never store your credentials or have the ability to move money.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Freelancer Fintech
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop Chasing Invoices.<br />
          <span className="text-[#58a6ff]">Get Paid Automatically.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          InvoiceFlow sends progressive email sequences for overdue invoices, tracks payment patterns by client, and auto-marks invoices paid the moment money hits your bank — powered by Plaid and Resend.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start Automating — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No contracts. Cancel anytime. 14-day free trial.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📬', title: 'Progressive Sequences', desc: 'Gentle to firm — automated emails escalate on your schedule until you get paid.' },
            { icon: '🏦', title: 'Bank Auto-Detection', desc: 'Plaid monitors your account and marks invoices paid the instant funds arrive.' },
            { icon: '📊', title: 'Client Payment Scores', desc: 'See which clients pay late, on time, or never — and adjust your terms accordingly.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <span className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest">Pro Plan</span>
          <div className="mt-4 mb-2">
            <span className="text-5xl font-bold text-white">$29</span>
            <span className="text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to get paid on time, every time.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited invoices & clients',
              'Automated email follow-up sequences',
              'Plaid bank account integration',
              'Client payment pattern analytics',
              'Custom email templates & branding',
              'Slack & webhook notifications',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Start Free Trial
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">14 days free. No credit card required to start.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} InvoiceFlow. Built for freelancers who deserve to get paid.
      </footer>
    </main>
  )
}
