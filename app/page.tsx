export default function HomePage() {
  const stats = [
    { label: 'Properties Purchased', value: '50+' },
    { label: 'States Reached', value: 'Nationwide' },
    { label: 'Response Time', value: '< 24 hrs' },
    { label: 'Owner Contact', value: 'Direct' },
  ];

  const services = [
    {
      title: 'We Buy Houses',
      desc: 'Inherited houses, distressed properties, rentals, unwanted homes, and off-market opportunities.',
    },
    {
      title: 'We Buy Land',
      desc: 'Vacant lots, infill parcels, rural land, inherited land, and out-of-state owned property.',
    },
    {
      title: 'Flexible Solutions',
      desc: 'Cash offers, fast closings, and straightforward terms tailored to the seller’s situation.',
    },
  ];

  const situations = [
    'Inherited property',
    'Vacant house or land',
    'Out-of-state ownership',
    'Problem tenants',
    'Repairs needed',
    'Need to sell quickly',
  ];

  const process = [
    {
      step: '01',
      title: 'Tell Us About the Property',
      desc: 'Call, email, or submit the form with the basic details of the property and your situation.',
    },
    {
      step: '02',
      title: 'We Review and Make an Offer',
      desc: 'We evaluate the deal quickly and give you a straightforward offer or solution path.',
    },
    {
      step: '03',
      title: 'Close on Your Timeline',
      desc: 'If it makes sense, we move forward with a simple process and flexible closing timeline.',
    },
  ];

  const faqs = [
    {
      q: 'Do you charge any fees or commissions?',
      a: 'No. We buy directly, so there are no agent commissions or hidden selling fees from us.',
    },
    {
      q: 'Do you buy properties in any condition?',
      a: 'Yes. We look at properties as-is, including homes or land that need work or have difficult circumstances.',
    },
    {
      q: 'How fast can you respond?',
      a: 'In most cases, we respond within 24 hours after receiving the property details.',
    },
    {
      q: 'Who will I be dealing with?',
      a: 'You will be dealing directly with Capital Dynamics and Joshua McVay, not a call center or giant corporate chain.',
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-semibold tracking-wide text-slate-900">Capital Dynamics</div>
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Real Estate Investing • Nationwide</div>
          </div>
          <nav className="hidden gap-8 text-sm text-slate-600 md:flex">
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#services" className="transition hover:text-slate-900">What We Buy</a>
            <a href="#process" className="transition hover:text-slate-900">Process</a>
            <a href="#faq" className="transition hover:text-slate-900">FAQ</a>
            <a href="#contact" className="transition hover:text-slate-900">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:scale-[1.02]"
          >
            Get Offer
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,23,42,0.07),transparent_32%),radial-gradient(circle_at_left,rgba(120,113,108,0.08),transparent_24%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-[1.08fr_0.92fr] md:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Local-Trusted Feel • Nationwide Reach
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl">
              Sell your property to a serious buyer you can actually trust.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Capital Dynamics is a nationwide real estate investment company that works directly with property owners
              to buy houses and land with a simple, professional process.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Get My Cash Offer
              </a>
              <a
                href="tel:8183988444"
                className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Call 818-398-8444
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <div>No agents</div>
              <div>No pressure</div>
              <div>No hidden fees</div>
              <div>Direct communication</div>
            </div>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-stone-50 p-4 text-sm text-slate-600 shadow-sm">
              <span className="font-semibold text-slate-900">Joshua McVay</span> • Founder, Capital Dynamics
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-4">
              <img
                src="https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?q=80&w=1200&auto=format&fit=crop"
                alt="House exterior"
                className="h-48 w-full rounded-2xl object-cover shadow-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=800&auto=format&fit=crop"
                  alt="Modern home"
                  className="h-40 w-full rounded-2xl object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop"
                  alt="Residential property"
                  className="h-40 w-full rounded-2xl object-cover shadow-lg"
                />
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70">
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-slate-200 bg-stone-50 p-5">
                      <div className="text-3xl font-semibold text-slate-950">{item.value}</div>
                      <div className="mt-2 text-sm text-slate-500">{item.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Why this site feels different</div>
                  <p className="mt-3 text-lg leading-8 text-slate-100">
                    Because it looks like a real company. Clear offer. Professional presentation. Human contact
                    information. Strong trust signals. No vague fluff.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_0.95fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">About Capital Dynamics</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              A clean, trustworthy buying company built for serious sellers.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Capital Dynamics works with property owners across the country who need a straightforward solution.
              Whether the property is distressed, inherited, vacant, tenant-occupied, or simply unwanted, the goal is
              simple: provide a fair path forward with clear communication and dependable execution.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Common Situations We Help With
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {situations.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-stone-50 p-4 text-slate-700 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">What We Buy</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Real estate solutions without the runaround.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Houses and land. Simple, direct, and seller-focused.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[2rem] border border-slate-200 bg-stone-50 p-8 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">How It Works</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Simple process. Real communication. No confusion.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {process.map((item) => (
            <div key={item.step} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
              <div className="text-sm font-semibold tracking-[0.2em] text-slate-400">{item.step}</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Trust Signals</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Built to look established, not thrown together.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Founder-led, direct contact, clean positioning, clearer offer language, and a more trustworthy structure.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">Direct owner communication</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">Clear buying focus: houses and land</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">Nationwide reach with local-trusted tone</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">Simple, conversion-ready contact flow</div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Questions sellers usually ask first.</h2>
        </div>
        <div className="mt-12 grid gap-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{item.q}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/60 md:p-12">
            <div className="grid gap-10 md:grid-cols-[1fr_0.95fr] md:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Contact Capital Dynamics</p>
                <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Get your cash offer started.</h2>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Fill out the form or contact us directly. Whether it is a house, land, inherited property, or a
                  problem property, we will review it and get back to you quickly.
                </p>
                <div className="mt-8 space-y-3 text-slate-700">
                  <div><span className="font-semibold text-slate-950">Phone:</span> 818-398-8444</div>
                  <div><span className="font-semibold text-slate-950">Email:</span> capitaldynamics1420@gmail.com</div>
                  <div><span className="font-semibold text-slate-950">Contact:</span> Joshua McVay</div>
                  <div><span className="font-semibold text-slate-950">Coverage:</span> Nationwide</div>
                </div>
              </div>
              <form className="rounded-[2rem] border border-slate-200 bg-stone-50 p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none" placeholder="Full Name" />
                  <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none" placeholder="Phone Number" />
                </div>
                <input className="mt-4 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none" placeholder="Email Address" />
                <input className="mt-4 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none" placeholder="Property Address" />
                <textarea className="mt-4 min-h-[160px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none" placeholder="Tell us about the property or your situation" />
                <button className="mt-4 w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]">
                  Request My Offer<p className="mt-4 text-center text-xs text-slate-500">
  By submitting this form, you agree to receive text messages from Capital Dynamics.
  Message and data rates may apply. Reply STOP to opt out.
</p>
                </button>
                <p className="mt-4 text-center text-sm text-slate-500">
                  No obligation. No pressure. Just a real conversation about your options.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
