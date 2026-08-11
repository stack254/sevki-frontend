import { FaClipboardCheck, FaTools, FaTruck, FaPhoneAlt } from "react-icons/fa";
import { SALES_PHONE_DISPLAY, SALES_TEL_HREF } from "../../config/contact";

const steps = [
  {
    icon: FaTools,
    number: "01",
    title: "Tell us the work",
    text: "Share the job, material, required output, power source or pumping head you are working with.",
  },
  {
    icon: FaClipboardCheck,
    number: "02",
    title: "Confirm the specification",
    text: "We compare the practical options and confirm model details, capacity, accessories and warranty coverage.",
  },
  {
    icon: FaTruck,
    number: "03",
    title: "Arrange delivery",
    text: "Once the equipment is confirmed, we coordinate availability and the appropriate delivery arrangement.",
  },
];

const BuyingGuide = () => {
  return (
    <section className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">Specification support</p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Buy for the job—not just the product photo.
            </h2>
            <p className="mt-5 text-base leading-7 text-gray-300">
              Machinery performs best when capacity, power and operating conditions are matched properly. Send us the requirement and confirm the details before ordering.
            </p>
            <a
              href={SALES_TEL_HREF}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
            >
              <FaPhoneAlt className="text-sm" /> Call an equipment specialist · {SALES_PHONE_DISPLAY}
            </a>
          </div>

          <ol className="grid sm:grid-cols-3 gap-px overflow-hidden rounded-2xl bg-gray-800 border border-gray-800">
            {steps.map(({ icon: Icon, number, title, text }) => (
              <li key={number} className="bg-gray-900 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
                    <Icon />
                  </span>
                  <span className="text-xs font-bold tracking-widest text-gray-600">{number}</span>
                </div>
                <h3 className="mt-8 text-base font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default BuyingGuide;
