
function showPage(page) {
  const content = document.getElementById("content");

  const pages = {
    home: `
      <h2>WELCOME TO FRAGMENT</h2>
      <p>Creating worlds. Building experiences.</p>
      <p>Discover everything happening at Fragment Games.</p>
    `,

    games: `
      <h2>OUR GAMES</h2>
      <article class="game">
        <p>FRAGMENT ORIGINAL • COMING SOON</p>
        <h3>SHATTERED MIND</h3>
        <p>IN A SHATTERED WORLD</p>
        <p>Explore Apokylips through Raven's journey.</p>
      </article>
    `,

    updates: `
      <h2>LATEST UPDATES</h2>
      <article class="game">
        <p>STUDIO ANNOUNCEMENT</p>
        <h3>FRAGMENT GAMES</h3>
        <p>Our official mobile app is in development.</p>
      </article>
    `,

    community: `
      <h2>COMMUNITY</h2>
      <p>Welcome to the Fragment Games community.</p>
      <p>More community features are coming soon.</p>
    `,

    profile: `
      <h2>PLAYER PROFILE</h2>
      <p>Profile features are coming soon.</p>
    `
  };

  content.innerHTML = pages[page] || pages.home;
  window.scrollTo(0, 0);
}
