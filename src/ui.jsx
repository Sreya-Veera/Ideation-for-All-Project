export function AppButton({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button className={`button button--${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h13M14 7l5 5-5 5" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Logo({ onClick }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Go home">
      <span className="logo__mark">i</span>
      <span>Ideation for All</span>
    </button>
  );
}

export function Header({ view, go }) {
  return (
    <header className="site-header">
      <Logo onClick={() => go("landing")} />
      <nav aria-label="Main navigation">
        {view === "landing" && (
          <>
            <button
              onClick={() =>
                document
                  .querySelector("#how")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              how it works
            </button>
            <button
              onClick={() =>
                document
                  .querySelector("#rooms")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              made for
            </button>
          </>
        )}
        {view !== "board" && (
          <button className="nav-pill" onClick={() => go("create")}>
            get started
          </button>
        )}
      </nav>
    </header>
  );
}