// Edit this file to update the portfolio. Empty optional fields are omitted in the UI.
export type Project = {
  id: string;
  name: string;
  type: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  url: string;
  event: string;
  eventDescription?: string;
  result: string;
  participation: string;
  featured?: boolean;
};

export const portfolio = {
  name: "Deekshith Rajpurohit",
  initials: "DR",
  role: "CSE • AI/ML STUDENT",
  introduction: "I'm Deekshith, a Computer Science and AI/ML student at SRM Institute of Science and Technology. I enjoy programming and problem-solving, and I'm currently learning data structures, algorithms and web development.",
  location: "Kattankulathur, India",
  ambientEnabled: true,
  learningStatus: "Currently learning",
  links: {
    github: "https://github.com/im-deekshith",
    linkedin: "https://www.linkedin.com/in/deekshith-rajpurohit/",
    email: "rajpurohitdeekshith@gmail.com",
  },
  // Reorder or remove entries to change the navigation and section order.
  sections: [
    { id: "work", label: "Projects" },
    { id: "about", label: "About" },
    { id: "toolkit", label: "Toolkit" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],
  copy: {
    workTitle: "Projects",
    toolkitTitle: "Working toolkit",
    educationTitle: "Academic path",
    contactTitle: ["Have something", "interesting in mind"],
    contactText: "Email me or connect with me on GitHub and LinkedIn.",
    moreProjects: "More projects in progress",
  },
  about: {
    title: "Learning by building.",
    paragraphs: [
      "I'm pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at SRM Institute of Science and Technology, Kattankulathur.",
      "I enjoy programming, working through problems and exploring how artificial intelligence can be used in software. Right now, I'm strengthening my foundations in data structures and algorithms while learning the building blocks of the web.",
      "One experience that brought my interests together was working with a team on ChronoKids, a gamified history-learning platform, during the 24-hour Techformers 1.0 hackathon.",
    ],
  },
  skills: [
    { label: "Programming", items: ["C", "C++", "Java"] },
    { label: "Currently learning", items: ["HTML", "CSS", "JavaScript", "DSA in C++"] },
    { label: "Interests", items: ["Artificial Intelligence", "AI Tools", "Software Development", "Web Development"] },
  ],
  education: {
    degree: "B.Tech · Computer Science and Engineering",
    specializationShort: "AI / ML",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "SRM Institute of Science and Technology",
    campus: "Kattankulathur (SRM KTR)",
    graduationYear: "",
    cgpa: "9.49",
    achievements: [] as string[],
  },
  projects: [
    {
      id: "chronokids",
      name: "ChronoKids",
      type: "Team project · Hackathon",
      summary: "A gamified history-learning platform for children.",
      overview: "ChronoKids is a gamified history-learning platform for children, developed as a team project during Techformers 1.0.",
      problem: "History can be difficult for children to connect with when learning feels like memorizing dates and events.",
      solution: "ChronoKids brings a gamified approach to history learning, aiming to make the subject more engaging for children.",
      contribution: "", // Add your individual contribution when ready.
      technologies: [], // Add the actual technologies used when ready.
      image: "", // Example: "/images/chronokids.png" in the public folder.
      imageAlt: "ChronoKids project screenshot",
      url: "",
      event: "Techformers 1.0",
      eventDescription: "A 24-hour hackathon organised by HackerRank Campus Crew SRMIST.",
      result: "14th of 75 teams",
      participation: "1,800+ participants",
      featured: true,
    },
  ] as Project[],
};
