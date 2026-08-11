import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt,
  FaTruck,
  FaWhatsapp,
} from 'react-icons/fa';
import heroEquipment from '../../assets/husqvarna-272xp.jpg';
import {
  SALES_PHONE_DISPLAY,
  SALES_TEL_HREF,
  getWhatsAppUrl,
} from '../../config/contact';

const reassuranceItems = [
  'Farm, fencing and timber work',
  'Confirm price and availability',
  'Delivery support across Kenya',
];

const ProductVisual = ({ compact = false }) => (
  <div className="relative">
    <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-gradient-to-br from-white via-orange-50 to-orange-100 shadow-xl shadow-orange-900/10">
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[42px] border-orange-200/50" aria-hidden="true" />
      <div className="absolute bottom-8 left-8 h-20 w-20 rounded-full bg-orange-200/60 blur-2xl" aria-hidden="true" />
      <p className={`absolute z-10 rounded-full bg-gray-950 font-bold uppercase tracking-wider text-white ${compact ? 'left-4 top-4 px-3 py-1.5 text-[10px]' : 'left-7 top-7 px-4 py-2 text-xs'}`}>
        Husqvarna 272XP
      </p>
      <img
        src={heroEquipment}
        alt="Husqvarna 272XP power saw available from Sevco Machinery"
        fetchPriority="high"
        className={`relative w-full object-contain mix-blend-multiply ${compact ? 'h-[250px] p-4 pt-12' : 'h-[460px] p-8 pt-20'}`}
      />
    </div>
    {!compact && (
      <div className="relative mx-8 -mt-7 flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-lg">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-orange-100 text-orange-700">
          <FaTruck />
        </span>
        <div>
          <p className="font-bold text-gray-950">Buying for work outside Nairobi?</p>
          <p className="mt-0.5 text-sm leading-5 text-gray-600">Call us to confirm the saw and arrange delivery.</p>
        </div>
      </div>
    )}
  </div>
);

const Hero = () => {
  const whatsappUrl = getWhatsAppUrl(
    'Hello Sevco Machinery, I am interested in the Husqvarna 272XP power saw. Please confirm the price and availability.',
  );

  return (
    <section className="overflow-hidden border-b border-orange-100 bg-[#fffaf3]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8 lg:py-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-800">
            <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
            Featured power saw
          </p>

          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-gray-950 sm:text-5xl lg:text-[3.45rem]">
            Husqvarna 272XP Power Saw
          </h1>

          <div className="mt-6 lg:hidden">
            <ProductVisual compact />
          </div>

          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-700">
            Husqvarna 272XP Power Saw is designed for highly demanding conditions
            coupled with the need for efficiency.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/husqvarna-272xp"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-orange-600 px-6 text-base font-bold text-white shadow-sm transition-colors hover:bg-orange-700"
            >
              View offer <FaArrowRight className="text-sm" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border-2 border-green-600 bg-white px-6 text-base font-bold text-green-700 transition-colors hover:bg-green-50"
            >
              <FaWhatsapp className="text-xl" /> Get price on WhatsApp
            </a>
          </div>

          <a
            href={SALES_TEL_HREF}
            className="mt-5 inline-flex items-center gap-3 text-base font-bold text-gray-900 hover:text-orange-700"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-orange-600 shadow-sm ring-1 ring-orange-100">
              <FaPhoneAlt className="text-sm" />
            </span>
            Call sales: <span className="underline decoration-orange-300 underline-offset-4">{SALES_PHONE_DISPLAY}</span>
          </a>

          <ul className="mt-7 grid gap-3 border-t border-orange-200 pt-6 sm:grid-cols-3">
            {reassuranceItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm font-semibold leading-5 text-gray-700">
                <FaCheckCircle className="mt-0.5 flex-none text-orange-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:block">
          <ProductVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
