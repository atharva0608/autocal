import { BeakerIcon, HeartIcon, MagnifyingGlassIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useContent } from '../contexts/ContentContext';

const iconMap = {
  BeakerIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon
};

export default function Features() {
  const { featuresContent } = useContent();
  return (
    <div id="features" className="bg-white dark:bg-gray-900 py-24 sm:py-32 relative overflow-hidden">
      {/* Moving gradient balls - dark theme only */}
      <div className="absolute inset-0 -z-10 overflow-hidden dark:block hidden">
        <div className="absolute top-1/3 w-80 h-80 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-move-right"></div>
        <div className="absolute bottom-1/3 w-72 h-72 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-move-left" style={{animationDelay: '8s'}}></div>
      </div>
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary dark:text-blue-400 animate-fade-in">Our Services</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl animate-fade-in-up">
            Comprehensive Calibration & Validation Solutions
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 animate-fade-in-up">
            From medical and pathology labs to clean rooms and industrial utilities, we provide a diverse range 
            of specialized services to ensure accuracy, quality, and compliance.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {featuresContent.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <div key={feature.name} className="flex flex-col group hover:scale-105 transition-transform duration-300">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800/50 transition-colors">
                      <IconComponent className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    </div>
                    <a 
                      href={`/features/${feature.name.toLowerCase().replace(/\s+/g, '-')}`} 
                      className="hover:text-primary dark:hover:text-blue-400 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => {
                          window.location.href = `/features/${feature.name.toLowerCase().replace(/\s+/g, '-')}`;
                        }, 100);
                      }}
                    >
                      {feature.name}
                    </a>
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="mt-16 text-center">
          <a
            href="mailto:autocalsystemsmed@gmail.com"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark"
          >
            Get Custom Quote
            <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}