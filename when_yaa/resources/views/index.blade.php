<!DOCTYPE html>
<html lang="id">

<head>
  <meta charset="utf-8">
  <meta content="width=device-width, initial-scale=1.0" name="viewport">
  <title>Portfolio - Raditya Rakha Irianto</title>
  <meta name="description" content="Portfolio dan profil singkat Raditya Rakha Irianto, mahasiswa Teknologi Rekayasa Komputer IPB University.">
  <meta name="keywords" content="Raditya Rakha Irianto, portfolio, IPB, Teknologi Rekayasa Komputer, graphic design, event coordinator">

  <link href="assets/img/favicon.png" rel="icon">
  <link href="assets/img/apple-touch-icon.png" rel="apple-touch-icon">

  <link href="https://fonts.googleapis.com" rel="preconnect">
  <link href="https://fonts.gstatic.com" rel="preconnect" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Ubuntu:wght@400;500;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">


  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
  <link href="https://unpkg.com/aos@2.3.4/dist/aos.css" rel="stylesheet">


  <link href="{{ asset('css/style.css') }}" rel="stylesheet">

</head>

<body class="index-page">


<nav class="navbar navbar-expand-lg custom-navbar fixed-top">
  <div class="container">

    <a class="navbar-brand fw-bold" href="#hero">
      Raditya <span class="accent-text">Rakha</span>
    </a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="bi bi-list text-white fs-1"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">

        <li class="nav-item">
          <a class="nav-link" href="#hero">Beranda</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#about">Tentang</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#resume">Pengalaman</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#skills">Skills</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#portfolio">Links</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#contact">Kontak</a>
        </li>

      </ul>
    </div>

  </div>
</nav>


  <main class="main">

    <section id="hero" class="hero section">
      <div class="background-elements">
        <div class="bg-circle circle-1"></div>
        <div class="bg-circle circle-2"></div>
      </div>

      <div class="hero-content">
        <div class="container">
          <div class="row align-items-center">

            <div class="col-lg-7" data-aos="fade-right" data-aos-delay="100">
              <div class="hero-text">
                <p class="hero-label">Portfolio • IPB University</p>
                <h1>Raditya <span class="accent-text">Rakha Irianto</span></h1>
                <h2>Mahasiswa Teknologi Rekayasa Komputer, IPB University</h2>
                <p class="lead">
                  Saya seorang <span class="typed"
                    data-typed-items="Graphic Designer, Event & Sponsorship Coordinator, Digital Marketing Enthusiast, Creative Problem Solver"></span>
                </p>
                <p class="description">
                  “Saya adalah mahasiswa Vocational School IPB University dari Program Studi Teknologi Rekayasa Komputer.
                  Saya memiliki pengalaman dalam desain grafis, pengelolaan media, koordinasi acara, serta pengelolaan
                  sponsorship dan kemitraan.“
                </p>

                <div class="hero-actions">
                  <a href="https://drive.google.com/file/d/1QflUeFg6vuPDrYPpfspfdaElkMaaHVEA/view?usp=sharing"
                    target="_blank" class="btn btn-primary">
                    <i class="bi bi-folder2-open me-2"></i>Lihat Portofolio
                  </a>
                  <a href="mailto:radityarakha@apps.ipb.ac.id" class="btn btn-outline">
                    <i class="bi bi-envelope me-2"></i>Email Saya
                  </a>
                  <a href="https://wa.me/6281387421753" target="_blank" class="btn btn-outline">
                    <i class="bi bi-whatsapp me-2"></i>Chat WhatsApp
                  </a>
                </div>

                <div class="hero-meta">
                  <div class="meta-item">
                    <span class="label">Domisili</span>
                    <span class="value">Kab. Bogor, Jawa Barat</span>
                  </div>
                  <div class="meta-item">
                    <span class="label">Program Studi</span>
                    <span class="value">Teknologi Rekayasa Komputer • Angkatan 61</span>
                  </div>
                  <div class="meta-item">
                    <span class="label">NIM</span>
                    <span class="value">J0404241113</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-5" data-aos="fade-left" data-aos-delay="200">
              <div class="hero-visual">
                <div class="profile-container">
                  <div class="profile-background"></div>
                  <img src="{{ asset('assets/img/profile-main.jpg') }}"
                    alt="Foto Raditya Rakha Irianto" class="profile-image">
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  
    <section id="about" class="about section">
      <div class="container" data-aos="fade-up" data-aos-delay="100">
        <div class="row">
          <div class="col-lg-5" data-aos="zoom-in" data-aos-delay="150">
            <div class="profile-card">
              <div class="profile-header">
                <div class="profile-image">
                  <img src="{{ asset('assets/img/profile-about.jpg')}}"
                    alt="Foto Profil Raditya Rakha Irianto" class="img-fluid">
                </div>
                <div class="profile-badge">
                  <i class="bi bi-check-circle-fill"></i>
                </div>
              </div>

              <div class="profile-content">
                <h3>Raditya Rakha Irianto</h3>
                <p class="profession">Mahasiswa Teknologi Rekayasa Komputer</p>

                <div class="contact-links">
                  <a href="mailto:radityarakha@apps.ipb.ac.id" class="contact-item">
                    <i class="bi bi-envelope"></i>
                    radityarakha@apps.ipb.ac.id
                  </a>
                  <a href="mailto:radityarakha0308@gmail.com" class="contact-item">
                    <i class="bi bi-envelope-open"></i>
                    radityarakha0308@gmail.com
                  </a>
                  <a href="https://wa.me/6281387421753" target="_blank" class="contact-item">
                    <i class="bi bi-telephone"></i>
                    0813-8742-1753
                  </a>
                  <div class="contact-item">
                    <i class="bi bi-geo-alt"></i>
                    Kab. Bogor, Jawa Barat
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-7" data-aos="fade-left" data-aos-delay="200">
            <div class="about-content">
              <div class="section-header">
                <span class="badge-text">Tentang Saya</span>
                <h2>Menghubungkan Teknologi, Desain, dan Kolaborasi</h2>
              </div>

              <div class="description">
                <p>
                  Saya adalah mahasiswa Vocational School of IPB University, Program Studi Teknologi Rekayasa Komputer.
                  Berpengalaman dalam desain grafis, pengelolaan media, koordinasi acara, hingga pengelolaan sponsorship
                  dan kemitraan. Terbiasa bekerja dalam lingkungan tim dan mengelola alur komunikasi antar panitia,
                  peserta, dan sponsor.
                </p>
                <p>
                  Saya tertarik pada pengembangan solusi kreatif berbasis teknologi, khususnya yang menggabungkan desain
                  visual, branding, dan pengalaman pengguna, serta tetap efisien secara operasional.
                </p>
              </div>

              <div class="details-grid">
                <div class="detail-row">
                  <div class="detail-item">
                    <span class="detail-label">Universitas</span>
                    <span class="detail-value">IPB University • Vocational School</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Program Studi</span>
                    <span class="detail-value">Teknologi Rekayasa Komputer (TRK)</span>
                  </div>
                </div>
                <div class="detail-row">
                  <div class="detail-item">
                    <span class="detail-label">Angkatan</span>
                    <span class="detail-value">61</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">NIM</span>
                    <span class="detail-value">J0404241113</span>
                  </div>
                </div>
              </div>

              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-number">5+</div>
                  <div class="stat-label">Peran Organisasi & Kepanitiaan</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">5+</div>
                  <div class="stat-label">Tahun Pengalaman Desain & Media</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">3</div>
                  <div class="stat-label">Bidang Utama: Desain, Event, Digital</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  


    <section id="resume" class="resume section">
      <div class="container section-title" data-aos="fade-up">
        <h2>Pengalaman & Pendidikan</h2>
        <p>Ringkasan perjalanan pengalaman kerja, kepanitiaan, dan pendidikan saya.</p>
      </div>

      <div class="container" data-aos="fade-up" data-aos-delay="100">
        <div class="row gy-4">
          <div class="col-lg-4">
            <div class="resume-side" data-aos="fade-right" data-aos-delay="150">
              <div class="profile-img mb-4 text-center">
                <img src="{{ asset('assets/img/profile-main.jpg')}}"
                  alt="Foto Raditya Rakha Irianto" class="img-fluid rounded-circle">
              </div>

              <h3>Rangkuman</h3>
              <p>
                Mahasiswa Teknologi Rekayasa Komputer IPB dengan kompetensi dalam desain grafis,
                manajemen proyek, pemasaran digital, serta koordinasi acara. Terbukti mampu memimpin
                kolaborasi lintas tim, mengelola operasional administratif, dan menjalin kerja sama
                strategis dengan sponsor.
              </p>

              <h3 class="mt-4">Informasi Singkat</h3>
              <ul class="contact-info list-unstyled">
                <li><i class="bi bi-geo-alt"></i> Kab. Bogor, Jawa Barat</li>
                <li><i class="bi bi-envelope"></i> radityarakha@apps.ipb.ac.id</li>
                <li><i class="bi bi-phone"></i> 0813-8742-1753</li>
              </ul>

              <div class="skills-animation mt-4">
                <h3>Fokus Kompetensi</h3>
                <div class="skill-item">
                  <div class="d-flex justify-content-between">
                    <span>Graphic & Visual Design</span><span>👈😋👉</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="d-flex justify-content-between">
                    <span>Event & Sponsorship Coordination</span>👉😊👈</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="d-flex justify-content-between">
                    <span>Digital Marketing & Content</span><span>🫵😎🤙</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        
          <div class="col-lg-8 ps-lg-4">
          
            <div class="resume-section" data-aos="fade-up" data-aos-delay="150">
              <h3><i class="bi bi-briefcase me-2"></i>Pengalaman</h3>

              <div class="resume-item">
                <h4>Asisten Produksi dan Marketing, Pawon Bidan</h4>
                <h5>Mei 2019 – Hingga Saat Ini</h5>
                <p class="company"><i class="bi bi-building"></i> Pawon Bidan</p>
                <ul>
                  <li>Bertanggung jawab atas penyebaran iklan dan grafik ketertarikan konsumen.</li>
                  <li>Merekap pesanan daring dan transaksi melalui WhatsApp.</li>
                  <li>Menjadi bagian dari tim kreatif dalam pembuatan produk baru.</li>
                </ul>
              </div>

              <div class="resume-item">
                <h4>Asisten Dosen Mata Kuliah Pendidikan Agama Islam (PAI)</h4>
                <h5>Juli 2025 – Hingga Saat Ini</h5>
                <p class="company"><i class="bi bi-building"></i> Vocational School of IPB University</p>
                <ul>
                  <li>Mempaparkan materi praktikum untuk mata kuliah Pendidikan Agama Islam secara rutin.</li>
                  <li>Koordinasi dengan dosen terkait kurikulum dan penugasan untuk mahasiswa.</li>
                  <li>Membantu dosen dalam praktik sebagai penguji dan pemberi nilai.</li>
                </ul>
              </div>

              <div class="resume-item">
                <h4>Bendahara Biro PSDM, Himavo Micro IT</h4>
                <h5>Nov 2024 – Nov 2025</h5>
                <p class="company"><i class="bi bi-people"></i> Himpunan Mahasiswa Vokasi Micro IT</p>
                <ul>
                  <li>Koordinator Humas Pemira Himavo Micro IT, bertanggung jawab atas komunikasi dan konten acara.</li>
                  <li>Mengikuti company visit ke Trans7 dan Badan Informasi Geospasial (BIG).</li>
                  <li>Koordinator Humas-Sponsorship Demisioner Himavo Micro IT, mengelola komunikasi sponsorship dan dana
                    usaha.</li>
                  <li>Perwakilan studi banding ke UPNVJ, berdiskusi dengan Hima Sistem Informasi terkait internalisasi
                    hima.</li>
                  <li>Anggota divisi sponsorship event Micro Tech Education (MTE) di SMK sekitar Kota Bogor.</li>
                  <li>Koordinator Humas Upgrading Himavo Micro IT, mengelola komunikasi panitia–peserta dan konten acara.
                  </li>
                </ul>
              </div>
            </div>


            <div class="resume-section" data-aos="fade-up" data-aos-delay="200">
              <h3><i class="bi bi-mortarboard me-2"></i>Pendidikan</h3>

              <div class="resume-item">
                <h4>Vocational School of IPB University</h4>
                <h5>Agustus 2024 – Hingga Saat Ini</h5>
                <p class="company"><i class="bi bi-building"></i> Institut Pertanian Bogor</p>
                <p>Program Studi Teknologi Rekayasa Komputer.</p>
              </div>

              <div class="resume-item">
                <h4>Husnul Khotimah Islamic Boarding School</h4>
                <h5>Juli 2020 – Juni 2024</h5>
                <p class="company"><i class="bi bi-building"></i> Pondok Pesantren Husnul Khotimah</p>
                <p>Lulus dengan predikat <em>Jayyid Jiddan</em> dan penghormatan.</p>
              </div>
            </div>

          
            <div class="resume-section" data-aos="fade-up" data-aos-delay="250">
              <h3><i class="bi bi-stars me-2"></i>Informasi Lainnya</h3>

              <div class="row">
                <div class="col-md-6">
                  <h4>Skills</h4>
                  <ul>
                    <li>Graphic Design & Visual Communication</li>
                    <li>Consulting & Problem Solving</li>
                    <li>Leadership & Organizational Skills</li>
                    <li>Event & Sponsorship Management</li>
                  </ul>
                </div>
                <div class="col-md-3">
                  <h4>Languages</h4>
                  <ul>
                    <li>Indonesian (Native)</li>
                    <li>English (Intermediate)</li>
                    <li>Arabic B1 (CEFR)</li>
                  </ul>
                </div>
                <div class="col-md-3">
                  <h4>Certifications</h4>
                  <ul>
                    <li>Routing – Cisco Networking Academy</li>
                    <li>Hafidz 5 juz</li>
                    <li>Hadits Arbain</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  

  
    <section id="skills" class="skills section">
      <div class="container section-title" data-aos="fade-up">
        <h2>Skills Utama</h2>
        <p>Kombinasi kemampuan teknis, kreatif, dan organisasi.</p>
      </div>

      <div class="container" data-aos="fade-up" data-aos-delay="100">
        <div class="row">
          <div class="col-lg-6">
            <div class="skills-category">
              <h3>Desain & Kreativitas</h3>
              <div class="skills-animation">
                <div class="skill-item">
                  <div class="d-flex justify-content-between align-items-center">
                    <h4>Graphic Design</h4>
                    <span class="skill-percentage">🔥🔥🔥</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                  <div class="skill-tooltip">Desain poster, social media, dan materi promosi acara.</div>
                </div>

                <div class="skill-item">
                  <div class="d-flex justify-content-between align-items-center">
                    <h4>Branding & Visual Identity</h4>
                    <span class="skill-percentage">🦖🦖🦖</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                  <div class="skill-tooltip">Membangun visual yang konsisten untuk acara & organisasi.</div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="skills-category">
              <h3>Organisasi & Komunikasi</h3>
              <div class="skills-animation">
                <div class="skill-item">
                  <div class="d-flex justify-content-between align-items-center">
                    <h4>Leadership & Coordination</h4>
                    <span class="skill-percentage">🫶🫶🫶</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                  <div class="skill-tooltip">Mengelola tim humas, sponsorship, dan koordinasi panitia.</div>
                </div>

                <div class="skill-item">
                  <div class="d-flex justify-content-between align-items-center">
                    <h4>Digital Communication</h4>
                    <span class="skill-percentage">📸📸📸</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0"
                      aria-valuemax="100"></div>
                  </div>
                  <div class="skill-tooltip">Pengelolaan media sosial, copywriting, dan komunikasi formal.</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  

  
    <section id="portfolio" class="links section light-background">
      <div class="container" data-aos="fade-up">
        <div class="section-title">
          <h2>Links & Akses Cepat</h2>
          <p>Beberapa tautan utama yang bisa digunakan untuk mengenal saya lebih jauh.</p>
        </div>

        <div class="container">
          <div class="row justify-content-center text-center g-3">
            <div class="col-md-4">
              <a class="cta-link" href="https://drive.google.com/file/d/1QflUeFg6vuPDrYPpfspfdaElkMaaHVEA/view?usp=sharing"
                target="_blank">
                <i class="bi bi-folder2-open"></i>
                <span>Portofolio Lengkap</span>
                <small>PDF / dokumen portofolio saya</small>
              </a>
            </div>
            <div class="col-md-4">
              <a class="cta-link" href="mailto:radityarakha@apps.ipb.ac.id">
                <i class="bi bi-envelope"></i>
                <span>Email Resmi IPB</span>
                <small>Korespondensi formal & kolaborasi</small>
              </a>
            </div>
            <div class="col-md-4">
              <a class="cta-link" href="https://wa.me/6281387421753" target="_blank">
                <i class="bi bi-whatsapp"></i>
                <span>WhatsApp</span>
                <small>Respons lebih cepat & santai</small>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>


  
    <section id="contact" class="contact section">
      <div class="container section-title" data-aos="fade-up">
        <h2>Kontak</h2>
        <p>Saluran kontak utama jika ingin berdiskusi, kolaborasi, atau bertanya lebih lanjut.</p>
      </div>

      <div class="container" data-aos="fade-up" data-aos-delay="100">
        <div class="row g-4 g-lg-5 justify-content-center">
          <div class="col-lg-8">
            <div class="info-box">
              <h3>Informasi Kontak</h3>
              <p>
                Silakan hubungi saya melalui email atau WhatsApp. Untuk kebutuhan formal (magang, kerja sama, atau
                akademik), mohon gunakan email IPB.
              </p>

              <div class="info-item">
                <div class="icon-box">
                  <i class="bi bi-geo-alt"></i>
                </div>
                <div class="content">
                  <h4>Domisili</h4>
                  <p>Kab. Bogor</p>
                  <p>Jawa Barat, Indonesia</p>
                </div>
              </div>

              <div class="info-item">
                <div class="icon-box">
                  <i class="bi bi-envelope"></i>
                </div>
                <div class="content">
                  <h4>Email</h4>
                  <p><a href="mailto:radityarakha@apps.ipb.ac.id">radityarakha@apps.ipb.ac.id</a></p>
                  <p><a href="mailto:radityarakha0308@gmail.com">radityarakha0308@gmail.com</a></p>
                </div>
              </div>

              <div class="info-item mb-0">
                <div class="icon-box">
                  <i class="bi bi-telephone"></i>
                </div>
                <div class="content">
                  <h4>Telepon / WhatsApp</h4>
                  <p><a href="https://wa.me/6281387421753" target="_blank">+62 813-8742-1753</a></p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>

  </main>


  <footer id="footer" class="footer position-relative">
    <div class="container">
      <div class="copyright text-center">
        <p>© <span>Copyright</span> <strong class="px-1 sitename">Raditya Rakha Irianto</strong> <span>TEK61-A2</span></p>
      </div>
      <div class="credits">
        Template base by <a href="https://bootstrapmade.com/">BootstrapMade</a> • Customized by Raditya Rakha Irianto
      </div>
    </div>
  </footer>


  <a href="#" id="scroll-top" class="scroll-top d-flex align-items-center justify-content-center"><i class="bi bi-arrow-up-short"></i></a>


  <div id="preloader"></div>


  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/waypoints/4.0.1/noframework.waypoints.min.js"></script>


  <script src="{{ asset('js/main.js') }}"></script>

</body>

</html>
