import PexelsImage from '../components/PexelsImage';
import { Download, ExternalLink } from 'lucide-react';

const pressMentions = [
  { outlet: "Vogue", quote: "The most comfortable sustainable sneaker we've tested this year.", link: "#" },
  { outlet: "The Guardian", quote: "Evergreen Choice is proving that luxury doesn't have to cost the earth.", link: "#" },
  { outlet: "Dezeen", quote: "A masterclass in circular product design and material innovation.", link: "#" },
  { outlet: "WIRED", quote: "The tech behind their bio-based soles is a game-changer for the industry.", link: "#" },
  { outlet: "Monocle", quote: "Quiet luxury with a loud commitment to the planet.", link: "#" },
  { outlet: "Forbes", quote: "The B Corp startup disrupting the $400B footwear market.", link: "#" }
];

export default function Press() {
  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="newspaper magazine editorial desk" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">Press & Media</h1>
          <p className="text-charcoal/60 max-w-xl mx-auto">Resources and news for journalists, editors, and storytellers interested in the future of sustainable fashion.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {pressMentions.map((item) => (
            <div key={item.outlet} className="glass-panel p-10 flex flex-col justify-between group">
              <div>
                <div className="text-2xl font-serif font-bold mb-6 text-[var(--accent-green)]">{item.outlet}</div>
                <blockquote className="text-xl font-serif italic mb-8 leading-relaxed">
                  "{item.quote}"
                </blockquote>
              </div>
              <a href={item.link} className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal/40 group-hover:text-[var(--accent-green)] transition-colors">
                Read Article <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="aspect-video rounded-2xl overflow-hidden">
            <PexelsImage query="sustainable fashion editorial magazine lifestyle" className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-4xl font-serif mb-8">Media Resources</h2>
            <p className="text-charcoal/60 text-lg leading-relaxed mb-10">
              Download our official press kit, including high-resolution product photography, brand assets, and our latest impact report.
            </p>
            <div className="space-y-4">
              <button className="w-full sm:w-auto btn-primary px-10 py-4 rounded-sm flex items-center justify-center gap-3">
                <Download className="w-4 h-4" />
                Download Press Kit (ZIP, 45MB)
              </button>
              <p className="text-xs text-charcoal/40">Includes logos, founder bios, and lifestyle imagery.</p>
            </div>
          </div>
        </div>

        <div className="text-center glass-panel p-16">
          <h3 className="text-3xl font-serif mb-4">Media Inquiries</h3>
          <p className="text-charcoal/60 mb-8 max-w-xl mx-auto">For interview requests, high-res assets, or more information, please contact our press team at:</p>
          <a href="mailto:press@evergreenchoice.com" className="text-2xl font-serif text-[var(--accent-green)] hover:underline">press@evergreenchoice.com</a>
        </div>
      </div>
    </div>
  );
}
