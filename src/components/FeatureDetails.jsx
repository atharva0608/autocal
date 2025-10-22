import { useParams } from 'react-router-dom';

export default function FeatureDetails() {
  const { category } = useParams();
  
  const serviceDetails = {
    'medical-equipment': {
      title: 'Medical Equipment Calibration',
      description: 'Comprehensive calibration services for diagnostic instruments, treatment devices, and monitoring equipment to uphold patient safety.',
      features: [
        'Diagnostic X-ray equipment calibration',
        'Ultrasound machine validation',
        'Patient monitoring system calibration',
        'Laboratory equipment certification',
        'Surgical instrument calibration',
        'Temperature monitoring system validation'
      ],
      benefits: [
        'Ensures accurate diagnostic results',
        'Maintains patient safety standards',
        'Complies with regulatory requirements',
        'Reduces equipment downtime',
        'Extends equipment lifespan'
      ]
    },
    'blood-bank': {
      title: 'Blood Bank Equipment',
      description: 'Precision calibration for temperature control, storage, and monitoring systems to ensure safe preservation of blood components.',
      features: [
        'Blood storage refrigerator calibration',
        'Freezer temperature validation',
        'Blood transport container testing',
        'Temperature monitoring system calibration',
        'Alarm system verification',
        'Backup power system testing'
      ],
      benefits: [
        'Ensures blood product integrity',
        'Prevents temperature-related spoilage',
        'Maintains regulatory compliance',
        'Reduces blood wastage',
        'Protects patient safety'
      ]
    },
    'pathology': {
      title: 'Pathology Equipment',
      description: 'Calibration of analyzers, centrifuges, and microscopes, enabling confident and precise assessments.',
      features: [
        'Automated analyzer calibration',
        'Centrifuge speed verification',
        'Microscope magnification testing',
        'pH meter calibration',
        'Balance and scale verification',
        'Incubator temperature validation'
      ],
      benefits: [
        'Ensures accurate test results',
        'Maintains diagnostic reliability',
        'Reduces false positives/negatives',
        'Improves laboratory efficiency',
        'Supports quality assurance'
      ]
    },
    'quality-assurance': {
      title: 'Quality Assurance',
      description: 'Thorough quality assessments for diagnostic X-ray equipment to ensure accurate imaging and safety compliance.',
      features: [
        'X-ray tube output measurement',
        'Image quality assessment',
        'Radiation safety testing',
        'Collimation accuracy verification',
        'Exposure timer calibration',
        'Dose measurement validation'
      ],
      benefits: [
        'Ensures imaging accuracy',
        'Maintains radiation safety',
        'Complies with AERB standards',
        'Reduces patient exposure',
        'Improves diagnostic confidence'
      ]
    },
    'clean-room': {
      title: 'Clean Room Validation',
      description: 'Comprehensive validation of clean room environments to ensure controlled conditions for critical manufacturing processes.',
      features: [
        'Particle count testing',
        'Air velocity measurement',
        'Pressure differential verification',
        'Temperature and humidity monitoring',
        'HEPA filter efficiency testing',
        'Contamination control assessment'
      ],
      benefits: [
        'Ensures controlled environment',
        'Prevents product contamination',
        'Maintains manufacturing standards',
        'Reduces quality issues',
        'Supports regulatory compliance'
      ]
    },
    'compressed-air': {
      title: 'Compressed Air Validation',
      description: 'Assessment of compressed air quality, verifying compliance with purity and safety standards for critical applications.',
      features: [
        'Oil content analysis',
        'Particle contamination testing',
        'Moisture content measurement',
        'Pressure drop assessment',
        'Flow rate verification',
        'Bacterial contamination testing'
      ],
      benefits: [
        'Ensures air purity standards',
        'Prevents product contamination',
        'Maintains system efficiency',
        'Reduces maintenance costs',
        'Supports quality compliance'
      ]
    }
  };

  const service = serviceDetails[category] || serviceDetails['medical-equipment'];

  return (
    <div className="min-h-screen pt-20 pb-12 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="px-8 py-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">{service.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Services</h2>
                <ul className="space-y-4">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-6 h-6 text-green-500 dark:text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Key Benefits</h2>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-6 h-6 text-blue-500 dark:text-blue-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 dark:bg-gray-700 rounded-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Why Choose Autocal Systems?</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ISO/IEC 17025:2017</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Internationally recognized accreditation</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">20+ Years Experience</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Proven expertise in calibration services</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Expert Team</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Certified technicians and engineers</p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Ready to Get Started?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">Contact us today to schedule your calibration service</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:autocalsystemsmed@gmail.com"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Request Quote
                </a>
                <a
                  href="tel:9822136161"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.949.684V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}