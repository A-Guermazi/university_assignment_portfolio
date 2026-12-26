/**
 * Script principal - Site Web Personnel (IIT)
 * Gère : navigation active, bouton retour en haut, filtres, formulaire de contact et quizz.
 */

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNav();
  initBackToTop();
  initProjectFilters();
  initContactForm();
  initQuiz();
});

/**
 * Met en évidence le lien correspondant à la page courante dans la barre de navigation.
 */
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}

/**
 * Affiche et gère le bouton "Retour en haut".
 */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 260 ? "inline-flex" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/**
 * Filtrage interactif des TP et projets sur matieres.html.
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectItems = document.querySelectorAll("[data-category]");
  if (!filterButtons.length || !projectItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("btn-minimal-light", "active"));
      filterButtons.forEach((b) => b.classList.add("btn-minimal"));
      btn.classList.remove("btn-minimal");
      btn.classList.add("btn-minimal-light", "active");

      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        item.classList.toggle("d-none", !visible);
      });
    });
  });
}

/**
 * Validation et soumission du formulaire de contact sur contact.html.
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("contactFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("contactNom").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const sujet = document.getElementById("contactSujet").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!nom || !email || !sujet || !message) {
      feedback.innerHTML = `
        <div class="alert alert-danger" role="alert">
          <i class="bi bi-exclamation-triangle-fill me-2"></i>
          Veuillez remplir tous les champs obligatoires avant d'envoyer votre message.
        </div>`;
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.innerHTML = `
        <div class="alert alert-warning" role="alert">
          <i class="bi bi-envelope-exclamation me-2"></i>
          Veuillez saisir une adresse e-mail valide.
        </div>`;
      return;
    }

    const mailtoHref =
      `mailto:guermaziadem65@gmail.com?subject=${encodeURIComponent(sujet)}` +
      `&body=${encodeURIComponent(`De : ${nom} (${email})\n\n${message}`)}`;

    feedback.innerHTML = `
      <div class="alert alert-success" role="alert">
        <h5 class="alert-heading"><i class="bi bi-check-circle-fill me-2"></i>Message prêt à être envoyé !</h5>
        <p class="mb-2">Merci <strong>${escapeHtml(nom)}</strong>, votre message concernant « <em>${escapeHtml(sujet)}</em> » a bien été validé.</p>
        <a href="${mailtoHref}" class="btn btn-sm btn-success">
          <i class="bi bi-send me-1"></i>Ouvrir dans votre messagerie
        </a>
      </div>`;

    form.reset();
  });
}

/**
 * Moteur du Quizz (12 questions sur le Développement Web & l'Informatique) sur quizz.html.
 */
function initQuiz() {
  const quizForm = document.getElementById("quizForm");
  const resultContainer = document.getElementById("quizResult");
  const resetBtn = document.getElementById("resetQuizBtn");
  if (!quizForm || !resultContainer) return;

  const answers = {
    q1: { correct: "b", label: "HyperText Markup Language", info: "HTML signifie HyperText Markup Language." },
    q2: { correct: "c", label: "<nav>", info: "La balise sémantique <nav> définit une zone de liens de navigation." },
    q3: { correct: "a", label: "Cascading Style Sheets", info: "CSS signifie Cascading Style Sheets (feuilles de style en cascade)." },
    q4: { correct: "b", label: "<link rel=\"stylesheet\" href=\"style.css\">", info: "La balise <link> dans <head> permet de lier une feuille de style externe." },
    q5: { correct: "c", label: "color", info: "La propriété CSS 'color' définit la couleur du texte." },
    q6: { correct: "a", label: "document.getElementById()", info: "document.getElementById() sélectionne un élément HTML par son attribut id." },
    q7: { correct: "d", label: "let", info: "En JavaScript moderne (ES6), 'let' déclare une variable réassignable à portée de bloc." },
    q8: { correct: "b", label: "12 colonnes", info: "Le système de grille Bootstrap divise chaque ligne (.row) en 12 colonnes." },
    q9: { correct: "a", label: "SQL", info: "SQL (Structured Query Language) est le langage standard pour interroger les SGBD relationnels." },
    q10: { correct: "c", label: "git commit", info: "La commande 'git commit' enregistre les modifications indexées dans l'historique local." },
    q11: { correct: "b", label: "alt", info: "L'attribut 'alt' fournit un texte alternatif indispensable pour l'accessibilité des images." },
    q12: { correct: "d", label: "<footer>", info: "La balise <footer> représente le pied de page d'un document ou d'une section." }
  };

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const totalQuestions = Object.keys(answers).length;
    let score = 0;
    let unanswered = 0;
    const correctionsList = [];

    Object.entries(answers).forEach(([qName, data], index) => {
      const card = document.getElementById(`card-${qName}`);
      const selected = quizForm.querySelector(`input[name="${qName}"]:checked`);

      card.classList.remove("is-correct", "is-wrong");

      if (!selected) {
        unanswered++;
        card.classList.add("is-wrong");
        correctionsList.push(
          `<li class="list-group-item list-group-item-danger">
            <strong>Question ${index + 1} :</strong> Non répondue — Réponse correcte : <strong>${escapeHtml(data.label)}</strong> (${escapeHtml(data.info)})
          </li>`
        );
      } else if (selected.value === data.correct) {
        score++;
        card.classList.add("is-correct");
        correctionsList.push(
          `<li class="list-group-item list-group-item-success">
            <strong>Question ${index + 1} :</strong> Bonne réponse ! <strong>${escapeHtml(data.label)}</strong> — ${escapeHtml(data.info)}
          </li>`
        );
      } else {
        card.classList.add("is-wrong");
        correctionsList.push(
          `<li class="list-group-item list-group-item-danger">
            <strong>Question ${index + 1} :</strong> Incorrect — Réponse correcte : <strong>${escapeHtml(data.label)}</strong> (${escapeHtml(data.info)})
          </li>`
        );
      }
    });

    const percentage = Math.round((score / totalQuestions) * 100);
    let badgeClass = "bg-danger";
    let appreciation = "Continuez à pratiquer, vous allez progresser rapidement !";

    if (percentage >= 80) {
      badgeClass = "bg-success";
      appreciation = "Excellent travail ! Vous maîtrisez très bien les bases du développement web.";
    } else if (percentage >= 50) {
      badgeClass = "bg-primary";
      appreciation = "Bon résultat ! Quelques révisions et ce sera parfait.";
    }

    resultContainer.innerHTML = `
      <div class="card custom-card p-4 mt-4">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
          <div>
            <h3 class="h4 mb-1">Résultat du Quizz</h3>
            <p class="text-muted mb-0">${appreciation}</p>
            ${unanswered > 0 ? `<small class="text-danger">Attention : ${unanswered} question(s) n'ont pas reçu de réponse.</small>` : ""}
          </div>
          <span class="badge ${badgeClass} fs-4 px-4 py-2">${score} / ${totalQuestions} (${percentage}%)</span>
        </div>
        <h4 class="h5 mt-3 mb-2">Liste des réponses correctes :</h4>
        <ol class="list-group list-group-numbered">
          ${correctionsList.join("")}
        </ol>
      </div>
    `;

    resultContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      quizForm.reset();
      resultContainer.innerHTML = "";
      document.querySelectorAll(".quiz-question-card").forEach((card) => {
        card.classList.remove("is-correct", "is-wrong");
      });
    });
  }
}

/**
 * Échappe les caractères HTML spéciaux pour éviter les injections XSS.
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
