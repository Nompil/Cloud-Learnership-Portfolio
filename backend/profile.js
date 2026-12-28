const responses = [
  {
    id: "certifications",
    title: "What certifications has Nompilo earned?",
    match: /\b(certification|certifications|certificate|certificates|credential|credentials)\b/i,
    answer: [
      "I hold the AWS Certified Solutions Architect - Associate certification (SAA-C03), with public Credly verification, and professional certificates across Azure AI, cybersecurity, IT support, project management and systems administration.",
      "My completed DataCamp records include AI and Azure Fundamentals learning tracks and related courses; these are course completions, not Microsoft exam credentials. I am preparing for AZ-900 in January 2027 and plan to take AI-901 later; neither exam is listed as earned.",
    ],
    evidence: [
      { label: "Nine verified credential links", href: "#certifications" },
      { label: "Programme evidence record", href: "#evidence" },
    ],
  },
  {
    id: "cloud-journey",
    title: "What did Nompilo learn during the cloud learnership?",
    match: /\b(learnership|praesignis|cloudlabs|datacamp|accelerator|cloud)\b(?!\s+capstone)/i,
    answer: [
      "I completed a six-month cloud learnership at Nedbank. I bring together my Cloud Data Solutions Accelerator learning with Praesignis, CloudLabs practice, Cloud Solutions Architecture evidence and DataCamp course work.",
      "My technical toolkit also includes AWS services, databases, data reporting and software delivery, alongside a focus on understanding business rules before shaping a solution.",
    ],
    evidence: [
      { label: "Programme & completion evidence", href: "#programme" },
      { label: "Cloud and data skills", href: "#skills" },
    ],
  },
  {
    id: "technical-skills",
    title: "What technical skills does Nompilo bring?",
    match: /\b(technical skills?|tech stack|technology|technologies|aws|database|data skills?|cloud skills?)\b/i,
    answer: [
      "My existing portfolio lists AWS services including IAM, S3, Elastic Beanstalk, RDS, CloudFront, Route 53, EventBridge and CloudWatch.",
      "My broader toolkit includes PostgreSQL, MySQL, SQL, Power BI, DAX, Node.js, React, Python, PHP / Laravel, REST APIs and GitHub Actions.",
    ],
    evidence: [
      { label: "Skills in practice", href: "#skills" },
      { label: "Certification journey", href: "#certifications" },
    ],
  },
  {
    id: "responsible-ml",
    title: "What is Nompilo's proposed responsible AI project?",
    match: /\b(machine learning|ml\/ai|artificial intelligence|responsible ai|model training|training models|train(?:ing)? (?:a|an|the )?model|bias(?:ed|es)?|unbiased|fairness|next project)\b/i,
    answer: [
      "My interest in responsible AI has led me to ask how data, assumptions and model design can influence decisions that affect people, including outcomes that differ across groups. I want to explore this through a small, explainable machine-learning project; it is a proposed direction and has not been built or trained yet.",
      "I plan to define a specific decision scenario, establish a reproducible baseline using responsibly sourced public or synthetic data, audit performance and relevant error rates across groups, then test suitable mitigations and document trade-offs in a model card. I want to learn how disparities emerge and why responsible machine learning requires more than overall accuracy; I would not claim any model can be completely unbiased.",
    ],
    evidence: [
      { label: "Proposed ML/AI project", href: "#next-project" },
      { label: "Technical skills", href: "#skills" },
    ],
  },
  {
    id: "capstone",
    title: "What is Nompilo's cloud capstone?",
    match: /\b(capstone|programme project|accelerator project)\b/i,
    answer: [
      "My existing capstone is FinTrust: a transaction monitoring and risk-alert platform for the fictional Imbokodo Bank case study. It validates transaction uploads, separates quarantined source rows from accepted transactions, scores risk and supports analyst review.",
      "The fintrust repository documents the AWS-hosted demonstration and its verification. The 22 October 2026 release records 1,181 passing Linux tests and live checks of sign-in, transaction intake, scoring, review and reporting. My separate fintrust-cloud-portfolio repository contains the Weeks 1-12 learning work.",
    ],
    evidence: [
      { label: "Existing FinTrust capstone repository", href: "https://github.com/Nompil/fintrust" },
      { label: "AWS demonstration", href: "https://qzgzopn8o4.execute-api.af-south-1.amazonaws.com/dev/" },
      { label: "Capstone presentation", href: "https://nompil.github.io/NE_Capstone_Presentation/" },
      { label: "Demonstration runbook", href: "https://github.com/Nompil/fintrust/blob/release%2Ffintrust-consolidated-20261016/docs/CLOUD_DEMONSTRATION_RUNBOOK.md" },
      { label: "Verified release evidence", href: "https://github.com/Nompil/fintrust/tree/release%2Ffintrust-consolidated-20261016/docs/EVIDENCE/14-presentation-feedback-2026-10-22" },
      { label: "Linux CI results", href: "https://github.com/Nompil/fintrust/actions/runs/39766764595" },
      { label: "Weeks 1-12 learning portfolio", href: "https://github.com/Nompil/fintrust-cloud-portfolio" },
      { label: "Capstone project section", href: "#capstone" },
    ],
  },
  {
    id: "analysis",
    title: "Why is Nompilo suitable for a Systems Analyst role?",
    match: /\b(system|systems|business analyst|requirements|business rule|process|workflow|gap analysis)\b/i,
    answer: [
      "I start by clarifying the business rule, users, expected outcome, exceptions and constraints before designing a technical solution.",
      "My software-development and technical systems-analysis background supports translating stakeholder requirements into system flows, technical documentation and practical implementation.",
    ],
    evidence: [
      { label: "Business & solution analysis", href: "#skills" },
      { label: "Capstone project", href: "#capstone" },
    ],
  },
  {
    id: "security",
    title: "What cybersecurity learning is in Nompilo's certification journey?",
    match: /\b(cyber(?:security)?|security|secure|audit|risk|vulnerabilit|threat|finding)\b/i,
    answer: [
      "My existing certification record includes the Google Cybersecurity Professional Certificate, a Cybersecurity Specialisation Bootcamp and Cisco Introduction to Cybersecurity.",
      "These credentials complement my broader technical and systems-analysis background.",
    ],
    evidence: [
      { label: "Certification journey", href: "#certifications" },
      { label: "Technical skills", href: "#skills" },
    ],
  },
  {
    id: "delivery",
    title: "What software development experience does Nompilo bring?",
    match: /\b(software|deliver|developer|development|full.?stack|build|test|trustcircle)\b/i,
    answer: [
      "My prior development work includes Node.js, React, Python, PHP / Laravel, REST APIs and PostgreSQL, alongside AWS deployment workflows.",
      "My FinTrust capstone applies that foundation to an AWS-hosted transaction-risk application with documented live-workflow checks, test evidence and operational boundaries.",
    ],
    evidence: [
      { label: "Skills in practice", href: "#skills" },
      { label: "Capstone project", href: "#capstone" },
    ],
  },
  {
    id: "differentiator",
    title: "What makes Nompilo different?",
    match: /\b(different|differentiat|stand out|strength|hire|value|bring|why n(?:ompilo)?\b)/i,
    answer: [
      "I combine a software-development and systems-analysis foundation with a growing cloud and data toolkit.",
      "I bring a business-first approach: clarify the rules, users, exceptions and expected outcomes before choosing or building a technical solution.",
    ],
    evidence: [
      { label: "Skills in practice", href: "#skills" },
      { label: "Learning reflections", href: "#reflections" },
    ],
  },
  {
    id: "availability",
    title: "What is Nompilo’s availability?",
    match: /\b(available|availability|location|midrand|johannesburg|remote|relocat|start|province)\b/i,
    answer: [
      "I am available immediately and based in Midrand, Johannesburg.",
      "I am open to remote opportunities or roles across South Africa.",
    ],
    evidence: [{ label: "Contact Nompilo", href: "#contact" }],
  },
];

function answerQuestion(question) {
  const match = responses.find((response) => response.match.test(question));
  if (!match) {
    return {
      matched: false,
      title: "I couldn’t find a direct portfolio match.",
      answer: [
        "I can answer from the information currently listed on this site. Try asking about my cloud learnership, capstone, technical skills, responsible ML/AI project, certifications or business-analysis approach.",
      ],
      evidence: [{ label: "Contact Nompilo", href: "#contact" }],
    };
  }

  return {
    matched: true,
    title: match.title,
    answer: match.answer,
    evidence: match.evidence,
  };
}

module.exports = { answerQuestion };
