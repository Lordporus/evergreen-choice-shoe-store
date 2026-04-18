import Hero from '../components/Hero';
import FeaturedCollections from '../components/FeaturedCollections';
import TrustBar from '../components/TrustBar';
import FeaturedProducts from '../components/FeaturedProducts';
import BrandStory from '../components/BrandStory';
import SustainabilityInfographic from '../components/SustainabilityInfographic';
import Newsletter from '../components/Newsletter';
import Journal from '../components/Journal';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <FeaturedCollections />
      <TrustBar />
      <FeaturedProducts />
      <BrandStory />
      <Journal />
      <SustainabilityInfographic />
      <Newsletter />
    </motion.main>
  );
}
