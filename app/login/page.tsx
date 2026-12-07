"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

type SchoolBrand = {
  name: string;
  logo: string | null;
};

const DEFAULT_SCHOOL_BRAND: SchoolBrand = {
  name: "Sekolah Cendekia",
  logo: null,
};
let cachedBrandStorageValue: string | null | undefined;
let cachedSchoolBrand = DEFAULT_SCHOOL_BRAND;
let cachedThumbnailStorageValue: string | null | undefined;
let cachedThumbnail: string | null = null;

function isSchoolBrand(value: unknown): value is SchoolBrand {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "logo" in value &&
    (typeof value.logo === "string" || value.logo === null)
  );
}

function getSchoolBrandSnapshot(): SchoolBrand {
  let savedBrand: string | null;
  try {
    savedBrand = window.localStorage.getItem("dashboard-school-brand");
  } catch (error) {
    console.error("Gagal membaca nama dan logo sekolah tersimpan:", error);
    return DEFAULT_SCHOOL_BRAND;
  }

  if (savedBrand === cachedBrandStorageValue) return cachedSchoolBrand;
  cachedBrandStorageValue = savedBrand;

  if (!savedBrand) {
    cachedSchoolBrand = DEFAULT_SCHOOL_BRAND;
    return cachedSchoolBrand;
  }

  try {
    const parsedBrand: unknown = JSON.parse(savedBrand);
    if (!isSchoolBrand(parsedBrand)) {
      throw new Error("Saved school brand has an invalid format");
    }

    cachedSchoolBrand = {
      name: parsedBrand.name.trim() || DEFAULT_SCHOOL_BRAND.name,
      logo: parsedBrand.logo,
    };
  } catch (error) {
    console.error("Gagal memuat nama dan logo sekolah tersimpan:", error);
    cachedSchoolBrand = DEFAULT_SCHOOL_BRAND;
  }
  return cachedSchoolBrand;
}

function getServerSchoolBrandSnapshot(): SchoolBrand {
  return DEFAULT_SCHOOL_BRAND;
}

function subscribeToSchoolBrand(callback: () => void) {
  const handleStorage = () => callback();
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}

function getThumbnailSnapshot(): string | null {
  let savedThumbnail: string | null;
  try {
    savedThumbnail = window.localStorage.getItem("dashboard-site-thumbnail");
  } catch (error) {
    console.error("Gagal membaca thumbnail tersimpan:", error);
    return null;
  }

  if (savedThumbnail === cachedThumbnailStorageValue) return cachedThumbnail;
  cachedThumbnailStorageValue = savedThumbnail;
  cachedThumbnail =
    savedThumbnail?.startsWith("data:image/") === true ? savedThumbnail : null;
  return cachedThumbnail;
}

function getServerThumbnailSnapshot(): null {
  return null;
}

/**
 * Halaman Login — Dashboard Management Website Sekolah
 * ------------------------------------------------------------
 * Komponen mandiri (Next.js App Router, "use client").
 * CSS disertakan lewat <style jsx> supaya tampilannya persis
 * sama dengan versi HTML-nya tanpa perlu file CSS tambahan.
 *
 * Cara pakai:
 * 1. Salin file ini ke proyek dashboard, mis. app/login/page.tsx
 *    (atau components/LoginPage.tsx lalu diimpor dari page).
 * 2. Letakkan foto sekolah di public/sekolah.jpg
 *    (atau ubah src <img> di bawah sesuai lokasi asetmu).
 * 3. Ganti handler handleSubmit dengan logika login aslimu
 *    (fetch ke API / server action / router.push ke dashboard).
 */

export default function LoginPage() {
  const router = useRouter();
  const schoolBrand = useSyncExternalStore(
    subscribeToSchoolBrand,
    getSchoolBrandSnapshot,
    getServerSchoolBrandSnapshot,
  );
  const schoolName = schoolBrand.name;
  const schoolLogo = schoolBrand.logo;
  const thumbnail = useSyncExternalStore(
    subscribeToSchoolBrand,
    getThumbnailSnapshot,
    getServerThumbnailSnapshot,
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errEmail, setErrEmail] = useState(false);
  const [errPass, setErrPass] = useState(false);
  const [feedback, setFeedback] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <main className="frame">
      {/* Kiri: foto sekolah */}
      <section className="photo" aria-label="Foto lingkungan sekolah">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail ?? "/hero-sekolah.jpg"}
          alt="Gedung sekolah bertingkat dengan halaman biru, dipenuhi siswa berseragam putih di pagi hari"
        />
        <div className="photo-caption">
          <span className="badge">
            <i />
            Dashboard Website Sekolah
          </span>
          <h2>Kelola website sekolah dari satu tempat.</h2>
          <p>
            Profil sekolah, artikel, program, prestasi, testimoni, sampai
            galeri — semua konten website bisa diatur dari sini.
          </p>
        </div>
      </section>

      {/* Kanan: kartu login */}
      <section className="panel">
        <div className="form-wrap">
          <div className="topbar">
            <div className="logo" aria-label={schoolName}>
              <span className="logo-mark" aria-hidden="true">
                {schoolLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={schoolLogo} alt="" />
                ) : (
                  <span>{schoolName.charAt(0).toUpperCase() || "S"}</span>
                )}
              </span>
              <span className="logo-name">{schoolName}</span>
            </div>
            <a
              className="back-btn"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setFeedback("Kembali ke website utama sekolah…");
                // TODO: ganti dengan router.push("/") atau href website utama.
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Kembali ke website
            </a>
          </div>

          <div className="center-group">
            <h1>Selamat datang</h1>
            <p className="sub">
              Senang bertemu lagi. Masuk dengan email dan kata sandi akun
              pengelola website sekolah untuk melanjutkan ke dashboard.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className={`field${errEmail ? " error" : ""}`}>
                <label htmlFor="identity">Email</label>
                <input
                  id="identity"
                  name="identity"
                  type="text"
                  inputMode="email"
                  autoComplete="username"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrEmail(false);
                  }}
                />
                <p className="err-msg">Isi dulu email kamu.</p>
              </div>

              <div className={`field${errPass ? " error" : ""}`}>
                <label htmlFor="password">Kata sandi</label>
                <input
                  id="password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Kata sandi"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrPass(false);
                  }}
                />
                <button
                  className="eye"
                  type="button"
                  aria-label={
                    showPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                  aria-pressed={showPass}
                  onClick={() => setShowPass((v) => !v)}
                >
                  {showPass ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9.9 4.24A9.5 9.5 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.39-1.61" />
                      <line x1="2" y1="2" x2="22" y2="22" />
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
                <p className="err-msg">Kata sandi belum diisi.</p>
              </div>

              <div className="row-between">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setFeedback(
                      "Tautan atur ulang kata sandi akan dikirim ke email yang terdaftar. Cek juga folder spam, ya."
                    );
                  }}
                >
                  Lupa kata sandi?
                </a>
              </div>

              <button className="btn-login" type="submit">
                Masuk
              </button>

              <div
                className={`feedback${feedback ? " show ok" : ""}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </div>
            </form>

            <p className="terms">
              Dengan masuk, kamu menyetujui <a href="#">Ketentuan Layanan</a>{" "}
              dan <a href="#">Kebijakan Privasi</a> sekolah.
            </p>
          </div>

          <p className="foot">
            Butuh akses?
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setFeedback(
                  "Akun pengelola dibuatkan oleh admin website sekolah. Hubungi admin kalau kamu belum punya akses, ya."
                );
              }}
            >
              <b>
                <i>Hubungi admin</i>
              </b>
            </a>
          </p>
        </div>
      </section>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");
      `}</style>
      <style jsx>{`
        .frame {
          --card: #ffffff;
          --ink: #1d1830;
          --ink-2: #453d63;
          --muted: #7c7595;
          --line: #e3ddf2;
          --field: #ffffff;
          --brand: #7c3aed;
          --brand-hover: #6d28d9;
          --brand-ink: #ffffff;
          --soft: #f1ebfd;
          --soft-2: #e2d7fb;
          --link: #7c3aed;
          --ok-ink: #4c1d95;
          --danger: #c0392b;
          --shadow: 0 24px 60px rgba(24, 8, 54, 0.35),
            0 4px 16px rgba(24, 8, 54, 0.18);
          font-family: "Plus Jakarta Sans", system-ui, -apple-system,
            "Segoe UI", sans-serif;
          color: var(--ink);
          background: #241145;
          position: relative;
          min-height: 100dvh;
          display: flex;
          justify-content: flex-end;
          align-items: stretch;
        }
        .frame a {
          color: var(--link);
          font-weight: 700;
          text-decoration: none;
        }
        .frame a:hover {
          text-decoration: underline;
        }

        /* ===== Foto sekolah sebagai latar full width ===== */
        .photo {
          position: absolute;
          inset: 0;
          background: #4c1d95;
        }
        .photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 62%;
          display: block;
        }
        .photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
              100deg,
              rgba(76, 29, 149, 0.28) 0%,
              rgba(30, 12, 64, 0.12) 45%,
              rgba(24, 8, 54, 0.42) 100%
            ),
            linear-gradient(
              180deg,
              rgba(24, 8, 54, 0) 52%,
              rgba(24, 8, 54, 0.55) 100%
            );
        }
        .photo-caption {
          position: absolute;
          left: 44px;
          bottom: 44px;
          z-index: 2;
          color: #fff;
          max-width: 520px;
        }
        .photo-caption .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.92);
          color: #4c1d95;
          font-size: 12.5px;
          font-weight: 700;
          padding: 8px 14px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .photo-caption .badge i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #7c3aed;
          display: block;
        }
        .photo-caption h2 {
          margin: 0 0 8px;
          font-size: clamp(26px, 3.2vw, 38px);
          line-height: 1.12;
          font-weight: 800;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.25);
          max-width: 16ch;
        }
        .photo-caption p {
          margin: 0;
          font-size: 15px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.92);
          max-width: 42ch;
        }

        /* ===== Panel form: putih kaca (glass) ===== */
        .panel {
          --card: #ffffff;
          --ink: #1d1830;
          --ink-2: #453d63;
          --muted: #6f6890;
          --line: rgba(124, 58, 237, 0.22);
          --field: rgba(255, 255, 255, 0.72);
          --soft: #f1ebfd;
          --soft-2: #e2d7fb;
          --link: #7c3aed;
          --ok-ink: #4c1d95;
          --danger: #c0392b;
          color: var(--ink);
          position: relative;
          z-index: 3;
          width: min(620px, 100%);
          margin: 26px;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.65);
          box-shadow: var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.7);
          background: rgba(255, 255, 255, 0.86);
          -webkit-backdrop-filter: blur(14px) saturate(1.35);
          backdrop-filter: blur(14px) saturate(1.35);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 44px 48px 36px;
        }
        .form-wrap {
          width: 100%;
          max-width: 460px;
          display: flex;
          flex-direction: column;
          min-height: 100%;
        }

        /* ===== Baris atas: logo kiri, tombol kembali kanan ===== */
        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 9px;
        }
        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex: none;
          font-size: 13px;
          font-weight: 700;
          color: var(--ink-2);
          transition: color 0.15s ease;
        }
        .back-btn :global(svg) {
          width: 15px;
          height: 15px;
        }
        .back-btn:hover {
          color: var(--ink);
          text-decoration: underline;
        }

        /* ===== Blok tengah: di tengah vertikal ===== */
        .center-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .logo-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: var(--brand);
          display: grid;
          place-items: center;
          flex: none;
        }
        .logo-mark :global(svg) {
          width: 20px;
          height: 20px;
        }
        .logo-mark img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: inherit;
        }
        .logo-mark span {
          color: #ffffff;
          font-size: 19px;
          font-weight: 800;
        }
        .logo-name {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--ink);
        }

        h1 {
          margin: 0 0 10px;
          text-align: center;
          font-size: clamp(36px, 4.4vw, 48px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -0.03em;
          white-space: nowrap;
        }
        .sub {
          margin: 0 0 28px;
          text-align: center;
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--muted);
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .field {
          position: relative;
        }
        .field label {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
        .field input {
          width: 100%;
          height: 54px;
          font: inherit;
          font-size: 15px;
          color: var(--ink);
          background: var(--field);
          border: 1.5px solid var(--line);
          border-radius: 999px;
          padding: 0 52px 0 22px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          box-sizing: border-box;
        }
        .field input::placeholder {
          color: var(--muted);
        }
        .field input:focus {
          border-color: var(--brand);
          box-shadow: 0 0 0 4px var(--soft-2);
        }
        .field.error input {
          border-color: var(--danger);
        }
        .eye {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          border: 0;
          border-radius: 50%;
          background: transparent;
          cursor: pointer;
          display: grid;
          place-items: center;
          color: var(--muted);
        }
        .eye:hover {
          background: var(--soft);
          color: var(--ink);
        }
        .eye :global(svg) {
          width: 20px;
          height: 20px;
        }
        .err-msg {
          display: none;
          font-size: 12.5px;
          color: var(--danger);
          margin: 6px 4px 0;
          font-weight: 600;
        }
        .field.error .err-msg {
          display: block;
        }

        .row-between {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin: 2px 4px 4px;
        }
        .row-between a {
          font-size: 13.5px;
        }

        .btn-login {
          border: 0;
          cursor: pointer;
          width: 100%;
          height: 54px;
          border-radius: 999px;
          background: var(--brand);
          color: var(--brand-ink);
          font: inherit;
          font-size: 15.5px;
          font-weight: 800;
          box-shadow: 0 3px 10px rgba(76, 29, 149, 0.35);
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .btn-login:hover {
          background: var(--brand-hover);
        }
        .btn-login:active {
          transform: scale(0.99);
        }
        .btn-login:focus-visible {
          outline: 2px solid var(--link);
          outline-offset: 3px;
        }

        .feedback {
          display: none;
          border-radius: 14px;
          padding: 12px 16px;
          font-size: 13.5px;
          font-weight: 600;
          line-height: 1.5;
        }
        .feedback.show {
          display: block;
        }
        .feedback.ok {
          background: var(--soft);
          color: var(--ok-ink);
          border: 1px solid var(--soft-2);
        }

        .terms {
          margin: 26px auto 0;
          text-align: center;
          font-size: 12.5px;
          line-height: 1.65;
          color: var(--muted);
          max-width: 32ch;
        }
        .terms a {
          font-size: 12.5px;
        }

        .foot {
          margin: 0;
          padding-top: 30px;
          text-align: center;
          font-size: 13.5px;
          color: var(--ink-2);
          font-weight: 600;
        }
        .foot a {
          margin-left: 5px;
        }

        @media (max-width: 1300px) {
          .photo-caption {
            max-width: 340px;
          }
          .photo-caption p {
            display: none;
          }
        }

        @media (max-width: 860px) {
          .frame {
            flex-direction: column;
            justify-content: flex-end;
          }
          .photo-caption {
            left: 20px;
            right: 20px;
            top: 22px;
            bottom: auto;
            max-width: none;
          }
          .photo-caption .badge {
            margin-bottom: 10px;
          }
          .photo-caption h2 {
            font-size: 24px;
            max-width: 24ch;
          }
          .panel {
            width: auto;
            margin: 14px;
            padding: 30px 22px 28px;
            align-items: flex-start;
            border-radius: 24px;
          }
          .form-wrap {
            max-width: 440px;
            margin: 0 auto;
          }
          .topbar {
            margin-bottom: 14px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .frame * {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
