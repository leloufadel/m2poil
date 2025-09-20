import { getTranslations } from 'next-intl/server';
import { setRequestLocale } from 'next-intl/server';
import Image from "next/image";
import LocaleSwitcher from '../../components/LocaleSwitcher';
import MobileMenu from '../../components/MobileMenu';

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  
  // Enable static rendering for this locale
  setRequestLocale(locale);
  
  // Get translations
  const t = await getTranslations('');


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-m2p-green">M2P-OIL SA</h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#about" className="text-gray-700 hover:text-m2p-green px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                  {t('nav.about')}
                </a>
                <a href="#organization" className="text-gray-700 hover:text-m2p-green px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                  {t('organization.title')}
                </a>
                <a href="#services" className="text-gray-700 hover:text-m2p-green px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                  {t('nav.services')}
                </a>
                <a href="#stats" className="text-gray-700 hover:text-m2p-green px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                  {t('nav.stats')}
                </a>
                <a href="#contact" className="text-gray-700 hover:text-m2p-green px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                  {t('nav.contact')}
                </a>
                <LocaleSwitcher />
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2 relative">
              <LocaleSwitcher />
              <MobileMenu />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-m2p-green via-m2p-green-dark to-emerald-600">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-m2p-pale-green/20 rounded-full blur-3xl animate-float animation-delay-400"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float animation-delay-600"></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl animate-pulse-slow"></div>
        </div>
        
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="0.5" fill="white" className="animate-pulse"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-white">
              <div className="mb-6">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6 animate-bounce-in will-change-transform">
                  <span className="inline-block animate-pulse">⚡</span> {t('hero.badge')}
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight will-change-transform">
                  <span className="block animate-slide-in-left animation-delay-200 text-shimmer">
              {t('hero.title')}
                  </span>
            </h1>
              </div>
              
              <p className="text-xl md:text-2xl mb-6 text-white/90 leading-relaxed animate-fade-in-up animation-delay-400">
              {t('hero.subtitle')}
            </p>
              
              <p className="text-lg md:text-xl mb-10 text-white/80 leading-relaxed max-w-2xl animate-fade-in-up animation-delay-600">
              {t('hero.description')}
            </p>
              
              <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up animation-delay-800">
                <a href="#services" className="group relative overflow-hidden bg-white text-m2p-green px-8 py-4 rounded-xl font-bold text-lg hover:bg-m2p-pale-green transition-all duration-500 transform hover:scale-110 hover:shadow-2xl animate-glow will-change-transform mobile-optimized desktop-enhanced">
                  <span className="relative z-10">{t('hero.cta.services')}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-m2p-pale-green to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </a>
                <a href="#contact" className="group relative overflow-hidden border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-m2p-green transition-all duration-500 transform hover:scale-110 hover:shadow-2xl will-change-transform mobile-optimized desktop-enhanced">
                  <span className="relative z-10">{t('hero.cta.contact')}</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </a>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in-up animation-delay-1000">
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">6,500</div>
                  <div className="text-sm text-white/70 uppercase tracking-wide">{t('hero.stats.storage')}</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">15+</div>
                  <div className="text-sm text-white/70 uppercase tracking-wide">{t('hero.stats.experience')}</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
                  <div className="text-sm text-white/70 uppercase tracking-wide">{t('hero.stats.quality')}</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-slide-in-right animation-delay-400">
              <div className="relative z-10">
                {/* Main Visual Container */}
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 group">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Storage Image */}
                    <div className="group/image relative overflow-hidden rounded-2xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-500">
                      <div className="aspect-square relative">
                        <Image
                          src="/images/stockage.png"
                          alt="Installation de stockage"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-110 group-hover/image:rotate-2"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-m2p-green/50 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover/image:translate-y-0 transition-transform duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                          <div className="text-sm font-semibold text-gray-900">Stockage</div>
                          <div className="text-xs text-gray-600">6,500 MT</div>
                        </div>
                      </div>
                    </div>

                    {/* Station Image */}
                    <div className="group/image relative overflow-hidden rounded-2xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-500">
                      <div className="aspect-square relative">
                        <Image
                          src="/images/station.png"
                          alt="Station service"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-110 group-hover/image:-rotate-2"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-m2p-green/50 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover/image:translate-y-0 transition-transform duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                          <div className="text-sm font-semibold text-gray-900">Stations</div>
                          <div className="text-xs text-gray-600">National</div>
                        </div>
                      </div>
                    </div>

                    {/* Transport Image - spans both columns */}
                    <div className="col-span-2 group/image relative overflow-hidden rounded-2xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-500">
                      <div className="aspect-[2/1] relative">
                        <Image
                          src="/images/transport.png"
                          alt="Transport"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-m2p-green/50 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover/image:translate-y-0 transition-transform duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                          <div className="text-sm font-semibold text-gray-900">Transport</div>
                          <div className="text-xs text-gray-600">Certifié ADR</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/20 rounded-full blur-xl animate-pulse-slow"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-m2p-pale-green/30 rounded-full blur-2xl animate-float"></div>
                <div className="absolute top-1/2 -right-8 w-16 h-16 bg-emerald-400/20 rounded-full blur-lg animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-scroll-indicator">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-m2p-green to-m2p-green-dark"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
                {t('about.title')}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-m2p-green to-m2p-green-dark mx-auto rounded-full animate-slide-in"></div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="animate-fade-in-up animation-delay-200">
              <div className="space-y-8">
                <div className="group">
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed hover:text-gray-900 transition-all duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 rtl:text-right rtl:leading-loose">
                    {t('about.description1')} 
                  </p>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed hover:text-gray-900 transition-all duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 rtl:text-right rtl:leading-loose">
                    {t('about.description2')}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-m2p-pale-green via-green-50 to-emerald-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-105 group border border-green-100 rtl:bg-gradient-to-bl">
                  <div className="flex items-center mb-6 ">
                    <div className="w-16 h-16 bg-gradient-to-br from-m2p-green to-m2p-green-dark rounded-2xl flex items-center justify-center mr-6 rtl:mr-0 rtl:ml-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                      <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="rtl:text-right">
                      <h3 className="text-2xl font-bold text-green-900 group-hover:text-green-800 transition-colors duration-300 rtl:text-3xl rtl:font-black rtl:tracking-wide">{t('about.objective.title')}</h3>
                      <div className="w-16 h-1 bg-gradient-to-r from-m2p-green to-green-400 rounded-full mt-2 group-hover:w-24 transition-all duration-500 rtl:bg-gradient-to-l rtl:mr-auto rtl:ml-0"></div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-all duration-300 group-hover:translate-y-1 rtl:text-right rtl:leading-loose rtl:text-xl rtl:font-medium">
                    {t('about.objective.description')}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-in-up animation-delay-400">
              <div className="bg-gradient-to-br from-white via-gray-50 to-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-105 group border border-gray-100 relative overflow-hidden rtl:bg-gradient-to-bl">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-m2p-green/5 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700 rtl:left-0 rtl:right-auto rtl:-translate-x-16"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-8 rtl:flex-row-reverse">
                    <div className="w-16 h-16 bg-gradient-to-br from-m2p-green to-m2p-green-dark rounded-2xl flex items-center justify-center mr-6 rtl:mr-0 rtl:ml-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                      <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="rtl:text-right">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-m2p-green transition-colors duration-300 rtl:text-3xl rtl:font-black rtl:tracking-wide">{t('about.keyInfo.title')}</h3>
                      <div className="w-16 h-1 bg-gradient-to-r from-m2p-green to-green-400 rounded-full mt-2 group-hover:w-24 transition-all duration-500 rtl:bg-gradient-to-l rtl:mr-auto rtl:ml-0"></div>
                    </div>
                  </div>
                  {/* start section */}
                  <div className="space-y-6 ">
                  <div className="group/item border-r-4 border-gradient-to-b from-m2p-green to-green-400 pr-3 py-4 hover:bg-gradient-to-l hover:from-m2p-pale-green/30 hover:to-transparent rounded-l-2xl transition-all duration-500 hover:shadow-lg hover:-translate-x-2">
  <div className="flex items-center gap-2">
    {/* Bullet */}
    <div className="h-3 w-3 rounded-full bg-m2p-green transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-green-400"></div>

    {/* Text */}
    <div className="text-right">
    <p className="text-sm font-medium text-gray-600 group-hover/item:text-gray-700 transition-colors duration-300 rtl:text-base rtl:font-semibold">{t('about.keyInfo.creationDate')}</p>
    <p className="font-bold text-lg text-gray-900 group-hover/item:text-m2p-green transition-colors duration-300 rtl:text-xl rtl:font-black rtl:tracking-wide">{t('about.keyInfo.creationValue')}</p>
    </div>
  </div>
</div>

                    
<div className="group/item border-r-4 border-gradient-to-b from-m2p-green to-green-400 pr-3 py-4 hover:bg-gradient-to-l hover:from-m2p-pale-green/30 hover:to-transparent rounded-l-2xl transition-all duration-500 hover:shadow-lg hover:-translate-x-2">
  <div className="flex items-center gap-2">
    {/* Bullet */}
    <div className="h-3 w-3 rounded-full bg-m2p-green transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-green-400"></div>

    {/* Text */}
    <div className="text-right">
    <p className="text-sm font-medium text-gray-600 group-hover/item:text-gray-700 transition-colors duration-300 rtl:text-base rtl:font-semibold">{t('about.keyInfo.startDate')}</p>
    <p className="font-bold text-lg text-gray-900 group-hover/item:text-m2p-green transition-colors duration-300 rtl:text-xl rtl:font-black rtl:tracking-wide">{t('about.keyInfo.startValue')}</p>
    </div>
  </div>
</div>

                    
<div className="group/item border-r-4 border-gradient-to-b from-m2p-green to-green-400 pr-3 py-4 hover:bg-gradient-to-l hover:from-m2p-pale-green/30 hover:to-transparent rounded-l-2xl transition-all duration-500 hover:shadow-lg hover:-translate-x-2">
  <div className="flex items-center gap-2">
    {/* Bullet */}
    <div className="h-3 w-3 rounded-full bg-m2p-green transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-green-400"></div>

    {/* Text */}
    <div className="text-right">
    <p className="text-sm font-medium text-gray-600 group-hover/item:text-gray-700 transition-colors duration-300 rtl:text-base rtl:font-semibold">{t('about.keyInfo.revenue2024')}</p>
    <p className="font-bold text-lg text-gray-900 group-hover/item:text-m2p-green transition-colors duration-300 rtl:text-xl rtl:font-black rtl:tracking-wide">{t('about.keyInfo.revenueValue')}</p>
    </div>
  </div>
</div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organization Section */}
      <section id="organization" className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-m2p-green to-m2p-green-dark"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up rtl:text-5xl rtl:md:text-6xl rtl:font-black rtl:tracking-wider">
                {t('organization.title')}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-m2p-green to-m2p-green-dark mx-auto rounded-full animate-slide-in rtl:w-32"></div>
            </div>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto animate-fade-in-up animation-delay-200 rtl:text-xl rtl:leading-loose rtl:max-w-4xl rtl:font-medium">
              {t('organization.subtitle')}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Organization Chart */}
            <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group border border-gray-100 relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-m2p-green/5 to-transparent rounded-full -translate-y-16 -translate-x-16 group-hover:scale-150 transition-transform duration-700 rtl:right-0 rtl:left-auto rtl:translate-x-16"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8 rtl:flex-row-reverse">
                  <div className="w-16 h-16 bg-gradient-to-br from-m2p-green to-m2p-green-dark rounded-2xl flex items-center justify-center mr-6 rtl:mr-0 rtl:ml-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="rtl:text-right">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-m2p-green transition-colors duration-300 rtl:text-3xl rtl:font-black rtl:tracking-wide">{t('organization.structure.president')}</h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-m2p-green to-green-400 rounded-full mt-2 group-hover:w-24 transition-all duration-500 rtl:bg-gradient-to-l rtl:mr-auto rtl:ml-0"></div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Director Level */}
                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.director')}</h4>
                    
                    {/* Director Office */}
                    <div className="ml-4 space-y-3 rtl:mr-4 rtl:ml-0 rtl:text-right">
                      <h5 className="font-semibold text-gray-800 group-hover/department:text-gray-900 transition-colors duration-300 rtl:text-lg rtl:font-bold">{t('organization.structure.directorOffice')}</h5>
                      <ul className="ml-4 space-y-2 text-gray-600 rtl:mr-4 rtl:ml-0">
                        <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                          <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                          <span className="rtl:text-base">{t('organization.structure.secretariat')}</span>
                        </li>
                        <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                          <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                          <span className="rtl:text-base">{t('organization.structure.liaison')}</span>
                        </li>
                        <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                          <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                          <span className="rtl:text-base">{t('organization.structure.driver')}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Administrative & Financial */}
                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.adminFinance')}</h4>
                    <ul className="ml-4 space-y-2 text-gray-600 rtl:mr-4 rtl:ml-0">
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.adminFinanceManager')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.treasurer')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.accountant')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.hr')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.generalMeans')}</span>
                      </li>
                    </ul>
                  </div>

                  {/* Commercial & Marketing */}
                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.commercialMarketing')}</h4>
                    <ul className="ml-4 space-y-2 text-gray-600 rtl:mr-4 rtl:ml-0">
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.commercialMarketingManager')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.commercialCompanies')}</span>
                      </li>
                      <li className="flex items-center group/item hover:text-m2p-green transition-colors duration-300 rtl:flex-row-reverse rtl:text-right">
                        <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 rtl:mr-0 rtl:ml-3 group-hover/item:scale-125 group-hover/item:bg-green-400 transition-all duration-300"></div>
                        <span className="rtl:text-base">{t('organization.structure.commercialStations')}</span>
                      </li>
                    </ul>
                  </div>

                  {/* Technical */}
                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.technical')}</h4>
                  </div>

                  {/* Audit & Fiscal */}
                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.audit')}</h4>
                  </div>

                  <div className="group/department border-l-4 border-gradient-to-b from-m2p-green to-green-400 pl-6 py-4 hover:bg-gradient-to-r hover:from-m2p-pale-green/20 hover:to-transparent rounded-r-2xl transition-all duration-500 hover:shadow-lg hover:translate-x-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 rtl:pl-0 rtl:rounded-r-none rtl:rounded-l-2xl rtl:hover:-translate-x-2 rtl:hover:bg-gradient-to-l">
                    <h4 className="text-xl font-bold text-m2p-green mb-4 group-hover/department:text-green-800 transition-colors duration-300 rtl:text-2xl rtl:font-black rtl:tracking-wide rtl:text-right">{t('organization.structure.fiscalAdvisor')}</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Overview */}
            {/* <div className="space-y-8">
              <div className="bg-gradient-to-br from-m2p-green to-m2p-green-dark text-green-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 group">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-6 group-hover:rotate-12 transition-transform duration-300">
                    <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">M2P-OIL SA</h3>
                    <p className="text-green-900/90 text-lg">{t('organization.company.title')}</p>
                  </div>
                </div>
                <p className="text-white/90 leading-relaxed text-lg group-hover:text-white transition-colors duration-300">
                  {t('organization.company.description')}
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 group border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-m2p-pale-green rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-m2p-green transition-colors duration-300">{t('organization.vision.title')}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {t('organization.vision.description')}
                </p>
              </div>
            </div> */}
          <div className="space-y-8">
  {/* Brand / Company Card */}
  <div className="relative overflow-hidden rounded-2xl shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl group">
    {/* soft pattern highlight */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#6BFFAD] to-[#6BFFAD]">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/25 blur-3xl"></div>
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#FFFF57]/30 blur-2xl"></div>
    </div>

    <div className="relative z-10 p-8 bg-white/70 backdrop-blur-sm">
      <div className="flex items-center mb-6">
        <div className="mr-6 grid h-16 w-16 place-items-center rounded-xl bg-[#6BFFAD] ring-2 ring-[#FFFF57]/50 transition-transform duration-300 group-hover:rotate-6">
          <svg className="h-8 w-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">M2P-OIL SA</h3>
          <p className="mt-1 text-lg text-slate-700">{t('organization.company.title')}</p>
        </div>
      </div>

      <p className="text-slate-800/90 leading-relaxed text-lg">
        {t('organization.company.description')}
      </p>

      {/* tiny brand accent */}
      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFFF57] px-3 py-1 text-xs font-semibold text-slate-900">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-900/70"></span>
        M2P • énergie & fiabilité
      </div>
    </div>
  </div>

  {/* Vision Card */}
  <div className="rounded-2xl border border-[#6BFFAD] bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl group">
    <div className="mb-6 flex items-center">
      <div className="mr-4 grid h-12 w-12 place-items-center rounded-lg bg-[#6BFFAD]/30 ring-1 ring-[#6BFFAD] transition-transform duration-300 group-hover:scale-110">
        <svg className="h-6 w-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-slate-900">
        {t('organization.vision.title')}
      </h3>
    </div>

    <p className="leading-relaxed text-slate-700">
      {t('organization.vision.description')}
    </p>

    {/* subtle bottom accent line */}
    <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#6BFFAD] via-[#6BFFAD] to-[#FFFF57]/80"></div>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-m2p-green to-m2p-green-dark"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
                {t('services.title')}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-m2p-green to-m2p-green-dark mx-auto rounded-full animate-slide-in"></div>
            </div>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              {t('services.subtitle')}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 lg:gap-12">
            {/* Storage Service */}
            <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up will-change-transform mobile-optimized desktop-enhanced card-hover">
              <div className="relative h-72 md:h-80 lg:h-72 xl:h-80 overflow-hidden">
                <Image
                  src="/images/stockage.png"
                  alt={t('services.storage.alt')}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 will-change-transform"
                /> 
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-m2p-green text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse-slow">
                    6,500 MT
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-center mb-4 rtl:gap-2">
                  <div className="w-12 h-12 bg-m2p-pale-green rounded-lg flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform duration-300">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-m2p-green transition-colors duration-300">{t('services.storage.title')}</h3>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {t('services.storage.description')} 
                </p>
                <div className="space-y-3 ">
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300 rtl:gap-2">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.storage.features.1')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300 rtl:gap-2">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.storage.features.2')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300 rtl:gap-2">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.storage.features.3')}</span>
                  </div>
                </div>
                {/* <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-m2p-green to-m2p-green-dark text-gray-800 py-3 px-6 rounded-lg font-semibold hover:from-m2p-green-dark hover:to-m2p-green transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg">
                    {t('services.learnMore')}
                  </button>
                </div> */}
              </div>
            </div>

            {/* Stations Service */}
            <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animation-delay-200 will-change-transform mobile-optimized desktop-enhanced card-hover">
              <div className="relative h-72 md:h-80 lg:h-72 xl:h-80 overflow-hidden">
                <Image
                  src="/images/station.png"
                  alt={t('services.stations.alt')}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-m2p-green text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse-slow">
                    National
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-m2p-pale-green rounded-lg flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform duration-300">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-m2p-green transition-colors duration-300">{t('services.stations.title')}</h3>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {t('services.stations.description')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.stations.features.1')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.stations.features.2')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.stations.features.3')}</span>
                  </div>
                </div>
                {/* <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-m2p-green to-m2p-green-dark text-white py-3 px-6 rounded-lg font-semibold hover:from-m2p-green-dark hover:to-m2p-green transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg">
                    {t('services.learnMore')}
                  </button>
                </div> */}
              </div>
            </div>

            {/* Transport Service */}
            <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animation-delay-400 lg:col-span-1 md:col-span-2 will-change-transform mobile-optimized desktop-enhanced card-hover">
              <div className="relative h-72 md:h-80 lg:h-72 xl:h-80 overflow-hidden">
                <Image
                  src="/images/transport.png"
                  alt={t('services.transport.alt')}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-m2p-green text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse-slow">
                    ADR
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-m2p-pale-green rounded-lg flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform duration-300">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-m2p-green transition-colors duration-300">{t('services.transport.title')}</h3>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {t('services.transport.description')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.transport.features.1')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.transport.features.2')}</span>
                  </div>
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    <div className="w-2 h-2 bg-m2p-green rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm">{t('services.transport.features.3')}</span>
                  </div>
                </div>
                {/* <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-m2p-green to-m2p-green-dark text-white py-3 px-6 rounded-lg font-semibold hover:from-m2p-green-dark hover:to-m2p-green transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg">
                    {t('services.learnMore')}
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className="py-20 bg-m2p-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('stats.title')}</h2>
            <div className="w-24 h-1 bg-white mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-m2p-yellow text-gray-900 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">6,500</div>
                <div className="text-gray-700">MT</div>
                <div className="text-sm mt-2">{t('stats.storage')}</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-m2p-yellow text-gray-900 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">20,000</div>
                <div className="text-gray-700">MT</div>
                <div className="text-sm mt-2">{t('stats.demand2025')}</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-m2p-yellow text-gray-900 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">9,000</div>
                <div className="text-gray-700">MT</div>
                <div className="text-sm mt-2">{t('stats.consumption')}</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-m2p-yellow text-gray-900 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">278</div>
                <div className="text-gray-700">{t('stats.containers')}</div>
                <div className="text-sm mt-2">{t('stats.infrastructure')}</div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-lg text-white max-w-3xl mx-auto">
              {t('stats.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('contact.title')}</h2>
            <div className="w-24 h-1 bg-m2p-green mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.info.title')}</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-m2p-pale-green p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('contact.info.address.title')}</h4>
                    <p className="text-gray-700">
                      {t('contact.info.address.value')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-m2p-pale-green p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('contact.info.phone.title')}</h4>
                    <p className="text-gray-700">
                      <a href={`tel:${t('contact.info.phone.value')}`} className="hover:text-m2p-green transition duration-300">
                        {t('contact.info.phone.value')}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-m2p-pale-green p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('contact.info.email.title')}</h4>
                    <p className="text-gray-700">
                      <a href={`mailto:${t('contact.info.email.value')}`} className="hover:text-m2p-green transition duration-300">
                        {t('contact.info.email.value')}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-m2p-pale-green p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-m2p-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('contact.info.legal.title')}</h4>
                    <p className="text-gray-700">
                      {t('contact.info.legal.value')}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <a 
                  href="https://maps.app.goo.gl/w6Na9M8bKWbhntr67"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-m2p-green text-white rounded-lg hover:bg-m2p-green-dark transition duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {t('contact.info.maps')}
                </a>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.partnership.title')}</h3>
              <p className="text-gray-700 mb-6">
                {t('contact.partnership.description')}
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{t('contact.partnership.contracts.title')}</h4>
                  <p className="text-gray-700 mb-4">
                    {t('contact.partnership.contracts.description')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{t('contact.partnership.sectors.title')}</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• {t('contact.partnership.sectors.1')}</li>
                    <li>• {t('contact.partnership.sectors.2')}</li>
                    <li>• {t('contact.partnership.sectors.3')}</li>
                    <li>• {t('contact.partnership.sectors.4')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">M2P-OIL SA</h3>
              <p className="text-gray-400">
                {t('footer.description')}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t('footer.services.title')}</h4>
              <ul className="text-gray-400 space-y-2">
                <li>{t('footer.services.1')}</li>
                <li>{t('footer.services.2')}</li>
                <li>{t('footer.services.3')}</li>
                <li>{t('footer.services.4')}</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t('footer.products.title')}</h4>
              <ul className="text-gray-400 space-y-2">
                <li>{t('footer.products.1')}</li>
                <li>{t('footer.products.2')}</li>
                <li>{t('footer.products.3')}</li>
                <li>{t('footer.products.4')}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              {t('footer.copyright')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}