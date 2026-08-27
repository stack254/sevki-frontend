import { useEffect, useRef, useState } from 'react';
import {
  FaArrowRight,
  FaPhoneAlt,
  FaPlayCircle,
  FaWhatsapp,
} from 'react-icons/fa';
import Seo from './Seo';
import heroEquipment from '../assets/husqvarna-272xp-hero-official.webp';
import actionCut from '../assets/husqvarna-272xp-action-cut.webp';
import actionLog from '../assets/husqvarna-272xp-action-log.webp';
import specialOfferCall from '../assets/husqvarna-272xp-special-offer-call.webp';
import sevcoLogo from '../assets/sevco-machinery-logo.webp';

const PRICE = 55000;
const PRICE_LABEL = 'KSh 55,000';
const CAMPAIGN_PHONE_E164 = '+254797791724';
const CAMPAIGN_PHONE_DISPLAY = '+254 797 791 724';
const CAMPAIGN_TEL_HREF = `tel:${CAMPAIGN_PHONE_E164}`;

const getCampaignWhatsAppUrl = (message = '') => {
  const baseUrl = `https://wa.me/${CAMPAIGN_PHONE_E164.replace('+', '')}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
};

const counties = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa',
  'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 'Kiambu', 'Kilifi',
  'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale', 'Laikipia', 'Lamu',
  'Machakos', 'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori', 'Mombasa',
  "Murang'a", 'Nairobi', 'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua',
  'Nyeri', 'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi',
  'Trans Nzoia', 'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot',
];

const specifications = [
  ['Country of origin', 'Brazil'],
  ['Engine capacity', '72.2 cc'],
  ['Power output', '3.6 kW'],
  ['Supplied bar size', '24 inch'],
  ['Bar length options', '16–28 inch*'],
  ['Machine weight', '6.3 kg**'],
  ['Best for', 'Heavy-duty forestry'],
];

const professionalFeatures = [
  { title: 'Magnesium crankcase', text: 'Built to withstand high operating speeds and demanding professional use.' },
  { title: 'Adjustable oil pump', text: 'Adjust chain lubrication to suit the bar, chain and cutting conditions.' },
  { title: 'Three-piece crankshaft', text: 'Forged construction provides durability for difficult cutting jobs.' },
  { title: 'Inertia chain brake', text: 'Helps reduce injury risk if kickback activates the braking mechanism.' },
];

const buyingFacts = [
  ['Engine', '72.2 cc'],
  ['Power output', '3.6 kW'],
  ['Supplied bar', '24 inch'],
  ['Origin', 'Brazil'],
];

const faqs = [
  ['What is the Sevco price?', 'The special offer price for the Husqvarna 272XP Power Saw is KSh 55,000. Delivery is quoted separately after your location is confirmed.'],
  ['What comes with the saw?', 'The supplied bar, chain and package contents must be confirmed with our sales team before payment because configurations can vary.'],
  ['Do you deliver outside Nairobi?', 'Yes. Sevco coordinates delivery across Kenya. Share your county and nearest town so the team can confirm the appropriate delivery option and cost.'],
  ['Do I pay through this website?', 'No. Payment is made on delivery. Call Sevco first to confirm availability, configuration, delivery details and the next steps for ordering.'],
  ['Is the 272XP suitable for occasional light work?', 'It is a professional 72.2 cm³ saw intended for demanding cutting. If your work is lighter, speak to Sevco so the team can help you compare a more suitable machine.'],
  ['What should I confirm before ordering?', 'Confirm the bar length, chain type, package contents, availability, delivery fee and safe operating requirements with the sales team.'],
];

const CallButton = ({ onClick, children, className }) => (
  <button type="button" onClick={onClick} className={className}>
    <FaPhoneAlt /> {children}
  </button>
);

const CallConfirmationDialog = ({ isOpen, onClose, onConfirm }) => {
  const dialogRef = useRef(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    confirmRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-gray-950/65 p-4 sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-dialog-title"
        aria-describedby="call-dialog-description"
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl sm:p-7"
      >
        <h2 id="call-dialog-title" className="text-2xl font-extrabold tracking-tight text-gray-950">Call Sevco Machinery?</h2>
        <p id="call-dialog-description" className="mt-3 text-base leading-7 text-gray-600">
          You are about to call Sevco Machinery regarding the Husqvarna 272XP at {PRICE_LABEL}.
        </p>
        <p className="mt-4 text-xl font-extrabold text-[#06233f]">{CAMPAIGN_PHONE_DISPLAY}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            ref={confirmRef}
            href={CAMPAIGN_TEL_HREF}
            onClick={onConfirm}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 font-extrabold text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
          >
            <FaPhoneAlt /> Call Sevco
          </a>
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 rounded-lg border-2 border-gray-300 px-5 font-bold text-gray-800 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const OfferBanner = ({ onRequestCall }) => (
  <section className="border-b border-orange-100 bg-[#fff9f1]" aria-label="Husqvarna 272XP special offer">
    <div className="mx-auto grid max-w-[1500px] items-center gap-7 px-4 py-9 sm:px-6 sm:py-11 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:px-8 lg:py-12">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-orange-700">Special offer · Call to confirm stock</p>
        <h1 className="mt-3 font-extrabold leading-[1.06] tracking-tight text-[#06233f]">
          <span className="block text-4xl sm:text-5xl lg:text-[3rem]">Heavy-Duty Husqvarna</span>
          <span className="mt-2 block text-3xl sm:text-4xl lg:text-[2.25rem]">272XP Power Saw from Brazil</span>
        </h1>
        <p className="mt-4 max-w-xl text-base font-medium leading-7 text-gray-700">
          Professional 72.2 cc cutting power with a supplied 24-inch bar. Call SEVCO to confirm the offer, package contents and delivery cost.
        </p>
        <div className="mt-6">
          <CallButton onClick={onRequestCall} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-orange-600 px-7 text-lg font-extrabold text-white shadow-lg shadow-orange-900/15 hover:bg-orange-700">
            Call Us
          </CallButton>
        </div>
      </div>

      <div className="group w-full overflow-hidden rounded-xl border border-orange-200 bg-white shadow-xl shadow-orange-900/10">
        <a href="#order-272xp" className="block" aria-label={`Go to the order-request form for the Husqvarna 272XP special offer at ${PRICE_LABEL}`}>
          <img src={specialOfferCall} alt="Husqvarna 272XP special offer at KSh 55,000" width="2172" height="724" fetchPriority="high" className="block aspect-[3/1] w-full bg-white object-contain p-2 transition-opacity hover:opacity-95" />
        </a>
      </div>
    </div>
  </section>
);

const Husqvarna272Landing = ({ canonicalPath = '/husqvarna-272xp', shopBaseUrl = '' }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [showCallDialog, setShowCallDialog] = useState(false);

  const closeCallDialog = () => setShowCallDialog(false);

  const handleConfirmedCall = () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: 'Husqvarna 272XP Power Saw',
        contact_method: 'phone',
      });
    }
    setShowCallDialog(false);
  };

  const handleOrderRequest = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      '*HUSQVARNA 272XP ORDER REQUEST*',
      '',
      '*Product*',
      'Husqvarna 272XP Power Saw',
      `Offer price: *${PRICE_LABEL}*`,
      '',
      '*Customer details*',
      `• Name: ${data.get('name')}`,
      `• County: ${data.get('county')}`,
      `• Town / area: ${data.get('town')}`,
      `• More details: ${data.get('details') || 'Not provided'}`,
      '',
      '*Please confirm:*',
      '• Current availability',
      '• Package contents',
      '• Delivery cost',
    ].join('\n');

    window.open(getCampaignWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white pb-24 text-gray-900 lg:pb-0">
      <Seo
        title="Heavy-Duty Husqvarna 272XP Power Saw from Brazil — Special Offer KES 55,000"
        description="Special offer: order the Husqvarna 272XP heavy-duty power saw from Brazil from Sevco Machinery for KES 55,000. Delivery support available across Kenya."
        path={canonicalPath}
        image={heroEquipment}
        type="product"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Husqvarna 272XP Power Saw',
          image: new URL(heroEquipment, window.location.origin).toString(),
          description: 'Heavy-duty professional power saw from Brazil, designed for highly demanding cutting conditions.',
          brand: { '@type': 'Brand', name: 'Husqvarna' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'KES',
            price: String(PRICE),
            url: new URL(canonicalPath, window.location.origin).toString(),
          },
        }}
      />

      <header className="overflow-hidden bg-gray-950 text-white">
        <div>
          <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <img src={sevcoLogo} alt="Sevco Machinery" className="h-10 w-auto sm:h-11" />
            <CallButton
              onClick={() => setShowCallDialog(true)}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-orange-300/40 bg-orange-500 px-4 text-sm font-extrabold text-white shadow-lg shadow-orange-950/25 transition-all hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-950 sm:px-6"
            >
              Contact Us
            </CallButton>
          </div>
        </div>
        <OfferBanner onRequestCall={() => setShowCallDialog(true)} />
      </header>

      <aside className="border-b border-gray-200 bg-white" aria-label="Purchase benefits">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-gray-200 px-2 sm:px-6 lg:px-8">
          {['Pay on delivery', 'Delivery across Kenya', 'Nairobi sales support'].map((label) => (
            <div key={label} className="flex min-h-16 items-center justify-center gap-2 px-2 py-3 text-center sm:min-h-[72px] sm:gap-3">
              <span className="text-sm font-black text-orange-600" aria-hidden="true">✓</span>
              <span className="text-xs font-extrabold leading-4 text-[#06233f] sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </aside>

      <section className="overflow-hidden border-b border-orange-100 bg-[#fff9f1]">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-8 lg:py-14">
          <div className="hidden lg:block">
            <div className="overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-xl shadow-orange-900/10">
              <img src={actionLog} alt="Husqvarna 272XP at a forestry work site" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">Choose the right machine</p>
            <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-gray-950 sm:text-4xl lg:text-[2.75rem]">
              Is the 272XP right for your work?
            </h2>
            <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-gray-700 sm:text-lg">
              Choose it for demanding, regular cutting where a professional machine and a longer bar are needed.
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-4 lg:grid-cols-2">
              {buyingFacts.map(([label, value]) => (
                <div key={label} className="bg-white px-4 py-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-gray-500">{label}</dt>
                  <dd className="mt-1 text-base font-extrabold text-gray-950">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-5 grid gap-2 text-sm font-semibold text-gray-700 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {['Mature trees and forestry', 'Logs and timber cutting', 'Farm clearing', 'Fencing and construction posts'].map((use) => (
                <li key={use} className="flex items-start gap-2"><span className="font-black text-orange-600" aria-hidden="true">✓</span>{use}</li>
              ))}
            </ul>

            <div className="mt-6 lg:hidden">
              <div className="overflow-hidden rounded-xl border border-orange-200 bg-white shadow-lg shadow-orange-900/10">
                <img src={actionLog} alt="Husqvarna 272XP at a forestry work site" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">What you are getting</h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">Professional construction designed for demanding forestry and timber cutting.</p>
              <div className="mt-5 grid border-t border-gray-200 sm:grid-cols-2">
              {professionalFeatures.map(({ title, text }, index) => (
                <article key={title} className={`flex gap-3 border-b border-gray-200 py-4 ${index % 2 === 0 ? 'sm:border-r sm:pr-4' : 'sm:pl-4'}`}>
                  <span className="mt-0.5 text-xs font-black text-orange-600">0{index + 1}</span>
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-950">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                </article>
              ))}
              </div>
            </div>

            <div className="bg-gray-50 px-5 py-6 sm:px-7">
              <h3 className="text-2xl font-bold text-gray-950">Product specifications</h3>
              <dl className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {specifications.map(([label, value], index) => (
                  <div key={label} className={`flex justify-between gap-4 py-2 ${index !== specifications.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    <dt className="text-sm font-semibold text-gray-600">{label}</dt>
                    <dd className="text-right text-sm font-extrabold text-gray-950">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-gray-200 pt-4 text-xs leading-5 text-gray-500">Confirm stock, warranty, package contents, bar and chain, and delivery cost before payment. *Other bar sizes may be available. **Weight excludes cutting equipment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-orange-100 bg-[#f8f5ef] py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-[0.55fr_1.45fr] lg:items-center lg:gap-10 lg:px-8">
          <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">Watch it work</h2>
              <p className="mt-3 text-base leading-7 text-gray-600">See the machine’s size and cutting character before speaking with the sales team.</p>
          </div>
          <div>
            <div className="aspect-video overflow-hidden bg-gray-900">
                {showVideo ? (
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/eDmtRsoyZNM?autoplay=1&rel=0"
                    title="Husqvarna 272XP working demonstration"
                    allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button type="button" onClick={() => setShowVideo(true)} className="group relative h-full w-full" aria-label="Play Husqvarna 272XP working demonstration">
                    <img src={actionCut} alt="" className="h-full w-full scale-[1.08] object-cover object-[58%_62%] opacity-90 transition-transform duration-500 group-hover:scale-[1.12]" />
                    <span className="absolute inset-0 bg-gray-950/20" aria-hidden="true" />
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
                      <FaPlayCircle className="text-5xl drop-shadow-lg transition-transform group-hover:scale-110" />
                      <span className="bg-gray-950/85 px-4 py-2 text-sm font-extrabold">Play demonstration</span>
                    </span>
                  </button>
                )}
            </div>
            <p className="mt-2 text-xs text-gray-500">Video hosted on YouTube by Zain AG Channel and not produced by Sevco.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-10 sm:py-12" aria-labelledby="how-to-order-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">Simple ordering</p>
            <h2 id="how-to-order-heading" className="mt-2 text-3xl font-bold tracking-tight text-gray-950">How to order in Kenya</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">No payment is collected on this website. The sales team confirms the details with you first.</p>
          </div>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ['1', 'Call SEVCO', `Call ${CAMPAIGN_PHONE_DISPLAY} to confirm the offer and current stock.`],
              ['2', 'Confirm everything', 'Share your county and nearest town. SEVCO confirms package contents and delivery cost.'],
              ['3', 'Receive your machine', 'Delivery is arranged after confirmation. Payment is made on delivery.'],
            ].map(([number, title, text]) => (
              <li key={number} className="border border-gray-200 bg-gray-50 p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-600 text-sm font-black text-white">{number}</span>
                <h3 className="mt-4 text-base font-extrabold text-gray-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact-272xp" className="scroll-mt-28 bg-[#fff9f1] py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div id="order-272xp" className="grid overflow-hidden border border-gray-200 bg-white lg:grid-cols-[0.72fr_1.28fr]">
            <div className="border-b border-gray-200 bg-gray-50 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-sm font-extrabold uppercase tracking-wider text-orange-600">Request the Husqvarna 272XP</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">{PRICE_LABEL}</h2>
              <p className="mt-4 text-sm leading-6 text-gray-600">Enter your delivery details to place an order request. SEVCO will confirm availability, package contents and delivery cost before you commit.</p>
              <CallButton onClick={() => setShowCallDialog(true)} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 text-base font-extrabold text-white hover:bg-orange-700">Call Us</CallButton>
            </div>

            <form onSubmit={handleOrderRequest} className="p-6 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-sm font-bold text-gray-800">Full name *</span>
                  <input name="name" required autoComplete="name" className="min-h-12 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-base text-gray-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100" placeholder="Your full name" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-bold text-gray-800">County *</span>
                  <select name="county" required autoComplete="address-level1" defaultValue="" className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base text-gray-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100">
                    <option value="" disabled>Select your county</option>
                    {counties.map((county) => <option key={county} value={county}>{county}</option>)}
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-bold text-gray-800">Town or area *</span>
                  <input name="town" required autoComplete="address-level2" className="min-h-12 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-base text-gray-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100" placeholder="For example, Rongai or Nakuru town" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-bold text-gray-800">More details <span className="font-medium text-gray-500">(optional)</span></span>
                  <textarea name="details" rows="3" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100" placeholder="What do you need to cut or ask us?" />
                </label>
              </div>
              <button type="submit" className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-green-600 px-7 text-base font-extrabold text-white hover:bg-green-700">
                <FaWhatsapp className="text-xl" /> Place Order
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-gray-500">Your order details open in WhatsApp for confirmation. No payment is collected through this form.</p>
            </form>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50 py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">Common questions</h2>
          <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200 bg-white">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group px-2 py-3.5 sm:px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-gray-950">
                  {question}
                  <span className="text-xl text-orange-600 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 max-w-3xl pr-8 text-sm leading-6 text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white py-7 sm:py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-gray-950">Need a different machine?</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">Browse water pumps, power tools, workshop equipment and other machinery.</p>
          </div>
          <a href={`${shopBaseUrl}/products`} className="inline-flex min-h-[52px] w-full flex-none items-center justify-center gap-3 rounded-lg border-2 border-gray-300 px-6 font-bold text-gray-900 hover:border-orange-500 hover:text-orange-700 sm:w-auto">
            Go to shop <FaArrowRight className="text-sm" />
          </a>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <img src={sevcoLogo} alt="Sevco Machinery" className="h-12 w-auto" />
            <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">Machinery and practical buying support for farms, workshops and businesses across Kenya.</p>
            <p className="mt-2 text-sm font-semibold text-gray-300">Ronald Ngala Street, Nairobi</p>
          </div>
        </div>
        <div className="border-t border-gray-800">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>&copy; {new Date().getFullYear()} Sevco Machinery. All rights reserved.</p>
            <div className="flex gap-5"><a href={`${shopBaseUrl}/privacy`} className="hover:text-white">Privacy</a><a href={`${shopBaseUrl}/terms`} className="hover:text-white">Terms</a></div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-200 bg-white px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] lg:hidden">
        <div className="mx-auto max-w-lg">
          <CallButton onClick={() => setShowCallDialog(true)} className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 text-base font-extrabold text-white shadow-md">Call Us</CallButton>
        </div>
      </div>

      <CallConfirmationDialog
        isOpen={showCallDialog}
        onClose={closeCallDialog}
        onConfirm={handleConfirmedCall}
      />
    </div>
  );
};

export default Husqvarna272Landing;
