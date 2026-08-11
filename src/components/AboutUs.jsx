import { FaCheckCircle, FaShippingFast, FaTools, FaIndustry, FaHeadset } from "react-icons/fa";
import Testimonials from "./home/Testimonials";
import heroWorkshop from "../assets/hero-workshop.webp";
import Seo from "./Seo";

const values = [
  { icon: <FaTools />, title: "Professional Tools", text: "Practical equipment for fabrication, construction and maintenance work." },
  { icon: <FaIndustry />, title: "Industrial Range", text: "Machinery options for workshops, contractors, farms and growing businesses." },
  { icon: <FaShippingFast />, title: "Coordinated Delivery", text: "Clear order handling and delivery arrangements for every confirmed purchase." },
  { icon: <FaHeadset />, title: "Practical Guidance", text: "Support comparing specifications, capacity and the right tool for each job." },
];

const AboutUs = () => {
  return (
    <div className="bg-gray-100 py-16">
      <Seo
        title="About Sevco Machinery"
        description="Learn how Sevco Machinery helps contractors, workshops, farms and growing businesses select industrial equipment and coordinate orders through WhatsApp."
        path="/about-us"
        image={heroWorkshop}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-orange-600 font-semibold tracking-wide uppercase">About Us</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Sevco Machinery
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <img
            src={heroWorkshop}
            alt="Industrial workshop equipment supplied by Sevco Machinery"
            className="rounded-2xl shadow-xl object-cover w-full h-full min-h-[320px]"
          />
          <div>
            <p className="text-lg text-gray-600 mb-6">
              Sevco Machinery supplies dependable industrial tools and machinery
              for contractors, workshops, farms and hands-on professionals.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our goal is straightforward: useful product guidance, reliable equipment, fair pricing and responsive
              order coordination through WhatsApp.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>Guest checkout available (no login required)</span>
              </div>
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>WhatsApp-only order confirmation with no online payment</span>
              </div>
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>Responsive support with product selection and order assistance</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <div key={value.title} className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-orange-600 text-2xl mb-3">{value.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
              <p className="text-gray-600 mt-2">{value.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
