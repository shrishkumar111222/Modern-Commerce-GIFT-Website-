export const siteConfig = {
  name: "Little Wonders",
  legalName: "Little Wonders Gifts & Toys LLP",
  tagline: "Your One Stop Shop for Gifts & Toys",
  description:
    "Premium gifts, educational toys, baby essentials, collectibles and celebration products designed to create unforgettable moments. Shop online or visit our store.",
  url: "https://www.littlewonders.store",
  phone: "+91 98765 43210",
  phoneRaw: "+919876543210",
  whatsapp: "919876543210",
  email: "hello@littlewonders.store",
  address: {
    street: "12, MG Road, Near City Mall",
    locality: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560038",
    country: "IN",
  },
  geo: {
    lat: 12.9716,
    lng: 77.6412,
  },
  hours: [
    { day: "Monday - Saturday", time: "10:00 AM - 9:00 PM" },
    { day: "Sunday", time: "11:00 AM - 8:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com/littlewonders.store",
    facebook: "https://facebook.com/littlewonders.store",
    youtube: "https://youtube.com/@littlewonders.store",
    pinterest: "https://pinterest.com/littlewonders",
  },
  founded: 2014,
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  return `tel:${siteConfig.phoneRaw}`;
}
