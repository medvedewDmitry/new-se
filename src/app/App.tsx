import { motion } from 'motion/react';
import { AngularTrace } from './components/AngularTrace';
import { GlassCard } from './components/GlassCard';
import { PCBBackground } from './components/PCBBackground';
import { ArrowRight, Settings, Headphones, Code, TrendingUp, Users, Award, Menu, X, Briefcase, BookOpen } from 'lucide-react';
import { useState } from 'react';
import logoImage from '@/assets/logo_se_white.png';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['Главная', 'Продукты (1С)', 'Услуги', 'Сферы деятельности', 'HR (Карьера)', 'О компании', 'Блог', 'Контакты'];

  return (
    <div className="min-h-screen w-screen min-w-full bg-black text-white overflow-hidden relative">
      {/* PCB Background with microstrip effects */}
      <PCBBackground />
      
      {/* Angular PCB Traces - Desktop */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {/* Central vertical zigzag trace */}
        <AngularTrace
          pathData="M 50 5 L 48 15 L 52 25 L 48 35 L 52 45 L 48 55 L 52 65 L 48 75 L 52 85 L 50 95"
          duration={2.5}
          delay={0.5}
        />
        
        {/* Left angular path */}
        <AngularTrace
          pathData="M 15 10 L 20 20 L 18 30 L 25 40 L 22 50 L 28 60 L 25 70 L 30 80"
          duration={3}
          delay={1}
        />
        
        {/* Right angular path */}
        <AngularTrace
          pathData="M 85 12 L 80 22 L 82 32 L 75 42 L 78 52 L 72 62 L 75 72 L 70 82"
          duration={2.8}
          delay={0.8}
        />
        
        {/* Horizontal connector - upper */}
        <AngularTrace
          pathData="M 25 40 L 35 38 L 45 40 L 55 38 L 65 40 L 75 42"
          duration={2}
          delay={1.5}
        />
        
        {/* Horizontal connector - lower */}
        <AngularTrace
          pathData="M 28 60 L 38 58 L 48 60 L 58 58 L 68 60 L 72 62"
          duration={2.2}
          delay={2}
        />
        
        {/* Diagonal connectors */}
        <AngularTrace
          pathData="M 20 20 L 30 25 L 40 22 L 50 25"
          duration={1.8}
          delay={2.5}
        />
        
        <AngularTrace
          pathData="M 80 22 L 70 27 L 60 24 L 50 27"
          duration={1.8}
          delay={2.7}
        />
      </div>
      
      {/* Angular PCB Traces - Mobile Optimized */}
      <div className="lg:hidden absolute inset-0 pointer-events-none">
        <AngularTrace
          pathData="M 50 5 L 48 20 L 52 35 L 48 50 L 52 65 L 48 80 L 50 95"
          duration={2.5}
          delay={0.5}
        />
        <AngularTrace
          pathData="M 20 15 L 30 25 L 25 40 L 35 50 L 30 65"
          duration={2.8}
          delay={1}
        />
        <AngularTrace
          pathData="M 80 15 L 70 25 L 75 40 L 65 50 L 70 65"
          duration={2.8}
          delay={1.2}
        />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="p-4 md:p-8 flex justify-between items-center"
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="flex items-center justify-center relative"
              animate={{
                filter: [
                  'drop-shadow(0 0 10px rgba(255, 193, 7, 0.3))',
                  'drop-shadow(0 0 20px rgba(255, 193, 7, 0.6))',
                  'drop-shadow(0 0 10px rgba(255, 193, 7, 0.3))',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <img src={logoImage} alt="SE" className="h-10 md:h-12 w-auto" />
            </motion.div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden xl:flex gap-6 items-center">
            {navItems.map((item, i) => (
              <motion.a
                key={item}
                href="#"
                className="text-white/70 hover:text-white transition-colors text-sm whitespace-nowrap"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
          
          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </motion.header>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="xl:hidden absolute top-20 left-4 right-4 z-50"
          >
            <GlassCard delay={0} className="py-4">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-white/70 hover:text-white transition-colors px-4 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </GlassCard>
          </motion.div>
        )}
        
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-4 md:px-8 py-8 md:py-16">
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Main Hero */}
            <div className="lg:col-span-6 space-y-4 md:space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="inline-block px-3 md:px-4 py-2 mb-4 md:mb-6 rounded-lg"
                  style={{
                    background: 'rgba(255, 193, 7, 0.2)',
                    border: '1px solid rgba(255, 193, 7, 0.3)',
                  }}
                >
                  <span className="text-yellow-500 text-xs md:text-sm font-medium">Эксперты в автоматизации бизнеса</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 md:mb-6">
                  <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                    Комплексные
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
                    ИТ-решения на 1С
                  </span>
                </h1>
                
                <p className="text-base md:text-xl text-white/70 leading-relaxed">
                  Автоматизируем бизнес-процессы, внедряем и сопровождаем решения «1С». 
                  Точная настройка систем под задачи вашего предприятия с гарантией результата.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 md:px-8 py-3 md:py-4 font-medium flex items-center justify-center gap-2 transition-all rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)',
                      boxShadow: '0 0 30px rgba(255, 193, 7, 0.4)',
                    }}
                  >
                    <span className="text-black">Получить консультацию</span>
                    <ArrowRight className="w-5 h-5 text-black" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 md:px-8 py-3 md:py-4 bg-white/10 backdrop-blur-md border border-white/20 font-medium transition-all rounded-xl"
                  >
                    Наши продукты
                  </motion.button>
                </div>
              </motion.div>
            </div>
            
            {/* Feature Cards */}
            <div className="lg:col-span-6 space-y-4">
              <GlassCard delay={0.6} className="transform hover:scale-105 transition-transform">
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0 rounded-xl"
                    style={{
                      background: 'rgba(255, 193, 7, 0.2)',
                    }}
                  >
                    <Settings className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Внедрение 1С</h3>
                    <p className="text-white/60 text-sm">
                      Полный цикл внедрения конфигураций 1С: от анализа потребностей до запуска и обучения персонала.
                    </p>
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard delay={0.8} className="transform hover:scale-105 transition-transform">
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0 rounded-xl"
                    style={{
                      background: 'rgba(255, 193, 7, 0.2)',
                    }}
                  >
                    <Headphones className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Техническая поддержка</h3>
                    <p className="text-white/60 text-sm">
                      Круглосуточная поддержка 24/7, оперативное решение проблем, регулярные обновления и консультации.
                    </p>
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard delay={1} className="transform hover:scale-105 transition-transform">
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0 rounded-xl"
                    style={{
                      background: 'rgba(255, 193, 7, 0.2)',
                    }}
                  >
                    <Code className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Разработка решений</h3>
                    <p className="text-white/60 text-sm">
                      Индивидуальные доработки и отраслевые решения на платформе 1С под специфику вашего бизнеса.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
        
        {/* Bottom Stats Section */}
        <div className="px-4 md:px-8 pb-8 md:pb-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              <GlassCard delay={1.2}>
                <div className="flex items-center gap-4">
                  <TrendingUp className="w-6 md:w-8 h-6 md:h-8 text-yellow-500 flex-shrink-0" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-yellow-500">500+</div>
                    <div className="text-white/60 text-xs md:text-sm">Завершенных проектов</div>
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard delay={1.3}>
                <div className="flex items-center gap-4">
                  <Users className="w-6 md:w-8 h-6 md:h-8 text-yellow-500 flex-shrink-0" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-yellow-500">300+</div>
                    <div className="text-white/60 text-xs md:text-sm">Довольных клиентов</div>
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard delay={1.4}>
                <div className="flex items-center gap-4">
                  <Award className="w-6 md:w-8 h-6 md:h-8 text-yellow-500 flex-shrink-0" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-yellow-500">15+</div>
                    <div className="text-white/60 text-xs md:text-sm">Лет на рынке</div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
      
      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />
    </div>
  );
}