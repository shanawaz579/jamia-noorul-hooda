'use client';

import { motion } from 'framer-motion';
import { BookOpen, Clock, Award, Users, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: 'دراسات القرآن الكريم',
      titleEn: 'Quranic Studies',
      duration: 'سنتان - 4 سنوات',
      level: 'شهادة / دبلوم / بكالوريوس',
      description: 'برنامج شامل يركز على حفظ القرآن الكريم وتفسيره وتجويده وعلوم القرآن',
      features: [
        'حفظ القرآن الكريم كاملاً',
        'علم التجويد والقراءات',
        'علوم القرآن والتفسير',
        'أسباب النزول والناسخ والمنسوخ'
      ],
      gradient: 'from-emerald-500 to-teal-600',
      students: '150+',
      successRate: '98%'
    },
    {
      id: 2,
      title: 'الحديث النبوي الشريف',
      titleEn: 'Hadith Studies',
      duration: '3 سنوات',
      level: 'بكالوريوس',
      description: 'دراسة معمقة للسنة النبوية الشريفة وعلوم الحديث ومصطلح الحديث',
      features: [
        'دراسة الكتب الستة وشروحها',
        'علم مصطلح الحديث',
        'تخريج الأحاديث والحكم عليها',
        'دراسة رجال الحديث والجرح والتعديل'
      ],
      gradient: 'from-amber-500 to-orange-600',
      students: '100+',
      successRate: '95%'
    },
    {
      id: 3,
      title: 'الفقه الإسلامي',
      titleEn: 'Islamic Jurisprudence',
      duration: '4 سنوات',
      level: 'بكالوريوس',
      description: 'دراسة شاملة للفقه الإسلامي وأصول الفقه والقضاء الشرعي',
      features: [
        'الفقه المقارن بين المذاهب',
        'أصول الفقه والقواعد الفقهية',
        'الفتاوى المعاصرة والنوازل',
        'القضاء الشرعي والإفتاء'
      ],
      gradient: 'from-blue-500 to-indigo-600',
      students: '120+',
      successRate: '96%'
    },
    {
      id: 4,
      title: 'اللغة العربية والأدب',
      titleEn: 'Arabic Language & Literature',
      duration: '3 سنوات',
      level: 'بكالوريوس',
      description: 'برنامج متخصص في اللغة العربية والنحو والصرف والبلاغة والأدب',
      features: [
        'النحو والصرف المتقدم',
        'البلاغة والنقد الأدبي',
        'الأدب العربي القديم والحديث',
        'فقه اللغة والمعاجم'
      ],
      gradient: 'from-purple-500 to-pink-600',
      students: '90+',
      successRate: '94%'
    },
    {
      id: 5,
      title: 'العقيدة الإسلامية',
      titleEn: 'Islamic Theology',
      duration: '3 سنوات',
      level: 'بكالوريوس',
      description: 'دراسة عميقة للعقيدة الإسلامية الصحيحة وعلم الكلام',
      features: [
        'أصول العقيدة على منهج أهل السنة',
        'دراسة الفرق والمذاهب',
        'الرد على الشبهات العقدية',
        'مقارنة الأديان'
      ],
      gradient: 'from-red-500 to-rose-600',
      students: '80+',
      successRate: '97%'
    },
    {
      id: 6,
      title: 'الدعوة والخطابة',
      titleEn: 'Islamic Dawah & Oratory',
      duration: 'سنتان',
      level: 'دبلوم',
      description: 'برنامج تدريبي في فنون الدعوة الإسلامية والخطابة والإرشاد',
      features: [
        'أساليب الدعوة المعاصرة',
        'فن الخطابة والإلقاء',
        'الإرشاد والتوجيه',
        'وسائل التواصل الاجتماعي في الدعوة'
      ],
      gradient: 'from-green-500 to-emerald-600',
      students: '70+',
      successRate: '93%'
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-gray-900 dark:via-black dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-40"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'var(--font-cairo)' }}>
              <span className="gradient-text">البرامج الأكاديمية</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed" style={{ fontFamily: 'var(--font-noto-arabic)' }}>
              برامج دراسية شاملة ومعتمدة في مختلف العلوم الإسلامية والعربية
              تجمع بين الأصالة العلمية والمنهجية الحديثة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                variants={fadeInUp}
                className="premium-card overflow-hidden"
              >
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left: Program Header */}
                  <div className={`lg:col-span-1 p-8 bg-gradient-to-br ${program.gradient} text-white rounded-xl`}>
                    <div className="flex items-start justify-between mb-6">
                      <BookOpen className="w-12 h-12" />
                      <div className="text-right">
                        <div className="text-sm opacity-90 mb-1">{program.level}</div>
                        <div className="text-2xl font-bold">{program.id.toString().padStart(2, '0')}</div>
                      </div>
                    </div>

                    <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-cairo)' }}>
                      {program.title}
                    </h2>
                    <p className="text-white/90 text-sm mb-6">{program.titleEn}</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-5 h-5" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-5 h-5" />
                        <span>{program.students} طالب</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="w-5 h-5" />
                        <span>معدل النجاح: {program.successRate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Program Details */}
                  <div className="lg:col-span-2 p-8">
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-noto-arabic)' }}>
                      {program.description}
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4" style={{ fontFamily: 'var(--font-cairo)' }}>
                      المحتوى الدراسي:
                    </h3>

                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300" style={{ fontFamily: 'var(--font-noto-arabic)' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        href="/admissions"
                        className="btn-primary text-sm group"
                      >
                        <span style={{ fontFamily: 'var(--font-cairo)' }}>التقديم على هذا البرنامج</span>
                        <ArrowLeft className="w-4 h-4 inline-block mr-2 group-hover:-translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="/contact"
                        className="px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all text-sm"
                        style={{ fontFamily: 'var(--font-cairo)' }}
                      >
                        استفسر عن البرنامج
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-emerald-800">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-cairo)' }}>
              هل تحتاج إلى مساعدة في اختيار البرنامج المناسب؟
            </h2>
            <p className="text-xl text-emerald-100 mb-8" style={{ fontFamily: 'var(--font-noto-arabic)' }}>
              فريقنا الأكاديمي جاهز لمساعدتك في اختيار البرنامج الأنسب لأهدافك
            </p>
            <Link
              href="/contact"
              className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl inline-block"
              style={{ fontFamily: 'var(--font-cairo)' }}
            >
              تواصل مع المستشار الأكاديمي
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
