import { useParams } from 'react-router-dom';
import { BeakerIcon, HeartIcon, ComputerDesktopIcon, MicroscopeIcon, UserIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const equipmentCategories = {
  'diagnostic-equipment': {
    name: 'Diagnostic Equipment',
    description: 'State-of-the-art calibration for precision diagnostic devices',
    icon: BeakerIcon,
    longDescription: 'Our diagnostic equipment calibration services ensure the highest level of accuracy and reliability in medical diagnosis. We understand the critical nature of diagnostic equipment in healthcare settings and provide comprehensive calibration solutions that meet all regulatory requirements.',
    items: [
      {
        name: 'X-ray Machines',
        description: 'Precise calibration of radiation output and image quality parameters'
      },
      {
        name: 'Ultrasound Machines',
        description: 'Accurate calibration of acoustic output and imaging parameters'
      },
      {
        name: 'MRI Machines',
        description: 'Comprehensive magnetic field and gradient system calibration'
      },
      {
        name: 'CT Scanners',
        description: 'Detailed calibration of radiation dose and image quality metrics'
      },
      {
        name: 'ECG Machines',
        description: 'Precise electrical signal calibration for accurate heart monitoring'
      },
      {
        name: 'Spirometers',
        description: 'Accurate volume and flow rate calibration for respiratory assessment'
      }
    ]
  },
  'treatment-equipment': {
    name: 'Treatment Equipment',
    description: 'Ensuring accuracy in critical treatment devices',
    icon: HeartIcon,
    longDescription: 'Our treatment equipment calibration services focus on maintaining the precision and reliability of vital medical treatment devices. We ensure that all equipment meets the strictest safety standards and performs optimally during critical medical procedures.',
    items: [
      {
        name: 'Infusion Pumps',
        description: 'Precise flow rate and volume delivery calibration'
      },
      {
        name: 'Ventilators',
        description: 'Accurate pressure, volume, and flow rate calibration'
      },
      {
        name: 'Surgical Instruments',
        description: 'Precise calibration of surgical equipment parameters'
      },
      {
        name: 'Anesthesia Machines',
        description: 'Comprehensive gas flow and pressure calibration'
      },
      {
        name: 'Laser Systems',
        description: 'Precise power output and beam alignment calibration'
      }
    ]
  },
  'patient-monitoring': {
    name: 'Patient Monitoring',
    description: 'Precise calibration of vital signs monitoring equipment',
    icon: ComputerDesktopIcon,
    longDescription: 'Our patient monitoring calibration services ensure accurate and reliable monitoring of vital signs. We provide comprehensive calibration solutions for all types of patient monitoring equipment, ensuring patient safety and optimal care delivery.',
    items: [
      {
        name: 'Patient Monitors',
        description: 'Multi-parameter calibration for accurate vital signs monitoring'
      },
      {
        name: 'Pulse Oximeters',
        description: 'Precise oxygen saturation measurement calibration'
      },
      {
        name: 'Cardiac Monitors',
        description: 'Accurate heart rate and rhythm monitoring calibration'
      },
      {
        name: 'Holter Monitors',
        description: 'Detailed ECG recording and analysis calibration'
      }
    ]
  },
  'laboratory-equipment': {
    name: 'Laboratory Equipment',
    description: 'Maintaining accuracy in lab testing and analysis',
    icon: MicroscopeIcon,
    longDescription: 'Our laboratory equipment calibration services ensure accurate and reliable test results. We provide comprehensive calibration solutions for all types of laboratory equipment, maintaining the highest standards of precision and reliability.',
    items: [
      {
        name: 'Microscopes',
        description: 'Precise optical alignment and magnification calibration'
      },
      {
        name: 'Centrifuges',
        description: 'Accurate speed and temperature calibration'
      },
      {
        name: 'Autoclaves',
        description: 'Comprehensive pressure and temperature calibration'
      },
      {
        name: 'Blood Gas Analyzers',
        description: 'Multi-parameter calibration for accurate blood analysis'
      }
    ]
  },
  'support-equipment': {
    name: 'Support Equipment',
    description: 'Quality assurance for patient support systems',
    icon: UserIcon,
    longDescription: 'Our support equipment calibration services ensure the safety and reliability of patient support systems. We provide comprehensive calibration solutions for all types of support equipment, maintaining the highest standards of patient care and comfort.',
    items: [
      {
        name: 'Hospital Beds',
        description: 'Precise weight and position calibration'
      },
      {
        name: 'Patient Lifts',
        description: 'Accurate load capacity and safety mechanism calibration'
      },
      {
        name: 'Wheelchairs',
        description: 'Comprehensive safety and functionality verification'
      },
      {
        name: 'Stretchers',
        description: 'Detailed weight capacity and mobility system calibration'
      }
    ]
  },
  'validation-services': {
    name: 'Validation Services',
    description: 'Comprehensive validation for critical environments',
    icon: ShieldCheckIcon,
    longDescription: 'Our validation services ensure the integrity and compliance of critical healthcare environments. We provide comprehensive validation solutions that meet all regulatory requirements and industry standards.',
    items: [
      {
        name: 'Clean Room Validation',
        description: 'Comprehensive particle count and air flow validation'
      },
      {
        name: 'HEPA Filter Testing',
        description: 'Detailed efficiency and integrity testing'
      },
      {
        name: 'Compressed Air Quality',
        description: 'Multi-parameter air quality validation'
      },
      {
        name: 'Environmental Monitoring',
        description: 'Comprehensive environmental parameter validation'
      }
    ]
  }
};

export default function FeatureDetails() {
  const { category } = useParams();
  const equipment = equipmentCategories[category];

  if (!equipment) {
    return <div>Category not found</div>;
  }

  const Icon = equipment.icon;

  return (
    <div className="relative isolate pt-14">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-primary-dark opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <div className="flex items-center justify-center gap-x-3 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary">
                <Icon className="h-10 w-10 text-white" aria-hidden="true" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
              {equipment.name}
            </h1>
            <p className="text-lg leading-8 text-gray-600">
              {equipment.longDescription}
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
              {equipment.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{item.name}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}