import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Users, Leaf, HeartHandshake, ArrowRight } from 'lucide-react';

export function Home() {
  const stats = [
    { icon: BookOpen, label: 'Educational Development', color: 'text-blue-500' },
    { icon: Users, label: 'Community Welfare', color: 'text-amber-500' },
    { icon: Leaf, label: 'Environmental Conservation', color: 'text-emerald-500' },
    { icon: HeartHandshake, label: 'Healthcare Initiatives', color: 'text-rose-500' },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full bg-navy-950 text-white min-h-[90vh] flex items-center justify-center pt-10 pb-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8 text-sm font-medium tracking-wide text-brand-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Knowledge • Service • Empowerment
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight mb-8"
          >
            Empowering Lives Through <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-emerald-500">
              Knowledge and Service.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12"
          >
            We believe that education and social service are the strongest foundations for building a prosperous society. We strive to improve the lives of children, youth, women, farmers, and underprivileged communities.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/about" className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-colors shadow-lg hover:shadow-brand-500/25 flex items-center justify-center gap-2">
              Discover Our Mission
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/20 backdrop-blur-sm flex items-center justify-center">
              Get Involved
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-navy-900 mb-6">Building a Better Society</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Through our various initiatives, we aim to bridge social and educational gaps by organizing awareness programs, skill development workshops, healthcare initiatives, and community development activities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group text-center flex flex-col items-center"
              >
                <div className={`p-4 rounded-full bg-gray-50 mb-6 group-hover:scale-110 transition-transform ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-lg text-gray-900 leading-snug">{stat.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us CTA */}
      <section className="py-24 relative overflow-hidden bg-brand-900 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold font-serif mb-8 leading-tight">
            Together, we can create lasting social change.
          </h2>
          <p className="text-lg md:text-xl text-brand-100 mb-12 leading-relaxed">
            Every individual deserves equal opportunities to learn, grow, and live with dignity. Support our transparent, community-centered approach to sustainable development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/activities" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-brand-900 font-semibold hover:bg-gray-100 transition-colors shadow-lg">
              Explore Our Activities
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-800 border border-brand-700 text-white font-semibold hover:bg-brand-700 transition-colors">
              Make a Donation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
