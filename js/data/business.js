// The WhatsApp number can be changed from the admin panel (data/prices.json); this is the fallback.
// The phone number below was read from the business stamp on the invoice. Please confirm it.
// mapQuery: set this to the exact yard (a place name, address or Google Plus Code) so the map pins it.
export const business = {
  name: 'Susan Imara Logistics',
  tagline: 'Supply of building materials',
  whatsapp: '254700181910',
  phoneDisplay: '0700 181 910',
  address: 'P.O. Box 120, 00209 Loitokitok',
  location: 'Loitokitok, Kajiado County, Kenya',
  mapQuery: 'Loitokitok, Kajiado County, Kenya',
};
export const waLink = (text) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
