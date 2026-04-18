import PexelsImage from '../../components/PexelsImage';

export default function SizingGuide() {
  const sizes = [
    { eu: '36', uk: '3', us: '5', cm: '23.0' },
    { eu: '37', uk: '4', us: '6', cm: '23.7' },
    { eu: '38', uk: '5', us: '7', cm: '24.4' },
    { eu: '39', uk: '6', us: '8', cm: '25.1' },
    { eu: '40', uk: '7', us: '9', cm: '25.8' },
    { eu: '41', uk: '8', us: '10', cm: '26.5' },
    { eu: '42', uk: '9', us: '11', cm: '27.2' },
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="measuring tape feet shoes fitting" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">Find Your Fit</h1>
          <p className="text-charcoal/60 max-w-xl mx-auto">The perfect step starts with the perfect size. Use our guide to ensure your Evergreen Choice shoes feel as good as they look.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-3xl font-serif mb-6">Size Conversion</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-charcoal/10 text-xs font-mono uppercase tracking-widest text-charcoal/40">
                    <th className="py-4">EU</th>
                    <th className="py-4">UK</th>
                    <th className="py-4">US (W)</th>
                    <th className="py-4">CM</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {sizes.map((s) => (
                    <tr key={s.eu} className="border-b border-charcoal/5 hover:bg-charcoal/5 transition-colors">
                      <td className="py-4 font-bold">{s.eu}</td>
                      <td className="py-4">{s.uk}</td>
                      <td className="py-4">{s.us}</td>
                      <td className="py-4">{s.cm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-serif mb-6">How to Measure</h2>
            <div className="space-y-8">
              {[
                { step: '01', title: 'Trace Your Foot', desc: 'Place a piece of paper on a flat floor and trace the outline of your foot while wearing socks.' },
                { step: '02', title: 'Measure Length', desc: 'Use a ruler to measure the distance from the back of your heel to the tip of your longest toe.' },
                { step: '03', title: 'Check the Table', desc: 'Compare your measurement in centimeters to our size chart to find your EU size.' }
              ].map((item) => (
                <div key={item.step} className="flex gap-6">
                  <div className="text-2xl font-serif text-[var(--accent-green)]/30">{item.step}</div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-charcoal/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-[var(--bg-secondary)] rounded-lg">
              <h4 className="font-bold mb-2">Pro Tip:</h4>
              <p className="text-sm text-charcoal/60">If you are between sizes, we recommend sizing up for boots and sizing down for our Meadow Sneakers, as they tend to run slightly large.</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={() => window.print()}
            className="btn-primary px-10 py-4 rounded-sm"
          >
            Print Sizing Guide
          </button>
        </div>
      </div>
    </div>
  );
}
