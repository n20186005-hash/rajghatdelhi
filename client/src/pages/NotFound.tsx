// Design: 德里晨光 / Indian Modernism editorial field guide. 404 keeps the paper-and-ochre archive language.
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="policy-page">
      <header className="topbar">
        <Link href="/"><span className="back-link"><ArrowLeft size={16}/> Raj Ghat / Field Guide</span></Link>
      </header>
      <main className="policy-main">
        <p className="eyebrow">Independent visitor information</p>
        <h1>404 — Page not found</h1>
        <p className="policy-hi">पृष्ठ नहीं मिला</p>
        <div className="policy-content">
          <p>This page does not exist or has been moved. The Raj Ghat field guide is a single-page guide — return to the main page to continue.</p>
        </div>
        <Link href="/" className="button-primary">Back to the guide <ArrowLeft size={16}/></Link>
      </main>
      <footer>
        <div className="footer-brand">
          <strong>RAJ GHAT / FIELD GUIDE</strong>
          <p>An independent nonprofit visitor-information project. Not affiliated with any government or official organisation.</p>
        </div>
        <span>© 2026 Raj Ghat Field Guide</span>
      </footer>
    </div>
  );
}
