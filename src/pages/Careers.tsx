import PexelsImage from '../components/PexelsImage';
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react';

const jobs = [
  { title: "Junior Shoe Designer", location: "Bristol, UK", type: "Full-time", desc: "Help us shape the future of regenerative footwear. You'll work directly with our lead designer on new material integration." },
  { title: "Sustainability Content Writer", location: "Remote / Bristol", type: "Part-time", desc: "Translate our complex impact data into compelling stories for our community. A passion for eco-literacy is a must." },
  { title: "E-Commerce Manager", location: "Bristol, UK", type: "Full-time", desc: "Optimize our digital storefront and customer journey. Experience with sustainable retail is a plus." }
];

export default function Careers() {
  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="creative team office collaboration plant" className="w-full h-full opacity-30" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-8xl font-serif text-[var(--accent-green)] mb-8">Work on something that matters.</h1>
          <p className="text-charcoal/60 text-xl max-w-2xl mx-auto">We're a small team with a massive mission. Join us in redefining the footwear industry from the ground up.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
          <div>
            <h2 className="text-4xl font-serif mb-8">Our Culture</h2>
            <p className="text-charcoal/60 text-lg leading-relaxed mb-12">
              At Evergreen Choice, we believe that the best work happens when people feel empowered, respected, and connected to a higher purpose. We're a B Corp certified workplace that prioritizes the planet as much as our people.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: 'Remote-First', desc: 'Work from where you feel most inspired.' },
                { title: 'Annual Retreat', desc: 'A week in nature to reconnect and recharge.' },
                { title: 'Shoe Stipend', desc: 'Two pairs of your choice every year.' },
                { title: 'Impact Days', desc: '4 paid days a year to volunteer for eco-causes.' }
              ].map((perk) => (
                <div key={perk.title}>
                  <h4 className="font-bold mb-2 text-[var(--accent-green)]">{perk.title}</h4>
                  <p className="text-sm text-charcoal/60">{perk.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="aspect-square rounded-2xl overflow-hidden">
            <PexelsImage query="modern eco friendly office studio" className="w-full h-full" />
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-serif mb-12 text-center">Open Roles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <div key={job.title} className="glass-panel p-10 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-charcoal/40 mb-6">
                    <Briefcase className="w-3 h-3" /> {job.type}
                  </div>
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-[var(--accent-green)] transition-colors">{job.title}</h3>
                  <p className="text-sm text-charcoal/60 leading-relaxed mb-8">{job.desc}</p>
                </div>
                <div>
                  <div className="flex items-center gap-4 text-xs text-charcoal/40 mb-8">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Posted 2d ago</span>
                  </div>
                  <button className="w-full py-4 border border-charcoal/10 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-[var(--accent-green)] hover:text-white hover:border-[var(--accent-green)] transition-all">
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 text-center glass-panel p-16">
          <h3 className="text-3xl font-serif mb-4">Don't see a fit?</h3>
          <p className="text-charcoal/60 mb-8 max-w-xl mx-auto">We're always looking for passionate environmentalists and designers. Send your CV to <strong>careers@evergreenchoice.com</strong> for future consideration.</p>
        </div>
      </div>
    </div>
  );
}
