import { AppButton, ArrowIcon, Logo } from "./ui";

export default function Landing({ go }) {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero__copy">
            <p className="eyebrow">thinking is better together</p>
            <h1>
              brainstorm
              <br />
              like it&apos;s a
              <br />
              group chat.
            </h1>
            <p className="hero__lede">
              A shared space for the half-baked, the wildly ambitious, and the
              surprisingly brilliant.
            </p>
            <div className="button-row">
              <AppButton onClick={() => go("create")}>
                start brainstorming <ArrowIcon />
              </AppButton>
              <AppButton variant="secondary" onClick={() => go("join")}>
                join with a code
              </AppButton>
            </div>
          </div>
          <div
            className="hero__visual"
            aria-label="A colorful example brainstorming board"
          >
            <div className="mock-window">
              <div className="mock-window__bar">
                <span />
                <span />
                <span />
                <b>fresh ideas</b>
              </div>
              <div className="mock-columns">
                <div className="mock-column note-lime">
                  <small>big swings</small>
                  <strong>what if it felt effortless?</strong>
                  <i />
                  <i />
                </div>
                <div className="mock-column note-pink">
                  <small>tiny sparks</small>
                  <strong>make the first step fun.</strong>
                  <i />
                  <i />
                </div>
                <div className="mock-column note-blue">
                  <small>worth trying</small>
                  <strong>invite the quiet voices in.</strong>
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sticky-section">
          <p className="eyebrow">the good stuff, in one place</p>
          <h2>everything&apos;s a sticky wall of ideas, minus the mess.</h2>
          <div className="feature-grid">
            <article className="feature-card note-lime">
              <span>01</span>
              <h3>big ideas need room</h3>
              <p>
                Start a board in seconds and let the conversation grow
                naturally.
              </p>
            </article>
            <article className="feature-card note-blue">
              <span>02</span>
              <h3>everyone gets a say</h3>
              <p>
                Invite your people with one code. No complicated setup required.
              </p>
            </article>
            <article className="feature-card note-pink">
              <span>03</span>
              <h3>make it make sense</h3>
              <p>
                Vote on the ideas you like and watch the best ones rise to the
                top.
              </p>
            </article>
          </div>
        </section>

        <section className="how-section" id="how">
          <p className="eyebrow eyebrow--light">three steps. zero friction.</p>
          <h2>how it works</h2>
          <div className="steps">
            <article>
              <b>01</b>
              <h3>make a board</h3>
              <p>Name the thing you&apos;re thinking about.</p>
            </article>
            <article>
              <b>02</b>
              <h3>share the code</h3>
              <p>Send one simple invite to your people.</p>
            </article>
            <article>
              <b>03</b>
              <h3>stick, sort, solve</h3>
              <p>Add ideas, spot themes, and choose what&apos;s next.</p>
            </article>
          </div>
        </section>

        <section className="rooms-section" id="rooms">
          <p className="eyebrow">a room for every kind of thinking</p>
          <h2>made for rooms full of ideas</h2>
          <div className="room-grid">
            <article>
              <span className="room-card__shape room-card__shape--one" />
              <div>
                <h3>every student gets a voice</h3>
                <p>Collect thoughts before the loudest answer wins.</p>
              </div>
            </article>
            <article>
              <span className="room-card__shape room-card__shape--two" />
              <div>
                <h3>meetings that end with a plan</h3>
                <p>Turn discussion into a shared next step.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="final-cta">
          <div>
            <p className="eyebrow">less blank page. more momentum.</p>
            <h2>your next brainstorm starts here.</h2>
          </div>
          <AppButton variant="dark" onClick={() => go("create")}>
            make a board <ArrowIcon />
          </AppButton>
        </section>
      </main>
      <footer>
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
        <p>Made for messy minds and good ideas.</p>
      </footer>
    </>
  );
}