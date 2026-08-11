import { FaArrowLeft, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Seo from "./Seo";
import { SALES_TEL_HREF } from "../config/contact";

const NotFound = () => (
  <main className="bg-stone-50 min-h-[70vh] flex items-center">
    <Seo
      title="Page Not Found"
      description="The requested Sevco Machinery page could not be found."
      path={window.location.pathname}
      noIndex
    />
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-orange-600">404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-gray-950">
        This page is off the workshop floor.
      </h1>
      <p className="mt-5 text-base sm:text-lg text-gray-600">
        The link may be outdated, but the equipment catalogue and our sales team are ready to help.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <Link to="/products" className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-950 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
          <FaArrowLeft className="text-xs" /> Browse equipment
        </Link>
        <a href={SALES_TEL_HREF} className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:border-orange-500 hover:text-orange-700">
          <FaPhoneAlt /> Call sales
        </a>
      </div>
    </div>
  </main>
);

export default NotFound;
