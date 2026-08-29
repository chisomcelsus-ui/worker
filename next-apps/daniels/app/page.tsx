"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";

const defaultOwnerPhoto =
  "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=85";

export default function Home() {
  const [ownerPhoto, setOwnerPhoto] = useState(defaultOwnerPhoto);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const ownerPhotoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedPhoto = window.localStorage.getItem("ownerPhoto");
    const savedTheme = window.localStorage.getItem("theme");

    if (savedPhoto) {
      setOwnerPhoto(savedPhoto);
    }

    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  function handleOwnerPhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const nextPhoto = reader.result?.toString();

      if (nextPhoto) {
        setOwnerPhoto(nextPhoto);
        window.localStorage.setItem("ownerPhoto", nextPhoto);
      }
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="announcement">OPEN FRIDAY TO SUNDAY &middot; 10AM - 4PM <span aria-hidden="true">↓</span></div>
      <header className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Peter Hillings Farm home">PETER HILLINGS <em>FARM</em></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#story">Our story</a><a href="#shop">The shop</a><a href="#visit">Visit us</a>
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light")}
            aria-pressed={theme === "dark"}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            {theme === "light" ? "Dark" : "White"}
          </button>
          <a className="nav-cta" href="#shop">Shop the harvest <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">A family farm in the Surrey Hills</p>
            <h1>Good things<br /><i>grow</i> here.</h1>
            <p className="hero-intro">Seasonal flowers, orchard fruit and a little bit of countryside magic. Grown slowly, shared generously.</p>
            <a className="button button-light" href="#story">Discover the farm <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note">EST. 1987 <span aria-hidden="true">*</span> ALBURY, SURREY</div>
        </section>

        <section className="marquee" aria-label="Farm values"><span>GROWN WITH PATIENCE</span><b aria-hidden="true">*</b><span>MADE TO BE SHARED</span><b aria-hidden="true">*</b><span>ROOTED IN PLACE</span></section>

        <section className="story section-grid" id="story">
          <div className="section-label">01 / The farm</div>
          <div className="story-copy"><p className="eyebrow">From our field to your table</p><h2>A patch of earth,<br /><i>full of life.</i></h2><p>Peter Hillings Farm is a small, working family farm nestled in the folds of the Surrey Hills. We grow with the seasons, care for the soil and let nature set the pace.</p><a className="text-link" href="#owner">Meet the owner <span aria-hidden="true">↗</span></a></div>
          <div className="owner-card" id="owner">
            <div className="owner-photo-wrap">
              <img className="owner-photo" src={ownerPhoto} alt="Owner of Peter Hillings Farm" />
            </div>
            <div className="owner-details">
              <p className="eyebrow">Farm owner</p>
              <h3>Peter Hillings</h3>
              <p>Keeper of the fields, weekend shop host and the first pair of boots through the gate each morning.</p>
              <input
                ref={ownerPhotoInputRef}
                className="owner-photo-input"
                type="file"
                accept="image/*"
                onChange={handleOwnerPhotoChange}
                aria-label="Change owner photo"
              />
              <button className="button button-dark owner-photo-button" type="button" onClick={() => ownerPhotoInputRef.current?.click()}>
                Change photo <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="harvest" id="shop">
          <div className="section-heading"><div><p className="eyebrow">What's growing now</p><h2>The seasonal<br /><i>edit.</i></h2></div><a className="button button-dark" href="#visit">Explore the shop <span aria-hidden="true">↗</span></a></div>
          <div className="product-grid"><article><div className="product-image flowers" /><p>01 - Flowers</p><h3>Field-grown bunches</h3><span>From £18</span></article><article><div className="product-image honey" /><p>02 - Pantry</p><h3>Hedgerow honey</h3><span>From £9</span></article><article><div className="product-image orchard" /><p>03 - Orchard</p><h3>Apple harvest</h3><span>From £4</span></article><article><div className="product-image cocoa" /><p>04 - Pantry</p><h3>Farmhouse cocoa</h3><span>From £7</span></article><article><div className="product-image banana" /><p>05 - Plantation</p><h3>Banana plantation plant</h3><span>From £3</span></article></div>
        </section>

        <section className="visit section-grid" id="visit"><div className="section-label">02 / Come by</div><div className="visit-copy"><p className="eyebrow">The farm shop</p><h2>Take the<br /><i>long way</i> home.</h2><p>Come for the flowers, stay for a coffee. Our little shop is open at the weekend with fresh produce, local makers and a warm welcome.</p><a className="button button-dark" href="mailto:hello@peterhillingsfarm.co.uk">Plan your visit <span aria-hidden="true">↗</span></a></div><div className="visit-card"><p>Peter Hillings Farm<br />Shere Road<br />Albury, GU5 9BW</p><p>Friday - Sunday<br />10am - 4pm</p><a href="https://maps.google.com/?q=Albury+Surrey" target="_blank" rel="noreferrer">Get directions ↗</a></div></section>
      </main>
      <footer><a className="wordmark" href="#top">PETER HILLINGS <em>FARM</em></a><p>Grown in the Surrey Hills.<br />Shared from the heart.</p><div><a href="mailto:hello@peterhillingsfarm.co.uk">Email</a><a href="#top">Instagram</a></div></footer>
    </div>
  );
}
