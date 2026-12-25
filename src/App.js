import { useEffect } from "react";

// The quizzes are in the Gem AI portal now. This address only sends old links
// and bookmarks there.
const PORTAL_URL = "https://gemai.gemkidsacademy.com.au/";

export default function App() {
  // Links to the free quiz open its new page straight away.
  const isGuest = window.location.pathname.replace(/\/+$/, "") === "/guest";
  useEffect(() => {
    if (isGuest) window.location.replace(`${PORTAL_URL}guest`);
  }, [isGuest]);

  return (
    <main className="moved">
      <h1>The quiz has moved</h1>
      <p>
        Students now take their weekly quiz in the Gem AI portal. Log in with
        the parent email address the centre has for you.
      </p>
      <a className="main-link" href={PORTAL_URL}>Go to the Gem AI portal</a>
      <p>
        New here? <a href={`${PORTAL_URL}guest`}>Try a free quiz</a>
      </p>
      <p>
        Centre staff: <a href={`${PORTAL_URL}admin`}>open the admin portal</a>
      </p>
    </main>
  );
}
