"use client";

function download(url) {
  const a = document.createElement("a");
  a.href = url;
  a.download = url.split("/").pop();
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function toggleTheme() {
  const html = document.documentElement;
  const isLight = html.classList.toggle("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
}

if (typeof window !== "undefined") {
  const saved = localStorage.getItem("theme");
  if (saved === "light") document.documentElement.classList.add("light");
}

export default function Page() {
  return (
    <main className="container">
      <div className="header">
        <span className="brand-chip">A.S Computer-Tech</span>
        <strong>Brand Kit</strong>
        <button className="btn theme-toggle" onClick={toggleTheme} title="Toggle theme">
          Theme
        </button>
      </div>

      <div className="grid">
        <section className="card">
          <div className="h-row" style={{marginBottom: 12}}>
            <h3 style={{margin: 0}}>Primary Mark</h3>
            <span className="kbd">SVG</span>
            <span className="kbd">Responsive</span>
          </div>
          <div className="preview">
            <img src="/logo-primary.svg" alt="A.S Computer-Tech Logo" width={360} height={360} />
          </div>
          <div className="h-row" style={{marginTop: 14}}>
            <button className="btn primary" onClick={() => download('/logo-primary.svg')}>Download SVG</button>
            <button className="btn" onClick={() => download('/logo-mark.svg')}>Download Mark</button>
            <button className="btn" onClick={() => download('/logo-wordmark.svg')}>Download Wordmark</button>
          </div>
        </section>

        <section className="card">
          <div className="h-row" style={{marginBottom: 12}}>
            <h3 style={{margin: 0}}>Brand Variants</h3>
          </div>
          <div className="variants">
            <div className="variant"><img src="/logo-primary.svg" alt="Primary" width={160} height={160} /></div>
            <div className="variant" style={{background: "#ffffff"}}><img src="/logo-dark.svg" alt="Dark on Light" width={160} height={160} /></div>
            <div className="variant" style={{background: "#111827"}}><img src="/logo-light.svg" alt="Light on Dark" width={160} height={160} /></div>
          </div>
          <div className="h-row" style={{marginTop: 14}}>
            <button className="btn" onClick={() => download('/logo-dark.svg')}>Dark on Light SVG</button>
            <button className="btn" onClick={() => download('/logo-light.svg')}>Light on Dark SVG</button>
          </div>
        </section>
      </div>

      <p className="footer">(c) {new Date().getFullYear()} A.S Computer-Tech - Crafted for clarity and professionalism.</p>
    </main>
  );
}
