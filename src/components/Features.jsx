import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { BeakerIcon, AdjustmentsHorizontalIcon, BuildingOfficeIcon, ShieldCheckIcon, ArrowsPointingInIcon, CubeIcon, ArrowPathIcon, WrenchScrewdriverIcon, HeartIcon, ComputerDesktopIcon, MicroscopeIcon, UserIcon } from '@heroicons/react/24/outline';

// Fallback data in case of fetch failure
const defaultCategories = [
  {
    name: 'Diagnostic Equipment',
    description: 'State-of-the-art calibration for precision diagnostic devices',
    icon: BeakerIcon,
    items: [
      'X-ray Machines',
      'Ultrasound Machines',
      'MRI Machines',
      'CT Scanners',
      'ECG Machines',
      'Spirometers'
    ]
  },
  {
    name: 'Treatment Equipment',
    description: 'Ensuring accuracy in critical treatment devices',
    icon: HeartIcon,
    items: [
      'Infusion Pumps',
      'Ventilators',
      'Surgical Instruments',
      'Anesthesia Machines',
      'Laser Systems'
    ]
  },
  {
    name: 'Patient Monitoring',
    description: 'Precise calibration of vital signs monitoring equipment',
    icon: ComputerDesktopIcon,
    items: [
      'Patient Monitors',
      'Pulse Oximeters',
      'Cardiac Monitors',
      'Holter Monitors'
    ]
  },
  {
    name: 'Laboratory Equipment',
    description: 'Maintaining accuracy in lab testing and analysis',
    icon: MicroscopeIcon,
    items: [
      'Microscopes',
      'Centrifuges',
      'Autoclaves',
      'Blood Gas Analyzers'
    ]
  },
  {
    name: 'Support Equipment',
    description: 'Quality assurance for patient support systems',
    icon: UserIcon,
    items: [
      'Hospital Beds',
      'Patient Lifts',
      'Wheelchairs',
      'Stretchers'
    ]
  },
  {
    name: 'Validation Services',
    description: 'Comprehensive validation for critical environments',
    icon: ShieldCheckIcon,
    items: [
      'Clean Room Validation',
      'HEPA Filter Testing',
      'Compressed Air Quality',
      'Environmental Monitoring'
    ]
  }
];

import { Link } from 'react-router-dom';

export default function Features() {
  const [categories, setCategories] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'features'));
        const fetchedCategories = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        }));
        if (fetchedCategories.length > 0) {
          setCategories(fetchedCategories);
        }
      } catch (error) {
        console.error('Error fetching features:', error);
        setError('Failed to load features');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatures();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div id="features" className="relative isolate py-24 sm:py-32">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-primary-dark opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Our Expertise</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Comprehensive Medical Equipment Services
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We specialize in calibration, maintenance, and validation of a wide range of medical equipment, ensuring optimal performance and compliance with industry standards.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {categories.map((category) => (
              <Link 
                to={`/features/${category.name.toLowerCase().replace(/ /g, '-')}`}
                key={category.name} 
                className="flex flex-col bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300 group cursor-pointer"
              >
                <dt className="flex items-center gap-x-3 text-lg font-semibold leading-7 text-gray-900">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <category.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {category.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto font-medium">{category.description}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center">
                        <ArrowPathIcon className="h-4 w-4 text-primary mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
                <div className="mt-4 group-hover:text-primary text-sm font-medium">
                  Learn more →
                </div>
              </Link>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}