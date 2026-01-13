const { useState } = React;

// Data profil utama
const PROFILE = {
  name: "Raditya Rakha Irianto",
  major: "Teknologi Rekayasa Komputer",
  batch: "61",
  university: "IPB University",
  nim: "J0404241113",
  email: "radityarakha@apps.ipb.ac.id",
};

// Ganti link CV & WhatsApp di sini nanti
const LINKS = {
  cv: "https://drive.google.com/file/d/1QflUeFg6vuPDrYPpfspfdaElkMaaHVEA/view?usp=sharing", // TODO: ganti dengan link GDrive CV kamu
  whatsapp: "https://wa.me/6281387421753", // TODO: ganti dengan link wa.me kamu
};

// ====== Landing Page (sebelum masuk portofolio) ======
function LandingPage({ onEnter }) {
  return (
    <div className="shell-main fade-in">
      <div>
        <div className="kicker">
          <span className="kicker-dot" />
          <span>Selamat datang</span>
        </div>
        <h1 className="title">
          Halo, saya <span className="highlight">{PROFILE.name}</span>
        </h1>
        <p className="subtitle">
          Sebagai mahasiswa {PROFILE.major} angkatan {PROFILE.batch} di{" "}
          {PROFILE.university}, saya tertarik dengan dunia teknologi, jaringan,
          dan pengembangan sistem. Website ini akan menjadi ruang kecil untuk
          mengenalkan diri dan perjalanan saya.
        </p>

        <div className="badges">
          <span className="badge">Mahasiswa {PROFILE.major}</span>
          <span className="badge">{PROFILE.university}</span>
          <span className="badge">Angkatan {PROFILE.batch}</span>
        </div>

        <div className="actions">
          <button className="btn btn-primary" onClick={onEnter}>
            Masuk ke Portofolio
          </button>
          <span className="link-muted">
            Lihat profil lengkap, kontak, dan CV saya.
          </span>
        </div>
      </div>

      <div className="side-card">
        <div className="side-label">Ringkasan singkat</div>
        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Nama</div>
            <div className="info-value">{PROFILE.name}</div>
          </div>
          <div className="info-item">
            <div className="info-label">NIM</div>
            <div className="info-value">{PROFILE.nim}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Jurusan</div>
            <div className="info-value">{PROFILE.major}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Angkatan</div>
            <div className="info-value">{PROFILE.batch}</div>
          </div>
        </div>
        <div className="email-box">
          <strong>Email kampus</strong>
          <br />
          {PROFILE.email}
        </div>
      </div>
    </div>
  );
}

// ====== Halaman Portofolio Utama ======
function PortfolioPage({ onBack }) {
  return (
    <div className="shell-main fade-in">
      <div>
        <div className="kicker">
          <span className="kicker-dot" />
          <span>Profil Saya</span>
        </div>
        <h1 className="title">
          <span className="highlight">{PROFILE.name}</span>
        </h1>
        <p className="subtitle">
          Saya adalah mahasiswa {PROFILE.major} angkatan {PROFILE.batch} di{" "}
          {PROFILE.university}. Tertarik pada dunia IT, mulai dari pemrograman,
          jaringan komputer, hingga pengembangan sistem yang bermanfaat dan
          solutif.
        </p>

        <div className="badges">
          <span className="badge">NIM: {PROFILE.nim}</span>
          <span className="badge">IPB University</span>
          <span className="badge">Teknologi Rekayasa Komputer</span>
        </div>

        <div className="actions">
          <a
            className="btn btn-primary"
            href={LINKS.cv}
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat CV Saya
          </a>

          <a
            className="btn btn-ghost"
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via WhatsApp
          </a>
        </div>

        <p className="link-muted" style={{ marginTop: "0.8rem" }}>
          *Silakan ganti link CV & WhatsApp di file <code>app.js</code> pada
          objek <code>LINKS</code>.
        </p>

        <button
          className="btn btn-ghost"
          style={{ marginTop: "1.2rem" }}
          onClick={onBack}
        >
          &larr; Kembali ke Halaman Awal
        </button>
      </div>

      <div className="side-card">
        <div className="side-label">Data akademik</div>
        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Nama</div>
            <div className="info-value">{PROFILE.name}</div>
          </div>
          <div className="info-item">
            <div className="info-label">NIM</div>
            <div className="info-value">{PROFILE.nim}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Jurusan</div>
            <div className="info-value">{PROFILE.major}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Universitas</div>
            <div className="info-value">{PROFILE.university}</div>
          </div>
        </div>

        <div className="email-box">
          <strong>Email kampus</strong>
          <br />
          {PROFILE.email}
        </div>
      </div>
    </div>
  );
}

// ====== App Utama ======
function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={`app ${theme}`}>
      <div className="shell">
        <div className="shell-header">
          <div className="step-indicator">
            <span className="step-dot" />
            <span>{showPortfolio ? "Langkah 2 • Profil" : "Langkah 1 • Intro"}</span>
          </div>
          <div className="theme-toggle">
            <button className="toggle-btn" onClick={toggleTheme}>
              <span className="toggle-thumb" />
              <span>{theme === "dark" ? "Mode Gelap" : "Mode Terang"}</span>
            </button>
          </div>
        </div>

        {showPortfolio ? (
          <PortfolioPage onBack={() => setShowPortfolio(false)} />
        ) : (
          <LandingPage onEnter={() => setShowPortfolio(true)} />
        )}
      </div>
    </div>
  );
}

// Render ke DOM
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
