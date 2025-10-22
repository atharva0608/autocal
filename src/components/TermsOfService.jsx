export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-20 pb-12 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                By accessing and using Autocal Systems' services, you accept and agree to be bound 
                by the terms and provision of this agreement. If you do not agree to abide by the 
                above, please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Description of Service</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Autocal Systems provides precision calibration and validation services for healthcare 
                and industrial equipment. Our services include:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Medical equipment calibration</li>
                <li>Blood bank equipment calibration</li>
                <li>Pathology equipment calibration</li>
                <li>Quality assurance services</li>
                <li>Clean room validation</li>
                <li>Compressed air system calibration</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Service Standards</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                All our services are performed in accordance with:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>ISO/IEC 17025:2017 standards</li>
                <li>NABL accreditation requirements</li>
                <li>AERB certification guidelines</li>
                <li>Industry best practices</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Client Responsibilities</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Clients are responsible for:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Providing accurate equipment information</li>
                <li>Ensuring safe access to equipment</li>
                <li>Following recommended maintenance schedules</li>
                <li>Timely payment for services rendered</li>
                <li>Compliance with safety protocols</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Limitation of Liability</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Autocal Systems shall not be liable for any indirect, incidental, special, consequential, 
                or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
                or other intangible losses, resulting from your use of our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Payment Terms</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Payment terms are as follows:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Payment is due within 30 days of invoice date</li>
                <li>Late payments may incur additional charges</li>
                <li>All prices are subject to applicable taxes</li>
                <li>Service charges are non-refundable once work begins</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Intellectual Property</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                All calibration certificates, reports, and documentation provided by Autocal Systems 
                remain our intellectual property. Clients may use these documents for their intended 
                purpose but may not reproduce or distribute them without permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Termination</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Either party may terminate this agreement with 30 days written notice. Autocal Systems 
                reserves the right to terminate services immediately in case of non-payment or 
                violation of safety protocols.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9. Governing Law</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                These terms shall be governed by and construed in accordance with the laws of India. 
                Any disputes arising from these terms shall be subject to the exclusive jurisdiction 
                of the courts in Mumbai, India.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10. Contact Information</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                For questions regarding these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Email:</strong> autocalsystemsmed@gmail.com<br/>
                  <strong>Phone:</strong> 9822136161<br/>
                  <strong>Address:</strong> Autocal Systems, India
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}