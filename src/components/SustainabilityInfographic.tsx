import { motion } from 'motion/react';
import { Sprout, Scissors, Package, Truck } from 'lucide-react';

const steps = [
  {
    icon: <Sprout className="w-8 h-8" />,
    title: 'Sustainably Sourced',
    description: 'Natural and recycled materials only.'
  },
  {
    icon: <Scissors className="w-8 h-8" />,
    title: 'Ethically Crafted',
    description: 'Handmade in certified fair workshops.'
  },
  {
    icon: <Package className="w-8 h-8" />,
    title: 'Zero-Waste Packaging',
    description: '100% compostable and plastic-free.'
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: 'Carbon-Offset Delivery',
    description: 'Neutralizing every mile of the journey.'
  }
];

export default function SustainabilityInfographic() {
  return (
    <section className="py-24 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-forest mb-4">How We Make Your Shoes</h2>
          <div className="w-24 h-1 bg-sienna mx-auto" />
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px border-t-2 border-dashed border-forest/20 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-forest shadow-sm mb-6 border border-forest/5">
                  {step.icon}
                </div>
                <h3 className="text-xl font-serif text-forest mb-3">{step.title}</h3>
                <p className="text-charcoal/60 text-sm max-w-[200px]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
