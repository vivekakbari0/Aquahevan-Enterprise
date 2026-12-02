const phone = '+918511657132';
const email = 'aquahevanenterprise@gmail.com';
const streetAddress = 'Opposite Apple Gate 2, Plot No. 265, Road No. 2, GIDC Phase 2, Dared';

export function whatsappLink(message) {
  return `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(message)}`;
}

export const companyInfo = {
  name: "Aquahevan Enterprise",
  tagline: "Precision Brass Architecture & Luxury Bath Solutions",
  subTagline: "Direct Factory Manufacturer & Supplier | Jamnagar, Gujarat",
  location: "Jamnagar, Gujarat, India",
  website: 'https://aquahevan-enterprise.vercel.app',
  mapUrl: 'https://maps.app.goo.gl/s1pJr5CamN8iwi4E8?g_st=ac',
  mapEmbedUrl: 'https://maps.google.com/maps?cid=14496648221512948145&output=embed',
  address: {
    streetAddress,
    addressLocality: 'Jamnagar',
    addressRegion: 'Gujarat',
    postalCode: '361004',
    addressCountry: 'IN',
  },
  fullAddress: `${streetAddress}, Jamnagar, Gujarat 361004, India`,
  contactPerson: "Vivek Akbari",
  designation: "Founder & Managing Director",
  phone,
  callUrl: `tel:${phone}`,
  phoneDisplay: '+91 8511657132',
  whatsappUrl: whatsappLink('Hello Aquahevan Enterprise, I am interested in your products.'),
  instagram: "https://www.instagram.com/aquahevanenterprise?stkn=NDlvbTB2eG42Z2Q1",
  instagramHandle: "@aquahevanenterprise",
  email,
  emailUrl: `mailto:${email}`,
  businessType: "Manufacturing, Wholesale and Retail",
  manufacturingHub: "Jamnagar — The Brass City of India",
  yearEstablished: "2018",
  copyright: "© 2026 Aquahevan Enterprise. All Rights Reserved."
};

export const strengths = [
  { id: "factory-direct", title: "Jamnagar Manufacturing", desc: "Contact our team in Dared for product information and manufacturing inquiries.", icon: "Factory" },
  { id: "brass-hardware", title: "Masterpiece Brass Hardware", desc: "Browse the brass door hardware collection and ask about options for your project.", icon: "ShieldCheck" },
  { id: "bathroom", title: "Bathroom Fittings", desc: "Explore overhead showers, hand showers and health faucets in the Aquahevan catalog.", icon: "Layers" },
  { id: "plumbing", title: "Plumbing Accessories", desc: "Ask our team about plumbing accessories, faucets and body jets.", icon: "Sparkles" },
  { id: "product-help", title: "Product Inquiries", desc: "Check finishes, dimensions and availability before ordering.", icon: "BadgeCheck" },
  { id: "trade", title: "Wholesale Inquiries", desc: "Use our inquiry form to share catalog or bulk order requirements.", icon: "TrendingUp" },
  { id: "retail", title: "Retail Inquiries", desc: "Call or message us about fittings for your home or renovation.", icon: "Truck" },
  { id: "designs", title: "Project Inquiries", desc: "Share your bathroom or hardware requirements with our Jamnagar team.", icon: "Lightbulb" },
];

export const trustHighlights = [
  { value: "Jamnagar", label: "Manufacturing" },
  { value: "Wholesale", label: "Trade Inquiries" },
  { value: "Retail", label: "Product Inquiries" },
  { value: "Dared", label: "Factory Location" },
];
