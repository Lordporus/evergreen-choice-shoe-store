import { motion } from 'motion/react';
import PexelsImage from './PexelsImage';

const members = [
  {
    name: "Marcus Thorne",
    role: "Founder & Creative Director",
    query: "portrait man creative professional minimalist",
    bio: "Marcus spent a decade in traditional footwear before deciding to build a brand that puts the planet first."
  },
  {
    name: "Elena Rossi",
    role: "Head of Sustainability",
    query: "portrait woman professional minimalist office",
    bio: "A materials scientist by trade, Elena leads our research into regenerative cork and recycled polymers."
  },
  {
    name: "David Chen",
    role: "Lead Designer",
    query: "portrait man designer professional",
    bio: "David believes that good design is invisible, durable, and always respectful of its origins."
  }
];

export default function Team() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-serif text-[var(--accent-green)] mb-6">The People Behind the Path</h2>
        <p className="text-[var(--text-primary)]/60 max-w-2xl mx-auto">We are a small team of designers, scientists, and dreamers based in Portland, Oregon.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {members.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="text-center"
          >
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-8 bg-[var(--bg-secondary)] grayscale hover:grayscale-0 transition-all duration-700">
              <PexelsImage 
                query={member.query}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-serif mb-2">{member.name}</h3>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-green)] mb-4">{member.role}</p>
            <p className="text-sm text-[var(--text-primary)]/60 leading-relaxed">{member.bio}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
