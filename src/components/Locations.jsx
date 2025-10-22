export default function Locations() {
  return (
    <div id="locations" className="bg-gray-50 dark:bg-slate-800 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary dark:text-blue-400">Service Locations</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Serving Healthcare and Industrial Facilities Nationwide
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-slate-300">
            Our certified technicians provide on-site calibration services across multiple locations, 
            ensuring your equipment meets the highest standards of precision and compliance.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          <div className="flex flex-col items-start">
            <div className="rounded-md bg-primary/10 p-2 ring-1 ring-primary/20">
              <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <dt className="mt-4 font-semibold text-gray-900 dark:text-white">Mumbai</dt>
            <dd className="mt-2 leading-7 text-gray-600 dark:text-slate-300">
              Primary service center covering Maharashtra and surrounding regions. 
              Full calibration services for medical and industrial equipment.
            </dd>
          </div>
          <div className="flex flex-col items-start">
            <div className="rounded-md bg-primary/10 dark:bg-blue-400/10 p-2 ring-1 ring-primary/20 dark:ring-blue-400/20">
              <svg className="h-6 w-6 text-primary dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <dt className="mt-4 font-semibold text-gray-900 dark:text-white">Delhi NCR</dt>
            <dd className="mt-2 leading-7 text-gray-600 dark:text-slate-300">
              Northern India operations center. Specialized services for healthcare 
              facilities and pharmaceutical companies.
            </dd>
          </div>
          <div className="flex flex-col items-start">
            <div className="rounded-md bg-primary/10 dark:bg-blue-400/10 p-2 ring-1 ring-primary/20 dark:ring-blue-400/20">
              <svg className="h-6 w-6 text-primary dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <dt className="mt-4 font-semibold text-gray-900 dark:text-white">Bangalore</dt>
            <dd className="mt-2 leading-7 text-gray-600 dark:text-slate-300">
              Southern India service hub. Advanced calibration services for 
              technology companies and research institutions.
            </dd>
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 dark:text-slate-300">
            Need service in a different location? 
            <a href="mailto:autocalsystemsmed@gmail.com" className="font-semibold text-primary dark:text-blue-400 hover:text-primary-dark dark:hover:text-blue-300">
              Contact us
            </a> to discuss your requirements.
          </p>
        </div>
      </div>
    </div>
  );
}
