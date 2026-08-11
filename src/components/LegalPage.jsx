import Seo from "./Seo";

const content = {
  privacy: {
    title: "Privacy Notice",
    intro: "How information is handled when you browse the Sevco Machinery website or send an enquiry.",
    sections: [
      ["Information you provide", "Contact, delivery and enquiry details are used only to respond to your request and coordinate your order."],
      ["WhatsApp", "WhatsApp enquiries open an external service governed by WhatsApp's own privacy terms. Review the message before sending it."],
      ["Payments", "This website does not collect card or mobile-money payment details and does not process online payments."],
      ["Questions", "For a privacy question, contact Sevco Machinery through the WhatsApp link shown on this website."],
    ],
  },
  terms: {
    title: "Website Terms",
    intro: "Important information about catalogue content, pricing and assisted orders.",
    sections: [
      ["Assisted ordering", "Orders are confirmed directly with our team through WhatsApp. This website does not accept online payment."],
      ["Product information", "Prices and specifications are catalogue information and should be confirmed with Sevco Machinery before an order is agreed."],
      ["Images", "Some unbranded product images are representative catalogue visuals. The supplied model and final specifications should be confirmed before purchase."],
      ["Availability and delivery", "Stock, warranty coverage and delivery arrangements are confirmed directly through WhatsApp."],
    ],
  },
};

const LegalPage = ({ page }) => {
  const details = content[page];
  return (
    <main className="bg-stone-50 min-h-[70vh]">
      <Seo title={details.title} description={details.intro} path={`/${page}`} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">Sevco Machinery</p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-gray-950">{details.title}</h1>
        <p className="mt-5 text-lg leading-8 text-gray-600">{details.intro}</p>
        <div className="mt-10 space-y-8">
          {details.sections.map(([heading, body]) => (
            <section key={heading} className="border-t border-gray-200 pt-6">
              <h2 className="text-lg font-semibold text-gray-950">{heading}</h2>
              <p className="mt-2 leading-7 text-gray-600">{body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default LegalPage;
