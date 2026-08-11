export const SALES_PHONE_E164 = '+254712299284';
export const SALES_PHONE_DISPLAY = '+254 712 299 284';
export const SALES_TEL_HREF = `tel:${SALES_PHONE_E164}`;

export const getWhatsAppUrl = (message = '') => {
  const baseUrl = `https://wa.me/${SALES_PHONE_E164.replace('+', '')}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
};
