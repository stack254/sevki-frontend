import { Link } from 'react-router-dom';
import { FaBolt, FaTint, FaIndustry, FaTools, FaArrowRight } from 'react-icons/fa';

const categories = [
  { name: 'Power Tools', description: 'Drills, grinders and cutting tools', icon: FaBolt, search: 'drill' },
  { name: 'Water Pumps', description: 'Petrol and electric pumping solutions', icon: FaTint, search: 'pump' },
  { name: 'Workshop Equipment', description: 'Welding, cutting and air equipment', icon: FaIndustry, search: 'welding' },
  { name: 'Accessories', description: 'Discs, bits, blades and tool essentials', icon: FaTools, search: 'accessories' },
];

const EquipmentCategories = () => (
  <section className="border-y border-gray-100 bg-white py-14 sm:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider">Shop by equipment</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900">Find the Right Tool Faster</h2>
        </div>
        <Link to="/products" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-orange-600">
          View all <FaArrowRight className="text-xs" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map(({ name, description, icon: Icon, search }) => (
          <Link
            key={name}
            to={`/products?search=${encodeURIComponent(search)}`}
            className="group rounded-xl border border-gray-200 bg-stone-50 p-5 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg transition-all"
          >
            <div className="w-11 h-11 rounded-lg bg-gray-900 text-white flex items-center justify-center group-hover:bg-orange-500 transition-colors">
              <Icon className="h-4 w-4" />
            </div>
            <h3 className="mt-5 text-base font-bold text-gray-900">{name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-500">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default EquipmentCategories;
