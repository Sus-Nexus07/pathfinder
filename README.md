# PathFinder

### Personalized career direction and learning paths for students

PathFinder is a web-based platform designed to help students who are unsure about which technology skills they should learn to prepare for a career.

Instead of giving every student the same generic learning advice, PathFinder considers a student's **education, previous experience, interests, and career goal** to recommend a suitable technology career direction and provide a practical starting roadmap.

---

## The Problem

Many students want to build careers in technology but struggle with questions such as:

* What skills should I learn?
* Which technology career is right for me?
* Where should I start?
* What should I learn first?
* What resources can I use?
* How do I turn my interests and previous studies into a career direction?

The amount of information available online can make the problem even more confusing.

PathFinder aims to make that first step easier.

---

## The Solution

PathFinder provides a guided assessment that collects information about a student's:

* Education
* Previous experience
* Interests
* Career goals

The platform analyzes these responses and recommends a career direction that best matches the student's profile.

The recommendation is then accompanied by:

* An explanation of why the career was recommended
* A suggested learning roadmap
* Beginner-friendly learning resources
* Free resources where possible

---

## How PathFinder Works

```text
Student
   ↓
Career Assessment
   ↓
Education + Experience + Interests + Goals
   ↓
Recommendation Engine
   ↓
Personalized Career Direction
   ↓
Learning Roadmap
   ↓
Learning Resources
```

The current prototype uses a rule-based recommendation engine to make the results explainable and predictable.

---

## Career Paths

The current prototype supports several technology career directions, including:

* Software Engineering
* Data Science
* Artificial Intelligence & Machine Learning
* Cybersecurity
* Cloud & DevOps
* UI / UX Design

More career paths can be added as the platform evolves.

---

## Key Features

### 🎯 Personalized Assessment

Students answer a short series of questions about their educational background, experience, interests and goals.

### 🧭 Career Recommendation

PathFinder evaluates the student's answers and identifies the career direction with the strongest match.

### 💡 Explainable Recommendations

The platform doesn't simply display a career name.

It explains why that direction was recommended based on the student's answers.

### 🗺️ Learning Roadmap

Students receive a structured sequence of suggested next steps rather than a random list of technologies.

### 📚 Learning Resources

PathFinder connects students with curated learning resources related to the skills in their recommended path.

### 📱 Responsive Experience

The interface is designed to work across:

* Mobile phones
* Tablets
* Laptops
* Desktop computers

---

## Technology Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Lucide React
* Motion

### Development

* Git
* GitHub
* npm

### Deployment

* Vercel

---

## Project Structure

```text
pathfinder/
├── app/
│   ├── assessment/
│   ├── results/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── assessment/
│   └── landing/
│
├── lib/
│   ├── recommendations.ts
│   └── resources.ts
│
├── public/
├── package.json
└── README.md
```

---

## Team

### Maidah Dawood

Project Lead

### Richard Obodo

Technical / Development Support

### Umamah Ashraf

Team Member

### Zahra Muhammadi

Team Member

---

## Project Goal

The goal of PathFinder is not to tell students that there is only one career they can pursue.

Instead, it is designed to provide a **starting direction** and reduce the uncertainty students face when beginning their technology learning journey.

The recommendation should be viewed as guidance rather than a final career decision.

---

## Future Improvements

The current version is a working prototype developed for project presentation and validation.

Future versions could introduce:

* More career paths
* More detailed skill-gap analysis
* Larger resource libraries
* Personalized learning schedules
* Progress tracking
* Student accounts
* Saved learning paths
* Project recommendations
* Portfolio guidance
* Job-readiness recommendations
* More sophisticated recommendation models
* Accessibility improvements
* Analytics for understanding student needs

---

## Project Status

**Prototype / MVP**

PathFinder is currently being developed as a functional prototype demonstrating the core product concept.

---

## Why PathFinder?

Students don't necessarily need more information.

Sometimes they need **direction**.

PathFinder is designed to help answer one important question:

> **"Based on where I am now and where I want to go, what should I learn next?"**
