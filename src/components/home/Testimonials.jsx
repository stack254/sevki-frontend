import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    content:
      "The team helped me compare pump capacities and choose a practical option for our site.",
    author: "Kevin M.",
    role: "Site Contractor",
    rating: 5,
  },
  {
    id: 2,
    content:
      "Clear communication, useful product guidance and a straightforward WhatsApp order process.",
    author: "Sharon W.",
    role: "Workshop Owner",
    rating: 5,
  },
  {
    id: 3,
    content:
      "I found the drill and grinder specifications easy to compare before requesting confirmation.",
    author: "Brian O.",
    role: "Maintenance Technician",
    rating: 4,
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={`text-xs ${index < rating ? "text-amber-400" : "text-gray-200"}`}
      />
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Testimonials</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900">
            What Our Customers Say
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <StarRating rating={testimonial.rating} />
              <div className="mt-4 relative">
                <FaQuoteLeft className="text-gray-200 text-lg mb-2" />
                <p className="text-sm text-gray-600 leading-relaxed">{testimonial.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
