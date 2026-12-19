import { profile } from "./profile";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: [string, string][];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "hotel-management",
    title: "Hotel Management System",
    category: "Full stack",
    description: "A workspace for hotel staff to manage room bookings, guest records and payments in one place.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay"],
    features: [
      ["Room bookings", "Staff can review rooms and manage bookings from the same application."],
      ["Guest records", "Customer details give staff a way to look up the guest associated with a reservation."],
      ["Payments", "The booking workflow includes payment handling with Razorpay."],
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate Platform",
    category: "Full stack",
    description: "A property search tool that helps buyers narrow down listings, save a shortlist and find the right agent.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      ["Search", "Filters narrow a large set of property listings to homes that match a buyer’s needs."],
      ["Property details", "Each listing brings property information and agent details together."],
      ["Wishlist", "Buyers can save promising properties and return to their shortlist without repeating a search."],
    ],
  },
  {
    slug: "news-app",
    title: "News Application",
    category: "Frontend",
    description: "A React news reader that brings articles from an external API into a searchable feed.",
    technologies: ["React.js", "JavaScript", "REST API"],
    githubUrl: profile.github + "/News-portal",
    features: [
      ["Discovery", "Readers can browse by category or search for a topic."],
      ["Article feed", "The news board displays API results as individual stories in a responsive layout."],
    ],
  },
  {
    slug: "image-search",
    title: "Image Search",
    category: "Frontend",
    description: "A lightweight image finder built with plain JavaScript, HTML and CSS.",
    technologies: ["JavaScript", "HTML", "CSS", "API integration"],
    githubUrl: profile.github + "/Image_Search_API",
    liveUrl: "https://image-web-search.vercel.app/",
    features: [
      ["Keyword search", "A single search field lets visitors describe the images they want to find."],
      ["Results", "Matching images appear together in a gallery that visitors can browse on the same page."],
    ],
  },
];
