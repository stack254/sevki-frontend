import { FaTools, FaTruck, FaHeadset, FaClipboardCheck } from 'react-icons/fa';

const services = [
  { title: 'Industrial Range', description: 'Power tools and machinery selected for demanding everyday work.', icon: FaTools },
  { title: 'Delivery Support', description: 'Practical dispatch and delivery coordination across Kenya.', icon: FaTruck },
  { title: 'Product Guidance', description: 'Help choosing the right capacity, power and specification for the job.', icon: FaHeadset },
  { title: 'Assisted Orders', description: 'Confirm availability, delivery and the right ordering channel with our team.', icon: FaClipboardCheck },
];

const Services = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-500 text-white flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{service.title}</h3>
                  <p className="mt-1 text-sm text-gray-500 leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
