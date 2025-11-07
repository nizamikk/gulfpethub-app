export const COUNTRY_CURRENCIES: Record<string, string> = {
  "Oman": "OMR",
  "UAE": "AED",
  "Saudi Arabia": "SAR",
  "Qatar": "QAR",
  "Kuwait": "KWD",
  "Bahrain": "BHD",
};

export function getCurrencyForCountry(country: string): string {
  return COUNTRY_CURRENCIES[country] || "";
}

export function formatPrice(price: string, country: string): string {
  const currency = getCurrencyForCountry(country);
  
  // Handle "Free" or empty price
  if (!price || price.toLowerCase() === "free") {
    return "Free";
  }
  
  // If price already includes currency, return as is
  if (price.includes("OMR") || price.includes("AED") || price.includes("SAR") || 
      price.includes("QAR") || price.includes("KWD") || price.includes("BHD")) {
    return price;
  }
  
  // Add currency prefix
  return currency ? `${currency} ${price}` : price;
}
