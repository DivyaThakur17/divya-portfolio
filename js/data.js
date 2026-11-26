/**
 * Portfolio Configuration & Technical Dossier Data
 * Update the `links` object below with your live profile and repository URLs.
 */
window.PORTFOLIO_DATA = {
  email: "divyathakur69361@gmail.com",
  links: {
    github: "https://github.com/DivyaThakur17",
    linkedin: "https://www.linkedin.com/in/divya-thakur-653294281/",
    nexusRepo: "https://github.com/DivyaThakur17",
    kumbhRepo: "https://github.com/DivyaThakur17"
  },
  projects: {
    nexus: {
      kicker: "Technical Dossier · Project 01 · 2026",
      title: "Nexus Finance — AI-Powered Financial Goal Planner",
      summary:
        "A financial planning web application built with Python, Flask, and SQLite that pairs REST API backend services with Scikit-learn machine learning models for budgeting, goal tracking, and personalized recommendations.",
      specs: [
        { key: "Backend & API", value: "Python, Flask, REST APIs" },
        { key: "ML Models", value: "K-Means Clustering & Random Forest" },
        { key: "Authentication", value: "JWT Tokens & bcrypt Hashing" },
        { key: "Storage & Data", value: "SQLite, Data Processing & Validation" }
      ],
      modules: [
        "Budgeting & Goal Management: Structured persistence in SQLite with server-side input validation and CRUD query handling.",
        "Behavioral Segmentation: K-Means clustering applied to categorize financial profiles and spending behavior.",
        "Predictive Recommendations: Random Forest inference integrated directly behind Flask REST endpoints to surface personalized financial insights.",
        "Access Control: Stateless session handling using JSON Web Tokens (JWT) paired with bcrypt password hashing."
      ],
      stack: ["Python", "Flask", "SQLite", "Scikit-learn", "K-Means", "Random Forest", "REST APIs", "JWT", "bcrypt"],
      repoKey: "nexusRepo"
    },
    kumbh: {
      kicker: "Technical Dossier · Project 02 · Aug 2025",
      title: "Kumbh Medical System",
      summary:
        "A collaborative AI-enabled healthcare platform supporting QR-based patient registration, conversational chatbot guidance, multilingual support, facial emotion detection, and emergency workflows.",
      specs: [
        { key: "Frontend Layer", value: "React, Multilingual UI, face-api.js" },
        { key: "Backend Layer", value: "Node.js, Express.js" },
        { key: "AI Integration", value: "Gemini API & Facial Emotion Detection" },
        { key: "Persistence", value: "MongoDB Patient Record Management" }
      ],
      modules: [
        "Patient Intake & Triage: QR-based registration flow coupled with multilingual user interface support and emergency workflow routing.",
        "AI & Vision Signals: Integrated Gemini API for patient-facing chatbot assistance alongside face-api.js for facial emotion detection.",
        "Backend & Database Services: Built and integrated Express REST endpoints backed by MongoDB for database-driven patient management.",
        "Verification & Debugging: Contributed across frontend-backend integration, end-to-end API testing, and defect resolution."
      ],
      stack: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API", "face-api.js"],
      repoKey: "kumbhRepo"
    }
  }
};
