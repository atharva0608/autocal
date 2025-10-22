import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';

export default function Hero() {
  const { heroContent } = useContent();
  return (
    <div className="relative isolate pt-14 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Moving gradient balls - dark theme only */}
      <div className="absolute inset-0 -z-10 overflow-hidden dark:block hidden">
        <div className="absolute top-1/4 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-move-right"></div>
        <div className="absolute top-1/2 w-80 h-80 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-move-left" style={{animationDelay: '5s'}}></div>
        <div className="absolute bottom-1/4 w-72 h-72 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-move-diagonal" style={{animationDelay: '10s'}}></div>
      </div>

      
      <div className="py-24 sm:py-32 lg:pb-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            {/* Trust badges */}
            <div className="flex justify-center items-center gap-4 mb-8">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">ISO/IEC 17025:2017</span>
              </div>
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">NABL Accredited</span>
              </div>
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">AERB Certified</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl dark:animate-fade-in">
              <span className="text-gray-900 dark:bg-gradient-to-r dark:from-blue-400 dark:via-cyan-400 dark:to-emerald-400 dark:bg-clip-text dark:text-transparent">
                {heroContent.title}
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto dark:animate-fade-in-up">
              {heroContent.subtitle}
            </p>
            
            {/* Key stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400">500+</div>
                <div className="text-sm text-gray-600 dark:text-slate-400">Clients Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400">99.9%</div>
                <div className="text-sm text-gray-600 dark:text-slate-400">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400">24/7</div>
                <div className="text-sm text-gray-600 dark:text-slate-400">Support</div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="mailto:autocalsystemsmed@gmail.com"
                className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200"
              >
                {heroContent.cta1}
                <svg className="ml-2 -mr-1 w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </a>
              <a
                href="#features"
                className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:text-primary transition-colors"
              >
                {heroContent.cta2} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}