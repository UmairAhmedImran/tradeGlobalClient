export const site = {
  name: "TS GLOBAL TRADE",
  displayName: "GLOBAL TRADE",
  shortName: "TS",
  tagline: "INDENTING | EXPORT | IMPORT",
  motto: "Connecting Markets. Facilitating Trade. Creating Opportunities.",
  email: "Official business email",
  phoneDisplay: "+92 330 8679366",
  whatsappNumber: "923308679366",
  address:
    "Office No. 2, Plot No. 147-N, Muslim Commercial, Street No. 1, DHA Phase VI, Karachi, Pakistan.",
  city: "Karachi, Pakistan",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Office+No.+2+Plot+No.+147-N+Muslim+Commercial+Street+No.+1+DHA+Phase+VI+Karachi+Pakistan",
  mapEmbed:
    "https://www.google.com/maps?q=Office+No.+2,+Plot+No.+147-N,+Muslim+Commercial,+Street+No.+1,+DHA+Phase+VI,+Karachi,+Pakistan&output=embed",
  whatsappMessage: "Hello TS Global Trade, I would like to discuss an international trade inquiry.",
};

export const services = [
  {
    icon: "inbound",
    title: "International Indenting",
    text: "Commercial representation, buyer-supplier matchmaking, product sourcing and structured cross-border coordination.",
  },
  {
    icon: "outbound",
    title: "Export Development",
    text: "Connecting Pakistani manufacturers and suppliers with overseas buyers and international market opportunities.",
  },
  {
    icon: "search",
    title: "Import & Procurement",
    text: "International procurement and overseas supplier identification for Pakistani businesses and institutional buyers.",
  },
  {
    icon: "globe",
    title: "General Trading",
    text: "Diversified domestic and international sourcing, wholesale supply and B2B business development.",
  },
  {
    icon: "link",
    title: "Third-Country Trade",
    text: "Direct commercial relationships between suppliers and buyers located in different international markets.",
  },
  {
    icon: "ship",
    title: "Commercial Coordination",
    text: "RFQs, negotiations, purchase orders, documentation, logistics liaison and relationship management.",
  },
];

export const products = [
  {
    title: "Industrial Products & Supplies",
    tag: "Industrial trade",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Machinery & Equipment",
    tag: "Engineering",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Automotive Components",
    tag: "Mobility",
    image:
      "https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Agricultural & Food Products",
    tag: "Commodities",
    image:
      "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Raw Materials & Chemicals",
    tag: "Industrial inputs",
    image:
      "https://images.unsplash.com/photo-1513828646384-e4d8ec30d2bb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Textiles & Packaging",
    tag: "Commercial goods",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
  },
];

export const waUrl = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
