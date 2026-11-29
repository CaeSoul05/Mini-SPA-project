// Favorite-game data is shared by the home cards, library, and quiz.
const games = [
  {
    id: "helldivers2",
    title: "Helldivers 2",
    image: "helldivers2.jpg",
    genre: "Co-op shooter",
    description: "Team up to spread Managed Democracy and take on the enemies of Super Earth."
  },
  {
    id: "wutheringwaves",
    title: "Wuthering Waves",
    image: "wutheringwaves.jpg",
    genre: "Action RPG",
    description: "Explore an open world and build a team for fast, skill-based combat."
  },
  {
    id: "valheim",
    title: "Valheim",
    image: "valheim.jpg",
    genre: "Survival",
    description: "Explore the tenth realm, build a home, and battle Odin's mythical enemies."
  },
  {
    id: "bg3",
    title: "Baldur's Gate 3",
    image: "bg3.jpg",
    genre: "Role-playing",
    description: "Make story-shaping choices in a role-playing adventure set in Dungeons & Dragons."
  },
  {
    id: "bl3",
    title: "Borderlands 3",
    image: "bl3.jpg",
    genre: "Looter shooter",
    description: "Travel across the galaxy, take on the Calypso Twins, and hunt for loot."
  },
  {
    id: "terraria",
    title: "Terraria",
    image: "terraria.jpg",
    genre: "Sandbox adventure",
    description: "Explore, build, and fight your way through a world that changes with every game."
  }
];

const quizQuestions = [
  {
    id: "shooter",
    prompt: "Which game is a first-person looter shooter?",
    answer: "bl3",
    choices: [
      { value: "helldivers2", label: "Helldivers 2" },
      { value: "bl3", label: "Borderlands 3" },
      { value: "terraria", label: "Terraria" }
    ]
  },
  {
    id: "valheim-mythology",
    prompt: "Valheim is inspired by which mythology?",
    answer: "norse",
    choices: [
      { value: "greek", label: "Greek" },
      { value: "norse", label: "Norse" },
      { value: "egyptian", label: "Egyptian" }
    ]
  },
  {
    id: "wuthering-waves",
    prompt: "Which game features teams of three characters in fast combat?",
    answer: "wutheringwaves",
    choices: [
      { value: "wutheringwaves", label: "Wuthering Waves" },
      { value: "bg3", label: "Baldur's Gate 3" },
      { value: "valheim", label: "Valheim" }
    ]
  },
  {
    id: "bg3-universe",
    prompt: "Baldur's Gate 3 is set in which universe?",
    answer: "dnd",
    choices: [
      { value: "middle-earth", label: "Middle-earth" },
      { value: "dnd", label: "Dungeons & Dragons" },
      { value: "marvel", label: "Marvel" }
    ]
  },
  {
    id: "terraria-genre",
    prompt: "Terraria is best described as what kind of adventure?",
    answer: "sandbox",
    choices: [
      { value: "racing", label: "Racing" },
      { value: "sandbox", label: "Sandbox" },
      { value: "sports", label: "Sports" }
    ]
  },
  {
    id: "helldivers-enemies",
    prompt: "In Helldivers 2, players fight for which cause?",
    answer: "managed-democracy",
    choices: [
      { value: "managed-democracy", label: "Managed Democracy" },
      { value: "galactic-empire", label: "Galactic Empire" },
      { value: "free-trade", label: "Free Trade" }
    ]
  }
];

const app = document.querySelector("#app");
const validViews = ["home", "games", "quiz"];
let currentView = "home";

// Shared header component keeps navigation consistent as views change.
function renderHeader() {
  return `
    <header class="site-header border-bottom">
      <div class="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <a class="brand" href="#home" data-view="home">Caelan's Game Picks</a>
        <nav class="nav gap-2" aria-label="Main navigation">
          <a class="nav-link" href="#home" data-view="home">Home</a>
          <a class="nav-link" href="#games" data-view="games">Game library</a>
          <a class="nav-link" href="#quiz" data-view="quiz">Quick quiz</a>
        </nav>
      </div>
    </header>`;
}

// Reusable game-card component keeps every game preview in the same format.
function renderGameCard(game) {
  return `
    <article class="game-card card">
      <img src="${game.image}" alt="${game.title} artwork" loading="lazy">
      <div class="card-body">
        <span class="game-tag">${game.genre}</span>
        <h3 class="mt-2">${game.title}</h3>
        <p class="mb-0">${game.description}</p>
      </div>
    </article>`;
}

function renderHome() {
  const featuredGames = ["wutheringwaves", "bg3", "terraria"]
    .map((id) => games.find((game) => game.id === id));

  return `
    <main class="container py-4 py-lg-5">
      <section class="hero p-4 p-md-5 mb-5" aria-labelledby="welcome-title">
        <div class="hero-copy">
          <p class="text-accent text-uppercase fw-bold mb-2">A small collection of a large amount of hours</p>
          <h1 id="welcome-title">My favorite games right now</h1>
          <p class="lead">Six games, six different experiences.</p>
          <button class="btn btn-accent me-2" type="button" data-view="games">Explore the games</button>
          <button class="btn btn-outline-light mt-2 mt-sm-0" type="button" data-view="quiz">Take the quiz</button>
        </div>
      </section>
      <section aria-labelledby="featured-title">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
          <div>
            <p class="text-accent text-uppercase fw-bold mb-1">Player favorites</p>
            <h2 id="featured-title" class="mb-0">Featured games</h2>
          </div>
          <button class="btn btn-outline-light" type="button" data-view="games">See all six</button>
        </div>
        <div class="row g-4">${featuredGames.map(renderGameCard).join("")}</div>
      </section>
    </main>`;
}

function renderGameLibrary() {
  return `
    <main class="container py-4 py-lg-5">
      <p class="text-accent text-uppercase fw-bold mb-1">The collection</p>
      <h1 class="mb-2">Game library</h1>
      <p class="text-light-emphasis mb-4">A mix of co-op action, role-playing, survival, and sandbox adventures.</p>
      <section class="row g-4" aria-label="All favorite games">
        ${games.map((game) => `<div class="col-12 col-md-6 col-lg-4">${renderGameCard(game)}</div>`).join("")}
      </section>
    </main>`;
}

function renderQuiz() {
  const shuffledQuestions = [...quizQuestions];
  for (let index = shuffledQuestions.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledQuestions[index], shuffledQuestions[randomIndex]] =
      [shuffledQuestions[randomIndex], shuffledQuestions[index]];
  }
  const selectedQuestions = shuffledQuestions.slice(0, 2);

  return `
    <main class="container py-4 py-lg-5">
      <p class="text-accent text-uppercase fw-bold mb-1">Put your game knowledge to the test</p>
      <h1 class="mb-4">Quick game quiz</h1>
      <form class="quiz-panel" id="game-quiz">
        ${selectedQuestions.map((question) => `
          <fieldset class="mb-4" data-answer="${question.answer}">
            <legend class="h5">${question.prompt}</legend>
            ${question.choices.map((choice) => `
              <label class="quiz-choice">
                <input type="radio" name="${question.id}" value="${choice.value}">
                ${choice.label}
              </label>`).join("")}
          </fieldset>`).join("")}
        <button class="btn btn-accent" type="submit">Check answers</button>
        <button class="btn btn-outline-light ms-2" type="reset">Try again</button>
        <button class="btn btn-outline-light ms-2 mt-2 mt-sm-0" type="button" data-action="new-questions">New questions</button>
        <p class="quiz-result mt-3 mb-0" id="quiz-result" aria-live="polite"></p>
      </form>
    </main>`;
}

// The footer is a third reusable component shared by every SPA view.
function renderFooter() {
  return `
    <footer class="site-footer border-top mt-auto">
      <div class="container py-3 text-center text-light-emphasis">
        <small>Caelan's Game Picks · A mini single-page app</small>
      </div>
    </footer>`;
}

function renderView(view) {
  const views = {
    home: renderHome,
    games: renderGameLibrary,
    quiz: renderQuiz
  };
  return views[view]();
}

function updateActiveNavigation() {
  document.querySelectorAll("[data-view]").forEach((link) => {
    if (link.matches(".nav-link")) {
      const active = link.dataset.view === currentView;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  });
}

function renderApp(view) {
  currentView = validViews.includes(view) ? view : "home";
  app.innerHTML = `${renderHeader()}${renderView(currentView)}${renderFooter()}`;
  updateActiveNavigation();
  window.scrollTo(0, 0);
}

// Delegated clicks switch component views without navigating or reloading.
app.addEventListener("click", (event) => {
  const refreshQuiz = event.target.closest("[data-action='new-questions']");
  if (refreshQuiz) {
    renderApp("quiz");
    return;
  }

  const trigger = event.target.closest("[data-view]");
  if (!trigger) return;
  event.preventDefault();
  const view = trigger.dataset.view;
  if (!validViews.includes(view)) return;
  window.history.pushState({ view }, "", `#${view}`);
  renderApp(view);
});

// Browser back/forward changes the rendered view using its URL fragment.
window.addEventListener("popstate", () => {
  renderApp(window.location.hash.slice(1) || "home");
});

// The quiz is attached after each view render and only updates its own component.
app.addEventListener("submit", (event) => {
  if (event.target.id !== "game-quiz") return;
  event.preventDefault();
  const questions = [...event.target.querySelectorAll("fieldset[data-answer]")];
  let score = 0;

  questions.forEach((question) => {
    const correctAnswer = question.dataset.answer;
    const choices = [...question.querySelectorAll('input[type="radio"]')];
    const selected = choices.find((choice) => choice.checked);
    if (selected && selected.value === correctAnswer) score++;
    choices.forEach((choice) => {
      const label = choice.closest(".quiz-choice");
      label.classList.toggle("correct", choice.value === correctAnswer);
      label.classList.toggle("incorrect", choice.checked && choice.value !== correctAnswer);
    });
  });

  document.querySelector("#quiz-result").textContent =
    `You got ${score} out of ${questions.length} correct.`;
});

app.addEventListener("reset", (event) => {
  if (event.target.id !== "game-quiz") return;
  const quiz = event.target;
  window.setTimeout(() => {
    if (!quiz.isConnected) return;
    quiz.querySelectorAll(".quiz-choice").forEach((label) => {
      label.classList.remove("correct", "incorrect");
    });
    quiz.querySelector("#quiz-result").textContent = "";
  }, 0);
});

renderApp(window.location.hash.slice(1) || "home");
