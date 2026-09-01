export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  type: "Course" | "Documentation" | "Practice" | "Guide";
  level: "Beginner" | "Intermediate";
  cost: "Free" | "Freemium";
  description: string;
  url: string;
  skills: string[];
}

export const learningResources: LearningResource[] = [
  {
    id: "python-beginners",
    title: "Python for Beginners",
    provider: "Python",
    type: "Guide",
    level: "Beginner",
    cost: "Free",
    description:
      "A practical starting point for learning Python fundamentals.",
    url: "https://docs.python.org/3/tutorial/",
    skills: ["Python"],
  },

  {
    id: "sql-tutorial",
    title: "SQL Tutorial",
    provider: "SQLBolt",
    type: "Practice",
    level: "Beginner",
    cost: "Free",
    description:
      "Learn SQL fundamentals through short interactive exercises.",
    url: "https://sqlbolt.com/",
    skills: ["SQL", "Databases"],
  },

  {
    id: "git-book",
    title: "Pro Git",
    provider: "Git",
    type: "Documentation",
    level: "Beginner",
    cost: "Free",
    description:
      "A complete free book for learning Git and version control.",
    url: "https://git-scm.com/book/en/v2",
    skills: ["Git & collaboration"],
  },

  {
    id: "docker-getting-started",
    title: "Docker Get Started",
    provider: "Docker",
    type: "Guide",
    level: "Beginner",
    cost: "Free",
    description:
      "Learn the fundamentals of containers and Docker.",
    url: "https://docs.docker.com/get-started/",
    skills: ["Containers"],
  },

  {
    id: "javascript-mdn",
    title: "JavaScript Guide",
    provider: "MDN",
    type: "Documentation",
    level: "Beginner",
    cost: "Free",
    description:
      "A trusted reference and learning guide for JavaScript.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    skills: ["JavaScript"],
  },

  {
    id: "html-css-mdn",
    title: "HTML & CSS",
    provider: "MDN",
    type: "Guide",
    level: "Beginner",
    cost: "Free",
    description:
      "Build a strong foundation in modern web development.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    skills: ["HTML / CSS", "Web development"],
  },

  {
    id: "linux-command-line",
    title: "Linux Command Line Basics",
    provider: "Linux Foundation",
    type: "Course",
    level: "Beginner",
    cost: "Free",
    description:
      "Develop practical Linux command-line skills.",
    url: "https://training.linuxfoundation.org/training/introduction-to-linux/",
    skills: ["Linux"],
  },

  {
    id: "owasp-top-ten",
    title: "OWASP Top 10",
    provider: "OWASP",
    type: "Guide",
    level: "Beginner",
    cost: "Free",
    description:
      "Understand common web application security risks.",
    url: "https://owasp.org/www-project-top-ten/",
    skills: ["Web security", "Security fundamentals"],
  },
];

export function getResourcesForSkills(
  skills: string[],
): LearningResource[] {
  return learningResources.filter((resource) =>
    resource.skills.some((skill) => skills.includes(skill)),
  );
}