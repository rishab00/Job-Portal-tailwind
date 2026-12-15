import { useState } from "react";
import Card from "../Components/Card";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="jobs-page">
      <header className="site-header">
        <div className="brand" aria-label="Careerly">
          <span className="brand__mark" aria-hidden="true">✦</span>
          <span>careerly</span>
        </div>
        <span className="site-header__note">A better next step starts here</span>
      </header>

      <section className="jobs-hero">
        <div className="jobs-hero__content">
          <span className="eyebrow"><span /> OPPORTUNITY, WITH A NEW PERSPECTIVE</span>
          <h1>Find work that<br /><em>moves you forward.</em></h1>
          <p>Explore thoughtful opportunities from teams building what comes next.</p>
          <label className="job-search">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
            <input
              type="search"
              placeholder="Search roles, skills, or companies"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search roles, skills, or companies"
            />
            <span className="job-search__hint">⌘ K</span>
          </label>
        </div>
        <div className="jobs-hero__art" aria-hidden="true">
          <div className="art-orbit art-orbit--outer" />
          <div className="art-orbit art-orbit--inner" />
          <div className="art-spark art-spark--one">✳</div>
          <div className="art-spark art-spark--two">✦</div>
          <div className="art-note"><span>YOUR NEXT CHAPTER</span><strong>Starts with a<br />single search.</strong><i>↗</i></div>
          <div className="art-dot art-dot--one" />
          <div className="art-dot art-dot--two" />
        </div>
      </section>

      <section className="job-listings" aria-labelledby="listing-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">CURATED FOR YOUR NEXT MOVE</span>
            <h2 id="listing-title">Open opportunities</h2>
          </div>
          <span className="listing-count">10 roles to explore <b>↗</b></span>
        </div>
        <Card searchTerm={searchTerm} />
      </section>

      <footer className="site-footer"><span>careerly</span><span>Make your next move a good one.</span></footer>
    </main>
  );
}

export default HomePage;
