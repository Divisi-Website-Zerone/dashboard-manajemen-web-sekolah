export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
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
        {children}
      </main>
    </div>
  );
}
