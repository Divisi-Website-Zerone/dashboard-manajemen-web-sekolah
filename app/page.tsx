'use client';

import { useEffect } from "react";
import type { CSSProperties } from "react";

export default function Home() {
  // Client script (seluruh logika dashboard: navigasi view, CRUD in-memory,
  // pagination, rich text editor, import .md, SPMB, toast, dsb.) berjalan
  // hanya setelah hydration, via dynamic import dari script verbatim
  // hasil export preview.
  useEffect(() => {
    void import("../lib/dashboard-scripts");
  }, []);

  return (
    <>
  <div className="shell">
    <aside className="sidebar">
      <button className="brand" id="brandBtn" type="button" aria-label="Ganti sekolah / workspace">
        <span className="brand-logo" id="brandLogo">
          <span id="brandInitial">S</span>
          <img id="brandLogoImg" alt="Logo Sekolah Cendekia" hidden />
        </span>
        <span className="brand-text">
          <span className="brand-name" id="brandName" title="Sekolah Cendekia">Sekolah Cendekia</span>
          <br />
          <span className="brand-plan">Panel website sekolah</span>
        </span>
        <svg className="brand-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
      <p className="menu-label">MENU</p>
      <div className="nav-scroll">
        <nav className="nav" id="mainNav" aria-label="Menu utama">
          <button className="nav-btn active" type="button" data-view="overview" data-menu-item="overview">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
            {' '}Ringkasan
          </button>
          <div className="nav-group" data-menu-item="informasi">
            <button className="nav-btn nav-parent" type="button" data-group-toggle="informasi" aria-label="Buka menu Informasi Sekolah">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
              {' '}Informasi Sekolah{' '}
              <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
            <div className="nav-sub">
              <button className="nav-sub-btn" type="button" data-view="info-profil">Profil Sekolah</button>
              <button className="nav-sub-btn" type="button" data-view="info-visimisi">Visi &amp; Misi</button>
              <button className="nav-sub-btn" type="button" data-view="info-sejarah">Sejarah</button>
              <button className="nav-sub-btn" type="button" data-view="info-guru">Guru dan Staf</button>
            </div>
          </div>
          <button className="nav-btn" type="button" data-view="ppdb" data-menu-item="ppdb">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
              <path d="M8 2.5v4M16 2.5v4M3 9.5h18M9 15.5l2 2 4-4.5" />
            </svg>
            {' '}SPMB
          </button>
          <div className="nav-group" data-menu-item="artikel">
            <button className="nav-btn nav-parent" type="button" data-group-toggle="artikel" aria-label="Buka menu Artikel">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              {' '}Artikel{' '}
              <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
            <div className="nav-sub">
              <button className="nav-sub-btn" type="button" data-view="artikel-create">Buat Artikel</button>
              <button className="nav-sub-btn" type="button" data-view="artikel-list">Daftar Artikel</button>
              <button className="nav-sub-btn" type="button" data-view="artikel-kategori">Kategori</button>
            </div>
          </div>
          <div className="nav-group" data-menu-item="prestasi">
            <button className="nav-btn nav-parent" type="button" data-group-toggle="prestasi" aria-label="Buka menu Prestasi">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="5.5" />
                <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7" />
              </svg>
              {' '}Prestasi{' '}
              <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
            <div className="nav-sub">
              <button className="nav-sub-btn" type="button" data-view="prestasi-list">Daftar Prestasi</button>
              <button className="nav-sub-btn" type="button" data-view="prestasi-kategori">Kategori</button>
              <button className="nav-sub-btn" type="button" data-view="prestasi-bidang">Bidang</button>
            </div>
          </div>
          <button className="nav-btn" type="button" data-view="program" data-menu-item="program">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="M22 2 15 22l-4-9-9-4Z" />
            </svg>
            {' '}Program
          </button>
          <button className="nav-btn" type="button" data-view="testimoni" data-menu-item="testimoni">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z" />
            </svg>
            {' '}Testimoni
          </button>
          <button className="nav-btn" type="button" data-view="galeri" data-menu-item="galeri">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <circle cx="9" cy="10" r="1.8" />
              <path d="m4.5 18 5-5 3.5 3.5L16 13.5l3.5 3.5" />
            </svg>
            {' '}Galeri
          </button>
        </nav>
      </div>
      <div className="sidebar-bottom">
        <div className="nav-group" data-group="pengaturan">
          <button className="nav-btn nav-parent" type="button" data-group-toggle="pengaturan" aria-label="Buka menu Pengaturan">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3.2" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.23.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
            </svg>
            {' '}Pengaturan{' '}
            <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
          <div className="nav-sub">
            <button className="nav-sub-btn" type="button" data-view="pengaturan-user">User</button>
            <button className="nav-sub-btn" type="button" data-view="pengaturan-fitur">Fitur Setting</button>
          </div>
        </div>
        <button className="logout-btn" type="button" id="logoutBtn" style={{marginTop: '8px'}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
          {' '}Keluar
        </button>
      </div>
    </aside>
    <main className="main">
      <div className="topbar">
        <div className="greeting">
          <h1 id="greetingTitle">Selamat pagi, Bu Ratna!</h1>
          <p id="greetingSub">Ini yang terjadi di website sekolahmu hari ini.</p>
        </div>
        <div className="toolbar">
          <label className="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <input type="search" id="globalSearch" placeholder="Cari" aria-label="Cari data" />
          </label>
          <span className="tb-div" />
          <span className="tb-date">4 Des – 6 Des</span>
          <button className="tb-icon-btn" type="button" id="calBtn" aria-label="Kalender akademik">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
              <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
            </svg>
          </button>
          <span className="tb-div" style={{margin: '0 4px'}} />
          <button className="tb-icon-btn" type="button" id="bellBtn" aria-label="Notifikasi">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8.5a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
              <path d="M10 20a2.2 2.2 0 0 0 4 0" />
            </svg>
            <span className="tb-dot" />
          </button>
          <span className="avatar" aria-hidden="true">R</span>
        </div>
      </div>
      <section id="view-overview">
        <div className="spmb-period">
          <div className="spmb-period-main">
            <span className="spmb-badge js-spmb-badge st-dibuka">Sedang Dibuka</span>
            <h3 className="js-spmb-title">Periode SPMB Gelombang 1</h3>
            <p className="js-spmb-desc">Tahun Ajaran 2027/2028 · 1 Desember 2026 – 28 Februari 2027</p>
          </div>
          <div className="spmb-period-stats">
            <div className="spmb-stat">
              <span className="v js-spmb-kuota">320</span>
              <span className="l">Kuota siswa</span>
            </div>
            <div className="spmb-stat">
              <span className="v js-spmb-terisi">214</span>
              <span className="l">Kursi terisi</span>
            </div>
            <div className="spmb-stat">
              <span className="v js-spmb-sisa">106</span>
              <span className="l">Sisa kuota</span>
            </div>
          </div>
        </div>
        <div className="grid">
          <div className="hero" role="img" aria-label="Foto gedung Sekolah Cendekia di bawah langit biru cerah">
            <div className="hero-top">
              <span className="hero-title">Cuaca di sekolah · Jakarta</span>
              <span className="hero-pill">4 Des – 6 Des · Pekan Penilaian</span>
            </div>
            <div>
              <div className="hero-temp">31°C</div>
              <div className="hero-cond">Cerah berawan · terasa seperti 34°C</div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="row">
                    <span className="val">68%</span>
                    <span className="ic">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3.5s6.5 6.6 6.5 11a6.5 6.5 0 0 1-13 0c0-4.4 6.5-11 6.5-11Z" />
                      </svg>
                    </span>
                  </div>
                  <div className="lbl">Kelembapan</div>
                </div>
                <div className="hero-stat">
                  <div className="row">
                    <span className="val">12 km/h</span>
                    <span className="ic">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2m10.6 11.4A2 2 0 1 0 14 16H2" />
                      </svg>
                    </span>
                  </div>
                  <div className="lbl">Angin</div>
                </div>
                <div className="hero-stat">
                  <div className="row">
                    <span className="val">UV 7</span>
                    <span className="ic">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                      </svg>
                    </span>
                  </div>
                  <div className="lbl">Indeks UV</div>
                </div>
              </div>
            </div>
          </div>
          <div className="card program-card">
            <div className="card-head">
              <div>
                <h3>Bidang prestasi</h3>
                <p className="sub">41 prestasi dalam 4 bidang</p>
              </div>
              <select className="select" aria-label="Filter bidang prestasi" id="programFilter">
                <option>Semua bidang</option>
                <option>Sains &amp; Matematika</option>
                <option>Teknologi</option>
                <option>Olahraga</option>
                <option>Seni &amp; Budaya</option>
              </select>
            </div>
            <div className="map-wrap" id="bidangMap">
              <svg viewBox="0 0 400 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path id="routeA" className="map-path" d="M52 104 C 130 30, 250 18, 300 62 S 372 92, 388 84" stroke="#e3dcfb" strokeWidth="1.6" />
                <path id="routeB" className="map-path" d="M52 104 C 120 160, 210 176, 268 128 S 340 108, 388 84" stroke="#e9e9ef" strokeWidth="1.6" />
                <path id="routeC" className="map-path" d="M238 34 C 210 84, 160 128, 128 158" stroke="#e9e9ef" strokeWidth="1.6" />
                <circle cx="150" cy="52" r="2.4" fill="#c4b5fd" />
                <circle cx="330" cy="140" r="2.4" fill="#c4b5fd" />
                <circle cx="86" cy="150" r="2.4" fill="#c4b5fd" />
                <circle cx="286" cy="168" r="2.4" fill="#c4b5fd" />
                <circle r="3.2" fill="#8b5cf6" opacity=".85">
                  <animateMotion dur="8s" repeatCount="indefinite">
                    <mpath href="#routeA" />
                  </animateMotion>
                </circle>
                <circle r="2.6" fill="#f59e0b" opacity=".8">
                  <animateMotion dur="11s" begin="-4s" repeatCount="indefinite">
                    <mpath href="#routeB" />
                  </animateMotion>
                </circle>
                <circle r="2.4" fill="#3b82f6" opacity=".8">
                  <animateMotion dur="9s" begin="-2s" repeatCount="indefinite">
                    <mpath href="#routeC" />
                  </animateMotion>
                </circle>
              </svg>
              <div className="node" style={({left: '13%', top: '52%', '--pd': '0s'} as CSSProperties)} data-bidang="Sains &amp; Matematika" data-depth="8" tabIndex={0} role="button" aria-label="Filter bidang Sains dan Matematika">
                <span className="halo" style={{background: 'rgba(245,158,11,.14)'}}>
                  <span className="dot" style={{background: '#f59e0b'}} />
                </span>
                <span>
                  <span className="nm">Sains &amp; Mat.</span>
                  <br />
                  <span className="ct">14 prestasi</span>
                </span>
              </div>
              <div className="node" style={({left: '60%', top: '17%', '--pd': '.8s'} as CSSProperties)} data-bidang="Teknologi" data-depth="14" tabIndex={0} role="button" aria-label="Filter bidang Teknologi">
                <span className="halo" style={{background: 'rgba(139,92,246,.13)'}}>
                  <span className="dot" style={{background: '#8b5cf6'}} />
                </span>
                <span>
                  <span className="nm">Teknologi</span>
                  <br />
                  <span className="ct">9 prestasi</span>
                </span>
              </div>
              <div className="node flip" style={({left: '88%', top: '42%', '--pd': '1.6s'} as CSSProperties)} data-bidang="Olahraga" data-depth="10" tabIndex={0} role="button" aria-label="Filter bidang Olahraga">
                <span className="halo" style={{background: 'rgba(236,72,153,.12)'}}>
                  <span className="dot" style={{background: '#ec4899'}} />
                </span>
                <span>
                  <span className="nm">Olahraga</span>
                  <br />
                  <span className="ct">11 prestasi</span>
                </span>
              </div>
              <div className="node" style={({left: '32%', top: '80%', '--pd': '2.4s'} as CSSProperties)} data-bidang="Seni &amp; Budaya" data-depth="6" tabIndex={0} role="button" aria-label="Filter bidang Seni dan Budaya">
                <span className="halo" style={{background: 'rgba(59,130,246,.12)'}}>
                  <span className="dot" style={{background: '#3b82f6'}} />
                </span>
                <span>
                  <span className="nm">Seni &amp; Budaya</span>
                  <br />
                  <span className="ct">7 prestasi</span>
                </span>
              </div>
            </div>
          </div>
          <div className="card review-card">
            <h3>
              Prestasi terbaru{' '}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="5.5" />
                <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7" />
              </svg>
            </h3>
            <div className="ach-list">
              <div className="ach-row">
                <span className="ach-medal gold">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="5.5" />
                    <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7" />
                  </svg>
                </span>
                <span className="ach-body">
                  <span className="ach-name">Juara 1 Olimpiade Matematika</span>
                  <span className="ach-meta">Kirana Dewi Anggraini · Sains &amp; Matematika</span>
                </span>
                <span className="status st-info">Provinsi</span>
              </div>
              <div className="ach-row">
                <span className="ach-medal silver">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="5.5" />
                    <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7" />
                  </svg>
                </span>
                <span className="ach-body">
                  <span className="ach-name">Juara 2 Kompetisi Robotik Nasional</span>
                  <span className="ach-meta">Tim Robotik Cendekia · Teknologi</span>
                </span>
                <span className="status st-info">Nasional</span>
              </div>
              <div className="ach-row">
                <span className="ach-medal bronze">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="5.5" />
                    <path d="m8.8 13.5-1.6 7 4.8-2.6 4.8 2.6-1.6-7" />
                  </svg>
                </span>
                <span className="ach-body">
                  <span className="ach-name">Medali Emas Kejuaraan Pencak Silat</span>
                  <span className="ach-meta">Galang Ramadhan · Olahraga</span>
                </span>
                <span className="status st-info">Kota</span>
              </div>
            </div>
          </div>
          <div className="card absence-card">
            <h3>Testimoni</h3>
            <p className="testi-quote">“Pendaftaran online-nya gampang banget. Dari isi formulir sampai pengumuman semuanya jelas — anak saya langsung betah belajar di sini.”</p>
            <div className="testi-who">
              <span className="nm">Rina M.</span>
              <span className="meta">Orang tua siswa · Kelas 7 · Nov 2026</span>
              <span className="stars" aria-label="Rating 5 dari 5">★★★★★</span>
            </div>
          </div>
          <div className="card funnel-card">
            <div className="card-head">
              <h3>Funnel SPMB</h3>
              <select className="select" aria-label="Periode funnel SPMB" id="funnelPeriod">
                <option>6 bulan</option>
                <option>3 bulan</option>
                <option>30 hari</option>
              </select>
            </div>
            <div className="funnel">
              <div className="fbar pink">Diterima → 8,5%</div>
              <div className="fbar blue">Daftar ulang → 25,4%</div>
              <div className="fbar amber">Mengisi formulir → 57,9%</div>
              <div className="fbar purple">Mengunjungi website</div>
            </div>
            <div className="funnel-scale">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </section>
      <section id="view-ppdb" hidden>
        <div className="spmb-period">
          <div className="spmb-period-main">
            <span className="spmb-badge js-spmb-badge st-dibuka">Sedang Dibuka</span>
            <h3 className="js-spmb-title">Periode SPMB Gelombang 1</h3>
            <p className="js-spmb-desc">Tahun Ajaran 2027/2028 · 1 Desember 2026 – 28 Februari 2027</p>
          </div>
          <div className="spmb-period-stats">
            <div className="spmb-stat">
              <span className="v js-spmb-kuota">320</span>
              <span className="l">Kuota siswa</span>
            </div>
            <div className="spmb-stat">
              <span className="v js-spmb-terisi">214</span>
              <span className="l">Kursi terisi</span>
            </div>
            <div className="spmb-stat">
              <span className="v js-spmb-sisa">106</span>
              <span className="l">Sisa kuota</span>
            </div>
          </div>
        </div>
        <div className="spmb-notice closed" id="spmbNotice" hidden />
        <div className="view-head" style={{marginTop: '22px'}}>
          <div className="spmb-filter-wrap">
            <label htmlFor="ppdbPeriodFilter">Periode</label>
            <select className="select" id="ppdbPeriodFilter" aria-label="Filter periode SPMB" defaultValue="2027-g1">
              <option value="2027-g1">Periode berjalan · 2027/2028 Gel. 1</option>
              <option value="2026-g2">2026/2027 · Gelombang 2</option>
              <option value="2026-g1">2026/2027 · Gelombang 1</option>
              <option value="2025-g1">2025/2026 · Gelombang 1</option>
              <option value="semua">Semua periode</option>
            </select>
          </div>
          <div className="spmb-head-actions">
            <button className="btn purple" type="button" id="spmbPeriodsPageBtn">Daftar Periode</button>
            <select className="select export-format-select" id="ppdbExportFormat" aria-label="Format unduh data pendaftar" defaultValue="csv">
              <option value="csv">CSV</option>
              <option value="xlsx">XLSX</option>
              <option value="pdf">PDF</option>
            </select>
            <button className="btn light" type="button" id="exportPpdbBtn">Unduh data</button>
          </div>
        </div>
        <div className="table-card">
          <div className="table-scroll">
            <table id="ppdbTable">
              <thead>
                <tr>
                  <th>Nama calon siswa</th>
                  <th>Asal sekolah</th>
                  <th>Program</th>
                  <th>Periode</th>
                  <th>Tanggal daftar</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Aisyah Ramadhani</span>
                  </td>
                  <td>SDN Menteng 01</td>
                  <td>MIPA</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>2 Des 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Bimo Prasetyo</span>
                  </td>
                  <td>SD Islam Al-Azhar</td>
                  <td>Teknologi</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>2 Des 2026</td>
                  <td>
                    <span className="status st-info">Terverifikasi</span>
                  </td>
                </tr>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Citra Lestari</span>
                  </td>
                  <td>SDN Tebet Timur 05</td>
                  <td>Bahasa</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>1 Des 2026</td>
                  <td>
                    <span className="status st-wait">Menunggu berkas</span>
                  </td>
                </tr>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Daffa Alfarizi</span>
                  </td>
                  <td>SD Muhammadiyah 4</td>
                  <td>Sosial</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>1 Des 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Elena Wijaya</span>
                  </td>
                  <td>SD Santa Ursula</td>
                  <td>MIPA</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>30 Nov 2026</td>
                  <td>
                    <span className="status st-info">Terverifikasi</span>
                  </td>
                </tr>
                <tr data-periode="2027-g1">
                  <td>
                    <span className="nm">Fajar Nugroho</span>
                  </td>
                  <td>SDN Cikini 02</td>
                  <td>Seni</td>
                  <td>2027/2028 · Gel. 1</td>
                  <td>29 Nov 2026</td>
                  <td>
                    <span className="status st-no">Berkas kurang</span>
                  </td>
                </tr>
                <tr data-periode="2026-g2">
                  <td>
                    <span className="nm">Nadia Putri Rahmawati</span>
                  </td>
                  <td>SDN Kebayoran 03</td>
                  <td>MIPA</td>
                  <td>2026/2027 · Gel. 2</td>
                  <td>3 Jul 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g2">
                  <td>
                    <span className="nm">Rizky Ramadhan</span>
                  </td>
                  <td>SD Islam Al-Azhar</td>
                  <td>Teknologi</td>
                  <td>2026/2027 · Gel. 2</td>
                  <td>1 Jul 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g2">
                  <td>
                    <span className="nm">Salsa Nabila</span>
                  </td>
                  <td>SDN Tebet Barat 01</td>
                  <td>Bahasa</td>
                  <td>2026/2027 · Gel. 2</td>
                  <td>28 Jun 2026</td>
                  <td>
                    <span className="status st-info">Terverifikasi</span>
                  </td>
                </tr>
                <tr data-periode="2026-g2">
                  <td>
                    <span className="nm">Yoga Pratama</span>
                  </td>
                  <td>SD Muhammadiyah 2</td>
                  <td>Sosial</td>
                  <td>2026/2027 · Gel. 2</td>
                  <td>25 Jun 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g1">
                  <td>
                    <span className="nm">Intan Permata</span>
                  </td>
                  <td>SDN Menteng 03</td>
                  <td>MIPA</td>
                  <td>2026/2027 · Gel. 1</td>
                  <td>10 Feb 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g1">
                  <td>
                    <span className="nm">Bagas Wicaksono</span>
                  </td>
                  <td>SD Santa Maria</td>
                  <td>Teknologi</td>
                  <td>2026/2027 · Gel. 1</td>
                  <td>2 Feb 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g1">
                  <td>
                    <span className="nm">Dewi Anggraini</span>
                  </td>
                  <td>SDN Cikini 01</td>
                  <td>Seni</td>
                  <td>2026/2027 · Gel. 1</td>
                  <td>20 Jan 2026</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2026-g1">
                  <td>
                    <span className="nm">Farhan Akbar</span>
                  </td>
                  <td>SD Islam Al-Ikhlas</td>
                  <td>Sosial</td>
                  <td>2026/2027 · Gel. 1</td>
                  <td>12 Jan 2026</td>
                  <td>
                    <span className="status st-no">Berkas kurang</span>
                  </td>
                </tr>
                <tr data-periode="2025-g1">
                  <td>
                    <span className="nm">Putri Ayu Lestari</span>
                  </td>
                  <td>SDN Tebet Timur 03</td>
                  <td>MIPA</td>
                  <td>2025/2026 · Gel. 1</td>
                  <td>15 Jan 2025</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2025-g1">
                  <td>
                    <span className="nm">Andi Kurniawan</span>
                  </td>
                  <td>SD Muhammadiyah 5</td>
                  <td>Teknologi</td>
                  <td>2025/2026 · Gel. 1</td>
                  <td>8 Jan 2025</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2025-g1">
                  <td>
                    <span className="nm">Maya Kusuma</span>
                  </td>
                  <td>SDN Kebayoran 01</td>
                  <td>Bahasa</td>
                  <td>2025/2026 · Gel. 1</td>
                  <td>20 Des 2024</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-periode="2025-g1">
                  <td>
                    <span className="nm">Reza Firmansyah</span>
                  </td>
                  <td>SD Islam Al-Azhar</td>
                  <td>Sosial</td>
                  <td>2025/2026 · Gel. 1</td>
                  <td>12 Des 2024</td>
                  <td>
                    <span className="status st-ok">Diterima</span>
                  </td>
                </tr>
                <tr data-empty style={{display: 'none'}}>
                  <td colSpan={6} style={{textAlign: 'center', color: 'var(--muted)', padding: '26px 20px'}}>Tidak ada data pendaftar untuk filter ini.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="pager" id="ppdbPager" hidden />
      </section>
      <section id="view-spmb-periode" hidden>
        <button className="btn light spmb-back-btn" type="button" id="spmbBackBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: '-2px', marginRight: '5px'}}>
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Kembali ke SPMB
        </button>
        <div className="spmb-periods-head" style={{marginTop: '0'}}>
          <div>
            <h3>Daftar Periode</h3>
            <p>Satu periode berjalan jadi acuan banner &amp; pendaftaran. Periode yang ditutup datanya jadi arsip — tetap bisa dilihat dan diunduh, tapi tidak menerima pendaftar baru. Buka atau tutup penerimaan tiap periode lewat toggle di kartunya.</p>
          </div>
          <button className="btn" type="button" id="spmbAddPeriodBtn">+ Tambah Periode</button>
        </div>
        <div className="spmb-period-list" id="spmbPeriodList" />
        <div className="pager" id="spmbPeriodListPager" hidden />
      </section>
      <section id="view-program" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="progAddBtn">+ Tambah Program</button>
        </div>
        <form className="crud-form form-solo" id="progForm" hidden style={{marginBottom: '18px'}}>
          <h3>Tambah Program</h3>
          <p className="sub">Program ini tampil di halaman program website sekolah.</p>
          <div className="field">
            <label htmlFor="prNama">Nama program</label>
            <input id="prNama" type="text" placeholder="mis. Bahasa" />
          </div>
          <div className="field">
            <label htmlFor="prDesc">Deskripsi</label>
            <textarea id="prDesc" placeholder="Deskripsi singkat program…" />
          </div>
          <div className="field">
            <label htmlFor="prCount">Info jumlah</label>
            <input id="prCount" type="text" placeholder="mis. 2 program · 150 siswa" />
          </div>
          <button className="btn" type="submit">Simpan Program</button>
          <button className="btn light" type="button" id="progCancelBtn">Batal</button>
        </form>
        <div className="prog-grid" id="progGrid" />
        <div className="pager" id="progGridPager" hidden />
      </section>
      <section id="view-testimoni" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="testiAddBtn">+ Tambah Testimoni</button>
        </div>
        <form className="crud-form form-solo" id="testiForm" hidden style={{marginBottom: '18px'}}>
          <h3>Tambah Testimoni</h3>
          <p className="sub">Testimoni ini tampil di halaman testimoni website sekolah.</p>
          <div className="field">
            <label htmlFor="tNama">Nama pemberi testimoni</label>
            <input id="tNama" type="text" placeholder="mis. Ibu Sari W." />
          </div>
          <div className="field">
            <label htmlFor="tMeta">Keterangan</label>
            <input id="tMeta" type="text" placeholder="mis. Orang tua siswa · Kelas 7" />
          </div>
          <div className="field">
            <label htmlFor="tRating">Rating</label>
            <select id="tRating">
              <option value="5">5 bintang</option>
              <option value="4">4 bintang</option>
              <option value="3">3 bintang</option>
              <option value="2">2 bintang</option>
              <option value="1">1 bintang</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="tIsi">Isi testimoni</label>
            <textarea id="tIsi" placeholder="Tulis isi testimoni…" />
          </div>
          <div className="field">
            <label htmlFor="tTampil">Tampil di website</label>
            <select id="tTampil">
              <option value="ya">Ya, tampilkan</option>
              <option value="tidak">Tidak, sembunyikan dulu</option>
            </select>
          </div>
          <button className="btn" type="submit">Simpan Testimoni</button>
          <button className="btn light" type="button" id="testiCancelBtn">Batal</button>
        </form>
        <div className="testi-list" id="testiList" />
        <div className="pager" id="testiListPager" hidden />
      </section>
      <section id="view-galeri" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="galeriAddBtn">+ Tambah Galeri</button>
        </div>
        <div className="galeri-add" id="galeriAddPanel" hidden>
          <form className="crud-form" id="galeriForm">
            <h3 id="galeriFormTitle">Tambah Galeri</h3>
            <p className="sub">Unggah foto kegiatan sekolah. Judul dan deskripsi boleh dikosongkan.</p>
            <div className="field">
              <label htmlFor="galFoto">Upload gambar</label>
              <input id="galFoto" type="file" accept="image/*" />
              <img id="galFotoPreview" className="galeri-preview" alt="Pratinjau foto galeri" hidden />
              <div>
                <button className="icon-btn danger" type="button" id="galFotoRemove" hidden style={{marginTop: '8px'}} title="Hapus gambar" aria-label="Hapus gambar">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18" />
                    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                  </svg>
                </button>
              </div>
              <p className="field-hint">Format JPG, PNG, atau WebP. Foto ini tampil di galeri website sekolah.</p>
            </div>
            <div className="field">
              <label htmlFor="galJudul">Judul (opsional)</label>
              <input id="galJudul" type="text" placeholder="mis. Upacara Bendera Hari Senin" />
            </div>
            <div className="field">
              <label htmlFor="galKat">Kategori</label>
              <select id="galKat" />
            </div>
            <div className="field">
              <label htmlFor="galDesc">Deskripsi (opsional)</label>
              <textarea id="galDesc" placeholder="Ceritakan singkat foto ini…" />
            </div>
            <button className="btn" type="submit" id="galeriSubmitBtn">Simpan Galeri</button>
            <button className="btn light" type="button" id="galeriCancelBtn" hidden>Batal</button>
          </form>
          <aside className="galeri-kat-card" aria-label="Kategori galeri">
            <h3>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.6 2.9 21 11.3a2 2 0 0 1 0 2.8l-6.9 6.9a2 2 0 0 1-2.8 0L2.9 12.6A2 2 0 0 1 2.3 11.2V4.4a2 2 0 0 1 2-2h6.8c.5 0 1 .2 1.5.5Z" />
                <circle cx="7.5" cy="7.5" r="1.3" />
              </svg>
              Kategori Galeri
            </h3>
            <p className="sub">Pilihan kategori di form tambah galeri diambil dari daftar ini. Isinya tetap sama sampai kamu mengubah atau menghapusnya di sini.</p>
            <div className="galeri-kat-list" id="galKatList" />
            <form className="galeri-kat-add" id="galKatForm">
              <input id="gkNama" type="text" placeholder="Nama kategori baru" aria-label="Nama kategori baru" autoComplete="off" />
              <button className="btn" type="submit" id="galKatSubmitBtn">Tambah</button>
              <button className="btn light" type="button" id="galKatCancelBtn" hidden>Batal</button>
            </form>
          </aside>
        </div>
        <div className="galeri-grid" id="galeriGrid" />
        <div className="pager" id="galeriGridPager" hidden />
      </section>
      <section id="view-info-profil" hidden>
        <div className="view-head actions-only">
          <button className="icon-btn dark" type="button" id="profilEditBtn" title="Edit Informasi" aria-label="Edit Informasi">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
        </div>
        <div className="profil-card profil-head" id="profilHeadCard">
          <div className="profil-head-logo" id="profilLogoCard" />
          <div className="profil-head-fields" id="profilHeadFields" />
        </div>
        <div className="profil-rows" id="profilRows" />
        <form className="form-card" id="profilForm" hidden style={{maxWidth: 'none', width: '100%'}}>
          <h3 style={{margin: '0 0 4px', fontSize: '15px', fontWeight: '700'}}>Edit Informasi Sekolah</h3>
          <p style={{margin: '0 0 16px', fontSize: '12.5px', color: 'var(--muted)'}}>Nama dan logo yang diisi di sini otomatis tampil juga di menu samping (sidebar), di kartu profil, dan di website sekolah.</p>
          <div className="profil-edit-grid">
            <div className="pe-left">
              <div className="field">
                <label htmlFor="fNama">Nama sekolah</label>
                <input id="fNama" type="text" />
              </div>
              <div className="field">
                <label>Jenjang (boleh pilih lebih dari satu)</label>
                <div className="check-pills" id="fJenjangGroup">
                  <label className="check-pill">
                    <input type="checkbox" name="fJenjang" value="TK" />
                    {' '}TK
                  </label>
                  <label className="check-pill">
                    <input type="checkbox" name="fJenjang" value="SD" />
                    {' '}SD
                  </label>
                  <label className="check-pill">
                    <input type="checkbox" name="fJenjang" value="SMP" />
                    {' '}SMP
                  </label>
                  <label className="check-pill">
                    <input type="checkbox" name="fJenjang" value="SMA" />
                    {' '}SMA
                  </label>
                  <label className="check-pill">
                    <input type="checkbox" name="fJenjang" value="SMK" />
                    {' '}SMK
                  </label>
                </div>
              </div>
              <div className="field">
                <label htmlFor="fKepala">Kepala sekolah</label>
                <input id="fKepala" type="text" />
              </div>
              <div className="field">
                <label htmlFor="fAkreditasi">Akreditasi</label>
                <select id="fAkreditasi">
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>Belum terakreditasi</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="fBerdiri">Tahun berdiri</label>
                <input id="fBerdiri" type="text" />
              </div>
              <div className="field">
                <label htmlFor="fAlamat">Alamat</label>
                <textarea id="fAlamat" />
              </div>
              <div className="field">
                <label htmlFor="fMaps">Link Google Maps</label>
                <input id="fMaps" type="url" placeholder="https://maps.google.com/…" />
              </div>
              <div className="field">
                <label htmlFor="fEmail">Email sekolah</label>
                <input id="fEmail" type="email" />
              </div>
              <div className="field" style={{marginBottom: '0'}}>
                <label htmlFor="fTelp">Telepon</label>
                <input id="fTelp" type="text" />
              </div>
            </div>
            <div className="pe-right">
              <div className="field">
                <label htmlFor="fLogo">Logo sekolah</label>
                <div className="logo-box">
                  <img id="fLogoPreview" alt="Logo Sekolah Cendekia" hidden />
                  <div className="logo-empty" id="fLogoEmpty">
                    Belum ada logo.
                    <br />
                    Unggah gambar logo sekolah di sini.
                  </div>
                </div>
                <input id="fLogo" type="file" accept="image/*" />
                <div>
                  <button className="icon-btn danger" type="button" id="fLogoRemove" hidden style={{marginTop: '8px'}} title="Hapus logo" aria-label="Hapus logo">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  </button>
                </div>
                <p className="logo-alt-note">
                  Teks alt logo terisi otomatis dari nama sekolah:{' '}
                  <b id="fLogoAlt">Logo Sekolah Cendekia</b>
                </p>
              </div>
              <div className="field" style={{marginBottom: '0'}}>
                <label htmlFor="fDeskripsi">Deskripsi sekolah</label>
                <textarea id="fDeskripsi" />
              </div>
            </div>
          </div>
          <div style={{marginTop: '20px'}}>
            <button className="btn" type="submit">Simpan Profil</button>
            <button className="btn light" type="button" id="profilCancelBtn">Batal</button>
          </div>
        </form>
      </section>
      <section id="view-info-visimisi" hidden>
        <div className="vm-grid">
          <div className="card vm-card vm-card-visi">
            <div className="card-head">
              <b className="vm-label">Visi</b>
              <button className="icon-btn" type="button" id="visiEditBtn" title="Ubah Visi" aria-label="Ubah Visi">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </button>
            </div>
            <p className="vm-visi-text" id="visiText">Menjadi sekolah unggul yang melahirkan generasi berkarakter, berprestasi, dan siap menghadapi masa depan.</p>
          </div>
          <div className="card vm-card">
            <div className="card-head">
              <b className="vm-label">Misi</b>
              <button className="btn small" type="button" id="misiAddBtn">+ Tambah Misi</button>
            </div>
            <div className="vm-misi-list" id="misiList" />
            <div className="pager" id="misiListPager" hidden />
          </div>
        </div>
        <form className="form-card" id="visiForm" hidden style={{marginTop: '18px'}}>
          <div className="field">
            <label htmlFor="vmVisi">Teks visi</label>
            <textarea id="vmVisi" defaultValue="Menjadi sekolah unggul yang melahirkan generasi berkarakter, berprestasi, dan siap menghadapi masa depan." />
          </div>
          <button className="btn" type="submit">Simpan Visi</button>
          <button className="btn light" type="button" id="visiCancelBtn">Batal</button>
        </form>
        <form className="form-card" id="misiForm" hidden style={{marginTop: '18px'}}>
          <h3 style={{margin: '0 0 4px', fontSize: '15px', fontWeight: '700'}}>Form Misi</h3>
          <p style={{margin: '0 0 14px', fontSize: '12.5px', color: 'var(--muted)'}}>Tambah atau ubah butir misi sekolah.</p>
          <div className="field">
            <label htmlFor="misiInput">Butir misi</label>
            <input id="misiInput" type="text" placeholder="Tulis butir misi…" />
          </div>
          <button className="btn" type="submit" id="misiSubmitBtn">Tambah Misi</button>
          <button className="btn light" type="button" id="misiCancelBtn" hidden>Batal</button>
        </form>
      </section>
      <section id="view-info-sejarah" hidden>
        <div className="view-head actions-only">
          <button className="icon-btn" type="button" id="sejarahEditBtn" title="Ubah Sejarah" aria-label="Ubah Sejarah">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <button className="btn" type="button" id="tlAddBtn">+ Tambah Tonggak</button>
        </div>
        <div className="sejarah-layout">
          <div className="sejarah-left">
            <div className="card">
              <h3>Cerita sejarah</h3>
              <p className="sub" id="sejarahPreview" style={{fontSize: '13.5px', lineHeight: '1.65', color: 'var(--ink-2)'}}>Sekolah Cendekia berdiri pada tahun 1998, dimulai dari satu gedung dengan 4 ruang kelas dan 86 siswa. Kini sekolah berkembang dengan fasilitas lengkap dan lebih dari 1.200 siswa.</p>
            </div>
            <form className="form-card" id="sejarahForm" hidden style={{marginTop: '18px'}}>
              <div className="field">
                <label htmlFor="sejarahText">Teks sejarah</label>
                <textarea id="sejarahText" style={{minHeight: '110px'}} defaultValue="Sekolah Cendekia berdiri pada tahun 1998, dimulai dari satu gedung dengan 4 ruang kelas dan 86 siswa. Kini sekolah berkembang dengan fasilitas lengkap dan lebih dari 1.200 siswa." />
              </div>
              <button className="btn" type="submit">Simpan Sejarah</button>
              <button className="btn light" type="button" id="sejarahCancelBtn">Batal</button>
            </form>
          </div>
          <div className="sejarah-right">
            <form className="form-card" id="timelineForm" hidden style={{marginBottom: '16px'}}>
              <h3 style={{margin: '0 0 4px', fontSize: '15px', fontWeight: '700'}}>Tonggak Perjalanan</h3>
              <p style={{margin: '0 0 14px', fontSize: '12.5px', color: 'var(--muted)'}}>Tambah, ubah, atau hapus tonggak sejarah sekolah. Foto bersifat opsional.</p>
              <div className="field">
                <label htmlFor="tlTahun">Tahun</label>
                <input id="tlTahun" type="text" placeholder="mis. 2005" />
              </div>
              <div className="field">
                <label htmlFor="tlTeks">Peristiwa</label>
                <input id="tlTeks" type="text" placeholder="Tulis peristiwa penting…" />
              </div>
              <div className="field">
                <label htmlFor="tlFoto">Foto tonggak (opsional)</label>
                <input id="tlFoto" type="file" accept="image/*" />
                <img id="tlFotoPreview" className="upload-preview" alt="Pratinjau foto tonggak sejarah" hidden />
                <div>
                  <button className="icon-btn danger" type="button" id="tlFotoRemove" hidden style={{marginTop: '8px'}} title="Hapus foto" aria-label="Hapus foto">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  </button>
                </div>
              </div>
              <button className="btn" type="submit" id="tlSubmitBtn">Tambah Tonggak</button>
              <button className="btn light" type="button" id="tlCancelBtn" hidden>Batal</button>
            </form>
            <div className="tl-list" id="timelineList" />
            <div className="pager" id="timelineListPager" hidden />
          </div>
        </div>
      </section>
      <section id="view-info-guru" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="guruAddBtn">+ Tambah Guru / Staf</button>
        </div>
        <form className="crud-form form-solo" id="guruForm" hidden>
          <h3 id="guruFormTitle">Tambah Guru / Staf</h3>
          <p className="sub">Data ini tampil di halaman Guru &amp; Staf website.</p>
          <div className="field">
            <label htmlFor="gNama">Nama</label>
            <input id="gNama" type="text" placeholder="Nama lengkap" />
          </div>
          <div className="field">
            <label htmlFor="gKategori">Kategori</label>
            <select id="gKategori">
              <option>Guru</option>
              <option>Staf</option>
              <option>Manajerial</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="gJabatan">Jabatan / Mata pelajaran</label>
            <input id="gJabatan" type="text" placeholder="mis. Matematika" />
          </div>
          <div className="field">
            <label htmlFor="gFoto">Foto (opsional)</label>
            <input id="gFoto" type="file" accept="image/*" />
            <img id="gFotoPreview" className="upload-preview round" alt="Pratinjau foto guru atau staf" hidden />
            <div>
              <button className="icon-btn danger" type="button" id="gFotoRemove" hidden style={{marginTop: '8px'}} title="Hapus foto" aria-label="Hapus foto">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18" />
                  <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="field">
            <label htmlFor="gStatus">Status</label>
            <select id="gStatus">
              <option>Aktif</option>
              <option>Cuti</option>
            </select>
          </div>
          <button className="btn" type="submit" id="guruSubmitBtn">Tambah Data</button>
          <button className="btn light" type="button" id="guruCancelBtn" hidden>Batal</button>
        </form>
        <div className="table-card" id="guruListPanel">
          <div className="table-scroll">
            <table id="guruTable">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kategori</th>
                  <th>Jabatan / Mapel</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>
        </div>
        <div className="pager" id="guruListPanelPager" hidden />
      </section>
      <section id="view-artikel-create" hidden>
        <form id="artikelForm">
          <div className="article-editor">
            <div className="article-main">
              <div className="editor-card">
                <div className="editor-card-head">
                  <div>
                    <h3>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                      <span id="artikelFormHeading">Content</span>
                    </h3>
                    <p>Isi utama artikel yang tampil di website sekolah.</p>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="aJudul">Judul</label>
                  <input id="aJudul" type="text" placeholder="mis. SPMB 2027/2028 Resmi Dibuka" autoComplete="off" />
                </div>
                <div className="field">
                  <div className="field-row-meta">
                    <label htmlFor="aSlug" style={{marginBottom: '0'}}>Slug</label>
                    <span className="slug-auto-badge">Otomatis dari judul</span>
                  </div>
                  <div className="slug-wrap" style={{marginTop: '7px'}}>
                    <span className="slug-prefix">/artikel/</span>
                    <input id="aSlug" type="text" placeholder="slug-artikel" autoComplete="off" aria-label="Slug artikel (otomatis dari judul)" />
                  </div>
                  <p className="field-hint">Slug terisi otomatis mengikuti judul. Kamu tetap bisa mengubahnya manual.</p>
                </div>
                <div className="field">
                  <div className="field-row-meta">
                    <label htmlFor="aExcerpt" style={{marginBottom: '0'}}>Excerpt</label>
                    <span className="char-count" id="aExcerptCount">0 / 200</span>
                  </div>
                  <textarea id="aExcerpt" maxLength={200} rows={3} style={{marginTop: '7px'}} placeholder="Ringkasan singkat artikel — tampil di daftar artikel dan hasil pencarian…" />
                </div>
                <div className="field">
                  <div className="field-row-meta">
                    <label style={{marginBottom: '0'}}>Isi Artikel</label>
                    <button className="md-import-btn" type="button" id="mdImportBtn">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
                        <path d="M14 2.5v6h6" />
                        <path d="M12 18v-6" />
                        <path d="m9.5 14.5 2.5-2.5 2.5 2.5" />
                      </svg>
                      Import .md
                    </button>
                    <input id="mdImportFile" type="file" accept=".md,.markdown,.txt,text/markdown,text/plain" hidden />
                  </div>
                  <div className="rich-box" style={{marginTop: '7px'}}>
                    <div className="rich-toolbar" role="toolbar" aria-label="Format isi artikel">
                      <button className="rt-btn" type="button" data-cmd="bold" title="Tebal (Bold)" aria-label="Tebal">
                        <span className="b">B</span>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="italic" title="Miring (Italic)" aria-label="Miring">
                        <span className="i">I</span>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="underline" title="Garis bawah (Underline)" aria-label="Garis bawah">
                        <span className="u">U</span>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="strikeThrough" title="Coret (Strikethrough)" aria-label="Coret">
                        <span className="s">S</span>
                      </button>
                      <label className="rt-btn rt-color" title="Warna teks" aria-label="Warna teks">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                        <span className="bar" id="rtForeBar" />
                        <input type="color" id="rtForeColor" defaultValue="#e03131" tabIndex={-1} />
                      </label>
                      <label className="rt-btn rt-color" title="Warna sorotan teks (highlight)" aria-label="Warna sorotan teks">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 20l1.2-4.2L16.7 4.3a2.1 2.1 0 0 1 3 3L8.2 18.8 4 20Z" />
                          <path d="m14.8 6.2 3 3" />
                        </svg>
                        <span className="bar" id="rtHiBar" style={{background: '#ffd43b'}} />
                        <input type="color" id="rtHiColor" defaultValue="#ffd43b" tabIndex={-1} />
                      </label>
                      <span className="rt-sep" />
                      <button className="rt-btn on" type="button" data-block="P" title="Paragraf" aria-label="Paragraf">
                        <span className="pilcrow">¶</span>
                      </button>
                      <button className="rt-btn txt" type="button" data-block="H2" title="Heading 2">H2</button>
                      <button className="rt-btn txt" type="button" data-block="H3" title="Heading 3">H3</button>
                      <button className="rt-btn txt" type="button" data-block="H4" title="Heading 4">H4</button>
                      <span className="rt-sep" />
                      <button className="rt-btn" type="button" data-cmd="justifyLeft" title="Rata kiri" aria-label="Rata kiri">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 6h16" />
                          <path d="M4 12h9" />
                          <path d="M4 18h16" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="justifyCenter" title="Rata tengah" aria-label="Rata tengah">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 6h16" />
                          <path d="M7.5 12h9" />
                          <path d="M4 18h16" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="justifyRight" title="Rata kanan" aria-label="Rata kanan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 6h16" />
                          <path d="M11 12h9" />
                          <path d="M4 18h16" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="justifyFull" title="Rata kiri-kanan (justify)" aria-label="Rata kiri-kanan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 6h16" />
                          <path d="M4 12h16" />
                          <path d="M4 18h16" />
                        </svg>
                      </button>
                      <span className="rt-sep" />
                      <button className="rt-btn" type="button" data-cmd="insertUnorderedList" title="Daftar poin (bullet list)" aria-label="Daftar poin">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M9.5 6H20" />
                          <path d="M9.5 12H20" />
                          <path d="M9.5 18H20" />
                          <circle cx="5" cy="6" r="1.4" fill="currentColor" stroke="none" />
                          <circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" />
                          <circle cx="5" cy="18" r="1.4" fill="currentColor" stroke="none" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="insertOrderedList" title="Daftar nomor (numbered list)" aria-label="Daftar nomor">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M9.5 6H20" />
                          <path d="M9.5 12H20" />
                          <path d="M9.5 18H20" />
                          <text x="2.4" y="8.8" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">1</text>
                          <text x="2.4" y="14.8" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">2</text>
                          <text x="2.4" y="20.8" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">3</text>
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="outdent" title="Kurangi indent (Outdent)" aria-label="Kurangi indent">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 6h8" />
                          <path d="M12 12h8" />
                          <path d="M12 18h8" />
                          <path d="m6.5 8.5-3.5 3.5 3.5 3.5" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="indent" title="Tambah indent (Indent)" aria-label="Tambah indent">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 6h8" />
                          <path d="M12 12h8" />
                          <path d="M12 18h8" />
                          <path d="m3.5 8.5 3.5 3.5-3.5 3.5" />
                        </svg>
                      </button>
                      <span className="rt-sep" />
                      <button className="rt-btn" type="button" data-block="BLOCKQUOTE" title="Kutipan (Blockquote)" aria-label="Kutipan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M7.4 6.5C5 7.7 3.5 10 3.5 13.3c0 2.1 1.4 3.6 3.2 3.6 1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.7-2.9.3-1.1 1-2 2-2.6L7.4 6.5Zm9.2 0c-2.4 1.2-3.9 3.5-3.9 6.8 0 2.1 1.4 3.6 3.2 3.6 1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.7-2.9.3-1.1 1-2 2-2.6l-1.6-1.9Z" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" id="rtCodeInline" title="Kode sebaris (inline code)" aria-label="Kode sebaris">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m8.5 8-4 4 4 4" />
                          <path d="m15.5 8 4 4-4 4" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-block="PRE" title="Blok kode (code block)" aria-label="Blok kode">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4.5" width="18" height="15" rx="2" />
                          <path d="m7.5 9.5 3 3-3 3" />
                          <path d="M12.5 15.5H17" />
                        </svg>
                      </button>
                      <span className="rt-sep" />
                      <button className="rt-btn" type="button" id="rtLinkBtn" title="Sisipkan tautan (link)" aria-label="Sisipkan tautan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 13.5a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7.1l-1.7 1.7" />
                          <path d="M14 10.5a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7.1l1.7-1.7" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="unlink" title="Hapus tautan" aria-label="Hapus tautan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 13.5a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7.1l-1.7 1.7" />
                          <path d="M14 10.5a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7.1l1.7-1.7" />
                          <path d="m3 3 18 18" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" id="rtImageBtn" title="Sisipkan gambar" aria-label="Sisipkan gambar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="16" rx="2.5" />
                          <circle cx="9" cy="10" r="1.8" />
                          <path d="m4.5 18 5-5 3.5 3.5L16 13.5l3.5 3.5" />
                        </svg>
                      </button>
                      <input id="rtImageFile" type="file" accept="image/*" hidden />
                      <button className="rt-btn" type="button" id="rtTableBtn" title="Sisipkan tabel" aria-label="Sisipkan tabel">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="3" y="4.5" width="18" height="15" rx="1.5" />
                          <path d="M3 9.8h18" />
                          <path d="M3 14.6h18" />
                          <path d="M9.2 4.5v15" />
                          <path d="M14.8 4.5v15" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="insertHorizontalRule" title="Garis pemisah (horizontal rule)" aria-label="Garis pemisah">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 12h16" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="removeFormat" title="Hapus semua format" aria-label="Hapus semua format">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
                          <path d="M22 21H7" />
                          <path d="m5 11 9 9" />
                        </svg>
                      </button>
                      <span className="rt-spacer" />
                      <button className="rt-btn" type="button" data-cmd="undo" title="Urungkan (Undo)" aria-label="Urungkan">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 7v6h6" />
                          <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
                        </svg>
                      </button>
                      <button className="rt-btn" type="button" data-cmd="redo" title="Ulangi (Redo)" aria-label="Ulangi">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 7v6h-6" />
                          <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
                        </svg>
                      </button>
                    </div>
                    <div className="rt-linkbar" id="rtLinkBar" hidden>
                      <input id="rtLinkUrl" type="url" placeholder="Tempel URL tautan, mis. https://sekolahcendekia.sch.id" aria-label="URL tautan" />
                      <button className="btn" type="button" id="rtLinkApply">Terapkan</button>
                      <button className="btn light" type="button" id="rtLinkCancel">Batal</button>
                    </div>
                    <div id="aIsi" className="rich-body" contentEditable="true" role="textbox" aria-multiline="true" aria-label="Isi artikel" data-placeholder="Tulis isi artikel di sini…" />
                  </div>
                  <p className="field-hint">Format teks langsung dari toolbar, atau klik Import .md untuk mengisi isi artikel dari file Markdown.</p>
                </div>
              </div>
              <div className="editor-card">
                <div className="editor-card-head">
                  <div>
                    <h3>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.8-3.8" />
                      </svg>
                      SEO
                    </h3>
                    <p>Pengaturan agar artikel mudah ditemukan di Google.</p>
                  </div>
                </div>
                <div className="field">
                  <div className="field-row-meta">
                    <label htmlFor="aMetaTitle" style={{marginBottom: '0'}}>Meta Title</label>
                    <span className="char-count" id="aMetaTitleCount">0 / 60</span>
                  </div>
                  <input id="aMetaTitle" type="text" maxLength={70} style={{marginTop: '7px'}} placeholder="Judul di hasil pencarian (kosongkan = pakai judul artikel)" autoComplete="off" />
                </div>
                <div className="field">
                  <div className="field-row-meta">
                    <label htmlFor="aMetaDesc" style={{marginBottom: '0'}}>Meta Description</label>
                    <span className="char-count" id="aMetaDescCount">0 / 160</span>
                  </div>
                  <textarea id="aMetaDesc" maxLength={180} rows={3} style={{marginTop: '7px'}} placeholder="Deskripsi singkat di hasil pencarian…" />
                </div>
                <div className="field">
                  <label htmlFor="aCanonical">Canonical URL</label>
                  <input id="aCanonical" type="url" placeholder="https://sekolahcendekia.sch.id/artikel/slug-artikel" autoComplete="off" />
                  <p className="field-hint">Terisi otomatis dari slug. Isi hanya jika URL utama artikel berbeda.</p>
                </div>
                <div className="field">
                  <label>OG Image</label>
                  <div className="upload-drop">
                    <img id="aOgPreview" className="og-preview" alt="Pratinjau OG image artikel" hidden />
                    <div className="upload-empty" id="aOgEmpty">
                      <b>Belum ada OG image</b>
                      Gambar yang tampil saat artikel dibagikan ke media sosial. Disarankan 1200 × 630 px.
                    </div>
                    <input id="aOgImage" type="file" accept="image/*" aria-label="Unggah OG image" />
                  </div>
                </div>
              </div>
            </div>
            <div className="article-side">
              <div className="editor-card">
                <div className="editor-card-head">
                  <div>
                    <h3>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m22 2-7 20-4-9-9-4Z" />
                        <path d="M22 2 11 13" />
                      </svg>
                      Publish
                    </h3>
                    <p>Status dan jadwal terbit artikel.</p>
                  </div>
                </div>
                <div className="field">
                  <label>Status</label>
                  <div className="status-seg" role="radiogroup" aria-label="Status artikel">
                    <label>
                      <input type="radio" name="aStatus" id="aStatusDraft" value="Draft" defaultChecked />
                      <span className="status-dot" />
                      Draft
                    </label>
                    <label>
                      <input type="radio" name="aStatus" id="aStatusPublished" value="Published" />
                      <span className="status-dot" />
                      Published
                    </label>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="aPublishAt">Publish At</label>
                  <input id="aPublishAt" type="datetime-local" />
                  <p className="field-hint">Tanggal &amp; jam artikel terbit. Kosongkan untuk terbit sekarang saat status Published.</p>
                </div>
                <div className="publish-actions">
                  <button className="btn" type="submit" id="artikelSubmitBtn">Simpan Artikel</button>
                  <button className="btn light" type="button" id="artikelCancelBtn" hidden>Batal Edit</button>
                </div>
              </div>
              <div className="editor-card">
                <div className="editor-card-head">
                  <div>
                    <h3>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3.2" />
                        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0 1-1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.23.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
                      </svg>
                      Setting
                    </h3>
                    <p>Kategori, penulis, tag, dan cover artikel.</p>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="aKategori">Kategori</label>
                  <select id="aKategori" />
                </div>
                <div className="field">
                  <label htmlFor="aPenulis">Penulis</label>
                  <select id="aPenulis">
                    <option>Tim Redaksi</option>
                    <option>Dr. Ratna Wulandari, M.Pd.</option>
                    <option>Humas Sekolah</option>
                    <option>Admin Website</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="aTag">Tag</label>
                  <input id="aTag" type="text" placeholder="mis. spmb, pengumuman, 2027" autoComplete="off" />
                  <p className="field-hint">Pisahkan beberapa tag dengan koma.</p>
                  <div className="tag-preview" id="aTagPreview" />
                </div>
                <div className="field">
                  <label>Cover (Thumbnail)</label>
                  <div className="upload-drop">
                    <img id="aCoverPreview" className="cover-preview" alt="Pratinjau cover artikel" hidden />
                    <div className="upload-empty" id="aCoverEmpty">
                      <b>Belum ada cover</b>
                      Gambar utama artikel yang tampil di daftar dan halaman artikel.
                    </div>
                    <input id="aCover" type="file" accept="image/*" aria-label="Unggah cover artikel" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </section>
      <section id="view-artikel-list" hidden>
        <div className="view-head">
          <div className="art-filter" role="group" aria-label="Filter status artikel">
            <button className="art-filter-btn active" type="button" data-art-filter="Semua">
              Semua{' '}
              <span className="cnt" id="artCountAll" />
            </button>
            <button className="art-filter-btn" type="button" data-art-filter="Published">
              Published{' '}
              <span className="cnt" id="artCountPub" />
            </button>
            <button className="art-filter-btn" type="button" data-art-filter="Draft">
              Draft{' '}
              <span className="cnt" id="artCountDraft" />
            </button>
          </div>
          <button className="btn" type="button" id="newArtikelBtn">+ Buat Artikel</button>
        </div>
        <div className="table-card">
          <div className="table-scroll">
            <table id="artikelTable">
              <thead>
                <tr>
                  <th>Artikel</th>
                  <th>Kategori</th>
                  <th>Penulis</th>
                  <th>Tag</th>
                  <th>Publish</th>
                  <th>SEO</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>
        </div>
        <div className="pager" id="artikelPager" hidden />
      </section>
      <section id="view-artikel-kategori" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="artKatAddBtn">+ Tambah Kategori</button>
        </div>
        <form className="crud-form form-solo" id="artKatForm" hidden>
          <h3 id="artKatFormTitle">Tambah Kategori</h3>
          <p className="sub">Kategori dipakai saat membuat artikel.</p>
          <div className="field">
            <label htmlFor="akNama">Nama kategori</label>
            <input id="akNama" type="text" placeholder="mis. Kegiatan" />
          </div>
          <div className="field">
            <label htmlFor="akDesc">Deskripsi</label>
            <input id="akDesc" type="text" placeholder="Deskripsi singkat" />
          </div>
          <button className="btn" type="submit" id="artKatSubmitBtn">Tambah Kategori</button>
          <button className="btn light" type="button" id="artKatCancelBtn" hidden>Batal</button>
        </form>
        <div className="chip-list" id="artKatList" />
        <div className="pager" id="artKatListPager" hidden />
      </section>
      <section id="view-prestasi-list" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="prestasiAddBtn">+ Tambah Prestasi</button>
        </div>
        <form className="crud-form form-solo" id="prestasiForm" hidden>
          <h3 id="prestasiFormTitle">Tambah Prestasi</h3>
          <p className="sub">Catat pencapaian baru siswa atau sekolah.</p>
          <div className="field">
            <label htmlFor="pNama">Nama prestasi</label>
            <input id="pNama" type="text" placeholder="mis. Juara 1 Olimpiade Matematika" />
          </div>
          <div className="field">
            <label htmlFor="pPenerima">Penerima</label>
            <input id="pPenerima" type="text" placeholder="Nama siswa / tim" />
          </div>
          <div className="field">
            <label htmlFor="pBidang">Bidang</label>
            <select id="pBidang" />
          </div>
          <div className="field">
            <label htmlFor="pKategori">Kategori</label>
            <select id="pKategori" />
          </div>
          <div className="field">
            <label htmlFor="pTingkat">Tingkat</label>
            <select id="pTingkat">
              <option>Sekolah</option>
              <option>Kota</option>
              <option>Provinsi</option>
              <option>Nasional</option>
              <option>Internasional</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="pTahun">Tahun</label>
            <input id="pTahun" type="text" defaultValue="2026" />
          </div>
          <button className="btn" type="submit" id="prestasiSubmitBtn">Tambah Prestasi</button>
          <button className="btn light" type="button" id="prestasiCancelBtn" hidden>Batal</button>
        </form>
        <div className="table-card" id="prestasiListPanel">
          <div className="table-scroll">
            <table id="prestasiTable">
              <thead>
                <tr>
                  <th>Prestasi</th>
                  <th>Penerima</th>
                  <th>Bidang</th>
                  <th>Kategori</th>
                  <th>Tingkat</th>
                  <th>Tahun</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>
        </div>
        <div className="pager" id="prestasiListPanelPager" hidden />
      </section>
      <section id="view-prestasi-kategori" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="presKatAddBtn">+ Tambah Kategori</button>
        </div>
        <form className="crud-form form-solo" id="presKatForm" hidden>
          <h3 id="presKatFormTitle">Tambah Kategori</h3>
          <p className="sub">Kategori dipakai saat mencatat prestasi.</p>
          <div className="field">
            <label htmlFor="pkNama">Nama kategori</label>
            <input id="pkNama" type="text" placeholder="mis. Akademik" />
          </div>
          <div className="field">
            <label htmlFor="pkDesc">Deskripsi</label>
            <input id="pkDesc" type="text" placeholder="Deskripsi singkat" />
          </div>
          <button className="btn" type="submit" id="presKatSubmitBtn">Tambah Kategori</button>
          <button className="btn light" type="button" id="presKatCancelBtn" hidden>Batal</button>
        </form>
        <div className="chip-list" id="presKatList" />
        <div className="pager" id="presKatListPager" hidden />
      </section>
      <section id="view-prestasi-bidang" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="presBidangAddBtn">+ Tambah Bidang</button>
        </div>
        <form className="crud-form form-solo" id="presBidangForm" hidden>
          <h3 id="presBidangFormTitle">Tambah Bidang</h3>
          <p className="sub">Bidang dipakai saat mencatat prestasi.</p>
          <div className="field">
            <label htmlFor="pbNama">Nama bidang</label>
            <input id="pbNama" type="text" placeholder="mis. Olahraga" />
          </div>
          <div className="field">
            <label htmlFor="pbDesc">Deskripsi</label>
            <input id="pbDesc" type="text" placeholder="Deskripsi singkat" />
          </div>
          <button className="btn" type="submit" id="presBidangSubmitBtn">Tambah Bidang</button>
          <button className="btn light" type="button" id="presBidangCancelBtn" hidden>Batal</button>
        </form>
        <div className="chip-list" id="presBidangList" />
        <div className="pager" id="presBidangListPager" hidden />
      </section>
      <section id="view-pengaturan-user" hidden>
        <div className="view-head actions-only">
          <button className="btn" type="button" id="userAddBtn">+ Tambah User</button>
        </div>
        <form className="crud-form form-solo" id="userForm" hidden>
          <h3 id="userFormTitle">Tambah User</h3>
          <p className="sub">Atur siapa saja yang punya akses ke panel.</p>
          <div className="field">
            <label htmlFor="uNama">Nama</label>
            <input id="uNama" type="text" placeholder="Nama user" />
          </div>
          <div className="field">
            <label htmlFor="uEmail">Email</label>
            <input id="uEmail" type="email" placeholder="nama@sekolah.sch.id" />
          </div>
          <div className="field">
            <label htmlFor="uPeran">Peran</label>
            <select id="uPeran">
              <option>Admin</option>
              <option>Editor</option>
              <option>Guru</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="uStatus">Status</label>
            <select id="uStatus">
              <option>Aktif</option>
              <option>Nonaktif</option>
            </select>
          </div>
          <button className="btn" type="submit" id="userSubmitBtn">Tambah User</button>
          <button className="btn light" type="button" id="userCancelBtn" hidden>Batal</button>
        </form>
        <div className="table-card" id="userListPanel">
          <div className="table-scroll">
            <table id="userTable">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Peran</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>
        </div>
        <div className="pager" id="userListPanelPager" hidden />
      </section>
      <section id="view-pengaturan-fitur" hidden>
        <div className="chip-list" id="featureList" style={{maxWidth: '720px'}} />
        <div className="pager" id="featureListPager" hidden style={{maxWidth: '720px'}} />
      </section>
    </main>
  </div>
  <div className="modal-overlay" id="spmbPeriodModal" hidden>
    <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="spmbPeriodModalTitle">
      <div className="modal-head">
        <div>
          <h3 id="spmbPeriodModalTitle">Tambah Periode SPMB</h3>
          <p>Buat gelombang baru atau tahun ajaran baru. Periode lama tidak terhapus — datanya tetap tersimpan sebagai arsip.</p>
        </div>
        <button className="icon-btn" type="button" id="spmbPeriodModalClose" title="Tutup" aria-label="Tutup popup">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <form id="spmbPeriodForm">
        <div className="field-2col">
          <div className="field">
            <label htmlFor="npTahun">Tahun ajaran</label>
            <input id="npTahun" type="text" placeholder="mis. 2027/2028" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="npGelombang">Gelombang</label>
            <select id="npGelombang">
              <option value="1">Gelombang 1</option>
              <option value="2">Gelombang 2</option>
              <option value="3">Gelombang 3</option>
              <option value="4">Gelombang 4</option>
            </select>
          </div>
        </div>
        <div className="field-2col">
          <div className="field">
            <label htmlFor="npMulai">Tanggal dibuka</label>
            <input id="npMulai" type="date" />
          </div>
          <div className="field">
            <label htmlFor="npSelesai">Tanggal ditutup</label>
            <input id="npSelesai" type="date" />
          </div>
        </div>
        <div className="field-2col">
          <div className="field">
            <label htmlFor="npKuota">Kuota penerimaan (total kursi)</label>
            <input id="npKuota" type="number" min="1" step="1" inputMode="numeric" placeholder="mis. 320" />
          </div>
          <div className="field">
            <label htmlFor="npStatus">Status awal</label>
            <select id="npStatus" defaultValue="persiapan">
              <option value="persiapan">Persiapan (belum dibuka)</option>
              <option value="dibuka">Sedang Dibuka</option>
              <option value="ditutup">Ditutup</option>
            </select>
          </div>
        </div>
        <div className="field" style={{marginBottom: '4px'}}>
          <label className="check-line">
            <input type="checkbox" id="npAktif" defaultChecked />
            <span>
              Jadikan periode berjalan{' '}
              <small>Banner SPMB (di halaman ini dan di Ringkasan) dan filter tabel langsung pindah ke periode baru ini. Periode sebelumnya tetap ada di daftar sebagai arsip.</small>
            </span>
          </label>
        </div>
        <p className="field-hint">Alurnya: buat periode baru dengan status Persiapan, lalu saat pendaftaran dimulai ubah statusnya jadi Sedang Dibuka lewat tombol edit di banner. Kalau statusnya Ditutup, periode itu berhenti menerima pendaftar dan datanya hanya bisa dilihat atau diunduh.</p>
        <div className="modal-actions">
          <button className="btn light" type="button" id="spmbPeriodCancelBtn">Batal</button>
          <button className="btn" type="submit">Buat Periode</button>
        </div>
      </form>
    </div>
  </div>
  <div className="modal-overlay" id="spmbDeletePeriodModal" hidden>
    <div className="modal-card spmb-delete-modal" role="dialog" aria-modal="true" aria-labelledby="spmbDeletePeriodTitle" aria-describedby="spmbDeletePeriodWarning">
      <div className="modal-head">
        <div>
          <h3 id="spmbDeletePeriodTitle">Hapus periode?</h3>
          <p>Periode <b id="spmbDeletePeriodName" /> akan dihapus.</p>
        </div>
        <button className="icon-btn" type="button" id="spmbDeletePeriodClose" title="Tutup" aria-label="Batal menghapus periode">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="spmb-delete-warning" role="alert">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10.3 3.9 1.8 18.1A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4m0 4h.01" />
        </svg>
        <p id="spmbDeletePeriodWarning" />
      </div>
      <div className="modal-actions spmb-delete-actions">
        <div className="spmb-delete-export">
          <select className="select" id="spmbDeleteExportFormat" aria-label="Format data pendaftar" defaultValue="csv">
            <option value="csv">CSV</option>
            <option value="xlsx">XLSX</option>
            <option value="pdf">PDF</option>
          </select>
          <button className="btn light" type="button" id="spmbDeletePeriodDownloadBtn">Unduh Data</button>
        </div>
        <button className="btn danger" type="button" id="spmbDeletePeriodConfirmBtn">Lanjut Hapus</button>
      </div>
    </div>
  </div>
  <div className="toast" id="toast" role="status" aria-live="polite" />
    </>
  );
}
