import { UserGroupIcon, BuildingOfficeIcon, BeakerIcon } from '@heroicons/react/24/outline';

const milestones = [
  {
    name: 'Foundation & Leadership',
    description: 'Founded in 2003 by Mr. Sandip Bagade, an accomplished instrumentation engineer. In 2009, Mr. Bapu Bhor joined as Industrial Calibration Managing Partner, fostering collaborations with prominent industrial players.',
    icon: BuildingOfficeIcon,
  },
  {
    name: 'Healthcare Excellence',
    description: 'In 2015, Mr. Ankush Bagde, a skilled Biomedical Engineer, joined as Managing Partner for Autocal Medi Systems, expanding our expertise into medical equipment calibration nationwide.',
    icon: BeakerIcon,
  },
  {
    name: 'Future Vision',
    description: 'Launched Autocal Multispeciality Hospital in 2023, marking our expansion into healthcare delivery. Our mission is to become a global leader in calibration and healthcare services within the next 5 years.',
    icon: UserGroupIcon,
  },
];

export default function About() {
  return (
    <div id="about" className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
      <div
        className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
        aria-hidden="true"
      >
        <div
          className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-primary to-primary-dark opacity-20"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">About Autocal Systems</h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Autocal Systems is a distinguished NABL and AERB accredited company specializing in precision calibration for healthcare and industrial equipment. Our journey of excellence spans two decades, marked by continuous innovation and unwavering commitment to quality.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {milestones.map((milestone) => (
              <div key={milestone.name} className="flex flex-col">
                <dt className="text-base font-semibold leading-7 text-white">
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <milestone.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {milestone.name}
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-300">
                  <p className="flex-auto">{milestone.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}