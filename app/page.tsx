 "use client";

import { useState } from "react";

// ✨ EDIT YOUR BRIDAL SHOWER DETAILS HERE
const invitation = {
  bride: "Ishma",
  eventTitle: "Bridal Shower",
  theme: "Love, Laughter & happily ever after",
  dressCode: "Desi Barbie Chic",
  date: "Wednesday, 16 December",
  time: "AT 10:00 AM",
  venue: "At our bride-to-be's home",
   

};

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [name, setName] = useState("");
  const [showCard, setShowCard] = useState(false);

  function createInvitation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim()) setShowCard(true);
  }

  return (
    <main className="page-shell">
      {!showCard ? (
        <section className="welcome" aria-label="Invitation envelope">
          <p className="eyebrow">A LITTLE SURPRISE FOR YOU</p>
          <h1>Something lovely<br /><em>is waiting inside...</em></h1>
          <p className="intro">You have been invited to a special celebration.</p>

          <button
            className={`envelope ${opened ? "is-open" : ""}`}
            onClick={() => setOpened(true)}
            aria-label="Open your invitation"
          >
            <span className="envelope-back" />
            <span className="letter-peek">
              <span className="letter-heart">♡</span>
              <span className="letter-small">YOU’RE INVITED</span>
            </span>
            <span className="envelope-front" />
            <span className="envelope-flap" />
            <span className="wax-seal">F</span>
          </button>

          {!opened ? (
            <p className="hint">Tap the envelope to open your letter</p>
          ) : (
            <form className="name-form" onSubmit={createInvitation}>
              <span className="form-kicker">A NOTE JUST FOR YOU</span>
              <h2>Before you enter...</h2>
              <label htmlFor="guest-name">What should we call you?</label>
              <input
                id="guest-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                autoFocus
                maxLength={40}
                required
              />
              <button className="primary-button" type="submit">Open my invitation <span>→</span></button>
            </form>
          )}
        </section>
      ) : (
        <section className="invitation-stage">
          <div className="top-note">
            <span>MADE WITH LOVE</span>
            <span>✧</span>
            <span>JUST FOR {name.trim().toUpperCase()}</span>
          </div>
          <article className="invitation-card">
            <div className="card-inner">
              <div className="top-flourish" aria-hidden="true">❀　୨୧　❀</div>
              <p className="join-line">PLEASE JOIN US FOR A</p>
              <h1>{invitation.eventTitle}</h1>
              <p className="honoring">honoring our gorgeous bride-to-be</p>
              <h2>{invitation.bride}</h2>
              <div className="personal-line">Dear {name.trim()},</div>
              <p className="welcome-line">we would love to celebrate this<br />beautiful new chapter with you.</p>
              <div className="details">
                <p className="detail-label">THEME</p>
                <p className="script-detail">{invitation.theme}</p>
                <p className="detail-label">DRESS CODE</p>
                <p>{invitation.dressCode}</p>
              </div>
              <div className="event-date">{invitation.date}<br />{invitation.time}</div>
              <div className="event-venue">{invitation.venue}</div>
              
             
              <div className="bottom-flourish" aria-hidden="true">❀　♡　❀</div>
            </div>
          </article>
          <button className="again-button" onClick={() => { setShowCard(false); setOpened(false); setName(""); }}>
            ← Back to the envelope
          </button>
          <p className="print-hint">You can save your invitation using your browser’s print option.</p>
        </section>
      )}
      <footer> A DAY TO CELEBRATE LOVE <span>♡</span> </footer>
    </main>
  );
}
