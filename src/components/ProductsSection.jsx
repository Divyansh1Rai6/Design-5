import FlipCard from './FlipCard';
import { Package, Shield, Zap, Globe, Headphones, Award } from 'lucide-react';

const products = [
  {
    title: 'Product A',
    description: 'Premium Solutions',
    icon: <Package size={64} className="text-blue-600" />,
    backContent: 'Industry-leading product designed to exceed your expectations with cutting-edge technology.'
  },
  {
    title: 'Product B',
    description: 'Secure Systems',
    icon: <Shield size={64} className="text-purple-600" />,
    backContent: 'Bank-level security features ensuring your data and operations remain protected 24/7.'
  },
  {
    title: 'Service A',
    description: 'Lightning Fast',
    icon: <Zap size={64} className="text-yellow-500" />,
    backContent: 'Optimized performance that delivers results in milliseconds, not minutes.'
  },
  {
    title: 'Service B',
    description: 'Global Reach',
    icon: <Globe size={64} className="text-green-600" />,
    backContent: 'Worldwide infrastructure ensuring seamless service delivery across all continents.'
  },
  {
    title: 'Support',
    description: '24/7 Assistance',
    icon: <Headphones size={64} className="text-indigo-600" />,
    backContent: 'Round-the-clock expert support team ready to help you succeed at any time.'
  },
  {
    title: 'Premium',
    description: 'Award Winning',
    icon: <Award size={64} className="text-amber-500" />,
    backContent: 'Recognized excellence in innovation and customer satisfaction year after year.'
  }
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl text-center mb-16">Our Products & Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <FlipCard key={idx} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
