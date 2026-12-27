import { LayoutTemplate, LifeBuoy, Search, ShoppingBag, Store, WandSparkles, Waypoints } from "lucide-react";

export const services = [
  { icon: Store, title: "Business websites", description: "A clear, credible home online with the pages customers need to understand and contact your business.", detail: "Small businesses, consultants, and local teams", price: "From ₹14,999" },
  { icon: ShoppingBag, title: "Restaurant & cafe sites", description: "Menus, location, opening hours, and reservations presented beautifully on every screen.", detail: "Restaurants, cafes, and food businesses", price: "From ₹18,999" },
  { icon: ShoppingBag, title: "E-commerce", description: "A thoughtful storefront with product discovery and a checkout experience that feels simple.", detail: "Independent retailers and product brands", price: "Request a quote" },
  { icon: LayoutTemplate, title: "Portfolio websites", description: "A focused way to show your work, explain your approach, and make it easy to enquire.", detail: "Creators, studios, and professionals", price: "From ₹12,999" },
  { icon: Waypoints, title: "Landing pages", description: "One well-structured page for a new offer, campaign, launch, or local service.", detail: "New offers and focused campaigns", price: "From ₹9,999" },
  { icon: WandSparkles, title: "Website redesign", description: "Refresh the look, structure, and usability of a site that no longer reflects your business.", detail: "Businesses ready for a clearer site", price: "Request a quote" },
  { icon: LifeBuoy, title: "Care & maintenance", description: "Ongoing updates, checks, and practical support after your site goes live.", detail: "Owners who want a reliable web partner", price: "From ₹2,499 / month" },
  { icon: Search, title: "Search foundations", description: "Search-friendly page structure, metadata, and technical basics for discoverability.", detail: "Businesses building a lasting web presence", price: "From ₹4,999" },
];

export const faqs = [
  { question: "What does a website typically cost?", answer: "The scope and content make the biggest difference. Our indicative packages start at ₹14,999 for a single-page site and ₹34,999 for a small business site. E-commerce and custom work are quoted after a conversation." },
  { question: "How long does a project take?", answer: "Timing depends on the agreed scope and how quickly content and feedback are available. We provide a realistic schedule with the proposal before work begins." },
  { question: "Can you maintain my website after launch?", answer: "Yes. We can discuss updates, backups, and ongoing support as a separate maintenance arrangement tailored to your site." },
  { question: "How do payments and revisions work?", answer: "The proposal sets out milestones, payment terms, and a reasonable review process. The number of revision rounds is agreed before the project starts." },
  { question: "Who owns the website when it is delivered?", answer: "Once the agreed project fees are paid, the site and its custom deliverables are handed over according to the written project agreement. Third-party services keep their own terms." },
  { question: "How do you handle security and backups?", answer: "We use supported dependencies and deployment controls, and we agree on backup and maintenance arrangements as part of the project scope. Security work is reviewed throughout development." },
  { question: "Can I ask for something that is not listed?", answer: "Of course. Share what you have in mind and we can work out whether it fits the project or needs a separate estimate." },
];

export const packages = [
  { name: "Starter", price: "₹14,999", note: "A focused first step for a small business.", features: ["Single-page website", "Responsive layout", "Contact form", "Basic search metadata", "One agreed review round"] },
  { name: "Business", price: "₹34,999", note: "A complete online home for a growing business.", features: ["Up to five core pages", "Responsive custom design", "Contact form and map link", "Basic search foundations", "Two agreed review rounds"], featured: true },
  { name: "E-commerce", price: "Custom", note: "A store shaped around your catalogue and needs.", features: ["Product catalogue setup", "Cart and checkout planning", "Payment provider integration", "Order workflow setup", "Scope and support agreed"] },
];

export const workProjects = [
  {
    name: "Thanal Landscapes",
    category: "Website design · Landscape studio",
    description: "A responsive service site and portfolio for a landscape studio in Kerala.",
    href: "https://thanal-landscaping.in/",
  },
  {
    name: "Thanal & AGES Consortium",
    category: "Website design · Consortium",
    description: "A project website for work across Kerala, Karnataka, and Tamil Nadu.",
    href: "https://www.thanalages.in/",
  },
];


