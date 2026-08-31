import type { AssessmentAnswers } from "@/components/assessment/assessment-shell";

export interface CareerPath {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  skills: string[];
  keywords: string[];
  interests: string[];
  relatedExperience: string[];
  roadmap: string[];
}

export interface Recommendation {
  career: CareerPath;
  score: number;
  reasons: string[];
}

export const careerPaths: CareerPath[] = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    shortTitle: "Software Engineering",
    description:
      "Build websites, applications, APIs and software systems that solve real-world problems.",
    skills: [
      "Programming fundamentals",
      "Data structures",
      "Web development",
      "Databases",
      "Git & collaboration",
    ],
    keywords: [
      "Programming",
      "JavaScript",
      "HTML / CSS",
    ],
    interests: [
      "Building software",
    ],
    relatedExperience: [
      "Programming",
      "JavaScript",
      "HTML / CSS",
    ],
    roadmap: [
      "Strengthen programming fundamentals",
      "Learn Git and collaborative development",
      "Choose a development path",
      "Build real-world projects",
      "Create a portfolio and prepare for jobs",
    ],
  },

  {
    id: "data-science",
    title: "Data Science",
    shortTitle: "Data Science",
    description:
      "Use data, statistics and programming to uncover patterns and support better decisions.",
    skills: [
      "Python",
      "Statistics",
      "Data analysis",
      "SQL",
      "Data visualization",
    ],
    keywords: [
      "Python",
      "Data & analytics",
    ],
    interests: [
      "Working with data",
    ],
    relatedExperience: [
      "Python",
      "Data & analytics",
      "Programming",
    ],
    roadmap: [
      "Build a strong Python foundation",
      "Learn statistics and probability",
      "Practice data analysis with real datasets",
      "Learn SQL and data visualization",
      "Build data projects for your portfolio",
    ],
  },

  {
    id: "ai-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    shortTitle: "AI & Machine Learning",
    description:
      "Build systems that learn from data and use intelligent models to solve complex problems.",
    skills: [
      "Python",
      "Mathematics & statistics",
      "Data analysis",
      "Machine learning",
      "Model evaluation",
    ],
    keywords: [
      "Python",
      "Data & analytics",
      "AI / Machine Learning",
      "Programming",
    ],
    interests: [
      "Artificial intelligence",
      "Working with data",
    ],
    relatedExperience: [
      "Python",
      "Data & analytics",
      "AI / Machine Learning",
      "Programming",
    ],
    roadmap: [
      "Strengthen Python and programming",
      "Learn mathematics and statistics",
      "Build data analysis skills",
      "Study machine learning fundamentals",
      "Build and evaluate AI projects",
    ],
  },

  {
    id: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    description:
      "Protect systems, applications and information from attacks and security threats.",
    skills: [
      "Networking",
      "Linux",
      "Security fundamentals",
      "Web security",
      "Threat analysis",
    ],
    keywords: [
      "Networking",
      "Cybersecurity",
      "Programming",
    ],
    interests: [
      "Cybersecurity",
    ],
    relatedExperience: [
      "Networking",
      "Cybersecurity",
      "Programming",
    ],
    roadmap: [
      "Learn networking fundamentals",
      "Become comfortable with Linux",
      "Study core security concepts",
      "Practice web and system security",
      "Build security projects and labs",
    ],
  },

  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    shortTitle: "Cloud / DevOps",
    description:
      "Build and operate reliable infrastructure, deployment pipelines and cloud-based systems.",
    skills: [
      "Linux",
      "Networking",
      "Cloud platforms",
      "Containers",
      "CI/CD",
    ],
    keywords: [
      "Networking",
      "Programming",
    ],
    interests: [
      "Cloud & infrastructure",
    ],
    relatedExperience: [
      "Networking",
      "Programming",
    ],
    roadmap: [
      "Learn Linux and networking",
      "Learn Git and collaboration workflows",
      "Learn containers and Docker",
      "Explore cloud infrastructure",
      "Build CI/CD and deployment projects",
    ],
  },

  {
    id: "ui-ux-design",
    title: "UI / UX Design",
    shortTitle: "UI / UX Design",
    description:
      "Design digital experiences that are useful, accessible and enjoyable for people to use.",
    skills: [
      "User research",
      "Wireframing",
      "Visual design",
      "Prototyping",
      "Usability testing",
    ],
    keywords: [
      "UI / UX design",
    ],
    interests: [
      "Design & creativity",
    ],
    relatedExperience: [
      "UI / UX design",
    ],
    roadmap: [
      "Learn design principles",
      "Practice user research",
      "Create wireframes and prototypes",
      "Study interaction and visual design",
      "Build a portfolio of case studies",
    ],
  },
];

export function getRecommendation(
  answers: AssessmentAnswers,
): Recommendation {
  const scored = careerPaths.map((career) => {
    let score = 0;
    const reasons: string[] = [];

    // Career goal is the strongest signal.
    if (answers.goal === career.title) {
      score += 50;

      reasons.push(
        `Your career goal aligns directly with ${career.shortTitle}.`,
      );
    }

    // Interests provide another strong signal.
    const matchingInterests = answers.interests.filter((interest) =>
      career.interests.includes(interest),
    );

    if (matchingInterests.length > 0) {
      score += matchingInterests.length * 20;

      reasons.push(
        `Your interest in ${matchingInterests.join(" and ")} supports this direction.`,
      );
    }

    // Previous experience helps identify existing strengths.
    const matchingExperience = answers.experience.filter((experience) =>
      career.relatedExperience.includes(experience),
    );

    if (matchingExperience.length > 0) {
      score += matchingExperience.length * 10;

      reasons.push(
        `You already have experience with ${matchingExperience.join(", ")}.`,
      );
    }

    // Small bonus for related keywords.
    const keywordMatches = answers.experience.filter((experience) =>
      career.keywords.includes(experience),
    );

    if (keywordMatches.length > matchingExperience.length) {
      score +=
        (keywordMatches.length - matchingExperience.length) * 5;
    }

    return {
      career,
      score,
      reasons,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const winner = scored[0];

  const normalizedScore = Math.min(
    98,
    Math.max(55, winner.score),
  );

  return {
    ...winner,
    score: normalizedScore,
  };
}