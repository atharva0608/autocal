import { CheckCircleIcon, ShieldCheckIcon, GlobeAltIcon, UserGroupIcon, ClockIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Expertise',
    description: 'Our seasoned professionals bring extensive knowledge and experience to every service, ensuring the highest quality calibration.',
    icon: CheckCircleIcon,
  },
  {
    name: 'Compliance',
    description: 'Our services adhere to strict industry regulations and guidelines, guaranteeing safety and quality standards.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Client-Centric Approach',
    description: 'We tailor our services to meet the unique needs of each client, fostering lasting partnerships.',
    icon: GlobeAltIcon,
  },
];

const milestones = [
  { year: "2003", event: "Mr. Sandip Bagade founds Autocal Systems, specializing in industrial calibration." },
  { year: "2009", event: "Mr. Bapu Bhor joins as Industrial Calibration Managing Partner, driving growth." },
  { year: "2015", event: "Mr. Ankush Bagde joins to lead Autocal Medi Systems, expanding into medical calibration." },
  { year: "2023", event: "The Autocal Group launches Autocal Multispeciality Hospital, extending its impact in healthcare." }
];

const team = [
  {
    name: 'Mr. Sandip Bagade',
    role: 'Founder & CEO',
    description: 'Visionary leader with over 20 years of experience in calibration and validation services.',
    image: '👨‍💼'
  },
  {
    name: 'Mr. Bapu Bhor',
    role: 'Managing Partner - Industrial',
    description: 'Expert in industrial calibration with extensive experience in manufacturing environments.',
    image: '👨‍🔧'
  },
  {
    name: 'Mr. Ankush Bagde',
    role: 'Managing Partner - Medical',
    description: 'Specialist in medical equipment calibration and healthcare compliance standards.',
    image: '👨‍⚕️'
  }
];

const certifications = [
  { name: 'ISO/IEC 17025:2017', description: 'General requirements for the competence of testing and calibration laboratories' },
  { name: 'NABL Accreditation', description: 'National Accreditation Board for Testing and Calibration Laboratories' },
  { name: 'AERB Certification', description: 'Atomic Energy Regulatory Board certification for radiation safety' },
  { name: 'ISO 9001:2015', description: 'Quality management systems requirements' }
];

export default function About() {
  return (
    <div id="about" className="relative isolate overflow-hidden bg-white dark:bg-gray-900 py-24 sm:py-32">
      {/* Moving gradient balls - dark theme only */}
      <div className="absolute inset-0 -z-10 overflow-hidden dark:block hidden">
        <div className="absolute top-1/4 w-72 h-72 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-move-diagonal"></div>
        <div className="absolute bottom-1/4 w-80 h-80 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-move-right" style={{animationDelay: '12s'}}></div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-500 via-purple-500 to-indigo-500 opacity-5 dark:opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl animate-fade-in">
            About AutoCal Systems
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 animate-fade-in-up">
            For over two decades, we have been at the forefront of precision calibration and validation services, 
            helping healthcare and industrial organizations maintain the highest standards of accuracy and compliance.
          </p>
        </div>

        {/* Company Story */}
        <div className="mx-auto max-w-4xl mb-20">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              Founded in 2003 by Mr. Sandip Bagade, AutoCal Systems began as a specialized industrial calibration company. 
              Over the years, we have expanded our expertise to include medical equipment calibration, becoming a trusted 
              partner for healthcare institutions across India.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Today, our team of certified professionals serves over 500 clients, ensuring their equipment meets the most 
              stringent international standards. Our commitment to excellence has made us a leader in the calibration industry.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mx-auto max-w-2xl lg:max-w-none mb-20">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold leading-7 text-gray-900 dark:text-white mb-2">
                  {feature.name}
                </h3>
                <p className="text-base leading-7 text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mx-auto max-w-4xl mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Leadership Team</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Meet the visionaries behind AutoCal Systems' success
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h4>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mx-auto max-w-4xl mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Certifications & Accreditations</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Our certifications demonstrate our commitment to quality and compliance
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <div key={cert.name} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{cert.name}</h4>
                <p className="text-gray-600 dark:text-gray-300">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Journey</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Key milestones in our company's growth and evolution
            </p>
          </div>
          <div className="flow-root">
            <ul role="list" className="-mb-8">
              {milestones.map((milestone, milestoneIdx) => (
                <li key={milestone.year}>
                  <div className="relative pb-8">
                    {milestoneIdx !== milestones.length - 1 ? (
                      <span
                        className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-700"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-primary flex items-center justify-center ring-8 ring-white dark:ring-black">
                          <ClockIcon className="h-5 w-5 text-white" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{milestone.year}</p>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          <p className="text-gray-900 dark:text-white font-medium">{milestone.event}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Partner with Us?</h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust AutoCal Systems for their calibration needs. 
              Let us help you maintain the highest standards of accuracy and compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:autocalsystemsmed@gmail.com"
                className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
              >
                Get Started Today
              </a>
              <a
                href="#features"
                className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}