const configuredApiBaseUrl = document.querySelector('meta[name="api-base-url"]').content.trim();
const localApiHost = ["localhost", "127.0.0.1"].includes(window.location.hostname)
  && window.location.port === "3000";
const apiBaseUrl = configuredApiBaseUrl
  || (localApiHost ? `${window.location.origin}/api` : "");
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
    match: /capstone|programme project|accelerator project/i,
    title: "What is my cloud capstone?",
    answer: [
      "My capstone is Transaction Insights, Risk Monitoring and Analyst Investigation, presented as the Imbokodo Risk and Compliance Workbench. My project came first and received the capstone project prize.",
      "My separate weekly portfolio records Weeks 1-12 of AWS architecture, SQL, Python automation, diagrams and validation work. I distinguish the implemented work from the proposed cloud path, and I have not yet verified the full end-to-end AWS integration.",
    ],
    evidence: [
      { label: "Capstone presentation", href: "https://nompil.github.io/NE_Capstone_Presentation/" },
      { label: "Capstone plan", href: "https://github.com/Nompil/fintrust-cloud-portfolio/blob/main/portfolio-and-capstone-plan.md" },
      { label: "Capstone report", href: "https://github.com/Nompil/fintrust-cloud-portfolio/blob/main/capstone-report.pdf" },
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
      "I bring a business-first approach, practical technical evidence, a first-place capstone achievement and the resilience to keep improving when the outcome is uncertain.",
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

  const fallback = staticAnswers.find((response) => response.match.test(question));
  if (!apiBaseUrl) {
    if (fallback) {
      renderAnswer(fallback);
      apiStatus.textContent = "Response based on the portfolio information shown.";
    } else {
      renderAnswer({
        title: "No matching portfolio evidence yet.",
        answer: ["Try asking about the cloud learnership, capstone, technical skills, certifications or business-analysis approach."],
        evidence: [],
      });
      apiStatus.textContent = "No exact match found. Try a suggested question.";
    }
    answerCard.setAttribute("aria-busy", "false");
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
