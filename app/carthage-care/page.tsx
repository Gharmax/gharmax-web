import Link from "next/link";

export default function CarthageCarePage() {
  return (
    <main className="carthage-page">
      <header className="site-header"><Link className="wordmark" href="/"><span className="wordmark-symbol">g.</span><span>GHARMAX</span></Link><Link className="back-link" href="/">← Gharmax home</Link></header>
      <section className="carthage-hero"><p className="eyebrow"><span className="eyebrow-dot" />A GHARMAX PROGRAM</p><div className="carthage-lockup"><span className="carthage-emblem">C<span>+</span></span><span className="carthage-name">CARTHAGE<br /><b>CARE</b></span></div><h1>Care beyond<br />borders.</h1><p>Cross-border clinic and emergency coordination, made easier for patients and care teams.</p><a className="button button-dark" href="mailto:info@gharmax.com?subject=Carthage%20Care">Talk to our team <span aria-hidden="true">↗</span></a><div className="carthage-footnote">A GHARMAX PRODUCT · TUNIS, TUNISIA</div></section>
    </main>
  );
}
