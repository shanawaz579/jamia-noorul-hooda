'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  Users,
  Award,
  Heart,
  GraduationCap,
  MapPin,
  Calendar,
  Star,
  ArrowRight,
  Building2,
  BookMarked,
  Trophy,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const stats = [
    { icon: Users, value: '500+', label: 'Students' },
    { icon: Award, value: '15+', label: 'Years' },
    { icon: BookOpen, value: '20+', label: 'Programs' },
    { icon: Trophy, value: '95%', label: 'Success' },
  ];

  const features = [
    {
      icon: BookMarked,
      title: 'Authentic Islamic Education',
      description: 'Comprehensive curriculum combining traditional Islamic sciences with modern knowledge'
    },
    {
      icon: Heart,
      title: 'Free Meals Provided',
      description: 'Nutritious meals provided daily for all students at no cost'
    },
    {
      icon: Building2,
      title: 'Modern Facilities',
      description: 'State-of-the-art classrooms and learning environments'
    },
    {
      icon: Star,
      title: 'Recognized Accreditation',
      description: 'Certificates recognized locally and internationally'
    },
  ];

  const programs = [
    {
      title: 'Quranic Studies',
      description: 'Memorization, interpretation and recitation',
      icon: BookOpen,
      color: 'emerald'
    },
    {
      title: 'Hadith Studies',
      description: 'Prophetic traditions and sciences',
      icon: BookMarked,
      color: 'amber'
    },
    {
      title: 'Islamic Jurisprudence',
      description: 'Principles of Islamic law',
      icon: Award,
      color: 'blue'
    },
    {
      title: 'Arabic Language',
      description: 'Grammar, rhetoric and literature',
      icon: GraduationCap,
      color: 'purple'
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />

      {/* Hero Section - More Spacious */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-gray-900 dark:via-black dark:to-gray-900"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-5 py-2.5 rounded-full text-sm font-medium">
              <Star className="w-4 h-4" />
              Accredited Islamic Institution
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
              Jamia Noorul Huda
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Premier Arabic College & Islamic Madrasa in Nellore
            </p>

            <p className="text-lg text-gray-500 dark:text-gray-500 max-w-2xl mx-auto">
              Providing high-quality Islamic and Arabic education with free meals for students in a supportive environment
            </p>

            <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 pt-4">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>Santhi Nagar, Nellore, Andhra Pradesh</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/admissions" className="btn-primary text-base px-8 py-4">
                Apply Now
                <ArrowRight className="w-5 h-5 inline-block ml-2" />
              </Link>
              <Link
                href="/programs"
                className="px-8 py-4 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:border-emerald-600 hover:text-emerald-600 transition-all text-base"
              >
                View Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Cleaner */}
      <section className="py-24 bg-emerald-600">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {stat.value}
                </div>
                <div className="text-emerald-100 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - More Breathing Room */}
      <section className="py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Excellence in Islamic education with modern facilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 p-8 rounded-2xl bg-gray-50 dark:bg-gray-900 hover:shadow-xl transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs - Simplified */}
      <section className="py-32 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Academic Programs
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive Islamic and Arabic education programs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-black p-8 rounded-2xl hover:shadow-xl transition-all group border border-gray-200 dark:border-gray-800"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                    <program.icon className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {program.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {program.description}
                </p>
                <Link
                  href="/programs"
                  className="inline-flex items-center text-emerald-600 font-semibold hover:gap-3 gap-2 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/programs" className="btn-primary px-8 py-4">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Cleaner */}
      <section className="py-32 px-4 bg-gradient-to-br from-emerald-600 to-emerald-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
              Join Jamia Noorul Huda
            </h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto leading-relaxed">
              Begin your journey in authentic Islamic and Arabic education
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/admissions"
                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Apply Now - Admissions Open
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
