/*
Kratika Singh - Personal Portfolio (React + Tailwind)
*/

import React from 'react';

export default function Portfolio() {
  const projects = [
    {
      title: 'DMETrack',
      link: 'https://apps.apple.com/us/app/dmetrack/id6483928715',
      short: 'Advanced iOS ordering platform for Durable Medical Equipment (DME).',
      bullets: [
        'Improved healthcare logistics efficiency by 30%',
        'Real-time order tracking & optimized API integrations',
      ],
    },
    {
      title: 'GlutenDude',
      link: 'https://apps.apple.com/in/app/gluten-dude-gf-restaurants/id1500865981',
      short: 'Gluten-free food discovery app with Firebase and IAP integration.',
      bullets: [
        'Real-time updates via Firebase',
        'In-app purchases and higher user retention',
      ],
    },
    {
      title: 'IndiaMART',
      link: 'https://apps.apple.com/in/app/indiamart-buy-sell-products/id668561641',
      short: 'Scalable B2B e-commerce app serving millions of users.',
      bullets: [
        'Performance optimization for large user base',
        'Advanced analytics integration',
      ],
    },
    {
      title: 'Tanishq',
      link: 'https://apps.apple.com/in/app/tanishq-a-tata-product/id1494086207',
      short: 'Premium jewelry shopping experience for Tata Group brand.',
      bullets: [
        'UI/UX improvements and secure checkout',
        'Custom design flows and optimized product loading',
      ],
    },
    {
      title: 'Hemmings Motors',
      link: 'https://apps.apple.com/in/app/hemmings-marketplace/id6444405557',
      short: 'Classic & vintage car marketplace with improved reliability.',
      bullets: [
        'Optimized API integrations',
        'Simplified transaction workflows and reliability upgrades',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-gray-100 text-slate-900">
      <header className="max-w-5xl mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Kratika Singh</h1>
            <p className="text-sm text-slate-600">iOS Developer</p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm font-medium">
            <a href="tel:+919118023905">📱 +91 91180 23905</a>
            <a href="mailto:singhtashuyadav@gmail.com">📧 singhtashuyadav@gmail.com</a>
            <a href="https://www.linkedin.com/in/kratika-singh-705474153/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-16">
        <section className="grid md:grid-cols-2 gap-8 items-center py-8">
          <div>
            <p className="text-sm uppercase font-semibold text-indigo-600">Hi, I’m Kratika</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">iOS Developer building delightful, reliable mobile experiences</h2>
            <p className="mt-4 text-slate-700">iOS Developer with 4+ years of experience in designing, developing, and deploying scalable mobile applications. Skilled in Swift, Cocoa Touch, MVVM, VIPER, MVP, and REST APIs, with expertise in integrating third-party services (Firebase, AWS, CocoaPods, Realm). Proven ability to optimise performance, reduce crash rates, and deliver user-centric solutions that drive business growth.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-semibold">See Projects</a>
              <a href="mailto:singhtashuyadav@gmail.com" className="inline-flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium">Email Me</a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-6 shadow-md">
            <div className="rounded-xl bg-white p-6">
              <h3 className="text-lg font-semibold">Contact</h3>
              <p className="mt-2 text-sm text-slate-600">Available for contract and full-time roles. Open to remote and hybrid opportunities.</p>

              <div className="mt-4 flex flex-col gap-2 text-sm font-medium">
                <a href="tel:+919118023905">📱 +91 91180 23905</a>
                <a href="mailto:singhtashuyadav@gmail.com">📧 singhtashuyadav@gmail.com</a>
                <a href="https://www.linkedin.com/in/kratika-singh-705474153/" target="_blank" rel="noreferrer">💼 LinkedIn: /kratika-singh-705474153</a>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold">Selected Projects</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-semibold">{p.title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{p.short}</p>
                    <ul className="mt-3 list-disc list-inside text-sm text-slate-700">
                      {p.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 text-sm font-medium">View on App Store</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h3 className="text-2xl font-bold">Skills & Technologies</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {['Swift', 'Combine', 'UIKit', 'SwiftUI', 'Firebase', 'Realm', 'AWS', 'REST APIs', 'MVVM', 'VIPER', 'CocoaPods'].map((s) => (
              <span key={s} className="px-3 py-1.5 bg-white rounded-full shadow-sm text-sm font-medium">{s}</span>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t pt-8 pb-12">
          <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-sm font-semibold">Kratika Singh — iOS Developer</p>
              <p className="text-sm text-slate-600">📱 +91 91180 23905</p>
              <p className="text-sm text-slate-600">📧 singhtashuyadav@gmail.com</p>
            </div>
            <div className="flex items-center gap-4">
              <a href="mailto:singhtashuyadav@gmail.com" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">Contact</a>
              <a href="https://www.linkedin.com/in/kratika-singh-705474153/" target="_blank" rel="noreferrer" className="text-sm font-medium">LinkedIn</a>
            </div>
          </div>
          <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} Kratika Singh. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
