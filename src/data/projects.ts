﻿import { Project } from "@/types";

// Only claims that match what was actually built. Add real links/tech where marked TODO.
export const projects: Project[] = [
  // Professional contributions (strongest first)
  {
    id: "invesier",
    title: "Invesier",
    subtitle: "Social Trading Platform",
    category: "professional",
    overview:
      "A social trading app connecting traders and investors through live trading challenges, market updates, educational sessions and social features.",
    role: "• Contributed to the Flutter UI of the app.\n• Helped refine and finalize screens for live trading challenges, market updates and educational sessions.",
    keyFeatures: [
      "Live trading challenges",
      "Market updates",
      "Educational sessions",
      "Social interaction",
    ],
    technologies: ["Flutter", "Dart"], // TODO: add only what you personally used
    appStore: "https://apps.apple.com/eg/app/invesier/id6751276435",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.reyada.invesier",
    cardLight: "/images/projects/invesier-light.svg",
    cardDark: "/images/projects/invesier-dark.svg",
    image: "/images/projects/invesier.jpg",
    showcaseImage: "/images/projects/invesier-showcase.png",
    showcaseScale: 1.08,
    gradient: "from-primary-600 via-primary-500 to-primary-700",
  },
  {
    id: "al-rubban-marine",
    title: "Al Rubban Marine",
    subtitle: "Boat Maintenance & Service App",
    category: "professional",
    overview:
      "A marine service app that lets boat owners manage boats, request maintenance services, schedule repairs and track service progress.",
    role: "• Developed the Profile section of the Flutter app.\n• Implemented profile editing, language selection, light/dark themes, and legal and support pages.\n• Built account-related actions and UI components.",
    keyFeatures: [
      "Profile editing",
      "Language selection",
      "Light and dark themes",
      "Legal and support pages",
    ],
    technologies: ["Flutter", "Dart"], // TODO: add only what you personally used
    appStore: "https://apps.apple.com/us/app/al-rubban-marine/id6760139511",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.reyada.alrubbanmarine&hl=ar",
    image: "/images/projects/alrubbanmarine.jpg",
    showcaseImage: "/images/projects/alrubbanmarine-showcase.png",
    showcaseScale: 1.08,
    gradient: "from-primary-500 via-secondary-500 to-primary-700",
  },
  {
    id: "lady-driver",
    title: "Lady Driver",
    subtitle: "Women-Only Ride Sharing App",
    category: "professional",
    overview:
      "A women-only ride-sharing app connecting passengers and drivers through a smooth, safety-focused mobile experience.",
    role: "• Contributed to the Flutter UI of the app.\n• Helped refine and finalize booking, map and live trip tracking screens.",
    keyFeatures: [
      "Booking flow",
      "Map screens",
      "Live trip tracking",
      "Passenger and driver modes",
    ],
    technologies: ["Flutter", "Dart"], // TODO: add only what you personally used
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.ladydriver.eg&hl=ar",
    image: "/images/projects/lady-driver-showcase.png",
    showcaseImage: "/images/projects/lady-driver-showcase.png",
    gradient: "from-secondary-500 via-primary-500 to-primary-700",
  },

  // Personal projects
  {
    id: "masrofy",
    title: "Masrofy",
    subtitle: "Personal Finance Tracker",
    category: "personal",
    overview:
      "An Arabic-first personal finance app to track income, expenses, debts and savings goals in one simple place.",
    role: "Designed and built the app end to end with Flutter.",
    keyFeatures: [
      "Income and expense tracking",
      "Debts tracking",
      "Savings goals",
      "Arabic-first interface",
    ],
    technologies: ["Flutter", "Dart"], // TODO: add state management / storage you used
    github: "https://github.com/elsankary02/masrofy",
    cardLight: "/images/projects/masrofy-light.svg",
    cardDark: "/images/projects/masrofy-dark.svg",
    gradient: "from-primary-500 via-primary-400 to-secondary-500",
  },
  {
    id: "food-ninja",
    title: "Food Ninja",
    subtitle: "Food & Grocery Delivery App",
    category: "personal",
    overview:
      "A food and grocery delivery app combining multiple UI/UX designs into one unified experience.",
    role: "Built the UI and user flows with Flutter.",
    keyFeatures: [
      "Food and grocery delivery experience",
      "Search and filtering",
      "OTP sign-in",
      "Animations and localization",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Clean Architecture",
      "Localization",
    ],
    github: "https://github.com/elsankary02/food_ninja",
    cardLight: "/images/projects/food_ninja-light.svg",
    cardDark: "/images/projects/food_ninja-dark.svg",
    gradient: "from-primary-500 via-secondary-500 to-primary-600",
  },
  {
    id: "bookly",
    title: "Bookly",
    subtitle: "Digital Book Explorer App",
    category: "personal",
    overview:
      "A book discovery app using the Google Books API with real-time search and detailed book previews.",
    role: "Built the book discovery experience, responsive UI and app architecture.",
    keyFeatures: [
      "Real-time book search",
      "Book previews",
      "Clean navigation",
      "Responsive UI",
    ],
    technologies: ["Flutter", "Dart", "Bloc", "MVVM", "GetIt", "REST API"],
    github: "https://github.com/elsankary02/bookly",
    cardLight: "/images/projects/bookly-light.svg",
    cardDark: "/images/projects/bookly-dark.svg",
    gradient: "from-primary-500 via-primary-400 to-secondary-500",
  },
  {
    id: "dalel",
    title: "Dalel",
    subtitle: "Interactive History App",
    category: "personal",
    overview:
      "An interactive history app to explore eras, figures, wars and books, with sign-in powered by Firebase.",
    role: "Built the app with Flutter, including onboarding and authentication.",
    keyFeatures: [
      "Browse history by era",
      "Figures, wars and books",
      "Onboarding flow",
      "Firebase sign-in",
    ],
    technologies: ["Flutter", "Dart", "Firebase"],
    github: "https://github.com/elsankary02/dalel",
    cardLight: "/images/projects/dalel-light.svg",
    cardDark: "/images/projects/dalel-dark.svg",
    gradient: "from-secondary-500 via-primary-500 to-primary-700",
  },
];
