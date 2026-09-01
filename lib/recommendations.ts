import type { AssessmentAnswers } from "@/components/assessment/assessment-shell";
import {
  getResourcesForSkills,
  type LearningResource,
} from "./resources";

export interface RoadmapStep {
  title: string;
  description: string;
  skills: string[];
  outcome: string;
}

export interface CareerPath {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  skills: string[];
  keywords: string[];
  interests: string[];
  relatedExperience: string[];
  roadmap: RoadmapStep[];
}

export interface Recommendation {
  career: CareerPath;
  score: number;
  reasons: string[];
  resources: LearningResource[];
  alternatives: {
    career: CareerPath;
    score: number;
  }[];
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
  {
    title: "Programming Foundations",
    description:
      "Build a strong foundation in programming concepts before specializing.",
    skills: [
      "Variables & control flow",
      "Functions",
      "Data structures",
      "Problem solving",
    ],
    outcome:
      "Write small programs independently and solve basic programming problems.",
  },
  {
    title: "Git & Collaboration",
    description:
      "Learn how developers track changes and collaborate on software projects.",
    skills: [
      "Git",
      "GitHub",
      "Branches",
      "Pull requests",
    ],
    outcome:
      "Work confidently with Git and contribute to collaborative projects.",
  },
  {
    title: "Choose Your Development Path",
    description:
      "Explore an area such as frontend, backend or full-stack development.",
    skills: [
      "Web fundamentals",
      "APIs",
      "Databases",
      "Development workflows",
    ],
    outcome:
      "Choose a development specialization that matches your interests.",
  },
  {
    title: "Build Real Projects",
    description:
      "Apply your knowledge by building useful software rather than only following tutorials.",
    skills: [
      "Project structure",
      "APIs",
      "Databases",
      "Testing",
    ],
    outcome:
      "Build several projects that demonstrate practical development skills.",
  },
  {
    title: "Portfolio & Job Readiness",
    description:
      "Turn your projects and skills into a professional portfolio.",
    skills: [
      "Portfolio",
      "Resume",
      "Technical interviews",
      "Open source",
    ],
    outcome:
      "Have a portfolio that demonstrates your ability to build real software.",
  },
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
  {
    title: "Python Foundations",
    description:
      "Learn Python well enough to work confidently with data and automation.",
    skills: [
      "Python",
      "Functions",
      "Data structures",
      "Modules",
    ],
    outcome:
      "Write Python programs that manipulate and analyze basic data.",
  },
  {
    title: "Statistics & Probability",
    description:
      "Build the statistical foundation needed to understand data properly.",
    skills: [
      "Probability",
      "Descriptive statistics",
      "Distributions",
      "Hypothesis testing",
    ],
    outcome:
      "Interpret datasets and communicate what the numbers actually mean.",
  },
  {
    title: "Data Analysis",
    description:
      "Learn how to clean, explore and analyze real-world datasets.",
    skills: [
      "Pandas",
      "NumPy",
      "Data cleaning",
      "Exploratory analysis",
    ],
    outcome:
      "Take a messy dataset and turn it into meaningful insights.",
  },
  {
    title: "SQL & Visualization",
    description:
      "Learn how to retrieve information from databases and communicate findings visually.",
    skills: [
      "SQL",
      "Data visualization",
      "Charts",
      "Dashboards",
    ],
    outcome:
      "Query datasets and communicate insights clearly through visualizations.",
  },
  {
    title: "Data Projects",
    description:
      "Build projects using real datasets to demonstrate your analytical ability.",
    skills: [
      "Data storytelling",
      "Portfolio projects",
      "Documentation",
      "Presentation",
    ],
    outcome:
      "Create a portfolio showing how you use data to answer real questions.",
  },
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
  {
    title: "Python & Programming",
    description:
      "Build a strong programming foundation before moving into machine learning.",
    skills: [
      "Python",
      "Functions",
      "Data structures",
      "Object-oriented programming",
    ],
    outcome:
      "Build small Python applications without relying heavily on tutorials.",
  },
  {
    title: "Mathematics & Statistics",
    description:
      "Learn the mathematical ideas that help you understand how machine learning models work.",
    skills: [
      "Probability",
      "Statistics",
      "Linear algebra",
      "Basic calculus",
    ],
    outcome:
      "Understand the mathematical intuition behind common ML techniques.",
  },
  {
    title: "Data Analysis",
    description:
      "Learn how to clean, explore and understand real-world datasets.",
    skills: [
      "Pandas",
      "NumPy",
      "Data cleaning",
      "Data visualization",
    ],
    outcome:
      "Take a raw dataset and turn it into useful insights.",
  },
  {
    title: "Machine Learning",
    description:
      "Learn the fundamentals of training, evaluating and improving machine learning models.",
    skills: [
      "Supervised learning",
      "Unsupervised learning",
      "Model evaluation",
      "Scikit-learn",
    ],
    outcome:
      "Train and evaluate your first useful machine learning models.",
  },
  {
    title: "AI Projects",
    description:
      "Turn your knowledge into practical projects that demonstrate what you can actually build.",
    skills: [
      "Project planning",
      "Model deployment",
      "APIs",
      "Git & GitHub",
    ],
    outcome:
      "Create portfolio projects that demonstrate practical AI skills.",
  },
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
  {
    title: "Networking Foundations",
    description:
      "Understand how computers and networks communicate before studying security.",
    skills: [
      "TCP/IP",
      "DNS",
      "HTTP",
      "Network fundamentals",
    ],
    outcome:
      "Understand how information moves across modern networks.",
  },
  {
    title: "Linux & Systems",
    description:
      "Become comfortable working with Linux and understanding operating systems.",
    skills: [
      "Linux",
      "Command line",
      "Processes",
      "Permissions",
    ],
    outcome:
      "Navigate and manage Linux systems confidently.",
  },
  {
    title: "Security Fundamentals",
    description:
      "Learn the principles behind protecting systems, applications and information.",
    skills: [
      "Authentication",
      "Authorization",
      "Encryption",
      "Threat modeling",
    ],
    outcome:
      "Recognize common security risks and understand how defenses work.",
  },
  {
    title: "Security Practice",
    description:
      "Apply security concepts through controlled labs and safe testing environments.",
    skills: [
      "Web security",
      "Vulnerability analysis",
      "Security tools",
      "Incident response",
    ],
    outcome:
      "Identify and analyze common vulnerabilities in authorized environments.",
  },
  {
    title: "Security Portfolio",
    description:
      "Document practical security work and build evidence of your skills.",
    skills: [
      "Security labs",
      "Write-ups",
      "Documentation",
      "Certifications",
    ],
    outcome:
      "Build a portfolio demonstrating practical cybersecurity knowledge.",
  },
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
  {
    title: "Linux & Networking",
    description:
      "Build the system and networking knowledge required to work with infrastructure.",
    skills: [
      "Linux",
      "Networking",
      "Processes",
      "Shell basics",
    ],
    outcome:
      "Work comfortably with Linux systems and understand basic networking.",
  },
  {
    title: "Git & Development Workflows",
    description:
      "Learn how modern engineering teams manage and ship code.",
    skills: [
      "Git",
      "GitHub",
      "Branches",
      "Collaboration",
    ],
    outcome:
      "Use version control confidently in a development workflow.",
  },
  {
    title: "Containers",
    description:
      "Learn how applications are packaged and run consistently across environments.",
    skills: [
      "Docker",
      "Images",
      "Containers",
      "Docker Compose",
    ],
    outcome:
      "Containerize an application and run it reliably.",
  },
  {
    title: "Cloud Infrastructure",
    description:
      "Understand the building blocks of modern cloud environments.",
    skills: [
      "Cloud platforms",
      "Compute",
      "Storage",
      "Networking",
    ],
    outcome:
      "Deploy and manage basic applications in the cloud.",
  },
  {
    title: "CI/CD & Deployment",
    description:
      "Automate testing and deployment so software can be delivered reliably.",
    skills: [
      "CI/CD",
      "Automation",
      "Deployment",
      "Monitoring",
    ],
    outcome:
      "Create a deployment pipeline for a real application.",
  },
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
  {
    title: "Design Principles",
    description:
      "Learn the fundamentals that make interfaces clear, consistent and useful.",
    skills: [
      "Typography",
      "Color",
      "Layout",
      "Visual hierarchy",
    ],
    outcome:
      "Create interfaces with a clear visual structure and purpose.",
  },
  {
    title: "User Research",
    description:
      "Learn how to understand the people you are designing for.",
    skills: [
      "User interviews",
      "Personas",
      "User journeys",
      "Problem definition",
    ],
    outcome:
      "Identify real user problems instead of designing based only on assumptions.",
  },
  {
    title: "Wireframes & Prototypes",
    description:
      "Turn ideas into interactive concepts that can be tested.",
    skills: [
      "Wireframing",
      "Prototyping",
      "User flows",
      "Interaction design",
    ],
    outcome:
      "Create prototypes that communicate how a product should work.",
  },
  {
    title: "Usability Testing",
    description:
      "Learn how to evaluate designs and improve them using user feedback.",
    skills: [
      "Usability testing",
      "Feedback",
      "Iteration",
      "Accessibility",
    ],
    outcome:
      "Improve a design based on evidence from real users.",
  },
  {
    title: "Design Portfolio",
    description:
      "Document your design process and present your strongest work.",
    skills: [
      "Case studies",
      "Portfolio",
      "Presentation",
      "Design documentation",
    ],
    outcome:
      "Have a portfolio that explains not only what you designed, but why.",
  },
],
  },
];

export function getRecommendation(
  answers: AssessmentAnswers,
): Recommendation {
  const scored = careerPaths.map((career) => {
    let score = 0;
    const reasons: string[] = [];

    /*
     * 1. CAREER GOAL
     *
     * This is the strongest signal because the user
     * explicitly tells us where they want to go.
     */
    if (answers.goal === career.title) {
      score += 40;

      reasons.push(
        `Your career goal aligns directly with ${career.shortTitle}.`,
      );
    }

    /*
     * 2. INTERESTS
     *
     * Interests tell us what type of work the user
     * naturally wants to explore.
     */
    const matchingInterests = answers.interests.filter((interest) =>
      career.interests.includes(interest),
    );

    if (matchingInterests.length > 0) {
      const interestScore = Math.min(
        matchingInterests.length * 15,
        30,
      );

      score += interestScore;

      reasons.push(
        `Your interest in ${matchingInterests.join(" and ")} supports this direction.`,
      );
    }

    /*
     * 3. EXISTING EXPERIENCE
     *
     * Previous experience gives the recommendation
     * information about the user's current foundation.
     */
    const matchingExperience = answers.experience.filter((experience) =>
      career.relatedExperience.includes(experience),
    );

    if (matchingExperience.length > 0) {
      const experienceScore = Math.min(
        matchingExperience.length * 10,
        20,
      );

      score += experienceScore;

      reasons.push(
        `You already have experience with ${matchingExperience.join(", ")}.`,
      );
    }

    /*
     * 4. RELATED KEYWORDS
     *
     * A smaller bonus for experience that is related
     * to the career but isn't explicitly listed as
     * related experience.
     */
    const keywordMatches = answers.experience.filter((experience) =>
      career.keywords.includes(experience),
    );

    const additionalKeywordMatches =
      keywordMatches.filter(
        (experience) =>
          !matchingExperience.includes(experience),
      );

    if (additionalKeywordMatches.length > 0) {
      const keywordScore = Math.min(
        additionalKeywordMatches.length * 5,
        10,
      );

      score += keywordScore;
    }

    return {
      career,
      score,
      reasons,
    };
  });

  /*
   * Highest-scoring career comes first.
   */
  scored.sort((a, b) => b.score - a.score);

  const winner = scored[0];

  /*
   * The scoring system is intentionally capped at 100.
   */
  const normalizedScore = Math.min(
    100,
    winner.score,
  );

  /*
   * Keep the next two strongest careers as
   * alternative directions.
   */
  const alternatives = scored
    .slice(1, 3)
    .map((item) => ({
      career: item.career,
      score: Math.min(100, item.score),
    }));

  return {
    career: winner.career,
    score: normalizedScore,
    reasons: winner.reasons,
    resources: getResourcesForSkills(winner.career.skills),
    alternatives,
  };
}