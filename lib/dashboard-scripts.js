/* Verbatim client script from the Dashboard Management Sekolah preview export.
   Sample-photo data URIs were extracted to /public (hero-sekolah.jpg, foto-kelas.jpg).
   Loaded via dynamic import AFTER hydration (see app/page.tsx). */

(function(){
        /* Pagination: state global (dipakai semua list/tabel, maks 10 per halaman) */
        var PAGE_SIZE = 10;
        var pageState = {};
        var toastEl = document.getElementById('toast');
        var toastTimer = null;
        function toast(msg){
          toastEl.textContent = msg;
          toastEl.classList.add('show');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2800);
        }

        /* ---------- View switching ---------- */
        var titles = {
          overview: ['Selamat pagi, Bu Ratna!', 'Ini yang terjadi di website sekolahmu hari ini.'],
          'info-profil': ['Profil Sekolah', 'Identitas sekolah yang tampil di halaman profil website.'],
          'info-visimisi': ['Visi & Misi', 'Visi dan misi sekolah dalam satu halaman.'],
          'info-sejarah': ['Sejarah Sekolah', 'Cerita dan tonggak perjalanan sekolah.'],
          'info-guru': ['Guru dan Staf', 'Daftar guru dan staf yang tampil di website.'],
          ppdb: ['SPMB', 'Kelola calon siswa tahun ajaran 2027/2028.'],
          'spmb-periode': ['Daftar Periode SPMB', 'Semua gelombang & tahun ajaran penerimaan — buka/tutup lewat toggle di tiap kartu.'],
          'artikel-create': ['Buat Artikel', 'Tulis artikel baru untuk website sekolah.'],
          'artikel-list': ['Daftar Artikel', 'Semua artikel yang sudah dibuat.'],
          'artikel-kategori': ['Kategori Artikel', 'Kelompok artikel di website sekolah.'],
          'prestasi-list': ['Daftar Prestasi', 'Prestasi siswa dan sekolah.'],
          'prestasi-kategori': ['Kategori Prestasi', 'Kelompok prestasi: akademik, non-akademik, dan lainnya.'],
          'prestasi-bidang': ['Bidang Prestasi', 'Bidang lomba dan pencapaian.'],
          program: ['Program & Jurusan', 'Konten program yang tampil di website sekolah.'],
          testimoni: ['Testimoni', 'Ulasan orang tua & siswa untuk website.'],
          galeri: ['Galeri', 'Foto kegiatan dan dokumentasi sekolah yang tampil di website.'],
          'pengaturan-user': ['User', 'Akun yang bisa masuk ke panel ini.'],
          'pengaturan-fitur': ['Fitur Setting', 'Pilih menu yang dipakai di sidebar.']
        };
        var allViews = Object.keys(titles);
        var currentView = 'overview';
        var routeMap = {
          overview: '/dashboard',
          'info-profil': '/dashboard/profil',
          'info-visimisi': '/dashboard/visi-misi',
          'info-sejarah': '/dashboard/sejarah',
          'info-guru': '/dashboard/guru-dan-staf',
          ppdb: '/dashboard/spmb',
          'spmb-periode': '/dashboard/spmb/periode',
          'artikel-create': '/dashboard/artikel/buat',
          'artikel-list': '/dashboard/artikel/daftar',
          'artikel-kategori': '/dashboard/artikel/kategori',
          'prestasi-list': '/dashboard/prestasi/daftar',
          'prestasi-kategori': '/dashboard/prestasi/kategori',
          'prestasi-bidang': '/dashboard/prestasi/bidang',
          program: '/dashboard/program',
          testimoni: '/dashboard/testimoni',
          galeri: '/dashboard/galeri',
          'pengaturan-user': '/dashboard/pengaturan/user',
          'pengaturan-fitur': '/dashboard/pengaturan/fitur'
        };
        var viewByRoute = {};
        Object.keys(routeMap).forEach(function(name){ viewByRoute[routeMap[name]] = name; });
        function getViewFromPath(){
          var path = window.location.pathname.replace(/\/+$/, '') || '/';
          if (path === '/' || path === '/ringkasan') return 'overview';
          return viewByRoute[path] || 'overview';
        }
        function showView(name, updateUrl){
          currentView = name;
          if (updateUrl !== false && routeMap[name]){
            var nextUrl = routeMap[name];
            if (window.location.pathname.replace(/\/+$/, '') !== nextUrl){
              window.history.pushState({view:name}, '', nextUrl);
            }
          }
          allViews.forEach(function(v){
            var sec = document.getElementById('view-' + v);
            if (sec) sec.hidden = (v !== name);
          });
          document.querySelectorAll('[data-view]').forEach(function(b){
            b.classList.toggle('active', b.getAttribute('data-view') === name);
          });
          if (name === 'spmb-periode'){
            document.querySelectorAll('[data-view="ppdb"]').forEach(function(b){ b.classList.add('active'); });
          }
          document.querySelectorAll('.nav-group').forEach(function(g){
            var has = !!g.querySelector('[data-view="' + name + '"]');
            g.classList.toggle('has-active', has);
            if (has){
              document.querySelectorAll('.nav-group.open').forEach(function(o){ if (o !== g) o.classList.remove('open'); });
              g.classList.add('open');
            }
          });
          var t = titles[name];
          if (t){
            document.getElementById('greetingTitle').textContent = t[0];
            document.getElementById('greetingSub').textContent = t[1];
          }
          document.querySelector('.main').scrollTo({top:0, behavior:'smooth'});
        }
        document.querySelectorAll('[data-view]').forEach(function(b){
          b.addEventListener('click', function(){ showView(b.getAttribute('data-view')); });
        });
        window.addEventListener('popstate', function(){
          showView(getViewFromPath(), false);
        });
        showView(getViewFromPath(), false);
        document.querySelectorAll('[data-group-toggle]').forEach(function(b){
          b.addEventListener('click', function(){
            var g = b.closest('.nav-group');
            if (!g) return;
            var willOpen = !g.classList.contains('open');
            document.querySelectorAll('.nav-group.open').forEach(function(o){ o.classList.remove('open'); });
            if (willOpen) g.classList.add('open');
          });
        });

        var ICON_PENCIL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
        var ICON_TRASH = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>';
        var ICON_EYE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
        var ICON_EYE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.5 9.5 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/></svg>';
        /* ---------- Program cards ---------- */
        var programs = [
          {name:'MIPA', color:'#f59e0b', bg:'rgba(245,158,11,.13)', desc:'Sains, matematika, dan riset — dengan laboratorium lengkap dan olimpiade sains.', count:'4 program · 412 siswa', shown:true},
          {name:'Teknologi', color:'#8b5cf6', bg:'rgba(139,92,246,.12)', desc:'Koding, robotik, dan desain digital untuk bekal industri teknologi.', count:'3 program · 268 siswa', shown:true},
          {name:'Bahasa', color:'#ec4899', bg:'rgba(236,72,153,.11)', desc:'Bahasa Inggris, Mandarin, dan sastra — plus program pertukaran pelajar.', count:'2 program · 204 siswa', shown:true},
          {name:'Sosial', color:'#3b82f6', bg:'rgba(59,130,246,.11)', desc:'Ekonomi, geografi, dan kewirausahaan dengan praktik bisnis sejak dini.', count:'2 program · 236 siswa', shown:true},
          {name:'Seni', color:'#14b8a6', bg:'rgba(20,184,166,.11)', desc:'Musik, tari, dan seni rupa — ditutup pameran karya tahunan siswa.', count:'1 program · 110 siswa', shown:true}
        ];
        var progGrid = document.getElementById('progGrid');
        var progPalette = [
          {color:'#f59e0b', bg:'rgba(245,158,11,.13)'},
          {color:'#8b5cf6', bg:'rgba(139,92,246,.12)'},
          {color:'#ec4899', bg:'rgba(236,72,153,.11)'},
          {color:'#3b82f6', bg:'rgba(59,130,246,.11)'},
          {color:'#14b8a6', bg:'rgba(20,184,166,.11)'}
        ];
        /* Pattern batik kawung sebagai SVG data-URI, diwarnai warna program */
        function batikPattern(color){
          var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'><g fill='none' stroke='" + color + "' stroke-width='1.6' opacity='0.5'><circle cx='28' cy='28' r='13'/><circle cx='0' cy='0' r='13'/><circle cx='56' cy='0' r='13'/><circle cx='0' cy='56' r='13'/><circle cx='56' cy='56' r='13'/><circle cx='28' cy='28' r='4.5'/></g></svg>";
          return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
        }
        function addCategoryBatik(row, index){
          var palette = progPalette[index % progPalette.length];
          var strip = document.createElement('span');
          strip.className = 'category-card-batik';
          strip.setAttribute('aria-hidden', 'true');
          strip.style.backgroundColor = palette.bg;
          strip.style.backgroundImage = batikPattern(palette.color);
          row.classList.add('batik-category-card');
          row.prepend(strip);
          var icon = document.createElement('span');
          icon.className = 'category-card-dot';
          icon.setAttribute('aria-hidden', 'true');
          icon.style.backgroundColor = palette.bg;
          icon.style.setProperty('--category-dot-color', palette.color);
          row.querySelector('.t').prepend(icon);
        }
        function renderPrograms(){
          progGrid.innerHTML = '';
          var pg = pagerSlice('program', programs.length);
          programs.forEach(function(p, i){
            if (i < pg.from || i >= pg.to) return;
            var el = document.createElement('div');
            el.className = 'prog-item';
            el.innerHTML = '<div class="prog-batik" aria-hidden="true"></div>' +
              '<div class="prog-body"><div class="dotbig" style="background:' + p.bg + '"><span style="width:15px;height:15px;border-radius:50%;background:' + p.color + ';display:block"></span></div>' +
              '<h4></h4><p></p>' +
              '<div class="foot"><span class="count"></span></div></div>';
            var batikEl = el.querySelector('.prog-batik');
            batikEl.style.backgroundColor = p.bg;
            batikEl.style.backgroundImage = batikPattern(p.color);
            el.querySelector('h4').textContent = p.name;
            el.querySelector('p').textContent = p.desc;
            el.querySelector('.count').textContent = p.count;
            if (!p.shown) el.classList.add('not-shown');
            var actions = document.createElement('div');
            actions.className = 'prog-actions';
            var visibilityBtn = makeIconBtn(
              p.shown ? ICON_EYE : ICON_EYE_OFF,
              p.shown ? 'Sembunyikan dari website' : 'Tampilkan di website',
              p.shown ? 'shown' : '',
              function(){
                p.shown = !p.shown;
                renderPrograms();
                toast(p.shown ? 'Program "' + p.name + '" ditampilkan di website.' : 'Program "' + p.name + '" disembunyikan dari website.');
              }
            );
            actions.appendChild(visibilityBtn);
            actions.appendChild(makeBtn('Hapus', 'danger', function(){
              if (!window.confirm('Hapus program "' + p.name + '"?')) return;
              var programIndex = programs.indexOf(p);
              if (programIndex === -1) return;
              programs.splice(programIndex, 1);
              renderPrograms();
              toast('Program "' + p.name + '" dihapus.');
            }));
            el.querySelector('.foot').appendChild(actions);
            progGrid.appendChild(el);
          });
          if (!programs.length){
            var pe = document.createElement('div');
            pe.className = 'list-empty'; pe.textContent = 'Belum ada program.';
            progGrid.appendChild(pe);
          }
          renderPager('program', 'progGridPager', programs.length, renderPrograms);
        }
        renderPrograms();
        document.getElementById('progAddBtn').addEventListener('click', function(){
          document.getElementById('progForm').reset();
          openFormPanel('progForm', 'progGrid');
          document.getElementById('prNama').focus();
        });
        document.getElementById('progForm').addEventListener('submit', function(e){
          e.preventDefault();
          var nama = document.getElementById('prNama').value.trim();
          var desc = document.getElementById('prDesc').value.trim();
          var count = document.getElementById('prCount').value.trim();
          if (!nama) { toast('Nama program wajib diisi.'); return; }
          var pal = progPalette[programs.length % progPalette.length];
          programs.push({name:nama, color:pal.color, bg:pal.bg, desc:desc || 'Program baru sekolah.', count:count || 'Baru ditambahkan', shown:true});
          pageState.program = Math.ceil(programs.length / PAGE_SIZE);
          renderPrograms();
          closeFormPanel('progForm', 'progGrid');
          toast('Program "' + nama + '" ditambahkan.');
        });
        document.getElementById('progCancelBtn').addEventListener('click', function(){
          closeFormPanel('progForm', 'progGrid');
        });

        /* ---------- Testimoni ---------- */
        var testimonis = [
          {name:'Rina M.', meta:'Orang tua siswa · Kelas 7', stars:5, shown:true,
           q:'Pendaftaran online-nya gampang banget. Dari isi formulir sampai pengumuman semuanya jelas — anak saya langsung betah belajar di sini.'},
          {name:'Bapak Hendra S.', meta:'Orang tua siswa · Kelas 9', stars:5, shown:true,
           q:'Info nilai dan pengumuman selalu update di website. Sebagai orang tua, saya merasa dilibatkan dalam perkembangan anak.'},
          {name:'Nadia P.', meta:'Siswa · Kelas 8', stars:4, shown:false,
           q:'Kelas robotiknya seru! Website sekolah juga memudahkan lihat jadwal lomba dan pengumuman ekstrakurikuler.'}
        ];
        var testiList = document.getElementById('testiList');
        function renderTesti(){
          testiList.innerHTML = '';
          var pg = pagerSlice('testi', testimonis.length);
          testimonis.forEach(function(t, i){
            if (i < pg.from || i >= pg.to) return;
            var el = document.createElement('div');
            el.className = 'testi-item';
            var stars = '';
            for (var s = 0; s < 5; s++){ stars += s < t.stars ? '★' : '☆'; }
            el.innerHTML = '<span class="avatar" style="border-radius:50%"></span><div class="body">' +
              '<b style="font-size:13.5px"></b> <span style="font-size:11.5px;color:var(--muted)"></span>' +
              '<span class="stars" style="margin-left:8px"></span>' +
              '<p class="q"></p></div>';
            el.querySelector('.avatar').textContent = t.name.charAt(0);
            el.querySelector('b').textContent = t.name;
            el.querySelector('.body > span').textContent = '· ' + t.meta;
            el.querySelector('.stars').textContent = stars;
            el.querySelector('.q').textContent = '\u201C' + t.q + '\u201D';
            var btn = makeIconBtn(
              t.shown ? ICON_EYE : ICON_EYE_OFF,
              t.shown ? 'Sembunyikan dari website' : 'Tampilkan di website',
              t.shown ? 'shown' : '',
              function(){
                testimonis[i].shown = !testimonis[i].shown;
                renderTesti();
                toast(testimonis[i].shown ? 'Testimoni ditampilkan di website.' : 'Testimoni disembunyikan dari website.');
              }
            );
            el.appendChild(btn);
            testiList.appendChild(el);
          });
          if (!testimonis.length){
            var te = document.createElement('div');
            te.className = 'list-empty'; te.textContent = 'Belum ada testimoni.';
            testiList.appendChild(te);
          }
          renderPager('testi', 'testiListPager', testimonis.length, renderTesti);
        }
        renderTesti();
        document.getElementById('testiAddBtn').addEventListener('click', function(){
          document.getElementById('testiForm').reset();
          openFormPanel('testiForm', 'testiList');
          document.getElementById('tNama').focus();
        });
        document.getElementById('testiForm').addEventListener('submit', function(e){
          e.preventDefault();
          var nama = document.getElementById('tNama').value.trim();
          var meta = document.getElementById('tMeta').value.trim();
          var isi = document.getElementById('tIsi').value.trim();
          if (!nama || !isi) { toast('Nama dan isi testimoni wajib diisi.'); return; }
          testimonis.unshift({
            name: nama,
            meta: meta || 'Orang tua siswa',
            stars: parseInt(document.getElementById('tRating').value, 10) || 5,
            shown: document.getElementById('tTampil').value === 'ya',
            q: isi
          });
          pageState.testi = 1;
          renderTesti();
          closeFormPanel('testiForm', 'testiList');
          toast('Testimoni dari ' + nama + ' ditambahkan.');
        });
        document.getElementById('testiCancelBtn').addEventListener('click', function(){
          closeFormPanel('testiForm', 'testiList');
        });

        /* ---------- Laporan / CSV ---------- */
        function downloadCSV(filename, rows){
          var csv = rows.map(function(r){
            return r.map(function(c){ return '"' + String(c).replace(/"/g,'""') + '"'; }).join(',');
          }).join('\n');
          var blob = new Blob(['\ufeff' + csv], {type:'text/csv;charset=utf-8'});
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = filename;
          document.body.appendChild(a); a.click();
          setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
        }
        function collectPpdbRows(periodId){
          var rows = [['Nama','Asal Sekolah','Program','Periode','Tanggal Daftar','Status']];
          document.querySelectorAll('#ppdbTable tbody tr').forEach(function(tr){
            if (tr.hasAttribute('data-empty')) return;
            if (periodId !== 'semua' && tr.getAttribute('data-periode') !== periodId) return;
            var row = [];
            tr.querySelectorAll('td').forEach(function(td){ row.push(td.textContent.trim()); });
            rows.push(row);
          });
          return rows;
        }
        function preloadPpdbExport(format){
          if (format === 'xlsx') return import('exceljs');
          if (format === 'pdf') return Promise.all([import('jspdf'), import('jspdf-autotable')]);
          return Promise.resolve();
        }
        function downloadPpdbFile(format, filename, rows){
          if (format === 'csv'){
            downloadCSV(filename, rows);
            return Promise.resolve();
          }
          if (format === 'xlsx'){
            return preloadPpdbExport('xlsx').then(function(excelModule){
              var ExcelJS = excelModule.Workbook ? excelModule : excelModule.default;
              if (!ExcelJS || !ExcelJS.Workbook) throw new Error('ExcelJS Workbook export is unavailable.');
              var workbook = new ExcelJS.Workbook();
              var sheet = workbook.addWorksheet('Data SPMB');
              sheet.addRows(rows);
              sheet.getRow(1).font = {bold:true};
              rows[0].forEach(function(_, index){
                var maxLength = rows.reduce(function(max, row){
                  return Math.max(max, String(row[index] || '').length);
                }, 0);
                sheet.getColumn(index + 1).width = Math.min(Math.max(maxLength + 2, 14), 36);
              });
              return workbook.xlsx.writeBuffer().then(function(buffer){
                var blob = new Blob([buffer], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
                var url = URL.createObjectURL(blob);
                var link = document.createElement('a');
                link.href = url;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                setTimeout(function(){ URL.revokeObjectURL(url); link.remove(); }, 400);
              });
            });
          }
          if (format === 'pdf'){
            return preloadPpdbExport('pdf').then(function(modules){
              var jsPDF = modules[0].jsPDF || (modules[0].default && modules[0].default.jsPDF);
              var autoTable = modules[1].default || modules[1].autoTable;
              if (!jsPDF || typeof autoTable !== 'function') throw new Error('PDF export tools are unavailable.');
              var doc = new jsPDF({orientation:'landscape'});
              doc.text('Data Pendaftar SPMB', 14, 12);
              autoTable(doc, {
                head:[rows[0]],
                body:rows.slice(1),
                startY:18,
                styles:{fontSize:8,cellPadding:2},
                headStyles:{fillColor:[76,29,149]},
                margin:{left:14,right:14}
              });
              doc.save(filename);
            });
          }
          return Promise.reject(new Error('Format ekspor tidak didukung: ' + format));
        }
        function startPpdbDownload(format, filename, rows, successMessage){
          downloadPpdbFile(format, filename, rows).then(function(){
            toast(successMessage);
          }).catch(function(error){
            console.error('Gagal mengekspor data SPMB:', error);
            toast('Data gagal diunduh. Silakan coba lagi.');
          });
        }
        /* Unduh data mengikuti filter periode yang sedang dipilih */
        document.getElementById('exportPpdbBtn').addEventListener('click', function(){
          var selEl = document.getElementById('ppdbPeriodFilter');
          var sel = selEl ? selEl.value : 'semua';
          var format = document.getElementById('ppdbExportFormat').value;
          var rows = collectPpdbRows(sel);
          var fname = (sel === 'semua' ? 'rekap-spmb-semua-periode' : 'rekap-spmb-' + sel) + '.' + format;
          var periodLabel = sel === 'semua' ? 'semua periode' : selEl.options[selEl.selectedIndex].text;
          startPpdbDownload(format, fname, rows, 'Data pendaftar SPMB (' + periodLabel + ') diunduh sebagai ' + format.toUpperCase() + '.');
        });
        [document.getElementById('ppdbExportFormat'), document.getElementById('spmbDeleteExportFormat')].forEach(function(formatSelect){
          formatSelect.addEventListener('change', function(){
            preloadPpdbExport(this.value).catch(function(error){
              console.error('Gagal memuat format ekspor SPMB:', error);
              toast('Format unduhan gagal dimuat. Silakan coba lagi.');
            });
          });
        });

        /* ---------- Toolbar & misc ---------- */
        document.getElementById('bellBtn').addEventListener('click', function(){
          toast('3 notifikasi baru: 12 pendaftar SPMB, 1 testimoni menunggu, rekap SPP tersedia.');
          var dot = this.querySelector('.tb-dot'); if (dot) dot.remove();
        });
        document.getElementById('calBtn').addEventListener('click', function(){
          toast('Kalender: Penilaian Akhir Semester 4–12 Des 2026 · Libur mulai 22 Des 2026.');
        });
        document.getElementById('brandBtn').addEventListener('click', function(){
          toast('Satu sekolah terhubung di panel ini: ' + document.getElementById('brandName').textContent + '.');
        });
        document.getElementById('logoutBtn').addEventListener('click', function(){
          toast('Kamu sudah keluar dari panel. Sampai jumpa, Bu Ratna!');
          window.setTimeout(function(){ window.location.assign('/login'); }, 350);
        });
        document.getElementById('funnelPeriod').addEventListener('change', function(){
          toast('Funnel SPMB diperbarui untuk periode ' + this.value + '.');
        });

        /* ---------- Global search + pagination tabel SPMB ---------- */
        var searchInput = document.getElementById('globalSearch');
        function renderPpdb(){
          var tbl = document.getElementById('ppdbTable');
          if (!tbl) return;
          var q = searchInput.value.trim().toLowerCase();
          var selEl = document.getElementById('ppdbPeriodFilter');
          var sel = selEl ? selEl.value : 'semua';
          var rows = Array.prototype.slice.call(tbl.querySelectorAll('tbody tr')).filter(function(tr){ return !tr.hasAttribute('data-empty'); });
          var match = rows.filter(function(tr){
            var okPeriode = (sel === 'semua' || tr.getAttribute('data-periode') === sel);
            var okSearch = !q || tr.textContent.toLowerCase().indexOf(q) > -1;
            return okPeriode && okSearch;
          });
          var pg = pagerSlice('ppdb', match.length);
          rows.forEach(function(tr){ tr.style.display = 'none'; });
          match.slice(pg.from, pg.to).forEach(function(tr){ tr.style.display = ''; });
          var emptyRow = tbl.querySelector('tbody tr[data-empty]');
          if (emptyRow) emptyRow.style.display = match.length ? 'none' : '';
          renderPager('ppdb', 'ppdbPager', match.length, renderPpdb);
          if (typeof updateSpmbNotice === 'function') updateSpmbNotice();
        }
        var ppdbPeriodFilterEl = document.getElementById('ppdbPeriodFilter');
        if (ppdbPeriodFilterEl) ppdbPeriodFilterEl.addEventListener('change', function(){
          pageState.ppdb = 1;
          renderPpdb();
        });
        searchInput.addEventListener('input', function(){
          pageState.ppdb = 1;
          renderPpdb();
        });
        searchInput.addEventListener('keydown', function(e){
          if (e.key === 'Enter'){
            e.preventDefault();
            if (this.value.trim()){ showView('ppdb'); toast('Hasil pencarian di data SPMB untuk "' + this.value.trim() + '".'); }
          }
        });

        /* ---------- SPMB: data periode ---------- */
        var SPMB_STATUS_LABEL = { persiapan:'Persiapan', dibuka:'Sedang Dibuka', ditutup:'Ditutup' };
        var SPMB_BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
        var spmbDeletePeriodModal = document.getElementById('spmbDeletePeriodModal');
        var spmbDeletePeriodName = document.getElementById('spmbDeletePeriodName');
        var spmbDeletePeriodWarning = document.getElementById('spmbDeletePeriodWarning');
        var pendingSpmbDeletePeriod = null;
        var spmbPeriods = [
          {id:'2027-g1', tahun:'2027/2028', gelombang:1, title:'Periode SPMB Gelombang 1', desc:'Tahun Ajaran 2027/2028 · 1 Desember 2026 – 28 Februari 2027', kuota:320, status:'dibuka', mulai:'2026-12-01', selesai:'2027-02-28'},
          {id:'2026-g2', tahun:'2026/2027', gelombang:2, title:'Periode SPMB Gelombang 2', desc:'Tahun Ajaran 2026/2027 · 1 Juni 2026 – 15 Juli 2026', kuota:280, status:'ditutup', mulai:'2026-06-01', selesai:'2026-07-15'},
          {id:'2026-g1', tahun:'2026/2027', gelombang:1, title:'Periode SPMB Gelombang 1', desc:'Tahun Ajaran 2026/2027 · 5 Januari 2026 – 28 Februari 2026', kuota:300, status:'ditutup', mulai:'2026-01-05', selesai:'2026-02-28'},
          {id:'2025-g1', tahun:'2025/2026', gelombang:1, title:'Periode SPMB Gelombang 1', desc:'Tahun Ajaran 2025/2026 · 2 Desember 2024 – 14 Februari 2025', kuota:260, status:'ditutup', mulai:'2024-12-02', selesai:'2025-02-14'}
        ];
        var SPMB_CURRENT_PERIOD = '2027-g1';
        function getSpmbPeriod(id){
          for (var i = 0; i < spmbPeriods.length; i++){ if (spmbPeriods[i].id === id) return spmbPeriods[i]; }
          return null;
        }
        function getActiveSpmbPeriod(){ return getSpmbPeriod(SPMB_CURRENT_PERIOD) || spmbPeriods[0]; }
        function openSpmbDeletePeriodModal(period){
          pendingSpmbDeletePeriod = period;
          var registrantCount = spmbTerisiFor(period.id);
          spmbDeletePeriodName.textContent = period.tahun + ' · Gelombang ' + period.gelombang;
          spmbDeletePeriodWarning.textContent = registrantCount
            ? registrantCount + ' data pendaftar akan ikut dihapus. Unduh data terlebih dahulu jika ingin menyimpannya.'
            : 'Periode ini belum memiliki data pendaftar. Penghapusan tidak dapat dibatalkan.';
          if (period.id === SPMB_CURRENT_PERIOD){
            spmbDeletePeriodWarning.textContent += ' Periode berjalan akan diganti otomatis.';
          }
          spmbDeletePeriodModal.hidden = false;
          document.getElementById('spmbDeletePeriodDownloadBtn').focus();
        }
        function closeSpmbDeletePeriodModal(){
          spmbDeletePeriodModal.hidden = true;
          pendingSpmbDeletePeriod = null;
        }
        function downloadPendingSpmbPeriodData(){
          if (!pendingSpmbDeletePeriod){
            toast('Pilih periode yang akan diunduh.');
            return;
          }
          var period = pendingSpmbDeletePeriod;
          var format = document.getElementById('spmbDeleteExportFormat').value;
          startPpdbDownload(
            format,
            'rekap-spmb-' + period.id + '.' + format,
            collectPpdbRows(period.id),
            'Data pendaftar periode ' + period.tahun + ' · Gelombang ' + period.gelombang + ' diunduh sebagai ' + format.toUpperCase() + '.'
          );
        }
        function deletePendingSpmbPeriod(){
          var period = pendingSpmbDeletePeriod;
          if (!period){
            toast('Pilih periode yang akan dihapus.');
            return;
          }
          var periodIndex = spmbPeriods.indexOf(period);
          if (periodIndex === -1){
            closeSpmbDeletePeriodModal();
            toast('Periode sudah tidak tersedia.');
            return;
          }
          if (spmbPeriods.length <= 1){
            closeSpmbDeletePeriodModal();
            toast('Periode terakhir tidak dapat dihapus.');
            return;
          }
          document.querySelectorAll('#ppdbTable tbody tr').forEach(function(tr){
            if (tr.getAttribute('data-periode') === period.id) tr.remove();
          });
          spmbPeriods.splice(periodIndex, 1);
          if (period.id === SPMB_CURRENT_PERIOD) SPMB_CURRENT_PERIOD = spmbPeriods[0].id;
          closeSpmbDeletePeriodModal();
          pageState.spmbperiod = 1;
          pageState.ppdb = 1;
          renderSpmbBanner();
          renderPeriodFilter();
          renderPpdb();
          renderPeriodList();
          toast('Periode ' + period.tahun + ' · Gelombang ' + period.gelombang + ' dihapus.');
        }
        /* spmbState = cermin periode berjalan, dipakai banner SPMB */
        var spmbState = { title:'', desc:'', kuota:0, status:'dibuka' };
        function syncSpmbState(){
          var p = getActiveSpmbPeriod();
          if (!p) return;
          spmbState.title = p.title;
          spmbState.desc = p.desc;
          spmbState.kuota = p.kuota;
          spmbState.status = p.status;
        }
        function spmbTerisiFor(id){
          return document.querySelectorAll('#ppdbTable tbody tr[data-periode="' + id + '"]').length;
        }
        function spmbTerisi(){ return spmbTerisiFor(SPMB_CURRENT_PERIOD); }
        function formatTanggalID(iso){
          if (!iso) return '';
          var parts = String(iso).split('-');
          if (parts.length !== 3) return iso;
          var bln = SPMB_BULAN[parseInt(parts[1], 10) - 1] || parts[1];
          return parseInt(parts[2], 10) + ' ' + bln + ' ' + parts[0];
        }
        function periodDesc(tahun, mulai, selesai){
          var d = 'Tahun Ajaran ' + tahun;
          if (mulai && selesai) d += ' · ' + formatTanggalID(mulai) + ' – ' + formatTanggalID(selesai);
          else if (mulai) d += ' · mulai ' + formatTanggalID(mulai);
          return d;
        }
        function renderSpmbBanner(){
          syncSpmbState();
          var terisi = spmbTerisi();
          var sisa = Math.max(0, spmbState.kuota - terisi);
          document.querySelectorAll('.js-spmb-badge').forEach(function(b){
            b.textContent = SPMB_STATUS_LABEL[spmbState.status];
            b.className = 'spmb-badge js-spmb-badge st-' + spmbState.status;
          });
          document.querySelectorAll('.js-spmb-title').forEach(function(el){ el.textContent = spmbState.title; });
          document.querySelectorAll('.js-spmb-desc').forEach(function(el){ el.textContent = spmbState.desc; });
          document.querySelectorAll('.js-spmb-kuota').forEach(function(el){ el.textContent = spmbState.kuota; });
          document.querySelectorAll('.js-spmb-terisi').forEach(function(el){ el.textContent = terisi; });
          document.querySelectorAll('.js-spmb-sisa').forEach(function(el){ el.textContent = sisa; });
          if (typeof updateSpmbNotice === 'function') updateSpmbNotice();
        }
        /* ---------- SPMB: daftar periode, filter & status arsip ---------- */
        function renderPeriodFilter(){
          var selEl = document.getElementById('ppdbPeriodFilter');
          if (!selEl) return;
          var prev = selEl.value;
          selEl.innerHTML = '';
          spmbPeriods.forEach(function(p){
            var opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = (p.id === SPMB_CURRENT_PERIOD ? 'Periode berjalan · ' : '') + p.tahun + ' Gel. ' + p.gelombang;
            selEl.appendChild(opt);
          });
          var all = document.createElement('option');
          all.value = 'semua';
          all.textContent = 'Semua periode';
          selEl.appendChild(all);
          var exists = prev === 'semua' || !!getSpmbPeriod(prev);
          selEl.value = exists ? prev : SPMB_CURRENT_PERIOD;
        }
        function setActiveSpmbPeriod(id, silent){
          var p = getSpmbPeriod(id);
          if (!p) return;
          SPMB_CURRENT_PERIOD = id;
          renderSpmbBanner();
          renderPeriodFilter();
          renderPeriodList();
          var selEl = document.getElementById('ppdbPeriodFilter');
          if (selEl) selEl.value = id;
          pageState.ppdb = 1;
          renderPpdb();
          if (!silent) toast('Periode berjalan sekarang: ' + p.tahun + ' · Gelombang ' + p.gelombang + ' (' + SPMB_STATUS_LABEL[p.status] + ').');
        }
        function renderPeriodList(){
          var wrap = document.getElementById('spmbPeriodList');
          if (!wrap) return;
          wrap.innerHTML = '';
          var pg = pagerSlice('spmbperiod', spmbPeriods.length);
          spmbPeriods.forEach(function(p, i){
            if (i < pg.from || i >= pg.to) return;
            var terisi = spmbTerisiFor(p.id);
            var sisa = Math.max(0, p.kuota - terisi);
            var isActive = p.id === SPMB_CURRENT_PERIOD;
            var card = document.createElement('div');
            card.className = 'period-card' + (isActive ? ' active' : '');
            var periodPalette = progPalette[i % progPalette.length];
            var batik = document.createElement('div');
            batik.className = 'period-batik';
            batik.setAttribute('aria-hidden', 'true');
            batik.style.backgroundColor = periodPalette.bg;
            batik.style.backgroundImage = batikPattern(periodPalette.color);
            var content = document.createElement('div');
            content.className = 'period-card-content';
            var top = document.createElement('div');
            top.className = 'period-card-top';
            var titleWrap = document.createElement('div');
            var b = document.createElement('b');
            b.textContent = p.tahun + ' · Gelombang ' + p.gelombang;
            titleWrap.appendChild(b);
            if (isActive){
              var tag = document.createElement('span');
              tag.className = 'period-active-tag';
              tag.textContent = 'Periode berjalan';
              titleWrap.appendChild(tag);
            }
            var pill = document.createElement('span');
            pill.className = 'period-status ' + p.status;
            pill.textContent = SPMB_STATUS_LABEL[p.status];
            var tools = document.createElement('div');
            tools.className = 'period-card-tools';
            tools.appendChild(pill);
            var deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.className = 'icon-btn danger period-delete-btn';
            deleteBtn.title = 'Hapus periode';
            deleteBtn.setAttribute('aria-label', 'Hapus periode ' + p.tahun + ' Gelombang ' + p.gelombang);
            deleteBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>';
            deleteBtn.addEventListener('click', function(){
              var periodIndex = spmbPeriods.indexOf(p);
              if (periodIndex === -1){
                toast('Periode sudah tidak tersedia.');
                return;
              }
              if (spmbPeriods.length <= 1){
                toast('Periode terakhir tidak dapat dihapus.');
                return;
              }
              openSpmbDeletePeriodModal(p);
            });
            tools.appendChild(deleteBtn);
            titleWrap.className = 'period-card-title';
            top.appendChild(titleWrap);
            top.appendChild(tools);
            var meta = document.createElement('div');
            meta.className = 'period-meta';
            meta.textContent = p.desc;
            var stats = document.createElement('div');
            stats.className = 'period-stats';
            stats.innerHTML = '<span>Kuota <b></b></span><span>Terisi <b></b></span><span>Sisa <b></b></span><span>Pendaftar <b></b></span>';
            var vals = stats.querySelectorAll('b');
            vals[0].textContent = p.kuota;
            vals[1].textContent = terisi;
            vals[2].textContent = sisa;
            vals[3].textContent = terisi;
            var actions = document.createElement('div');
            actions.className = 'period-actions';
            var viewBtn = document.createElement('button');
            viewBtn.type = 'button';
            viewBtn.className = 'btn light small';
            viewBtn.textContent = 'Lihat data';
            viewBtn.addEventListener('click', function(){
              var selEl = document.getElementById('ppdbPeriodFilter');
              if (selEl) selEl.value = p.id;
              pageState.ppdb = 1;
              renderPpdb();
              showView('ppdb');
              toast('Menampilkan data pendaftar ' + p.tahun + ' · Gelombang ' + p.gelombang + '.');
            });
            actions.appendChild(viewBtn);
            if (!isActive){
              var actBtn = document.createElement('button');
              actBtn.type = 'button';
              actBtn.className = 'btn small';
              actBtn.textContent = 'Jadikan Periode Berjalan';
              actBtn.addEventListener('click', function(){ setActiveSpmbPeriod(p.id, false); });
              actions.appendChild(actBtn);
            }
            if (p.status === 'ditutup'){
              var archiveInfo = document.createElement('button');
              archiveInfo.type = 'button';
              archiveInfo.className = 'period-archive-info';
              archiveInfo.setAttribute('aria-label', 'Informasi arsip');
              var infoIcon = document.createElement('span');
              infoIcon.setAttribute('aria-hidden', 'true');
              infoIcon.textContent = 'i';
              var tooltip = document.createElement('span');
              tooltip.className = 'period-archive-tooltip';
              tooltip.id = 'period-archive-tooltip-' + p.id;
              tooltip.setAttribute('role', 'tooltip');
              tooltip.textContent = 'Arsip hanya bisa dilihat dan diunduh.';
              archiveInfo.setAttribute('aria-describedby', tooltip.id);
              archiveInfo.appendChild(infoIcon);
              archiveInfo.appendChild(tooltip);
              actions.appendChild(archiveInfo);
            }
            var toggleWrap = document.createElement('div');
            toggleWrap.className = 'period-toggle';
            var tLabel = document.createElement('span');
            tLabel.className = 'period-toggle-label';
            tLabel.textContent = p.status === 'dibuka' ? 'Penerimaan dibuka' : (p.status === 'persiapan' ? 'Persiapan' : 'Penerimaan ditutup');
            var sw = document.createElement('button');
            sw.type = 'button';
            sw.className = 'switch';
            sw.setAttribute('role', 'switch');
            sw.setAttribute('aria-checked', p.status === 'dibuka' ? 'true' : 'false');
            sw.setAttribute('aria-label', 'Buka/tutup penerimaan periode ' + p.tahun + ' Gelombang ' + p.gelombang);
            sw.title = p.status === 'dibuka' ? 'Klik untuk menutup penerimaan' : 'Klik untuk membuka penerimaan';
            sw.addEventListener('click', function(){
              p.status = (p.status === 'dibuka') ? 'ditutup' : 'dibuka';
              renderPeriodList();
              renderSpmbBanner();
              if (p.status === 'dibuka'){
                toast('Penerimaan ' + p.tahun + ' · Gelombang ' + p.gelombang + ' dibuka.');
              } else {
                toast('Penerimaan ' + p.tahun + ' · Gelombang ' + p.gelombang + ' ditutup — datanya jadi arsip, hanya bisa dilihat & diunduh.');
              }
            });
            toggleWrap.appendChild(tLabel);
            toggleWrap.appendChild(sw);
            actions.appendChild(toggleWrap);
            content.appendChild(top);
            content.appendChild(meta);
            content.appendChild(stats);
            content.appendChild(actions);
            card.appendChild(batik);
            card.appendChild(content);
            wrap.appendChild(card);
          });
          if (!spmbPeriods.length){
            var empty = document.createElement('div');
            empty.className = 'list-empty';
            empty.textContent = 'Belum ada periode. Buat lewat tombol Tambah Periode.';
            wrap.appendChild(empty);
          }
          renderPager('spmbperiod', 'spmbPeriodListPager', spmbPeriods.length, renderPeriodList);
        }
        function updateSpmbNotice(){
          var notice = document.getElementById('spmbNotice');
          if (!notice) return;
          var selEl = document.getElementById('ppdbPeriodFilter');
          var sel = selEl ? selEl.value : SPMB_CURRENT_PERIOD;
          var active = getActiveSpmbPeriod();
          var icon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
          var html = '';
          var cls = '';
          if (sel !== 'semua' && sel !== SPMB_CURRENT_PERIOD){
            var viewed = getSpmbPeriod(sel);
            if (viewed && viewed.status === 'ditutup'){
              cls = 'closed';
              html = '<b>Periode ' + viewed.tahun + ' · Gelombang ' + viewed.gelombang + ' sudah ditutup.</b>&nbsp;Datanya di bawah hanya bisa dilihat dan diunduh sebagai arsip — periode ini tidak menerima pendaftar baru.';
            }
          }
          if (!html && active){
            if (active.status === 'ditutup'){
              cls = 'closed';
              html = '<b>Periode berjalan (' + active.tahun + ' · Gelombang ' + active.gelombang + ') sudah ditutup.</b>&nbsp;Pendaftaran berhenti dan datanya jadi arsip. Untuk membuka pendaftaran lagi, buat gelombang atau tahun ajaran baru lewat tombol <b>Tambah Periode</b> di halaman <b>Daftar Periode</b>.';
            } else if (active.status === 'persiapan'){
              cls = 'prep';
              html = '<b>Periode berjalan masih Persiapan.</b>&nbsp;Pendaftaran belum dibuka. Kalau sudah siap menerima pendaftar, nyalakan toggle penerimaan di kartu periodenya pada halaman <b>Daftar Periode</b>.';
            }
          }
          if (html){
            notice.className = 'spmb-notice ' + cls;
            notice.innerHTML = icon + '<span>' + html + '</span>';
            notice.hidden = false;
          } else {
            notice.hidden = true;
            notice.innerHTML = '';
          }
        }
        /* ---------- SPMB: navigasi halaman Daftar Periode ---------- */
        document.getElementById('spmbPeriodsPageBtn').addEventListener('click', function(){ showView('spmb-periode'); });
        document.getElementById('spmbBackBtn').addEventListener('click', function(){ showView('ppdb'); });
        document.addEventListener('keydown', function(e){
          if (e.key === 'Escape' && spmbPeriodModal && !spmbPeriodModal.hidden) closeSpmbPeriodModal();
          if (e.key === 'Escape' && spmbDeletePeriodModal && !spmbDeletePeriodModal.hidden) closeSpmbDeletePeriodModal();
        });
        document.getElementById('spmbDeletePeriodClose').addEventListener('click', closeSpmbDeletePeriodModal);
        document.getElementById('spmbDeletePeriodDownloadBtn').addEventListener('click', downloadPendingSpmbPeriodData);
        document.getElementById('spmbDeletePeriodConfirmBtn').addEventListener('click', deletePendingSpmbPeriod);
        spmbDeletePeriodModal.addEventListener('click', function(e){
          if (e.target === spmbDeletePeriodModal) closeSpmbDeletePeriodModal();
        });

        /* ---------- SPMB: Tambah Periode ---------- */
        var spmbPeriodModal = document.getElementById('spmbPeriodModal');
        var npTahun = document.getElementById('npTahun');
        var npGelombang = document.getElementById('npGelombang');
        var npMulai = document.getElementById('npMulai');
        var npSelesai = document.getElementById('npSelesai');
        var npKuota = document.getElementById('npKuota');
        var npStatus = document.getElementById('npStatus');
        var npAktif = document.getElementById('npAktif');
        function suggestNextPeriod(){
          var active = getActiveSpmbPeriod();
          if (!active) return;
          var sameYear = spmbPeriods.filter(function(p){ return p.tahun === active.tahun; });
          var maxGel = 0;
          sameYear.forEach(function(p){ if (p.gelombang > maxGel) maxGel = p.gelombang; });
          if (maxGel < 4 && active.status === 'ditutup'){
            npTahun.value = active.tahun;
            npGelombang.value = String(maxGel + 1);
          } else {
            var parts = active.tahun.split('/');
            var y1 = parseInt(parts[0], 10);
            var y2 = parseInt(parts[1], 10);
            if (!isNaN(y1) && !isNaN(y2)) npTahun.value = (y1 + 1) + '/' + (y2 + 1);
            else npTahun.value = active.tahun;
            npGelombang.value = '1';
          }
          npKuota.value = active.kuota;
        }
        function openSpmbPeriodModal(){
          document.getElementById('spmbPeriodForm').reset();
          npStatus.value = 'persiapan';
          npAktif.checked = true;
          suggestNextPeriod();
          spmbPeriodModal.hidden = false;
          npTahun.focus();
          npTahun.select();
        }
        function closeSpmbPeriodModal(){ spmbPeriodModal.hidden = true; }
        document.getElementById('spmbAddPeriodBtn').addEventListener('click', openSpmbPeriodModal);
        document.getElementById('spmbPeriodModalClose').addEventListener('click', closeSpmbPeriodModal);
        document.getElementById('spmbPeriodCancelBtn').addEventListener('click', closeSpmbPeriodModal);
        spmbPeriodModal.addEventListener('click', function(e){ if (e.target === spmbPeriodModal) closeSpmbPeriodModal(); });
        document.getElementById('spmbPeriodForm').addEventListener('submit', function(e){
          e.preventDefault();
          var tahun = npTahun.value.trim();
          if (!tahun){ toast('Tahun ajaran wajib diisi, mis. 2027/2028.'); npTahun.focus(); return; }
          var gelombang = parseInt(npGelombang.value, 10) || 1;
          var kuota = parseInt(npKuota.value, 10);
          if (isNaN(kuota) || kuota < 1){ toast('Kuota penerimaan harus angka 1 atau lebih.'); npKuota.focus(); return; }
          var mulai = npMulai.value;
          var selesai = npSelesai.value;
          if ((mulai && !selesai) || (!mulai && selesai)){ toast('Isi tanggal dibuka dan tanggal ditutup dua-duanya.'); return; }
          if (mulai && selesai && selesai < mulai){ toast('Tanggal ditutup tidak boleh sebelum tanggal dibuka.'); npSelesai.focus(); return; }
          var dup = spmbPeriods.some(function(p){ return p.tahun === tahun && p.gelombang === gelombang; });
          if (dup){ toast('Periode ' + tahun + ' Gelombang ' + gelombang + ' sudah ada. Pilih gelombang atau tahun ajaran lain.'); npGelombang.focus(); return; }
          var baseId = tahun.split('/')[0] + '-g' + gelombang;
          var newId = baseId;
          var suffix = 2;
          while (getSpmbPeriod(newId)){ newId = baseId + '-' + suffix; suffix++; }
          var newPeriod = {
            id: newId,
            tahun: tahun,
            gelombang: gelombang,
            title: 'Periode SPMB Gelombang ' + gelombang,
            desc: periodDesc(tahun, mulai, selesai),
            kuota: kuota,
            status: npStatus.value,
            mulai: mulai,
            selesai: selesai
          };
          spmbPeriods.unshift(newPeriod);
          pageState.spmbperiod = 1;
          var jadikanAktif = npAktif.checked;
          closeSpmbPeriodModal();
          if (jadikanAktif){
            setActiveSpmbPeriod(newId, true);
            toast('Periode baru dibuat dan jadi periode berjalan: ' + tahun + ' · Gelombang ' + gelombang + ' (' + SPMB_STATUS_LABEL[newPeriod.status] + ').');
          } else {
            renderPeriodFilter();
            renderPeriodList();
            toast('Periode baru dibuat: ' + tahun + ' · Gelombang ' + gelombang + ' (' + SPMB_STATUS_LABEL[newPeriod.status] + '). Aktifkan lewat Daftar Periode bila siap.');
          }
        });
        renderPeriodFilter();
        renderSpmbBanner();
        renderPeriodList();
        renderPpdb();

        /* ---------- Bidang prestasi: peta jaringan interaktif ---------- */
        var bidangMap = document.getElementById('bidangMap');
        if (bidangMap){
          var bidangNodes = Array.prototype.slice.call(bidangMap.querySelectorAll('.node'));
          bidangMap.addEventListener('mousemove', function(e){
            var r = bidangMap.getBoundingClientRect();
            if (!r.width || !r.height) return;
            var dx = (e.clientX - r.left) / r.width - .5;
            var dy = (e.clientY - r.top) / r.height - .5;
            bidangNodes.forEach(function(n){
              var d = parseFloat(n.getAttribute('data-depth') || '8');
              n.style.setProperty('--px', (dx * d).toFixed(1) + 'px');
              n.style.setProperty('--py', (dy * d).toFixed(1) + 'px');
            });
          });
          bidangMap.addEventListener('mouseleave', function(){
            bidangNodes.forEach(function(n){
              n.style.setProperty('--px', '0px');
              n.style.setProperty('--py', '0px');
            });
          });
        }

        /* ---------- Helpers CRUD ---------- */
        /* Semua tombol aksi per item = ikon saja (label jadi tooltip + aria-label) */
        function makeBtn(label, cls, fn){
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'icon-btn' + (cls && cls.indexOf('danger') > -1 ? ' danger' : '');
          b.innerHTML = label === 'Hapus' ? ICON_TRASH : ICON_PENCIL;
          b.title = label;
          b.setAttribute('aria-label', label);
          b.addEventListener('click', fn);
          return b;
        }
        function makeIconBtn(icon, title, cls, fn){
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'icon-btn' + (cls ? ' ' + cls : '');
          b.innerHTML = icon;
          b.title = title;
          b.setAttribute('aria-label', title);
          b.addEventListener('click', fn);
          return b;
        }

        /* ---------- Pagination: maksimal 10 data per halaman ---------- */
        function pagerSlice(key, total){
          var pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
          var cur = pageState[key] || 1;
          if (cur > pages) cur = pages;
          if (cur < 1) cur = 1;
          pageState[key] = cur;
          return {from:(cur - 1) * PAGE_SIZE, to:Math.min(total, cur * PAGE_SIZE), cur:cur, pages:pages};
        }
        function renderPager(key, containerId, total, rerender){
          var el = document.getElementById(containerId);
          if (!el) return;
          var pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
          var cur = pageState[key] || 1;
          if (cur > pages) cur = pages;
          if (cur < 1) cur = 1;
          pageState[key] = cur;
          el._shouldShow = total > PAGE_SIZE;
          el.hidden = !el._shouldShow;
          el.innerHTML = '';
          if (!el._shouldShow) return;
          var info = document.createElement('span');
          info.className = 'pager-info';
          info.textContent = 'Menampilkan ' + ((cur - 1) * PAGE_SIZE + 1) + '–' + Math.min(total, cur * PAGE_SIZE) + ' dari ' + total + ' data · Halaman ' + cur + ' dari ' + pages;
          el.appendChild(info);
          var nav = document.createElement('span');
          nav.className = 'pager-nav';
          function navBtn(label, ariaLabel, page, opts){
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pager-btn' + (opts && opts.active ? ' active' : '');
            b.innerHTML = label;
            b.setAttribute('aria-label', ariaLabel);
            if (opts && opts.disabled){ b.disabled = true; }
            else { b.addEventListener('click', function(){ pageState[key] = page; rerender(); }); }
            return b;
          }
          nav.appendChild(navBtn('‹', 'Halaman sebelumnya', cur - 1, {disabled: cur <= 1}));
          var nums = [];
          for (var p = 1; p <= pages; p++){
            if (p === 1 || p === pages || Math.abs(p - cur) <= 1) nums.push(p);
            else if (nums[nums.length - 1] !== '…') nums.push('…');
          }
          nums.forEach(function(n){
            if (n === '…'){
              var s = document.createElement('span');
              s.className = 'pager-ellipsis'; s.textContent = '…';
              nav.appendChild(s);
            } else {
              nav.appendChild(navBtn(String(n), 'Halaman ' + n, n, {active: n === cur}));
            }
          });
          nav.appendChild(navBtn('›', 'Halaman berikutnya', cur + 1, {disabled: cur >= pages}));
          el.appendChild(nav);
        }
        function chipRow(title, sub){
          var el = document.createElement('div');
          el.className = 'chip-row';
          el.innerHTML = '<span class="t"><b></b><span></span></span>';
          el.querySelector('b').textContent = title;
          el.querySelector('.t span').textContent = sub || '';
          var acts = document.createElement('span');
          acts.className = 'row-actions';
          el.appendChild(acts);
          el._acts = acts;
          return el;
        }
        function statusSpan(txt){
          var cls = txt === 'Aktif' || txt === 'Terbit' || txt === 'Published' ? 'st-ok' : (txt === 'Draf' || txt === 'Draft' ? 'st-wait' : 'st-no');
          return '<span class="status ' + cls + '">' + txt + '</span>';
        }
        /* Daftar dulu, form dibuka lewat tombol Tambah / Ubah.
           Selama form terbuka, tombol Tambah di pojok kanan atas berubah jadi
           tombol Kembali (form sudah punya tombol Simpan sendiri di dalam card). */
        var FORM_PANELS = {
          progForm:{btn:'progAddBtn', list:'progGrid', cancel:'progCancelBtn'},
          testiForm:{btn:'testiAddBtn', list:'testiList', cancel:'testiCancelBtn'},
          timelineForm:{btn:'tlAddBtn', list:'timelineList', cancel:'tlCancelBtn'},
          guruForm:{btn:'guruAddBtn', list:'guruListPanel', cancel:'guruCancelBtn'},
          artKatForm:{btn:'artKatAddBtn', list:'artKatList', cancel:'artKatCancelBtn'},
          presKatForm:{btn:'presKatAddBtn', list:'presKatList', cancel:'presKatCancelBtn'},
          presBidangForm:{btn:'presBidangAddBtn', list:'presBidangList', cancel:'presBidangCancelBtn'},
          prestasiForm:{btn:'prestasiAddBtn', list:'prestasiListPanel', cancel:'prestasiCancelBtn'},
          galeriAddPanel:{btn:'galeriAddBtn', list:'galeriGrid', cancel:'galeriCancelBtn'},
          userForm:{btn:'userAddBtn', list:'userListPanel', cancel:'userCancelBtn'}
        };
        var BACK_BTN_HTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>Kembali';
        function setAddBtnBack(formId, isBack){
          var cfg = FORM_PANELS[formId]; if (!cfg) return;
          var btn = document.getElementById(cfg.btn); if (!btn) return;
          if (isBack){
            if (btn.getAttribute('data-add-label') === null) btn.setAttribute('data-add-label', btn.innerHTML);
            btn.innerHTML = BACK_BTN_HTML;
            btn.classList.add('light');
            btn.setAttribute('data-back-for', formId);
          } else {
            var orig = btn.getAttribute('data-add-label');
            if (orig !== null) btn.innerHTML = orig;
            btn.classList.remove('light');
            btn.removeAttribute('data-back-for');
          }
        }
        document.addEventListener('click', function(e){
          var t = e.target;
          var btn = (t && t.closest) ? t.closest('[data-back-for]') : null;
          if (!btn) return;
          var formId = btn.getAttribute('data-back-for');
          var cfg = FORM_PANELS[formId]; if (!cfg) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          var cancelBtn = document.getElementById(cfg.cancel);
          if (cancelBtn) cancelBtn.click();
          else closeFormPanel(formId, cfg.list);
        }, true);
        function openFormPanel(formId, listId){
          var f = document.getElementById(formId); if (f) f.hidden = false;
          var l = document.getElementById(listId); if (l) l.hidden = true;
          var pg = document.getElementById(listId + 'Pager'); if (pg) pg.hidden = true;
          setAddBtnBack(formId, true);
          document.querySelector('.main').scrollTo({top:0, behavior:'smooth'});
        }
        function closeFormPanel(formId, listId){
          var f = document.getElementById(formId); if (f) f.hidden = true;
          var l = document.getElementById(listId); if (l) l.hidden = false;
          var pg = document.getElementById(listId + 'Pager'); if (pg) pg.hidden = !pg._shouldShow;
          setAddBtnBack(formId, false);
        }

        /* ---------- Profil Sekolah (kartu + form edit) ---------- */
        var profilData = {
          nama: 'Sekolah Cendekia',
          jenjang: ['SMP', 'SMA'],
          kepala: 'Dr. Ratna Wulandari, M.Pd.',
          akreditasi: 'A',
          berdiri: '1998',
          alamat: 'Jl. Pendidikan No. 12, Jakarta Selatan',
          maps: 'https://www.google.com/maps/search/?api=1&query=Sekolah+Cendekia+Jakarta+Selatan',
          email: 'info@sekolahcendekia.sch.id',
          telp: '(021) 555-0112',
          logo: null,
          deskripsi: 'Sekolah Cendekia adalah sekolah swasta di Jakarta yang menekankan akademik unggul, karakter, dan kreativitas sejak 1998.'
        };
        var schoolBrandStorageKey = 'dashboard-school-brand';
        try {
          var savedSchoolBrand = window.localStorage.getItem(schoolBrandStorageKey);
          if (savedSchoolBrand) {
            var parsedSchoolBrand = JSON.parse(savedSchoolBrand);
            if (parsedSchoolBrand && typeof parsedSchoolBrand === 'object') {
              if (typeof parsedSchoolBrand.name === 'string' && parsedSchoolBrand.name.trim()) {
                profilData.nama = parsedSchoolBrand.name.trim();
              }
              if (typeof parsedSchoolBrand.logo === 'string' || parsedSchoolBrand.logo === null) {
                profilData.logo = parsedSchoolBrand.logo;
              }
            }
          }
        } catch (error) {
          console.error('Gagal memuat nama dan logo sekolah tersimpan:', error);
        }
        var profilLogoData = null;
        /* Sidebar (menu samping): nama + logo mengikuti Profil Sekolah */
        function syncBrand(name, logo){
          var nm = (name || '').trim() || 'Sekolah Cendekia';
          var nameEl = document.getElementById('brandName');
          nameEl.textContent = nm;
          nameEl.title = nm;
          var box = document.getElementById('brandLogo');
          var initial = document.getElementById('brandInitial');
          var img = document.getElementById('brandLogoImg');
          if (logo){
            img.src = logo;
            img.alt = 'Logo ' + nm;
            img.hidden = false;
            initial.hidden = true;
            box.classList.add('has-logo');
          } else {
            img.hidden = true;
            img.removeAttribute('src');
            img.alt = '';
            initial.hidden = false;
            initial.textContent = nm.charAt(0).toUpperCase() || 'S';
            box.classList.remove('has-logo');
          }
        }
        function syncBrandFromProfil(){ syncBrand(profilData.nama, profilData.logo); }
        function previewBrandFromForm(){
          var n = document.getElementById('fNama').value.trim() || profilData.nama;
          syncBrand(n, profilLogoData);
        }
        function renderProfil(){
          var headFields = document.getElementById('profilHeadFields');
          var rows = document.getElementById('profilRows');
          headFields.innerHTML = '';
          rows.innerHTML = '';
          function field(container, cls, label, build){
            var el = document.createElement('div');
            el.className = cls;
            var l = document.createElement('span');
            l.className = 'p-lbl'; l.textContent = label;
            var v = document.createElement('div');
            v.className = 'p-val';
            build(v);
            el.appendChild(l); el.appendChild(v);
            container.appendChild(el);
          }
          function txt(t){ return function(v){ v.textContent = t || '—'; }; }
          var logoCard = document.getElementById('profilLogoCard');
          logoCard.innerHTML = '';
          var logoLbl = document.createElement('span');
          logoLbl.className = 'p-lbl'; logoLbl.textContent = 'Logo Sekolah';
          var logoStage = document.createElement('div');
          logoStage.className = 'logo-stage';
          if (profilData.logo){
            var logoImg = document.createElement('img');
            logoImg.src = profilData.logo;
            logoImg.alt = 'Logo ' + profilData.nama;
            logoStage.appendChild(logoImg);
          } else {
            var logoNone = document.createElement('span');
            logoNone.className = 'logo-none';
            logoNone.textContent = 'Belum ada logo';
            logoStage.appendChild(logoNone);
          }
          logoCard.appendChild(logoLbl);
          logoCard.appendChild(logoStage);
          field(headFields, 'profil-field', 'Nama Sekolah', txt(profilData.nama));
          field(headFields, 'profil-field', 'Jenjang', function(v){
            if (!profilData.jenjang.length){ v.textContent = '—'; return; }
            profilData.jenjang.forEach(function(j){
              var c = document.createElement('span');
              c.className = 'jchip'; c.textContent = j;
              v.appendChild(c);
            });
          });
          field(headFields, 'profil-field', 'Kepala Sekolah', txt(profilData.kepala));
          field(headFields, 'profil-field', 'Akreditasi', txt(profilData.akreditasi));
          field(headFields, 'profil-field', 'Tahun Berdiri', txt(profilData.berdiri));
          field(headFields, 'profil-field', 'Telepon', txt(profilData.telp));
          field(headFields, 'profil-field', 'Email Sekolah', txt(profilData.email));
          field(rows, 'profil-card', 'Alamat', txt(profilData.alamat));
          field(rows, 'profil-card', 'Lokasi di Google Maps', function(v){
            if (!profilData.maps){ v.textContent = '—'; return; }
            var a = document.createElement('a');
            a.href = profilData.maps; a.target = '_blank'; a.rel = 'noopener';
            a.className = 'maps-link'; a.textContent = 'Buka di Google Maps';
            v.appendChild(a);
          });
          field(rows, 'profil-card', 'Deskripsi Sekolah', txt(profilData.deskripsi));
        }
        function setLogoPreview(){
          var pv = document.getElementById('fLogoPreview');
          var empty = document.getElementById('fLogoEmpty');
          var rm = document.getElementById('fLogoRemove');
          var nama = document.getElementById('fNama').value.trim() || profilData.nama;
          pv.alt = 'Logo ' + nama;
          document.getElementById('fLogoAlt').textContent = 'Logo ' + nama;
          if (profilLogoData){ pv.src = profilLogoData; pv.hidden = false; empty.hidden = true; rm.hidden = false; }
          else { pv.hidden = true; pv.removeAttribute('src'); empty.hidden = false; rm.hidden = true; }
          previewBrandFromForm();
        }
        document.getElementById('fLogo').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function(){ profilLogoData = r.result; setLogoPreview(); };
          r.readAsDataURL(f);
        });
        document.getElementById('fLogoRemove').addEventListener('click', function(){
          profilLogoData = null;
          document.getElementById('fLogo').value = '';
          setLogoPreview();
        });
        document.getElementById('fNama').addEventListener('input', setLogoPreview);
        function fillProfilForm(){
          document.getElementById('fNama').value = profilData.nama;
          document.querySelectorAll('input[name="fJenjang"]').forEach(function(cb){
            cb.checked = profilData.jenjang.indexOf(cb.value) > -1;
          });
          document.getElementById('fKepala').value = profilData.kepala;
          document.getElementById('fAkreditasi').value = profilData.akreditasi;
          document.getElementById('fBerdiri').value = profilData.berdiri;
          document.getElementById('fAlamat').value = profilData.alamat;
          document.getElementById('fMaps').value = profilData.maps;
          document.getElementById('fEmail').value = profilData.email;
          document.getElementById('fTelp').value = profilData.telp;
          document.getElementById('fDeskripsi').value = profilData.deskripsi;
          profilLogoData = profilData.logo || null;
          document.getElementById('fLogo').value = '';
          setLogoPreview();
        }
        document.getElementById('profilEditBtn').addEventListener('click', function(){
          fillProfilForm();
          document.getElementById('profilForm').hidden = false;
          document.getElementById('profilHeadCard').hidden = true;
          document.getElementById('profilRows').hidden = true;
          document.querySelector('.main').scrollTo({top:0, behavior:'smooth'});
          document.getElementById('fNama').focus();
        });
        document.getElementById('profilCancelBtn').addEventListener('click', function(){
          document.getElementById('profilForm').hidden = true;
          document.getElementById('profilHeadCard').hidden = false;
          document.getElementById('profilRows').hidden = false;
          syncBrandFromProfil();
        });
        document.getElementById('profilForm').addEventListener('submit', function(e){
          e.preventDefault();
          var jenjang = [];
          document.querySelectorAll('input[name="fJenjang"]:checked').forEach(function(cb){ jenjang.push(cb.value); });
          profilData = {
            nama: document.getElementById('fNama').value.trim() || 'Sekolah Cendekia',
            jenjang: jenjang,
            kepala: document.getElementById('fKepala').value.trim(),
            akreditasi: document.getElementById('fAkreditasi').value,
            berdiri: document.getElementById('fBerdiri').value.trim(),
            alamat: document.getElementById('fAlamat').value.trim(),
            maps: document.getElementById('fMaps').value.trim(),
            email: document.getElementById('fEmail').value.trim(),
            telp: document.getElementById('fTelp').value.trim(),
            logo: profilLogoData,
            deskripsi: document.getElementById('fDeskripsi').value.trim()
          };
          var brandSaved = true;
          try {
            window.localStorage.setItem(schoolBrandStorageKey, JSON.stringify({
              name: profilData.nama,
              logo: profilData.logo
            }));
          } catch (error) {
            brandSaved = false;
            console.error('Gagal menyimpan nama dan logo sekolah:', error);
          }
          syncBrandFromProfil();
          renderProfil();
          document.getElementById('profilForm').hidden = true;
          document.getElementById('profilHeadCard').hidden = false;
          document.getElementById('profilRows').hidden = false;
          toast(brandSaved
            ? 'Profil sekolah disimpan — nama dan logo di menu samping kini mengikuti "' + profilData.nama + '".'
            : 'Profil diperbarui, tetapi nama dan logo gagal disimpan untuk halaman lain. Coba gunakan logo yang lebih kecil.');
        });
        renderProfil();
        syncBrandFromProfil();

        /* ---------- Visi & Misi (1 halaman CRUD) ---------- */
        document.getElementById('visiForm').addEventListener('submit', function(e){
          e.preventDefault();
          var v = document.getElementById('vmVisi').value.trim();
          if (!v) return;
          document.getElementById('visiText').textContent = v;
          document.getElementById('visiForm').hidden = true;
          toast('Visi sekolah diperbarui.');
        });
        document.getElementById('visiEditBtn').addEventListener('click', function(){
          document.getElementById('visiForm').hidden = false;
          document.getElementById('vmVisi').focus();
        });
        document.getElementById('visiCancelBtn').addEventListener('click', function(){
          document.getElementById('vmVisi').value = document.getElementById('visiText').textContent;
          document.getElementById('visiForm').hidden = true;
        });
        var misiItems = [
          'Menyelenggarakan pembelajaran yang aktif, kreatif, dan berpusat pada siswa.',
          'Menanamkan karakter jujur, disiplin, dan peduli melalui keteladanan sehari-hari.',
          'Mengembangkan bakat dan prestasi siswa di bidang akademik maupun non-akademik.',
          'Membangun kemitraan yang kuat dengan orang tua dan masyarakat.'
        ];
        var misiEdit = -1;
        var misiList = document.getElementById('misiList');
        function renderMisi(){
          misiList.innerHTML = '';
          var pg = pagerSlice('misi', misiItems.length);
          misiItems.forEach(function(m, i){
            if (i < pg.from || i >= pg.to) return;
            var row = document.createElement('div');
            row.className = 'vm-misi-row';
            row.innerHTML = '<span class="vm-num"></span><span class="vm-txt"></span>';
            row.querySelector('.vm-num').textContent = i + 1;
            row.querySelector('.vm-txt').textContent = m;
            var acts = document.createElement('span');
            acts.className = 'row-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              misiEdit = i;
              document.getElementById('misiInput').value = misiItems[i];
              document.getElementById('misiSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('misiCancelBtn').hidden = false;
              document.getElementById('misiForm').hidden = false;
              document.getElementById('misiInput').focus();
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              misiItems.splice(i, 1);
              if (misiEdit === i) resetMisiForm();
              renderMisi();
              toast('Butir misi dihapus.');
            }));
            row.appendChild(acts);
            misiList.appendChild(row);
          });
          renderPager('misi', 'misiListPager', misiItems.length, renderMisi);
        }
        function resetMisiForm(){
          misiEdit = -1;
          document.getElementById('misiInput').value = '';
          document.getElementById('misiSubmitBtn').textContent = 'Tambah Misi';
          document.getElementById('misiCancelBtn').hidden = true;
        }
        document.getElementById('misiForm').addEventListener('submit', function(e){
          e.preventDefault();
          var v = document.getElementById('misiInput').value.trim();
          if (!v) return;
          if (misiEdit >= 0){ misiItems[misiEdit] = v; toast('Butir misi diperbarui.'); }
          else { misiItems.push(v); pageState.misi = Math.ceil(misiItems.length / PAGE_SIZE); toast('Butir misi ditambahkan.'); }
          resetMisiForm();
          renderMisi();
          document.getElementById('misiForm').hidden = true;
        });
        document.getElementById('misiCancelBtn').addEventListener('click', function(){
          resetMisiForm();
          document.getElementById('misiForm').hidden = true;
        });
        document.getElementById('misiAddBtn').addEventListener('click', function(){
          resetMisiForm();
          document.getElementById('misiForm').hidden = false;
          document.getElementById('misiInput').focus();
        });
        renderMisi();

        /* ---------- Sejarah + tonggak ---------- */
        document.getElementById('sejarahForm').addEventListener('submit', function(e){
          e.preventDefault();
          var v = document.getElementById('sejarahText').value.trim();
          if (!v) return;
          document.getElementById('sejarahPreview').textContent = v;
          document.getElementById('sejarahForm').hidden = true;
          toast('Teks sejarah diperbarui.');
        });
        document.getElementById('sejarahEditBtn').addEventListener('click', function(){
          document.getElementById('sejarahForm').hidden = false;
          document.getElementById('sejarahText').focus();
        });
        document.getElementById('sejarahCancelBtn').addEventListener('click', function(){
          document.getElementById('sejarahText').value = document.getElementById('sejarahPreview').textContent;
          document.getElementById('sejarahForm').hidden = true;
        });
        var timeline = [
          {tahun:'1998', teks:'Sekolah berdiri dengan 4 ruang kelas dan 86 siswa.', img:null},
          {tahun:'2005', teks:'Gedung kedua dan laboratorium sains selesai dibangun.', img:'/hero-sekolah.jpg'},
          {tahun:'2014', teks:'Akreditasi A pertama diraih.', img:null},
          {tahun:'2023', teks:'Jumlah siswa melampaui 1.200 dan pendaftaran beralih penuh ke online.', img:null}
        ];
        var tlEdit = -1;
        var tlFotoData = null;
        var tlList = document.getElementById('timelineList');
        function setTlFotoPreview(){
          var pv = document.getElementById('tlFotoPreview');
          var rm = document.getElementById('tlFotoRemove');
          if (tlFotoData){ pv.src = tlFotoData; pv.hidden = false; rm.hidden = false; }
          else { pv.hidden = true; rm.hidden = true; pv.removeAttribute('src'); }
        }
        document.getElementById('tlFoto').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function(){ tlFotoData = r.result; setTlFotoPreview(); };
          r.readAsDataURL(f);
        });
        document.getElementById('tlFotoRemove').addEventListener('click', function(){
          tlFotoData = null;
          document.getElementById('tlFoto').value = '';
          setTlFotoPreview();
        });
        function renderTimeline(){
          tlList.innerHTML = '';
          var pg = pagerSlice('timeline', timeline.length);
          timeline.forEach(function(t, i){
            if (i < pg.from || i >= pg.to) return;
            var row = document.createElement('div');
            row.className = 'tl-item';
            row.innerHTML = '<span class="tl-dot"></span><span class="tl-year"></span><p class="tl-text"></p>';
            row.querySelector('.tl-year').textContent = t.tahun;
            row.querySelector('.tl-text').textContent = t.teks;
            if (t.img){
              var im = document.createElement('img');
              im.className = 'tl-img'; im.src = t.img; im.alt = 'Foto tonggak sejarah tahun ' + t.tahun;
              row.appendChild(im);
            }
            var acts = document.createElement('div');
            acts.className = 'row-actions tl-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              tlEdit = i;
              document.getElementById('tlTahun').value = timeline[i].tahun;
              document.getElementById('tlTeks').value = timeline[i].teks;
              tlFotoData = timeline[i].img || null;
              document.getElementById('tlFoto').value = '';
              setTlFotoPreview();
              document.getElementById('tlSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('tlCancelBtn').hidden = false;
              openFormPanel('timelineForm', 'timelineList');
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              timeline.splice(i, 1);
              if (tlEdit === i) resetTlForm();
              renderTimeline();
              toast('Tonggak sejarah dihapus.');
            }));
            row.appendChild(acts);
            tlList.appendChild(row);
          });
          renderPager('timeline', 'timelineListPager', timeline.length, renderTimeline);
        }
        function resetTlForm(){
          tlEdit = -1;
          document.getElementById('tlTahun').value = '';
          document.getElementById('tlTeks').value = '';
          tlFotoData = null;
          document.getElementById('tlFoto').value = '';
          setTlFotoPreview();
          document.getElementById('tlSubmitBtn').textContent = 'Tambah Tonggak';
          document.getElementById('tlCancelBtn').hidden = true;
        }
        document.getElementById('timelineForm').addEventListener('submit', function(e){
          e.preventDefault();
          var th = document.getElementById('tlTahun').value.trim();
          var tx = document.getElementById('tlTeks').value.trim();
          if (!th || !tx) return;
          if (tlEdit >= 0){ timeline[tlEdit] = {tahun:th, teks:tx, img:tlFotoData}; toast('Tonggak diperbarui.'); }
          else { timeline.push({tahun:th, teks:tx, img:tlFotoData}); pageState.timeline = Math.ceil(timeline.length / PAGE_SIZE); toast('Tonggak ditambahkan.'); }
          resetTlForm();
          renderTimeline();
          closeFormPanel('timelineForm', 'timelineList');
        });
        document.getElementById('tlCancelBtn').addEventListener('click', function(){
          resetTlForm();
          closeFormPanel('timelineForm', 'timelineList');
        });
        document.getElementById('tlAddBtn').addEventListener('click', function(){
          resetTlForm();
          openFormPanel('timelineForm', 'timelineList');
          document.getElementById('tlTahun').focus();
        });
        renderTimeline();

        /* ---------- Guru dan Staf ---------- */
        var guruData = [
          {nama:'Dr. Ratna Wulandari, M.Pd.', kat:'Manajerial', jab:'Kepala Sekolah', status:'Aktif', foto:null},
          {nama:'Budi Santoso, S.Pd.', kat:'Guru', jab:'Matematika', status:'Aktif', foto:null},
          {nama:'Sari Dewi, S.Pd.', kat:'Guru', jab:'Bahasa Inggris', status:'Aktif', foto:null},
          {nama:'Andi Pratama, S.Kom.', kat:'Guru', jab:'Informatika', status:'Aktif', foto:null},
          {nama:'Fitri Rahmawati', kat:'Staf', jab:'Tata Usaha', status:'Aktif', foto:null},
          {nama:'Joko Purnomo', kat:'Staf', jab:'Perpustakaan', status:'Cuti', foto:null}
        ];
        var guruEdit = -1;
        var gFotoData = null;
        function setGFotoPreview(){
          var pv = document.getElementById('gFotoPreview');
          var rm = document.getElementById('gFotoRemove');
          if (gFotoData){ pv.src = gFotoData; pv.hidden = false; rm.hidden = false; }
          else { pv.hidden = true; rm.hidden = true; pv.removeAttribute('src'); }
        }
        document.getElementById('gFoto').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function(){ gFotoData = r.result; setGFotoPreview(); };
          r.readAsDataURL(f);
        });
        document.getElementById('gFotoRemove').addEventListener('click', function(){
          gFotoData = null;
          document.getElementById('gFoto').value = '';
          setGFotoPreview();
        });
        function renderGuru(){
          var tb = document.querySelector('#guruTable tbody');
          tb.innerHTML = '';
          var pg = pagerSlice('guru', guruData.length);
          guruData.forEach(function(g, i){
            if (i < pg.from || i >= pg.to) return;
            var tr = document.createElement('tr');
            tr.innerHTML = '<td></td><td></td><td></td><td>' + statusSpan(g.status) + '</td>';
            var cell = document.createElement('span');
            cell.className = 'person-cell';
            var av = document.createElement('span');
            av.className = 'avatar person-av';
            if (g.foto){
              var im = document.createElement('img');
              im.src = g.foto; im.alt = 'Foto ' + g.nama;
              av.appendChild(im);
            } else {
              av.textContent = g.nama.charAt(0);
            }
            var nm = document.createElement('span');
            nm.className = 'nm'; nm.textContent = g.nama;
            cell.appendChild(av); cell.appendChild(nm);
            tr.children[0].appendChild(cell);
            tr.children[1].textContent = g.kat;
            tr.children[2].textContent = g.jab;
            var td = document.createElement('td');
            var acts = document.createElement('span'); acts.className = 'row-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              guruEdit = i;
              document.getElementById('gNama').value = g.nama;
              document.getElementById('gKategori').value = g.kat;
              document.getElementById('gJabatan').value = g.jab;
              document.getElementById('gStatus').value = g.status;
              gFotoData = g.foto || null;
              document.getElementById('gFoto').value = '';
              setGFotoPreview();
              document.getElementById('guruSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('guruCancelBtn').hidden = false;
              document.getElementById('guruFormTitle').textContent = 'Ubah Guru / Staf';
              openFormPanel('guruForm', 'guruListPanel');
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              guruData.splice(i, 1);
              if (guruEdit === i) resetGuruForm();
              renderGuru();
              toast('Data guru/staf dihapus.');
            }));
            td.appendChild(acts);
            tr.appendChild(td);
            tb.appendChild(tr);
          });
          if (!guruData.length){
            var er = document.createElement('tr');
            er.className = 'art-empty-row';
            var ec = document.createElement('td');
            ec.colSpan = 5; ec.textContent = 'Belum ada data guru / staf.';
            er.appendChild(ec); tb.appendChild(er);
          }
          renderPager('guru', 'guruListPanelPager', guruData.length, renderGuru);
        }
        function resetGuruForm(){
          guruEdit = -1;
          document.getElementById('guruForm').reset();
          gFotoData = null;
          setGFotoPreview();
          document.getElementById('guruSubmitBtn').textContent = 'Tambah Data';
          document.getElementById('guruCancelBtn').hidden = true;
          document.getElementById('guruFormTitle').textContent = 'Tambah Guru / Staf';
        }
        document.getElementById('guruForm').addEventListener('submit', function(e){
          e.preventDefault();
          var d = {
            nama: document.getElementById('gNama').value.trim(),
            kat: document.getElementById('gKategori').value,
            jab: document.getElementById('gJabatan').value.trim(),
            status: document.getElementById('gStatus').value,
            foto: gFotoData
          };
          if (!d.nama || !d.jab) { toast('Nama dan jabatan wajib diisi.'); return; }
          if (guruEdit >= 0){ guruData[guruEdit] = d; toast('Data guru/staf diperbarui.'); }
          else { guruData.push(d); pageState.guru = Math.ceil(guruData.length / PAGE_SIZE); toast('Data guru/staf ditambahkan.'); }
          resetGuruForm();
          renderGuru();
          closeFormPanel('guruForm', 'guruListPanel');
        });
        document.getElementById('guruCancelBtn').addEventListener('click', function(){
          resetGuruForm();
          closeFormPanel('guruForm', 'guruListPanel');
        });
        document.getElementById('guruAddBtn').addEventListener('click', function(){
          resetGuruForm();
          openFormPanel('guruForm', 'guruListPanel');
          document.getElementById('gNama').focus();
        });
        renderGuru();

        /* ---------- Artikel: kategori, buat, daftar ---------- */
        var artKategori = [
          {nama:'Berita Sekolah', desc:'Kabar dan pengumuman resmi sekolah.'},
          {nama:'Kegiatan', desc:'Dokumentasi kegiatan siswa dan guru.'},
          {nama:'Prestasi', desc:'Berita pencapaian siswa dan sekolah.'}
        ];
        var articles = [
          {judul:'SPMB 2027/2028 Resmi Dibuka, Gelombang 1 Sampai Februari', slug:'spmb-2027-2028-resmi-dibuka-gelombang-1-sampai-februari', excerpt:'SPMB tahun ajaran 2027/2028 resmi dibuka. Gelombang 1 berlangsung 1 Desember 2026 sampai 28 Februari 2027.', kat:'Berita Sekolah', penulis:'Tim Redaksi', tag:'spmb, pengumuman', tgl:'1 Des 2026', status:'Published', publishAt:'2026-12-01T08:00', metaTitle:'SPMB 2027/2028 Resmi Dibuka — Sekolah Cendekia', metaDesc:'Seleksi Penerimaan Murid Baru (SPMB) Sekolah Cendekia tahun ajaran 2027/2028 resmi dibuka. Gelombang 1 sampai 28 Februari 2027.', canonical:'https://sekolahcendekia.sch.id/artikel/spmb-2027-2028-resmi-dibuka-gelombang-1-sampai-februari', cover:null, ogImage:null, isi:'Seleksi Penerimaan Murid Baru (SPMB) tahun ajaran 2027/2028 resmi dibuka. Gelombang 1 berlangsung 1 Desember 2026 sampai 28 Februari 2027 melalui website sekolah.'},
          {judul:'Tim Robotik Raih Juara 2 di Kompetisi Nasional', slug:'tim-robotik-raih-juara-2-di-kompetisi-nasional', excerpt:'Tim robotik Sekolah Cendekia meraih juara 2 pada kompetisi robotik tingkat nasional di Jakarta.', kat:'Prestasi', penulis:'Humas Sekolah', tag:'robotik, prestasi', tgl:'28 Nov 2026', status:'Published', publishAt:'2026-11-28T09:00', metaTitle:'', metaDesc:'', canonical:'https://sekolahcendekia.sch.id/artikel/tim-robotik-raih-juara-2-di-kompetisi-nasional', cover:null, ogImage:null, isi:'Tim robotik Sekolah Cendekia meraih juara 2 pada kompetisi robotik tingkat nasional di Jakarta.'},
          {judul:'Jadwal Penilaian Akhir Semester Ganjil', slug:'jadwal-penilaian-akhir-semester-ganjil', excerpt:'Penilaian Akhir Semester ganjil dilaksanakan 4–12 Desember 2026.', kat:'Berita Sekolah', penulis:'Tim Redaksi', tag:'ujian, jadwal', tgl:'25 Nov 2026', status:'Draft', publishAt:'', metaTitle:'', metaDesc:'', canonical:'https://sekolahcendekia.sch.id/artikel/jadwal-penilaian-akhir-semester-ganjil', cover:null, ogImage:null, isi:'Penilaian Akhir Semester ganjil dilaksanakan 4–12 Desember 2026. Jadwal lengkap per kelas menyusul.'}
        ];
        var artKatEdit = -1, artikelEdit = -1;
        function fillSelect(sel, items){
          var cur = sel.value;
          sel.innerHTML = '';
          items.forEach(function(it){
            var o = document.createElement('option');
            o.textContent = it.nama; o.value = it.nama;
            sel.appendChild(o);
          });
          if (cur && items.some(function(it){ return it.nama === cur; })) sel.value = cur;
        }
        function renderArtKat(){
          var list = document.getElementById('artKatList');
          list.innerHTML = '';
          var pg = pagerSlice('artkat', artKategori.length);
          artKategori.forEach(function(k, i){
            if (i < pg.from || i >= pg.to) return;
            var count = articles.filter(function(a){ return a.kat === k.nama; }).length;
            var row = chipRow(k.nama, k.desc + ' · ' + count + ' artikel');
            addCategoryBatik(row, i);
            row._acts.appendChild(makeBtn('Ubah', 'light', function(){
              artKatEdit = i;
              document.getElementById('akNama').value = k.nama;
              document.getElementById('akDesc').value = k.desc;
              document.getElementById('artKatSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('artKatCancelBtn').hidden = false;
              document.getElementById('artKatFormTitle').textContent = 'Ubah Kategori';
              openFormPanel('artKatForm', 'artKatList');
            }));
            row._acts.appendChild(makeBtn('Hapus', 'danger', function(){
              artKategori.splice(i, 1);
              if (artKatEdit === i) resetArtKatForm();
              renderArtKat(); fillSelect(document.getElementById('aKategori'), artKategori); renderArticles();
              toast('Kategori artikel dihapus.');
            }));
            list.appendChild(row);
          });
          if (!artKategori.length){
            var ke = document.createElement('div');
            ke.className = 'list-empty'; ke.textContent = 'Belum ada kategori artikel.';
            list.appendChild(ke);
          }
          renderPager('artkat', 'artKatListPager', artKategori.length, renderArtKat);
        }
        function resetArtKatForm(){
          artKatEdit = -1;
          document.getElementById('artKatForm').reset();
          document.getElementById('artKatSubmitBtn').textContent = 'Tambah Kategori';
          document.getElementById('artKatCancelBtn').hidden = true;
          document.getElementById('artKatFormTitle').textContent = 'Tambah Kategori';
        }
        document.getElementById('artKatForm').addEventListener('submit', function(e){
          e.preventDefault();
          var n = document.getElementById('akNama').value.trim();
          var d = document.getElementById('akDesc').value.trim();
          if (!n) return;
          if (artKatEdit >= 0){
            var old = artKategori[artKatEdit].nama;
            artKategori[artKatEdit] = {nama:n, desc:d};
            articles.forEach(function(a){ if (a.kat === old) a.kat = n; });
            toast('Kategori artikel diperbarui.');
          } else { artKategori.push({nama:n, desc:d}); pageState.artkat = Math.ceil(artKategori.length / PAGE_SIZE); toast('Kategori artikel ditambahkan.'); }
          resetArtKatForm();
          renderArtKat(); fillSelect(document.getElementById('aKategori'), artKategori); renderArticles();
          closeFormPanel('artKatForm', 'artKatList');
        });
        document.getElementById('artKatCancelBtn').addEventListener('click', function(){
          resetArtKatForm();
          closeFormPanel('artKatForm', 'artKatList');
        });
        document.getElementById('artKatAddBtn').addEventListener('click', function(){
          resetArtKatForm();
          openFormPanel('artKatForm', 'artKatList');
          document.getElementById('akNama').focus();
        });

        /* --- Editor artikel: slug otomatis, counter, gambar, tag --- */
        var aSlugManual = false, aMetaManual = false, aCanonicalManual = false;
        var aCoverData = null, aOgData = null;
        function slugify(t){
          return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90);
        }
        function setCharCount(inputId, countId, max){
          var el = document.getElementById(inputId), c = document.getElementById(countId);
          if (!el || !c) return;
          var n = el.value.length;
          c.textContent = n + ' / ' + max;
          c.classList.toggle('over', n > max);
        }
        function refreshArtikelCounters(){
          setCharCount('aExcerpt', 'aExcerptCount', 200);
          setCharCount('aMetaTitle', 'aMetaTitleCount', 60);
          setCharCount('aMetaDesc', 'aMetaDescCount', 160);
        }
        function renderTagPreview(){
          var box = document.getElementById('aTagPreview');
          box.innerHTML = '';
          document.getElementById('aTag').value.split(',').map(function(s){ return s.trim(); }).filter(Boolean).forEach(function(t){
            var s = document.createElement('span'); s.className = 'tag-chip'; s.textContent = t; box.appendChild(s);
          });
        }
        function setUploadPreview(imgId, emptyId, data){
          var img = document.getElementById(imgId), empty = document.getElementById(emptyId);
          if (data){ img.src = data; img.hidden = false; empty.hidden = true; }
          else { img.hidden = true; img.removeAttribute('src'); empty.hidden = false; }
        }
        function bindUpload(inputId, setter){
          document.getElementById(inputId).addEventListener('change', function(){
            var f = this.files && this.files[0];
            if (!f) return;
            var r = new FileReader();
            r.onload = function(){ setter(r.result); };
            r.readAsDataURL(f);
          });
        }
        bindUpload('aCover', function(data){ aCoverData = data; setUploadPreview('aCoverPreview', 'aCoverEmpty', data); });
        bindUpload('aOgImage', function(data){ aOgData = data; setUploadPreview('aOgPreview', 'aOgEmpty', data); });
        document.getElementById('aJudul').addEventListener('input', function(){
          if (!aSlugManual){
            var s = slugify(this.value);
            document.getElementById('aSlug').value = s;
            if (!aCanonicalManual) document.getElementById('aCanonical').value = s ? 'https://sekolahcendekia.sch.id/artikel/' + s : '';
          }
          if (!aMetaManual) document.getElementById('aMetaTitle').value = this.value;
          refreshArtikelCounters();
        });
        document.getElementById('aSlug').addEventListener('input', function(){
          aSlugManual = true;
          this.value = slugify(this.value);
          if (!aCanonicalManual) document.getElementById('aCanonical').value = this.value ? 'https://sekolahcendekia.sch.id/artikel/' + this.value : '';
        });
        document.getElementById('aMetaTitle').addEventListener('input', function(){ aMetaManual = true; refreshArtikelCounters(); });
        document.getElementById('aCanonical').addEventListener('input', function(){ aCanonicalManual = true; });
        document.getElementById('aExcerpt').addEventListener('input', refreshArtikelCounters);
        document.getElementById('aMetaDesc').addEventListener('input', refreshArtikelCounters);
        document.getElementById('aTag').addEventListener('input', renderTagPreview);
        /* ---------- Rich text editor isi artikel ---------- */
        var richEd = document.getElementById('aIsi');
        var richRange = null;
        try { document.execCommand('styleWithCSS', false, true); } catch (err) {}
        function richSaveRange(){
          var s = window.getSelection();
          if (s && s.rangeCount && richEd.contains(s.anchorNode)) richRange = s.getRangeAt(0).cloneRange();
        }
        function richRestore(){
          richEd.focus();
          if (richRange){
            var s = window.getSelection();
            s.removeAllRanges();
            s.addRange(richRange);
          }
        }
        function richExec(cmd, val){
          richRestore();
          document.execCommand(cmd, false, val == null ? null : val);
          richSaveRange();
        }
        richEd.addEventListener('keyup', richSaveRange);
        richEd.addEventListener('mouseup', richSaveRange);
        richEd.addEventListener('input', function(){
          if (!richEd.textContent.trim() && !richEd.querySelector('img,table,hr')) richEd.innerHTML = '';
          richSaveRange();
        });
        /* Tombol toolbar: mousedown dicegah agar seleksi teks tidak hilang */
        document.querySelectorAll('.rich-toolbar .rt-btn[data-cmd], .rich-toolbar .rt-btn[data-block]').forEach(function(btn){
          btn.addEventListener('mousedown', function(e){ e.preventDefault(); });
          btn.addEventListener('click', function(){
            var cmd = btn.getAttribute('data-cmd');
            var block = btn.getAttribute('data-block');
            if (cmd) richExec(cmd);
            else if (block){
              richExec('formatBlock', block);
              document.querySelectorAll('.rich-toolbar .rt-btn[data-block]').forEach(function(b){ b.classList.toggle('on', b === btn); });
            }
          });
        });
        function richColor(inputId, barId, cmd){
          var inp = document.getElementById(inputId);
          inp.addEventListener('input', function(){
            document.getElementById(barId).style.background = inp.value;
            richRestore();
            var ok = document.execCommand(cmd, false, inp.value);
            if (!ok && cmd === 'hiliteColor') document.execCommand('backColor', false, inp.value);
            richSaveRange();
          });
        }
        richColor('rtForeColor', 'rtForeBar', 'foreColor');
        richColor('rtHiColor', 'rtHiBar', 'hiliteColor');
        /* Kode sebaris: bungkus seleksi dengan <code> */
        document.getElementById('rtCodeInline').addEventListener('mousedown', function(e){ e.preventDefault(); });
        document.getElementById('rtCodeInline').addEventListener('click', function(){
          richRestore();
          var s = window.getSelection();
          if (!s.rangeCount) return;
          var r = s.getRangeAt(0);
          var code = document.createElement('code');
          if (r.collapsed){ code.textContent = 'kode'; }
          else { try { code.appendChild(r.extractContents()); } catch (err) { code.textContent = r.toString(); r.deleteContents(); } }
          r.insertNode(code);
          s.removeAllRanges();
          var nr = document.createRange();
          nr.setStartAfter(code); nr.collapse(true);
          s.addRange(nr);
          richSaveRange();
        });
        /* Tautan: bar URL di dalam editor (tanpa prompt browser) */
        var rtLinkBar = document.getElementById('rtLinkBar');
        var rtLinkUrl = document.getElementById('rtLinkUrl');
        document.getElementById('rtLinkBtn').addEventListener('mousedown', function(e){ e.preventDefault(); });
        document.getElementById('rtLinkBtn').addEventListener('click', function(){
          richSaveRange();
          rtLinkBar.hidden = false;
          rtLinkUrl.focus();
        });
        document.getElementById('rtLinkCancel').addEventListener('click', function(){
          rtLinkBar.hidden = true; rtLinkUrl.value = '';
          richRestore();
        });
        document.getElementById('rtLinkApply').addEventListener('click', function(){
          var url = rtLinkUrl.value.trim();
          if (!url){ toast('Isi URL tautan dulu.'); rtLinkUrl.focus(); return; }
          if (!/^(https?:\/\/|mailto:|#|\/)/i.test(url)) url = 'https://' + url;
          richRestore();
          var s = window.getSelection();
          if (s.rangeCount && !s.getRangeAt(0).collapsed){
            document.execCommand('createLink', false, url);
          } else {
            document.execCommand('insertHTML', false, '<a href="' + url.replace(/"/g, '&quot;') + '">' + url + '</a>');
          }
          rtLinkBar.hidden = true; rtLinkUrl.value = '';
          richSaveRange();
        });
        rtLinkUrl.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); document.getElementById('rtLinkApply').click(); } });
        /* Sisipkan gambar dari file */
        document.getElementById('rtImageBtn').addEventListener('mousedown', function(e){ e.preventDefault(); });
        document.getElementById('rtImageBtn').addEventListener('click', function(){ richSaveRange(); document.getElementById('rtImageFile').click(); });
        document.getElementById('rtImageFile').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var rd = new FileReader();
          rd.onload = function(){ richExec('insertImage', rd.result); };
          rd.readAsDataURL(f);
          this.value = '';
        });
        /* Sisipkan tabel 3 kolom */
        document.getElementById('rtTableBtn').addEventListener('mousedown', function(e){ e.preventDefault(); });
        document.getElementById('rtTableBtn').addEventListener('click', function(){
          var html = '<table><thead><tr><th>Kolom 1</th><th>Kolom 2</th><th>Kolom 3</th></tr></thead><tbody>'
            + '<tr><td>Isi sel</td><td>Isi sel</td><td>Isi sel</td></tr>'
            + '<tr><td>Isi sel</td><td>Isi sel</td><td>Isi sel</td></tr></tbody></table><p></p>';
          richExec('insertHTML', html);
        });
        /* Isi editor: HTML dipakai apa adanya, teks polos diubah jadi paragraf */
        function setRichContent(v){
          v = v || '';
          if (/<[a-z][\s\S]*>/i.test(v)){ richEd.innerHTML = v; }
          else {
            richEd.innerHTML = v.split(/\n{2,}/).map(function(p){
              return p.trim() ? '<p>' + p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>') + '</p>' : '';
            }).join('');
          }
          richRange = null;
        }
        /* ---------- Import .md: konversi Markdown ke HTML editor ---------- */
        function mdEsc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
        function mdInline(s){
          var codes = [];
          s = s.replace(/`([^`]+)`/g, function(m, c){ codes.push(c); return '\u0001' + (codes.length - 1) + '\u0002'; });
          s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2">');
          s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
          s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/__([^_]+)__/g, '<strong>$1</strong>');
          s = s.replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1<em>$2</em>').replace(/(^|[^_\w])_([^_\n]+)_/g, '$1<em>$2</em>');
          s = s.replace(/~~([^~]+)~~/g, '<s>$1</s>');
          s = s.replace(/\u0001(\d+)\u0002/g, function(m, i){ return '<code>' + codes[parseInt(i, 10)] + '</code>'; });
          return s;
        }
        function mdToHtml(md){
          var lines = md.replace(/\r\n?/g, '\n').split('\n');
          var out = [], i = 0, para = [], listType = null, quote = [];
          function flushPara(){ if (para.length){ out.push('<p>' + mdInline(mdEsc(para.join(' '))) + '</p>'); para = []; } }
          function flushList(){ if (listType){ out.push(listType === 'ul' ? '</ul>' : '</ol>'); listType = null; } }
          function flushQuote(){ if (quote.length){ out.push('<blockquote>' + quote.map(function(q){ return '<p>' + mdInline(mdEsc(q)) + '</p>'; }).join('') + '</blockquote>'); quote = []; } }
          function flushAll(){ flushPara(); flushList(); flushQuote(); }
          while (i < lines.length){
            var line = lines[i];
            var fence = line.match(/^\s*```/);
            if (fence){
              flushAll();
              var buf = [];
              i++;
              while (i < lines.length && !/^\s*```/.test(lines[i])){ buf.push(lines[i]); i++; }
              i++;
              out.push('<pre><code>' + mdEsc(buf.join('\n')) + '</code></pre>');
              continue;
            }
            var h = line.match(/^(#{1,6})\s+(.*)$/);
            if (h){ flushAll(); var lv = Math.min(6, Math.max(2, h[1].length)); out.push('<h' + lv + '>' + mdInline(mdEsc(h[2].trim())) + '</h' + lv + '>'); i++; continue; }
            if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)){ flushAll(); out.push('<hr>'); i++; continue; }
            var q = line.match(/^\s*>\s?(.*)$/);
            if (q){ flushPara(); flushList(); quote.push(q[1]); i++; continue; }
            /* Tabel GitHub: baris header + baris pemisah --- */
            if (line.indexOf('|') > -1 && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1]) && lines[i + 1].indexOf('-') > -1){
              flushAll();
              var splitRow = function(r){ return r.trim().replace(/^\||\|$/g, '').split('|').map(function(c){ return c.trim(); }); };
              var head = splitRow(line);
              out.push('<table><thead><tr>' + head.map(function(c){ return '<th>' + mdInline(mdEsc(c)) + '</th>'; }).join('') + '</tr></thead><tbody>');
              i += 2;
              while (i < lines.length && lines[i].indexOf('|') > -1 && lines[i].trim()){
                var cells = splitRow(lines[i]);
                out.push('<tr>' + cells.map(function(c){ return '<td>' + mdInline(mdEsc(c)) + '</td>'; }).join('') + '</tr>');
                i++;
              }
              out.push('</tbody></table>');
              continue;
            }
            var li = line.match(/^\s*[-*+]\s+(.*)$/), lo = line.match(/^\s*\d+[.)]\s+(.*)$/);
            if (li || lo){
              flushPara(); flushQuote();
              var t = li ? 'ul' : 'ol';
              if (listType !== t){ flushList(); out.push(t === 'ul' ? '<ul>' : '<ol>'); listType = t; }
              out.push('<li>' + mdInline(mdEsc((li || lo)[1])) + '</li>');
              i++; continue;
            }
            if (!line.trim()){ flushAll(); i++; continue; }
            flushList(); flushQuote();
            para.push(line.trim());
            i++;
          }
          flushAll();
          return out.join('');
        }
        document.getElementById('mdImportBtn').addEventListener('click', function(){ document.getElementById('mdImportFile').click(); });
        document.getElementById('mdImportFile').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var rd = new FileReader();
          rd.onload = function(){
            var text = String(rd.result || '');
            /* Heading pertama (# ) jadi judul artikel bila judul masih kosong */
            var judulEl = document.getElementById('aJudul');
            var m = text.match(/^\s*#\s+(.+)\s*$/m);
            if (m && !judulEl.value.trim()){
              judulEl.value = m[1].trim();
              judulEl.dispatchEvent(new Event('input', {bubbles:true}));
              text = text.replace(/^\s*#\s+.+\s*$/m, '');
            }
            richEd.innerHTML = mdToHtml(text);
            richRange = null;
            toast('File "' + f.name + '" diimpor ke isi artikel.');
          };
          rd.readAsText(f);
          this.value = '';
        });
        function getArtikelStatus(){
          var r = document.querySelector('input[name="aStatus"]:checked');
          return r ? r.value : 'Draft';
        }
        function setArtikelStatus(v){
          var target = (v === 'Published' || v === 'Terbit') ? 'Published' : 'Draft';
          document.querySelectorAll('input[name="aStatus"]').forEach(function(r){ r.checked = (r.value === target); });
        }
        var artFilter = 'Semua';
        var artikelCategoryFilter = 'Semua';
        var BULAN_SINGKAT = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
        function renderArtikelCategoryFilter(){
          var select = document.getElementById('artikelCategoryFilter');
          var selected = artikelCategoryFilter;
          select.innerHTML = '';
          var allOption = document.createElement('option');
          allOption.value = 'Semua';
          allOption.textContent = 'Semua kategori';
          select.appendChild(allOption);
          artKategori.forEach(function(category){
            var option = document.createElement('option');
            option.value = category.nama;
            option.textContent = category.nama;
            select.appendChild(option);
          });
          if (selected !== 'Semua' && !artKategori.some(function(category){ return category.nama === selected; })){
            selected = 'Semua';
          }
          artikelCategoryFilter = selected;
          select.value = selected;
        }
        function fmtPublishAt(v){
          if (!v) return '';
          var p = String(v).split('T'); var d = (p[0] || '').split('-');
          if (d.length < 3) return v;
          var tgl = parseInt(d[2], 10) + ' ' + (BULAN_SINGKAT[parseInt(d[1], 10) - 1] || '') + ' ' + d[0];
          var jam = (p[1] || '').slice(0, 5);
          return jam ? tgl + ' · ' + jam.replace(':', '.') : tgl;
        }
        function renderArticles(){
          var tb = document.querySelector('#artikelTable tbody');
          tb.innerHTML = '';
          renderArtikelCategoryFilter();
          var nPub = articles.filter(function(x){ return x.status === 'Published'; }).length;
          document.getElementById('artCountAll').textContent = '(' + articles.length + ')';
          document.getElementById('artCountPub').textContent = '(' + nPub + ')';
          document.getElementById('artCountDraft').textContent = '(' + (articles.length - nPub) + ')';
          var matchIdx = [];
          articles.forEach(function(a, i){
            var matchesStatus = artFilter === 'Semua' || a.status === artFilter;
            var matchesCategory = artikelCategoryFilter === 'Semua' || a.kat === artikelCategoryFilter;
            if (matchesStatus && matchesCategory) matchIdx.push(i);
          });
          var pg = pagerSlice('artikel', matchIdx.length);
          var pageIdx = matchIdx.slice(pg.from, pg.to);
          pageIdx.forEach(function(i){
            var a = articles[i];
            var tr = document.createElement('tr');
            /* Artikel: cover + judul + slug + excerpt */
            var tdMain = document.createElement('td');
            var main = document.createElement('div'); main.className = 'art-main-cell';
            if (a.cover){
              var im = document.createElement('img');
              im.className = 'art-thumb'; im.src = a.cover; im.alt = 'Cover artikel ' + (a.judul || '');
              main.appendChild(im);
            } else {
              var ph = document.createElement('span'); ph.className = 'art-thumb-empty';
              ph.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4.5 18 5-5 3.5 3.5L16 13.5l3.5 3.5"/></svg>';
              main.appendChild(ph);
            }
            var mt = document.createElement('div'); mt.className = 'art-main-text';
            var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = a.judul || '';
            var sl = document.createElement('span'); sl.className = 'art-slug'; sl.textContent = '/' + (a.slug || slugify(a.judul || ''));
            mt.appendChild(nm); mt.appendChild(sl);
            if (a.excerpt){
              var ex = document.createElement('span'); ex.className = 'art-excerpt'; ex.textContent = a.excerpt;
              mt.appendChild(ex);
            }
            main.appendChild(mt);
            tdMain.appendChild(main);
            tr.appendChild(tdMain);
            /* Setting: kategori & penulis */
            var tdKat = document.createElement('td'); tdKat.textContent = a.kat || '—'; tr.appendChild(tdKat);
            var tdPen = document.createElement('td'); tdPen.textContent = a.penulis || '—'; tr.appendChild(tdPen);
            /* Setting: tag */
            var tdTag = document.createElement('td');
            var tags = (a.tag || '').split(',').map(function(t){ return t.trim(); }).filter(Boolean);
            if (tags.length){
              var tw = document.createElement('div'); tw.className = 'art-tags';
              tags.forEach(function(t){
                var c = document.createElement('span'); c.className = 'art-tag'; c.textContent = t;
                tw.appendChild(c);
              });
              tdTag.appendChild(tw);
            } else {
              tdTag.innerHTML = '<span class="art-none">—</span>';
            }
            tr.appendChild(tdTag);
            /* Publish: tanggal terbit (publish at) + tanggal dibuat */
            var tdPub = document.createElement('td');
            var pubMain = document.createElement('span'); pubMain.className = 'art-pub';
            pubMain.textContent = a.publishAt ? fmtPublishAt(a.publishAt) : (a.status === 'Published' ? (a.tgl || '—') : 'Belum terjadwal');
            var pubSub = document.createElement('span'); pubSub.className = 'art-pub-sub';
            pubSub.textContent = 'Dibuat ' + (a.tgl || '—');
            tdPub.appendChild(pubMain); tdPub.appendChild(pubSub);
            tr.appendChild(tdPub);
            /* SEO: kelengkapan meta title, meta description, canonical, og image */
            var tdSeo = document.createElement('td');
            var seoFlags = [!!(a.metaTitle || '').trim(), !!(a.metaDesc || '').trim(), !!(a.canonical || '').trim(), !!a.ogImage];
            var seoNames = ['Meta title', 'Meta description', 'Canonical', 'OG image'];
            var dots = document.createElement('div'); dots.className = 'seo-dots';
            seoFlags.forEach(function(on, k){
              var dEl = document.createElement('span');
              dEl.className = 'seo-dot' + (on ? ' on' : '');
              dEl.title = seoNames[k] + (on ? ': terisi' : ': belum diisi');
              dots.appendChild(dEl);
            });
            var filled = seoFlags.filter(Boolean).length;
            var sc = document.createElement('span'); sc.className = 'seo-count';
            sc.textContent = filled + '/4 terisi';
            tdSeo.appendChild(dots); tdSeo.appendChild(sc);
            tr.appendChild(tdSeo);
            /* Publish: status */
            var tdSt = document.createElement('td');
            tdSt.innerHTML = statusSpan(a.status);
            tr.appendChild(tdSt);
            var td = document.createElement('td');
            var acts = document.createElement('span'); acts.className = 'row-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              artikelEdit = i;
              aSlugManual = true; aMetaManual = true; aCanonicalManual = true;
              document.getElementById('aJudul').value = a.judul || '';
              document.getElementById('aSlug').value = a.slug || slugify(a.judul || '');
              document.getElementById('aExcerpt').value = a.excerpt || '';
              setRichContent(a.isi || '');
              document.getElementById('aMetaTitle').value = a.metaTitle || '';
              document.getElementById('aMetaDesc').value = a.metaDesc || '';
              document.getElementById('aCanonical').value = a.canonical || '';
              fillSelect(document.getElementById('aKategori'), artKategori);
              document.getElementById('aKategori').value = a.kat;
              document.getElementById('aPenulis').value = a.penulis || 'Tim Redaksi';
              document.getElementById('aTag').value = a.tag || '';
              setArtikelStatus(a.status);
              document.getElementById('aPublishAt').value = a.publishAt || '';
              aCoverData = a.cover || null; aOgData = a.ogImage || null;
              document.getElementById('aCover').value = '';
              document.getElementById('aOgImage').value = '';
              setUploadPreview('aCoverPreview', 'aCoverEmpty', aCoverData);
              setUploadPreview('aOgPreview', 'aOgEmpty', aOgData);
              renderTagPreview(); refreshArtikelCounters();
              document.getElementById('artikelSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('artikelCancelBtn').hidden = false;
              document.getElementById('artikelFormHeading').textContent = 'Content — Ubah Artikel';
              showView('artikel-create');
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              articles.splice(i, 1);
              renderArticles(); renderArtKat();
              toast('Artikel dihapus.');
            }));
            td.appendChild(acts);
            tr.appendChild(td);
            tb.appendChild(tr);
          });
          if (!matchIdx.length){
            var er = document.createElement('tr');
            er.className = 'art-empty-row';
            var ec = document.createElement('td');
            ec.colSpan = 8;
            if (!articles.length){
              ec.textContent = 'Belum ada artikel. Klik "+ Buat Artikel" untuk menulis artikel pertama.';
            } else if (artikelCategoryFilter !== 'Semua' && artFilter !== 'Semua'){
              ec.textContent = 'Tidak ada artikel kategori ' + artikelCategoryFilter + ' dengan status ' + artFilter + '.';
            } else if (artikelCategoryFilter !== 'Semua'){
              ec.textContent = 'Tidak ada artikel dalam kategori ' + artikelCategoryFilter + '.';
            } else {
              ec.textContent = 'Tidak ada artikel berstatus ' + artFilter + '.';
            }
            er.appendChild(ec);
            tb.appendChild(er);
          }
          renderPager('artikel', 'artikelPager', matchIdx.length, renderArticles);
        }
        function resetArtikelForm(){
          artikelEdit = -1;
          aSlugManual = false; aMetaManual = false; aCanonicalManual = false;
          aCoverData = null; aOgData = null;
          document.getElementById('artikelForm').reset();
          richEd.innerHTML = ''; richRange = null;
          document.getElementById('rtLinkBar').hidden = true;
          setArtikelStatus('Draft');
          setUploadPreview('aCoverPreview', 'aCoverEmpty', null);
          setUploadPreview('aOgPreview', 'aOgEmpty', null);
          renderTagPreview(); refreshArtikelCounters();
          document.getElementById('artikelSubmitBtn').textContent = 'Simpan Artikel';
          document.getElementById('artikelCancelBtn').hidden = true;
          document.getElementById('artikelFormHeading').textContent = 'Content';
        }
        document.getElementById('artikelForm').addEventListener('submit', function(e){
          e.preventDefault();
          var judul = document.getElementById('aJudul').value.trim();
          var slug = document.getElementById('aSlug').value.trim() || slugify(judul);
          var d = {
            judul: judul,
            slug: slug,
            excerpt: document.getElementById('aExcerpt').value.trim(),
            isi: richEd.innerHTML.trim(),
            metaTitle: document.getElementById('aMetaTitle').value.trim(),
            metaDesc: document.getElementById('aMetaDesc').value.trim(),
            canonical: document.getElementById('aCanonical').value.trim(),
            kat: document.getElementById('aKategori').value,
            penulis: document.getElementById('aPenulis').value,
            tag: document.getElementById('aTag').value.trim(),
            status: getArtikelStatus(),
            publishAt: document.getElementById('aPublishAt').value,
            cover: aCoverData,
            ogImage: aOgData,
            tgl: '4 Des 2026'
          };
          if (!d.judul) { toast('Judul artikel wajib diisi.'); document.getElementById('aJudul').focus(); return; }
          if (artikelEdit >= 0){ d.tgl = articles[artikelEdit].tgl; articles[artikelEdit] = d; toast('Artikel diperbarui.'); }
          else { articles.unshift(d); pageState.artikel = 1; toast('Artikel "' + d.judul + '" disimpan sebagai ' + d.status.toLowerCase() + '.'); }
          resetArtikelForm();
          renderArticles(); renderArtKat();
          showView('artikel-list');
        });
        document.getElementById('artikelCancelBtn').addEventListener('click', function(){ resetArtikelForm(); showView('artikel-list'); });
        document.getElementById('newArtikelBtn').addEventListener('click', function(){ resetArtikelForm(); showView('artikel-create'); });
        fillSelect(document.getElementById('aKategori'), artKategori);
        renderArtKat();
        renderArticles();
        document.querySelectorAll('[data-art-filter]').forEach(function(b){
          b.addEventListener('click', function(){
            artFilter = b.getAttribute('data-art-filter');
            pageState.artikel = 1;
            document.querySelectorAll('[data-art-filter]').forEach(function(x){ x.classList.toggle('active', x === b); });
            renderArticles();
          });
        });
        document.getElementById('artikelCategoryFilter').addEventListener('change', function(){
          artikelCategoryFilter = this.value;
          pageState.artikel = 1;
          renderArticles();
        });

        /* ---------- Prestasi: daftar, kategori, bidang ---------- */
        var presKategori = [
          {nama:'Akademik', desc:'Prestasi di bidang ilmu dan pelajaran.'},
          {nama:'Non-Akademik', desc:'Prestasi seni, olahraga, dan ekstrakurikuler.'}
        ];
        var presBidang = [
          {nama:'Sains & Matematika', desc:'Olimpiade dan lomba karya ilmiah.'},
          {nama:'Teknologi', desc:'Robotik, koding, dan inovasi digital.'},
          {nama:'Olahraga', desc:'Cabang olahraga dan bela diri.'},
          {nama:'Seni & Budaya', desc:'Musik, tari, dan seni rupa.'}
        ];
        var prestasiData = [
          {nama:'Juara 1 Olimpiade Matematika', penerima:'Kirana Dewi Anggraini', bidang:'Sains & Matematika', kat:'Akademik', tingkat:'Provinsi', tahun:'2026'},
          {nama:'Juara 2 Kompetisi Robotik Nasional', penerima:'Tim Robotik Cendekia', bidang:'Teknologi', kat:'Non-Akademik', tingkat:'Nasional', tahun:'2026'},
          {nama:'Medali Emas Kejuaraan Pencak Silat', penerima:'Galang Ramadhan', bidang:'Olahraga', kat:'Non-Akademik', tingkat:'Kota', tahun:'2026'}
        ];
        function makeNamedCrud(cfg){
          var editIdx = -1;
          function render(){
            var list = document.getElementById(cfg.listId);
            list.innerHTML = '';
            var pg = pagerSlice(cfg.key, cfg.data.length);
            cfg.data.forEach(function(k, i){
              if (i < pg.from || i >= pg.to) return;
              var row = chipRow(k.nama, k.desc);
              if (cfg.batik) addCategoryBatik(row, i);
              row._acts.appendChild(makeBtn('Ubah', 'light', function(){
                editIdx = i;
                document.getElementById(cfg.nameId).value = k.nama;
                document.getElementById(cfg.descId).value = k.desc;
                document.getElementById(cfg.submitId).textContent = 'Simpan Perubahan';
                document.getElementById(cfg.cancelId).hidden = false;
                document.getElementById(cfg.titleId).textContent = cfg.editTitle;
                openFormPanel(cfg.formId, cfg.listId);
              }));
              row._acts.appendChild(makeBtn('Hapus', 'danger', function(){
                cfg.data.splice(i, 1);
                if (editIdx === i) reset();
                render();
                cfg.onChange();
                toast(cfg.label + ' dihapus.');
              }));
              list.appendChild(row);
            });
            if (!cfg.data.length){
              var ne = document.createElement('div');
              ne.className = 'list-empty'; ne.textContent = 'Belum ada data.';
              list.appendChild(ne);
            }
            renderPager(cfg.key, cfg.listId + 'Pager', cfg.data.length, render);
          }
          function reset(){
            editIdx = -1;
            document.getElementById(cfg.formId).reset();
            document.getElementById(cfg.submitId).textContent = cfg.addLabel;
            document.getElementById(cfg.cancelId).hidden = true;
            document.getElementById(cfg.titleId).textContent = cfg.addTitle;
          }
          document.getElementById(cfg.formId).addEventListener('submit', function(e){
            e.preventDefault();
            var n = document.getElementById(cfg.nameId).value.trim();
            var d = document.getElementById(cfg.descId).value.trim();
            if (!n) return;
            if (editIdx >= 0){
              var old = cfg.data[editIdx].nama;
              cfg.data[editIdx] = {nama:n, desc:d};
              cfg.onRename(old, n);
              toast(cfg.label + ' diperbarui.');
            } else { cfg.data.push({nama:n, desc:d}); pageState[cfg.key] = Math.ceil(cfg.data.length / PAGE_SIZE); toast(cfg.label + ' ditambahkan.'); }
            reset();
            render();
            cfg.onChange();
            closeFormPanel(cfg.formId, cfg.listId);
          });
          document.getElementById(cfg.cancelId).addEventListener('click', function(){
            reset();
            closeFormPanel(cfg.formId, cfg.listId);
          });
          document.getElementById(cfg.addBtnId).addEventListener('click', function(){
            reset();
            openFormPanel(cfg.formId, cfg.listId);
            document.getElementById(cfg.nameId).focus();
          });
          return {render:render};
        }
        function fillPresSelects(){
          fillSelect(document.getElementById('pBidang'), presBidang);
          fillSelect(document.getElementById('pKategori'), presKategori);
        }
        var presKatCrud = makeNamedCrud({
          data: presKategori, key:'preskat', label:'Kategori prestasi',
          batik:true,
          formId:'presKatForm', listId:'presKatList', nameId:'pkNama', descId:'pkDesc',
          submitId:'presKatSubmitBtn', cancelId:'presKatCancelBtn', titleId:'presKatFormTitle', addBtnId:'presKatAddBtn',
          addTitle:'Tambah Kategori', editTitle:'Ubah Kategori', addLabel:'Tambah Kategori',
          onChange: function(){ fillPresSelects(); renderPrestasi(); },
          onRename: function(old, n){ prestasiData.forEach(function(p){ if (p.kat === old) p.kat = n; }); }
        });
        var presBidangCrud = makeNamedCrud({
          data: presBidang, key:'presbidang', label:'Bidang prestasi',
          batik:true,
          formId:'presBidangForm', listId:'presBidangList', nameId:'pbNama', descId:'pbDesc',
          submitId:'presBidangSubmitBtn', cancelId:'presBidangCancelBtn', titleId:'presBidangFormTitle', addBtnId:'presBidangAddBtn',
          addTitle:'Tambah Bidang', editTitle:'Ubah Bidang', addLabel:'Tambah Bidang',
          onChange: function(){ fillPresSelects(); renderPrestasi(); },
          onRename: function(old, n){ prestasiData.forEach(function(p){ if (p.bidang === old) p.bidang = n; }); }
        });
        var prestasiEdit = -1;
        function renderPrestasi(){
          var tb = document.querySelector('#prestasiTable tbody');
          tb.innerHTML = '';
          var pg = pagerSlice('prestasi', prestasiData.length);
          prestasiData.forEach(function(p, i){
            if (i < pg.from || i >= pg.to) return;
            var tr = document.createElement('tr');
            tr.innerHTML = '<td><span class="nm"></span></td><td></td><td></td><td></td><td></td><td></td>';
            tr.children[0].querySelector('.nm').textContent = p.nama;
            tr.children[1].textContent = p.penerima;
            tr.children[2].textContent = p.bidang;
            tr.children[3].textContent = p.kat;
            tr.children[4].textContent = p.tingkat;
            tr.children[5].textContent = p.tahun;
            var td = document.createElement('td');
            var acts = document.createElement('span'); acts.className = 'row-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              prestasiEdit = i;
              document.getElementById('pNama').value = p.nama;
              document.getElementById('pPenerima').value = p.penerima;
              fillPresSelects();
              document.getElementById('pBidang').value = p.bidang;
              document.getElementById('pKategori').value = p.kat;
              document.getElementById('pTingkat').value = p.tingkat;
              document.getElementById('pTahun').value = p.tahun;
              document.getElementById('prestasiSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('prestasiCancelBtn').hidden = false;
              document.getElementById('prestasiFormTitle').textContent = 'Ubah Prestasi';
              openFormPanel('prestasiForm', 'prestasiListPanel');
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              prestasiData.splice(i, 1);
              if (prestasiEdit === i) resetPrestasiForm();
              renderPrestasi();
              toast('Prestasi dihapus.');
            }));
            td.appendChild(acts);
            tr.appendChild(td);
            tb.appendChild(tr);
          });
          if (!prestasiData.length){
            var er = document.createElement('tr');
            er.className = 'art-empty-row';
            var ec = document.createElement('td');
            ec.colSpan = 7; ec.textContent = 'Belum ada data prestasi.';
            er.appendChild(ec); tb.appendChild(er);
          }
          renderPager('prestasi', 'prestasiListPanelPager', prestasiData.length, renderPrestasi);
        }
        function resetPrestasiForm(){
          prestasiEdit = -1;
          document.getElementById('prestasiForm').reset();
          document.getElementById('pTahun').value = '2026';
          document.getElementById('prestasiSubmitBtn').textContent = 'Tambah Prestasi';
          document.getElementById('prestasiCancelBtn').hidden = true;
          document.getElementById('prestasiFormTitle').textContent = 'Tambah Prestasi';
        }
        document.getElementById('prestasiForm').addEventListener('submit', function(e){
          e.preventDefault();
          var d = {
            nama: document.getElementById('pNama').value.trim(),
            penerima: document.getElementById('pPenerima').value.trim(),
            bidang: document.getElementById('pBidang').value,
            kat: document.getElementById('pKategori').value,
            tingkat: document.getElementById('pTingkat').value,
            tahun: document.getElementById('pTahun').value.trim() || '2026'
          };
          if (!d.nama || !d.penerima) { toast('Nama prestasi dan penerima wajib diisi.'); return; }
          if (prestasiEdit >= 0){ prestasiData[prestasiEdit] = d; toast('Prestasi diperbarui.'); }
          else { prestasiData.unshift(d); pageState.prestasi = 1; toast('Prestasi ditambahkan.'); }
          resetPrestasiForm();
          renderPrestasi();
          closeFormPanel('prestasiForm', 'prestasiListPanel');
        });
        document.getElementById('prestasiCancelBtn').addEventListener('click', function(){
          resetPrestasiForm();
          closeFormPanel('prestasiForm', 'prestasiListPanel');
        });
        document.getElementById('prestasiAddBtn').addEventListener('click', function(){
          resetPrestasiForm();
          openFormPanel('prestasiForm', 'prestasiListPanel');
          document.getElementById('pNama').focus();
        });
        fillPresSelects();
        presKatCrud.render();
        presBidangCrud.render();
        renderPrestasi();

        /* ---------- Galeri ---------- */
        var galeriData = [
          {judul:'Gedung Utama Sekolah', desc:'Tampak depan gedung utama Sekolah Cendekia di pagi hari.', kat:'Gedung & Fasilitas', img:'/hero-sekolah.jpg'},
          {judul:'Suasana Belajar di Kelas', desc:'Kegiatan belajar mengajar di ruang kelas.', kat:'Kegiatan Sekolah', img:'/foto-kelas.jpg'}
        ];
        var galeriEdit = -1;
        var galFotoData = null;
        /* ---------- Kategori galeri: daftar induk di card kanan form ----------
           Pilihan kategori di form galeri selalu diambil dari daftar ini.
           Isinya hanya berubah lewat Ubah / Hapus / Tambah di card kategori. */
        var galeriKategori = [
          {nama:'Kegiatan Sekolah'},
          {nama:'Gedung & Fasilitas'},
          {nama:'Prestasi'},
          {nama:'Ekstrakurikuler'}
        ];
        var galeriCategoryFilter = 'Semua';
        function renderGaleriCategoryFilter(){
          var filter = document.getElementById('galeriCategoryFilter');
          var current = galeriCategoryFilter;
          var names = galeriKategori.map(function(k){ return k.nama; });
          galeriData.forEach(function(g){
            if (g.kat && names.indexOf(g.kat) === -1) names.push(g.kat);
          });
          filter.innerHTML = '';
          var allOption = document.createElement('option');
          allOption.value = 'Semua';
          allOption.textContent = 'Semua kategori';
          filter.appendChild(allOption);
          names.forEach(function(name){
            var option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            filter.appendChild(option);
          });
          if (current !== 'Semua' && names.indexOf(current) === -1) current = 'Semua';
          galeriCategoryFilter = current;
          filter.value = current;
        }
        var galKatEdit = -1;
        function fillGalKatSelect(katValue){
          var sel = document.getElementById('galKat');
          var cur = katValue != null ? katValue : sel.value;
          sel.innerHTML = '';
          galeriKategori.forEach(function(k){
            var o = document.createElement('option');
            o.textContent = k.nama; o.value = k.nama;
            sel.appendChild(o);
          });
          if (cur && !galeriKategori.some(function(k){ return k.nama === cur; })){
            var ox = document.createElement('option');
            ox.textContent = cur; ox.value = cur;
            sel.appendChild(ox);
          }
          if (cur) sel.value = cur;
        }
        function renderGalKat(){
          var list = document.getElementById('galKatList');
          list.innerHTML = '';
          galeriKategori.forEach(function(k, i){
            var row = document.createElement('div');
            row.className = 'galeri-kat-row';
            var nm = document.createElement('span');
            nm.className = 'nm'; nm.textContent = k.nama;
            var cnt = document.createElement('span');
            cnt.className = 'cnt';
            var n = galeriData.filter(function(g){ return g.kat === k.nama; }).length;
            cnt.textContent = n + ' foto';
            row.appendChild(nm); row.appendChild(cnt);
            row.appendChild(makeBtn('Ubah', 'light', function(){
              galKatEdit = i;
              document.getElementById('gkNama').value = k.nama;
              document.getElementById('galKatSubmitBtn').textContent = 'Simpan';
              document.getElementById('galKatCancelBtn').hidden = false;
              document.getElementById('gkNama').focus();
            }));
            row.appendChild(makeBtn('Hapus', 'danger', function(){
              galeriKategori.splice(i, 1);
              if (galKatEdit === i) resetGalKatForm();
              renderGalKat(); fillGalKatSelect(); renderGaleriCategoryFilter(); renderGaleri();
              toast('Kategori galeri "' + k.nama + '" dihapus.');
            }));
            list.appendChild(row);
          });
          if (!galeriKategori.length){
            var ke = document.createElement('div');
            ke.className = 'galeri-kat-empty';
            ke.textContent = 'Belum ada kategori. Tambahkan kategori pertama lewat kolom di bawah.';
            list.appendChild(ke);
          }
        }
        function resetGalKatForm(){
          galKatEdit = -1;
          document.getElementById('galKatForm').reset();
          document.getElementById('galKatSubmitBtn').textContent = 'Tambah';
          document.getElementById('galKatCancelBtn').hidden = true;
        }
        document.getElementById('galKatForm').addEventListener('submit', function(e){
          e.preventDefault();
          var n = document.getElementById('gkNama').value.trim();
          if (!n){ toast('Nama kategori wajib diisi.'); document.getElementById('gkNama').focus(); return; }
          var dup = galeriKategori.some(function(k, i){ return i !== galKatEdit && k.nama.toLowerCase() === n.toLowerCase(); });
          if (dup){ toast('Kategori "' + n + '" sudah ada.'); document.getElementById('gkNama').focus(); return; }
          if (galKatEdit >= 0){
            var old = galeriKategori[galKatEdit].nama;
            galeriKategori[galKatEdit] = {nama:n};
            galeriData.forEach(function(g){ if (g.kat === old) g.kat = n; });
            if (galeriCategoryFilter === old) galeriCategoryFilter = n;
            toast('Kategori galeri diubah jadi "' + n + '".');
          } else {
            galeriKategori.push({nama:n});
            toast('Kategori galeri "' + n + '" ditambahkan.');
          }
          resetGalKatForm();
          renderGalKat(); fillGalKatSelect(); renderGaleriCategoryFilter(); renderGaleri();
        });
        document.getElementById('galKatCancelBtn').addEventListener('click', function(){ resetGalKatForm(); });
        function setGalFotoPreview(){
          var pv = document.getElementById('galFotoPreview');
          var rm = document.getElementById('galFotoRemove');
          if (galFotoData){ pv.src = galFotoData; pv.hidden = false; rm.hidden = false; }
          else { pv.hidden = true; rm.hidden = true; pv.removeAttribute('src'); }
        }
        document.getElementById('galFoto').addEventListener('change', function(){
          var f = this.files && this.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function(){ galFotoData = r.result; setGalFotoPreview(); };
          r.readAsDataURL(f);
        });
        document.getElementById('galFotoRemove').addEventListener('click', function(){
          galFotoData = null;
          document.getElementById('galFoto').value = '';
          setGalFotoPreview();
        });
        function renderGaleri(){
          var grid = document.getElementById('galeriGrid');
          grid.innerHTML = '';
          var filteredGaleri = galeriData.filter(function(g){
            return galeriCategoryFilter === 'Semua' || g.kat === galeriCategoryFilter;
          });
          var pg = pagerSlice('galeri', filteredGaleri.length);
          filteredGaleri.forEach(function(g, i){
            if (i < pg.from || i >= pg.to) return;
            var dataIndex = galeriData.indexOf(g);
            var el = document.createElement('div');
            el.className = 'galeri-item';
            var top = document.createElement('div');
            if (g.img){
              var im = document.createElement('img');
              im.className = 'galeri-img';
              im.src = g.img;
              im.alt = g.judul ? ('Foto galeri: ' + g.judul) : 'Foto galeri sekolah';
              im.loading = 'lazy';
              top.appendChild(im);
            } else {
              var ph = document.createElement('div');
              ph.className = 'galeri-img-empty';
              ph.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4.5 18 5-5 3.5 3.5L16 13.5l3.5 3.5"/></svg>';
              top.appendChild(ph);
            }
            el.appendChild(top);
            var body = document.createElement('div');
            body.className = 'galeri-body';
            if (g.kat){
              var chip = document.createElement('div');
              var chipIn = document.createElement('span');
              chipIn.className = 'galeri-kat-chip'; chipIn.textContent = g.kat;
              chip.appendChild(chipIn);
              body.appendChild(chip);
            }
            var h = document.createElement('h4');
            h.textContent = g.judul || 'Tanpa judul';
            body.appendChild(h);
            var p = document.createElement('p');
            p.textContent = g.desc || 'Tidak ada deskripsi.';
            body.appendChild(p);
            var foot = document.createElement('div');
            foot.className = 'galeri-foot';
            foot.appendChild(makeBtn('Ubah', 'light', function(){
              galeriEdit = dataIndex;
              document.getElementById('galJudul').value = galeriData[dataIndex].judul || '';
              document.getElementById('galDesc').value = galeriData[dataIndex].desc || '';
              fillGalKatSelect(galeriData[dataIndex].kat || '');
              galFotoData = galeriData[dataIndex].img || null;
              document.getElementById('galFoto').value = '';
              setGalFotoPreview();
              document.getElementById('galeriSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('galeriCancelBtn').hidden = false;
              document.getElementById('galeriFormTitle').textContent = 'Ubah Galeri';
              openFormPanel('galeriAddPanel', 'galeriGrid');
            }));
            foot.appendChild(makeBtn('Hapus', 'danger', function(){
              galeriData.splice(dataIndex, 1);
              if (galeriEdit === dataIndex) resetGaleriForm();
              renderGaleri(); renderGalKat(); renderGaleriCategoryFilter();
              toast('Foto galeri dihapus.');
            }));
            body.appendChild(foot);
            el.appendChild(body);
            grid.appendChild(el);
          });
          if (!filteredGaleri.length){
            var ge = document.createElement('div');
            ge.className = 'list-empty';
            ge.textContent = galeriData.length
              ? 'Tidak ada foto pada kategori ini.'
              : 'Belum ada foto di galeri. Klik "+ Tambah Galeri" untuk mengunggah foto pertama.';
            grid.appendChild(ge);
          }
          renderPager('galeri', 'galeriGridPager', filteredGaleri.length, renderGaleri);
        }
        function resetGaleriForm(){
          galeriEdit = -1;
          document.getElementById('galeriForm').reset();
          galFotoData = null;
          setGalFotoPreview();
          fillGalKatSelect('');
          document.getElementById('galeriSubmitBtn').textContent = 'Simpan Galeri';
          document.getElementById('galeriCancelBtn').hidden = true;
          document.getElementById('galeriFormTitle').textContent = 'Tambah Galeri';
        }
        document.getElementById('galeriForm').addEventListener('submit', function(e){
          e.preventDefault();
          if (!galFotoData){ toast('Upload gambar dulu — foto galeri wajib diisi.'); document.getElementById('galFoto').focus(); return; }
          var d = {
            judul: document.getElementById('galJudul').value.trim(),
            desc: document.getElementById('galDesc').value.trim(),
            kat: document.getElementById('galKat').value || '',
            img: galFotoData
          };
          if (galeriEdit >= 0){ galeriData[galeriEdit] = d; toast('Foto galeri diperbarui.'); }
          else { galeriData.unshift(d); pageState.galeri = 1; toast(d.judul ? 'Foto "' + d.judul + '" ditambahkan ke galeri.' : 'Foto ditambahkan ke galeri.'); }
          resetGaleriForm();
          renderGaleri(); renderGalKat();
          closeFormPanel('galeriAddPanel', 'galeriGrid');
        });
        document.getElementById('galeriCancelBtn').addEventListener('click', function(){
          resetGaleriForm();
          closeFormPanel('galeriAddPanel', 'galeriGrid');
        });
        document.getElementById('galeriAddBtn').addEventListener('click', function(){
          resetGaleriForm();
          openFormPanel('galeriAddPanel', 'galeriGrid');
          document.getElementById('galFoto').focus();
        });
        document.getElementById('galeriCategoryFilter').addEventListener('change', function(){
          galeriCategoryFilter = this.value;
          pageState.galeri = 1;
          renderGaleri();
        });
        fillGalKatSelect('');
        renderGaleriCategoryFilter();
        renderGalKat();
        renderGaleri();

        /* ---------- Pengaturan: User ---------- */
        var usersData = [
          {nama:'Ratna Wulandari', email:'ratna@sekolahcendekia.sch.id', peran:'Admin', status:'Aktif'},
          {nama:'Budi Santoso', email:'budi@sekolahcendekia.sch.id', peran:'Editor', status:'Aktif'},
          {nama:'Fitri Rahmawati', email:'fitri@sekolahcendekia.sch.id', peran:'Guru', status:'Nonaktif'}
        ];
        var userEdit = -1;
        function renderUsers(){
          var tb = document.querySelector('#userTable tbody');
          tb.innerHTML = '';
          var pg = pagerSlice('user', usersData.length);
          usersData.forEach(function(u, i){
            if (i < pg.from || i >= pg.to) return;
            var tr = document.createElement('tr');
            tr.innerHTML = '<td><span class="nm"></span></td><td></td><td></td><td>' + statusSpan(u.status) + '</td>';
            tr.children[0].querySelector('.nm').textContent = u.nama;
            tr.children[1].textContent = u.email;
            tr.children[2].textContent = u.peran;
            var td = document.createElement('td');
            var acts = document.createElement('span'); acts.className = 'row-actions';
            acts.appendChild(makeBtn('Ubah', 'light', function(){
              userEdit = i;
              document.getElementById('uNama').value = u.nama;
              document.getElementById('uEmail').value = u.email;
              document.getElementById('uPeran').value = u.peran;
              document.getElementById('uStatus').value = u.status;
              document.getElementById('userSubmitBtn').textContent = 'Simpan Perubahan';
              document.getElementById('userCancelBtn').hidden = false;
              document.getElementById('userFormTitle').textContent = 'Ubah User';
              openFormPanel('userForm', 'userListPanel');
            }));
            acts.appendChild(makeBtn('Hapus', 'danger', function(){
              usersData.splice(i, 1);
              if (userEdit === i) resetUserForm();
              renderUsers();
              toast('User dihapus.');
            }));
            td.appendChild(acts);
            tr.appendChild(td);
            tb.appendChild(tr);
          });
          if (!usersData.length){
            var er = document.createElement('tr');
            er.className = 'art-empty-row';
            var ec = document.createElement('td');
            ec.colSpan = 5; ec.textContent = 'Belum ada user.';
            er.appendChild(ec); tb.appendChild(er);
          }
          renderPager('user', 'userListPanelPager', usersData.length, renderUsers);
        }
        function resetUserForm(){
          userEdit = -1;
          document.getElementById('userForm').reset();
          document.getElementById('userSubmitBtn').textContent = 'Tambah User';
          document.getElementById('userCancelBtn').hidden = true;
          document.getElementById('userFormTitle').textContent = 'Tambah User';
        }
        document.getElementById('userForm').addEventListener('submit', function(e){
          e.preventDefault();
          var d = {
            nama: document.getElementById('uNama').value.trim(),
            email: document.getElementById('uEmail').value.trim(),
            peran: document.getElementById('uPeran').value,
            status: document.getElementById('uStatus').value
          };
          if (!d.nama || !d.email) { toast('Nama dan email user wajib diisi.'); return; }
          if (userEdit >= 0){ usersData[userEdit] = d; toast('User diperbarui.'); }
          else { usersData.push(d); pageState.user = Math.ceil(usersData.length / PAGE_SIZE); toast('User ditambahkan.'); }
          resetUserForm();
          renderUsers();
          closeFormPanel('userForm', 'userListPanel');
        });
        document.getElementById('userCancelBtn').addEventListener('click', function(){
          resetUserForm();
          closeFormPanel('userForm', 'userListPanel');
        });
        document.getElementById('userAddBtn').addEventListener('click', function(){
          resetUserForm();
          openFormPanel('userForm', 'userListPanel');
          document.getElementById('uNama').focus();
        });
        renderUsers();

        /* ---------- Pengaturan: Fitur Setting (switch menu sidebar) ---------- */
        var menuFeatures = [
          {key:'overview', label:'Ringkasan', desc:'Halaman ringkasan aktivitas website sekolah.', on:true},
          {key:'informasi', label:'Informasi Sekolah', desc:'Profil sekolah, visi & misi, sejarah, guru dan staf.', on:true},
          {key:'ppdb', label:'SPMB', desc:'Data pendaftar siswa baru.', on:true},
          {key:'artikel', label:'Artikel', desc:'Buat artikel, daftar artikel, dan kategori.', on:true},
          {key:'prestasi', label:'Prestasi', desc:'Daftar prestasi, kategori, dan bidang.', on:true},
          {key:'program', label:'Program', desc:'Program dan jurusan sekolah.', on:true},
          {key:'testimoni', label:'Testimoni', desc:'Testimoni orang tua dan siswa.', on:true},
          {key:'galeri', label:'Galeri', desc:'Foto kegiatan dan dokumentasi sekolah.', on:true}
        ];
        var viewMenuMap = {
          'overview':'overview',
          'info-profil':'informasi', 'info-visimisi':'informasi', 'info-sejarah':'informasi', 'info-guru':'informasi',
          'ppdb':'ppdb', 'spmb-periode':'ppdb',
          'artikel-create':'artikel', 'artikel-list':'artikel', 'artikel-kategori':'artikel',
          'prestasi-list':'prestasi', 'prestasi-kategori':'prestasi', 'prestasi-bidang':'prestasi',
          'program':'program', 'testimoni':'testimoni', 'galeri':'galeri'
        };
        function renderFeatures(){
          var list = document.getElementById('featureList');
          list.innerHTML = '';
          var pg = pagerSlice('fitur', menuFeatures.length);
          menuFeatures.forEach(function(f, i){
            if (i < pg.from || i >= pg.to) return;
            var row = chipRow('Menu ' + f.label, f.desc);
            var state = document.createElement('span');
            state.className = 'feature-state ' + (f.on ? 'on' : 'off');
            state.textContent = f.on ? 'Aktif' : 'Nonaktif';
            var sw = document.createElement('button');
            sw.type = 'button';
            sw.className = 'switch';
            sw.setAttribute('role', 'switch');
            sw.setAttribute('aria-checked', f.on ? 'true' : 'false');
            sw.setAttribute('aria-label', 'Menu ' + f.label);
            sw.addEventListener('click', function(){
              f.on = !f.on;
              var item = document.querySelector('[data-menu-item="' + f.key + '"]');
              if (item) item.hidden = !f.on;
              if (!f.on && viewMenuMap[currentView] === f.key) showView('pengaturan-fitur');
              renderFeatures();
              toast(f.on ? 'Menu "' + f.label + '" ditampilkan di sidebar.' : 'Menu "' + f.label + '" disembunyikan dari sidebar.');
            });
            row._acts.appendChild(state);
            row._acts.appendChild(sw);
            list.appendChild(row);
          });
          renderPager('fitur', 'featureListPager', menuFeatures.length, renderFeatures);
        }
        renderFeatures();

        /* ---------- Thumbnail upload in feature settings ---------- */
        var thumbnailDropzone = document.getElementById('thumbnailDropzone');
        var thumbnailFileInput = document.getElementById('thumbnailFile');
        var thumbnailBrowse = document.getElementById('thumbnailBrowse');
        var thumbnailEmpty = document.getElementById('thumbnailEmpty');
        var thumbnailPreview = document.getElementById('thumbnailPreview');
        var thumbnailPreviewImage = document.getElementById('thumbnailPreviewImage');
        var thumbnailPreviewFallback = document.getElementById('thumbnailPreviewFallback');
        var thumbnailFileName = document.getElementById('thumbnailFileName');
        var thumbnailRemove = document.getElementById('thumbnailRemove');
        var thumbnailUploadError = document.getElementById('thumbnailUploadError');
        var thumbnailSave = document.getElementById('thumbnailSave');
        var thumbnailSaveStatus = document.getElementById('thumbnailSaveStatus');
        var thumbnailExtensions = ['png', 'jpg', 'jpeg', 'jxl', 'webp'];
        var thumbnailStorageKey = 'dashboard-site-thumbnail';
        var selectedThumbnailData = null;
        var savedThumbnailData = null;

        function showThumbnailError(message){
          thumbnailUploadError.textContent = message;
          thumbnailUploadError.hidden = !message;
        }
        function updateThumbnailSaveButton(){
          thumbnailSave.disabled = !selectedThumbnailData || selectedThumbnailData === savedThumbnailData;
        }
        function applyDashboardThumbnail(data){
          document.querySelectorAll('.hero, .spmb-period').forEach(function(banner){
            banner.style.backgroundImage = data ? 'url("' + data + '")' : '';
          });
        }
        function renderThumbnailPreview(data, name){
          thumbnailFileName.textContent = name;
          thumbnailEmpty.hidden = true;
          thumbnailPreview.hidden = false;
          thumbnailPreviewFallback.hidden = true;
          thumbnailPreviewImage.hidden = true;
          thumbnailPreviewImage.onload = function(){
            thumbnailPreviewImage.hidden = false;
            thumbnailPreviewFallback.hidden = true;
          };
          thumbnailPreviewImage.onerror = function(){
            thumbnailPreviewImage.hidden = true;
            thumbnailPreviewFallback.hidden = false;
          };
          thumbnailPreviewImage.src = data;
        }
        function clearThumbnail(){
          thumbnailPreviewImage.onload = null;
          thumbnailPreviewImage.onerror = null;
          thumbnailPreviewImage.removeAttribute('src');
          thumbnailPreviewImage.hidden = true;
          thumbnailPreviewFallback.hidden = true;
          thumbnailPreview.hidden = true;
          thumbnailEmpty.hidden = false;
          thumbnailFileName.textContent = '';
          thumbnailFileInput.value = '';
          showThumbnailError('');
          updateThumbnailSaveButton();
        }
        function previewThumbnail(file){
          if (!file) return;
          var extension = file.name.split('.').pop().toLowerCase();
          if (thumbnailExtensions.indexOf(extension) === -1){
            showThumbnailError('Format file tidak didukung. Pilih PNG, JPG, JXL, atau WEBP.');
            return;
          }
          var allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jxl', 'image/webp'];
          if (file.type && allowedMimeTypes.indexOf(file.type.toLowerCase()) === -1){
            showThumbnailError('Jenis gambar tidak sesuai. Pilih PNG, JPG, JXL, atau WEBP.');
            return;
          }

          showThumbnailError('');
          var reader = new FileReader();
          reader.onload = function(){
            if (typeof reader.result !== 'string'){
              showThumbnailError('File tidak dapat dibaca. Coba pilih file lain.');
              return;
            }
            selectedThumbnailData = reader.result;
            renderThumbnailPreview(selectedThumbnailData, file.name);
            updateThumbnailSaveButton();
            thumbnailSaveStatus.textContent = 'Pratinjau siap. Simpan untuk menerapkan thumbnail.';
          };
          reader.onerror = function(){
            showThumbnailError('Gagal membaca file. Coba pilih file lain.');
          };
          reader.readAsDataURL(file);
        }

        thumbnailBrowse.addEventListener('click', function(){
          thumbnailFileInput.click();
        });
        thumbnailFileInput.addEventListener('change', function(){
          previewThumbnail(this.files && this.files[0]);
          this.value = '';
        });
        thumbnailDropzone.addEventListener('dragover', function(e){
          e.preventDefault();
          thumbnailDropzone.classList.add('is-dragging');
        });
        thumbnailDropzone.addEventListener('dragleave', function(e){
          if (!thumbnailDropzone.contains(e.relatedTarget)){
            thumbnailDropzone.classList.remove('is-dragging');
          }
        });
        thumbnailDropzone.addEventListener('drop', function(e){
          e.preventDefault();
          thumbnailDropzone.classList.remove('is-dragging');
          previewThumbnail(e.dataTransfer && e.dataTransfer.files[0]);
        });
        thumbnailSave.addEventListener('click', function(){
          if (!selectedThumbnailData) return;
          try {
            window.localStorage.setItem(thumbnailStorageKey, selectedThumbnailData);
          } catch (error) {
            console.error('Gagal menyimpan thumbnail sekolah:', error);
            showThumbnailError('Gambar gagal disimpan di browser. Coba gunakan file yang lebih kecil.');
            return;
          }
          savedThumbnailData = selectedThumbnailData;
          applyDashboardThumbnail(savedThumbnailData);
          updateThumbnailSaveButton();
          thumbnailSaveStatus.textContent = 'Thumbnail tersimpan dan diterapkan ke Ringkasan, SPMB, dan halaman login di browser ini.';
          toast('Thumbnail berhasil disimpan dan diterapkan.');
        });
        thumbnailRemove.addEventListener('click', function(){
          try {
            window.localStorage.removeItem(thumbnailStorageKey);
          } catch (error) {
            console.error('Gagal menghapus thumbnail sekolah:', error);
            showThumbnailError('Thumbnail gagal dihapus dari penyimpanan browser.');
            return;
          }
          selectedThumbnailData = null;
          savedThumbnailData = null;
          clearThumbnail();
          applyDashboardThumbnail(null);
          thumbnailSaveStatus.textContent = 'Thumbnail dihapus. Tampilan kembali ke gambar bawaan.';
          toast('Thumbnail dihapus.');
        });

        try {
          savedThumbnailData = window.localStorage.getItem(thumbnailStorageKey);
          if (savedThumbnailData){
            selectedThumbnailData = savedThumbnailData;
            renderThumbnailPreview(savedThumbnailData, 'Thumbnail tersimpan');
            applyDashboardThumbnail(savedThumbnailData);
            thumbnailSaveStatus.textContent = 'Thumbnail tersimpan dan diterapkan ke Ringkasan, SPMB, dan halaman login di browser ini.';
          }
        } catch (error) {
          console.error('Gagal memuat thumbnail sekolah tersimpan:', error);
          showThumbnailError('Thumbnail tersimpan tidak dapat dimuat dari browser.');
        }
        updateThumbnailSaveButton();
      })();

export {};
