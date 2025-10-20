import { MapPinIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';

const headOffices = [
  {
    name: 'Near D.Y. Patil College',
    location: 'Pimpri, Pune',
    description: 'Our primary head office is conveniently located near D.Y. Patil College, serving as the heart of our operations.',
    icon: BuildingOfficeIcon,
  },
  {
    name: 'Beside Fire Brigade Station',
    location: 'Pimpri, Pune',
    description: 'Our second head office strengthens our presence in this bustling industrial hub.',
    icon: BuildingOfficeIcon,
  },
];

const branchOffices = [
  {
    name: 'Navi Mumbai Branch',
    description: 'Bringing our services closer to the financial capital, ensuring businesses can benefit from our expertise.',
    icon: MapPinIcon,
  },
  {
    name: 'Nagpur Branch',
    description: 'Established to cater to industries in this important city, offering specialized calibration services.',
    icon: MapPinIcon,
  },
  {
    name: 'Bhopal Branch',
    description: 'Serving clients in central India with comprehensive calibration and healthcare solutions.',
    icon: MapPinIcon,
  },
];

export default function Locations() {
  return (
    <div id="locations" className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Our Offices</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Establishing a Nationwide Presence
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We have strategically positioned our offices to provide convenient access to our services and solutions. With a network of branches across key locations, we are committed to serving our clients efficiently and effectively.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="mb-16">
            <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">Head Offices: Pune, Maharashtra</h3>
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {headOffices.map((office) => (
                <div key={office.name} className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-gray-900">
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <office.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    {office.name}
                    <span className="block text-sm font-normal text-gray-600 mt-1">{office.location}</span>
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{office.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">Branch Offices: Extending Reach and Accessibility</h3>
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {branchOffices.map((office) => (
                <div key={office.name} className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-gray-900">
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <office.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    {office.name}
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{office.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}