# Caelan's Game Picks SPA

A mini single-page app based on my favorite video games. It uses Bootstrap for its responsive layout and vanilla JavaScript to render the Home, Game Library, and Quick Quiz views without reloading.

A previous error concerning file names being inconsistent has been fixed.

## Components and state

- The shared header, game cards, and footer are reusable rendering components.
- The game list is stored in one JavaScript data array and reused by the featured cards and full library.
- Navigation state is reflected in the URL fragment (`#home`, `#games`, or `#quiz`), and browser back/forward restores the matching view.
- The quiz randomly selects two distinct questions from a six-question pool each time it opens. Use **New questions** to refresh the quiz without leaving the view. Submission displays the score and answer feedback; reset clears that feedback.

## Run

Open `SPAindex.html` in a browser. The Bootstrap stylesheet loads from its CDN; the game artwork is included alongside the HTML, CSS, and JavaScript files.
Alternatively, for included mobile compatibility, open this link to the live page hosted via github pages: https://caesoul05.github.io/Mini-SPA-project/ 
