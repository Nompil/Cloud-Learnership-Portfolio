const apiBaseUrl = document.querySelector('meta[name="api-base-url"]').content.trim()
  || `${window.location.origin}/api`;
const form = document.querySelector("#question-form");
const questionInput = document.querySelector("#question");
const answerCard = document.querySelector("#answer-card");
const answerTitle = document.querySelector("#answer-title");
const answerContent = document.querySelector("#answer-content");
const answerSources = document.querySelector("#answer-sources");
const apiStatus = document.querySelector("#api-status");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

const staticAnswers = [
  {
    match: /learnership|praesignis|cloudlabs|datacamp|accelerator|cloud/i,
    title: "What did I learn during the cloud learnership?",
    answer: [
      "I completed a six-month cloud learnership at Nedbank, combining Praesignis learning, practical CloudLabs work, Cloud Solutions Architecture and weekly technical portfolio work.",
      "I strengthened my AWS, database, reporting and software-delivery foundations while learning to connect technical choices to business requirements.",
    ],
    evidence: [{ label: "Programme evidence", href: "#programme" }, { label: "Reflection journal", href: "#reflections" }],
  },
  {
    match: /technical skills?|tech stack|technology|technologies|aws|database|data skills?|cloud skills?/i,
    title: "What technical skills do I bring?",
    answer: [
      "I work across AWS services, PostgreSQL, MySQL, SQL, Power BI, DAX, Node.js, React, Python, PHP / Laravel, REST APIs and GitHub Actions.",
      "I bring a business-first approach to requirements, system flows, technical documentation and practical implementation.",
    ],
    evidence: [{ label: "Skills in practice", href: "#skills" }, { label: "Weekly technical portfolio", href: "https://github.com/Nompil/fintrust-cloud-portfolio" }],
  },
  {
    match: /\b(machine learning|ml\/ai|artificial intelligence|responsible ai|model training|training models|train(?:ing)? (?:a|an|the )?model|bias(?:ed|es)?|unbiased|fairness|next project)\b/i,
    title: "What is my proposed responsible AI project?",
    answer: [
      "My interest in responsible AI has led me to ask how data, assumptions and model design can influence decisions that affect people, including outcomes that differ across groups. I want to explore this through a small, explainable machine-learning project; it is a proposed direction and has not been built or trained yet.",
      "I plan to define a specific decision scenario, establish a reproducible baseline using responsibly sourced public or synthetic data, audit performance and relevant error rates across groups, then test suitable mitigations and document trade-offs in a model card. I want to learn how disparities emerge and why responsible machine learning requires more than overall accuracy; I would not claim any model can be completely unbiased.",
    ],
    evidence: [{ label: "Proposed ML/AI project", href: "#next-project" }, { label: "Technical skills", href: "#skills" }],
  },
  {
    match: /capstone|programme project|accelerator project/i,
    title: "What is my cloud capstone?",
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
      { label: "Capstone section", href: "#capstone" },
    ],
  },
  {
    match: /certification|certifications|certificate|certificates|credential|credentials/i,
    title: "What certifications have I earned?",
    answer: [
      "I hold the AWS Certified Solutions Architect - Associate certification (SAA-C03), with public Credly verification, alongside my existing professional certificates and supplied Praesignis completion certificate.",
      "My certification journey includes Azure AI, cybersecurity, IT support, project management, AI and Red Hat systems administration.",
    ],
    evidence: [{ label: "Certification journey", href: "#certifications" }, { label: "Programme evidence", href: "#evidence" }],
  },
  {
    match: /system|systems|business analyst|requirements|business rule|process|workflow|gap analysis/i,
    title: "Why am I suitable for a Systems Analyst role?",
    answer: [
      "I start by clarifying the business rule, users, expected outcome, exceptions and constraints before designing a technical solution.",
      "My software-development and technical systems-analysis background supports translating stakeholder requirements into system flows, technical documentation and practical implementation.",
    ],
    evidence: [{ label: "Business and solution analysis", href: "#skills" }, { label: "Capstone project", href: "#capstone" }],
  },
  {
    match: /different|stand out|strength|hire|value|bring|why n(?:ompilo)?\b/i,
    title: "What makes Nompilo different?",
    answer: [
      "I combine a software-development and systems-analysis foundation with a growing cloud and data toolkit.",
      "I bring a business-first approach, practical technical evidence, a first-place deployed capstone and the resilience to keep improving when the outcome is uncertain.",
    ],
    evidence: [{ label: "Reflection journal", href: "#reflections" }, { label: "Manager and mentor feedback", href: "#feedback" }, { label: "Capstone project", href: "#capstone" }],
  },
];

function renderAnswer(result) {
  answerTitle.textContent = result.title;
  answerContent.replaceChildren();
  answerSources.replaceChildren();
  result.answer.forEach((paragraph) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    answerContent.append(element);
  });
  result.evidence.forEach((source) => {
    const link = document.createElement("a");
    link.href = source.href;
    link.textContent = source.label;
    if (source.href.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }
    answerSources.append(link);
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    questionInput.value = button.dataset.question;
    form.requestSubmit();
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = questionInput.value.trim();
  if (!question) {
    apiStatus.textContent = "Enter a question to get started.";
    questionInput.focus();
    return;
  }

  apiStatus.textContent = "Finding relevant portfolio evidence…";
  answerCard.setAttribute("aria-busy", "true");
  answerTitle.textContent = question;
  answerContent.replaceChildren();
  answerSources.replaceChildren();

  try {
    const response = await fetch(`${apiBaseUrl}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "The portfolio API could not answer this question.");
    }

    renderAnswer(result);
    apiStatus.textContent = result.matched
      ? "Response based on the portfolio information shown."
      : "No exact match found. Try a suggested question or contact Nompilo.";
  } catch (error) {
    const fallback = staticAnswers.find((response) => response.match.test(question));
    if (fallback) {
      renderAnswer(fallback);
      apiStatus.textContent = "Response based on the portfolio information shown.";
      return;
    }
    answerTitle.textContent = "Portfolio Q&A is unavailable";
    const message = document.createElement("p");
    message.textContent = error instanceof Error
      ? error.message
      : "Unable to connect to the portfolio API.";
    answerContent.append(message);
    apiStatus.textContent = `Check that the backend is running at ${apiBaseUrl}.`;
  } finally {
    answerCard.setAttribute("aria-busy", "false");
  }
});

const feedbackCarousel = document.querySelector("[data-feedback-carousel]");
if (feedbackCarousel) {
  const feedbackSlides = [...feedbackCarousel.querySelectorAll("[data-feedback-slide]")];
  const feedbackDots = [...feedbackCarousel.querySelectorAll("[data-feedback-dot]")];
  const feedbackCount = feedbackCarousel.querySelector("[data-feedback-count]");
  let feedbackIndex = 0;

  const showFeedback = (nextIndex) => {
    feedbackIndex = (nextIndex + feedbackSlides.length) % feedbackSlides.length;
    feedbackSlides.forEach((slide, index) => {
      const isActive = index === feedbackIndex;
      slide.hidden = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    feedbackDots.forEach((dot, index) => {
      const isActive = index === feedbackIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", String(isActive));
    });
    feedbackCount.textContent = `${String(feedbackIndex + 1).padStart(2, "0")} / ${String(feedbackSlides.length).padStart(2, "0")}`;
  };

  feedbackCarousel.querySelector("[data-feedback-prev]").addEventListener("click", () => {
    showFeedback(feedbackIndex - 1);
  });
  feedbackCarousel.querySelector("[data-feedback-next]").addEventListener("click", () => {
    showFeedback(feedbackIndex + 1);
  });
  feedbackDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showFeedback(Number(dot.dataset.feedbackDot));
    });
  });
}
