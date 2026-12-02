(function () {
    "use strict";

    const CATEGORY_META = {
        all: { label: "Tümü" },
        ecommerce: { label: "E-Ticaret & Platform" },
        furniture: { label: "Mobilya & İç Mimari" },
        industrial: { label: "Sanayi & Mühendislik" },
        corporate: { label: "Kurumsal & Hizmet" }
    };

    const PROJECTS = [
        // Featured top 12 (diverse across categories)
        {
            name: "Anboxed",
            domain: "anboxed.com",
            url: "https://anboxed.com/",
            category: "ecommerce",
            summary: "Deneyim hediyeleri, kutu aktivasyon ve rezervasyon akışlarına sahip sıfırdan geliştirilen e-ticaret platformu.",
            tags: ["CakePHP 4", "MySQL", "Garanti BBVA POS", "Resend API"],
            featured: true
        },
        {
            name: "FTE Business",
            domain: "ftebusiness.com",
            url: "https://www.ftebusiness.com/",
            category: "corporate",
            summary: "Türkiye ile Fransa/Avrupa pazarı arasında B2B ihracat, ticari temsilcilik ve iş geliştirme platformu.",
            tags: ["B2B Kurumsal", "Çok Dilli", "SEO Altyapısı"],
            featured: true
        },
        {
            name: "Ess & Mehr (EM24)",
            domain: "em24.online",
            url: "https://em24.online/",
            category: "ecommerce",
            summary: "Almanya pazarına yönelik gıda, içecek ve temizlik ürünleri çevrimiçi sipariş ve e-ticaret sistemi.",
            tags: ["E-Ticaret", "Ürün Yönetimi", "Çok Dilli"],
            featured: true
        },
        {
            name: "Bassi Interior",
            domain: "bassiinterior.com",
            url: "https://bassiinterior.com/",
            category: "furniture",
            summary: "Lüks mobilya ve iç mimarlık projeleri için kurumsal ürün vitrini ve koleksiyon sunumu.",
            tags: ["Mobilya", "İç Mimari", "Katalog"],
            featured: true
        },
        {
            name: "Esperto Design",
            domain: "espertodesign.com.tr",
            url: "https://www.espertodesign.com.tr/",
            category: "furniture",
            summary: "Modern mobilya koleksiyonları ve yaşam alanı tasarımlarına özel dinamik katalog web uygulaması.",
            tags: ["Modern Mobilya", "Katalog", "Teknik SEO"],
            featured: true
        },
        {
            name: "Castamo Mobilya",
            domain: "castamo.com.tr",
            url: "https://www.castamo.com.tr/",
            category: "furniture",
            summary: "Modern mobilya modelleri için kategori bazlı ürün listeleme, filtreleme ve kurumsal vitrin.",
            tags: ["Mobilya", "Dinamik Filtreleme", "Responsive UI"],
            featured: true
        },
        {
            name: "Ertaş Granit",
            domain: "ertasgranit.com",
            url: "https://ertasgranit.com/",
            category: "furniture",
            summary: "Mermer masa, granit ve özel tasarım mobilya koleksiyonları için SEO odaklı kurumsal katalog.",
            tags: ["Mermer & Mobilya", "Teknik SEO", "Yönetim Paneli"],
            featured: true
        },
        {
            name: "Sonner Tekstil",
            domain: "sonnertextil.com.tr",
            url: "https://sonnertextil.com.tr/",
            category: "industrial",
            summary: "Tekstil üretim süreçleri ve ihracat odaklı ürün portföyü için kurumsal web altyapısı.",
            tags: ["Tekstil Üretim", "Kurumsal Web", "Çok Dilli"],
            featured: true
        },
        {
            name: "İcon CNC Makine",
            domain: "iconcnc.com.tr",
            url: "https://iconcnc.com.tr/",
            category: "industrial",
            summary: "CNC makine teknolojileri ve endüstriyel ekipman çözümleri için teknik ürün kataloğu.",
            tags: ["CNC & Sanayi", "Ürün Kataloğu", "Kurumsal"],
            featured: true
        },
        {
            name: "Egemen Forklift",
            domain: "egemenforklift.com.tr",
            url: "https://www.egemenforklift.com.tr/",
            category: "industrial",
            summary: "Endüstriyel iş makineleri, forklift satış ve kiralama hizmetleri kurumsal web sitesi.",
            tags: ["Sanayi & Makine", "Kurumsal Web", "SEO"],
            featured: true
        },
        {
            name: "Venüs Dental Klinik",
            domain: "venusdentalklinik.com",
            url: "https://venusdentalklinik.com/",
            category: "corporate",
            summary: "Ağız ve diş sağlığı kliniği için tedavi tanıtımları, hekim kadrosu ve randevu iletişim akışı.",
            tags: ["Sağlık & Klinik", "Randevu Formu", "Responsive"],
            featured: true
        },
        {
            name: "Solmaz Hukuk",
            domain: "solmazhukuk.com",
            url: "https://solmazhukuk.com/",
            category: "corporate",
            summary: "Hukuk ve danışmanlık hizmetleri, çalışma alanları ve kurumsal iletişim portalı.",
            tags: ["Hukuk & Danışmanlık", "Kurumsal Web", "SEO"],
            featured: true
        },

        // Remaining 31 projects (all included in filtering & search)
        {
            name: "Klima Motoru",
            domain: "klimamotoru.com",
            url: "https://klimamotoru.com/",
            category: "ecommerce",
            summary: "Klima motorları, KX6 serisi ve bobin grupları için online satış ve teknik ürün vitrini.",
            tags: ["E-Ticaret", "Teknik Parça", "Katalog"]
        },
        {
            name: "Mila Wasser",
            domain: "milawater.com",
            url: "https://www.milawater.com/",
            category: "ecommerce",
            summary: "Sapanca kaynaklı doğal mineralli su markasının Avrupa toptan ve perakende vitrini.",
            tags: ["İhracat & Perakende", "Çok Dilli", "Ürün Vitrini"]
        },
        {
            name: "Bahçe Mobilyaları",
            domain: "bahcemobilyasi.com.tr",
            url: "https://www.bahcemobilyasi.com.tr/",
            category: "ecommerce",
            summary: "Dış mekan ve bahçe mobilyaları için kategori filtreli ürün kataloğu ve sipariş altyapısı.",
            tags: ["E-Ticaret", "Bahçe Mobilyası", "Katalog"]
        },
        {
            name: "İkasa Bilardo",
            domain: "bilardomasasi.com.tr",
            url: "https://bilardomasasi.com.tr/",
            category: "ecommerce",
            summary: "Yerli üretim bilardo, langırt ve masa tenisi modelleri için ürün sergileme ve satış sitesi.",
            tags: ["Ürün Satışı", "Özel Üretim", "Katalog"]
        },
        {
            name: "ARN Motors",
            domain: "arnmotors.com",
            url: "https://www.arnmotors.com/",
            category: "ecommerce",
            summary: "Kawasaki ve KTM yetkili satıcı ve servis hizmetleri için model vitrini ve servis portalı.",
            tags: ["Otomotiv & Motor", "Yetkili Servis", "Katalog"]
        },
        {
            name: "En Son Teknoloji",
            domain: "ensonteknoloji.com.tr",
            url: "https://ensonteknoloji.com.tr/",
            category: "ecommerce",
            summary: "Bilgisayar yedek parça satışı ve elektronik teknik servis hizmetleri web platformu.",
            tags: ["Bilgisayar & Donanım", "Yedek Parça", "Teknik Servis"]
        },
        {
            name: "Sella Arte",
            domain: "sellaarte.com",
            url: "https://www.sellaarte.com/",
            category: "furniture",
            summary: "Modern mobilya tasarımları ve lüks koleksiyonlar için görsel odaklı kurumsal vitrin.",
            tags: ["Mobilya", "Koleksiyon", "Kurumsal"]
        },
        {
            name: "Elsey Home",
            domain: "elsey.com.tr",
            url: "https://elsey.com.tr/",
            category: "furniture",
            summary: "Masko mobilya koleksiyonları ve dekorasyon ürünleri için dinamik katalog yapısı.",
            tags: ["Masko", "Mobilya", "Katalog"]
        },
        {
            name: "Elano Luxury",
            domain: "elanomobilya.com.tr",
            url: "https://www.elanomobilya.com.tr/",
            category: "furniture",
            summary: "Masko ve Modoko lüks mobilya koleksiyonları için kurumsal web ve analitik kurgusu.",
            tags: ["Mobilya", "Analitik & SEO", "Çok Dilli"]
        },
        {
            name: "Celal Duman Mobilya",
            domain: "celalduman.com.tr",
            url: "https://celalduman.com.tr/",
            category: "furniture",
            summary: "Masko merkezli mobilya tasarımları ve mağaza koleksiyon sunum web sitesi.",
            tags: ["Masko", "Mobilya", "Vitrin"]
        },
        {
            name: "Starmobi Mobilya",
            domain: "starmobi.com.tr",
            url: "https://starmobi.com.tr/",
            category: "furniture",
            summary: "Modern ve lüks yaşam alanı mobilyaları için ürün modülleri ve kategori yönetimi.",
            tags: ["Mobilya", "Ürün Modülleri", "SEO"]
        },
        {
            name: "Dreamtime Mobilya",
            domain: "dreamtimemobilya.com",
            url: "https://dreamtimemobilya.com/",
            category: "furniture",
            summary: "Modern ev mobilyaları, koltuk ve yatak odası koleksiyonları kurumsal kataloğu.",
            tags: ["Mobilya", "Katalog", "Responsive"]
        },
        {
            name: "Lupo Home",
            domain: "lupohome.com.tr",
            url: "https://www.lupohome.com.tr/",
            category: "furniture",
            summary: "Masko mobilya ve iç mimarlık projeleri için ürün ve mimari proje sayfaları.",
            tags: ["İç Mimarlık", "Mobilya", "SEO"]
        },
        {
            name: "Belusso Mobilya",
            domain: "belusso.com.tr",
            url: "https://www.belusso.com.tr/",
            category: "furniture",
            summary: "Masko ve Modoko lüks mobilya markası için yüksek görünürlüklü kurumsal web ve SEO.",
            tags: ["Mobilya", "Teknik SEO", "GTM / GA4"]
        },
        {
            name: "5 Furniture (Beşgül)",
            domain: "besgul.com",
            url: "https://www.besgul.com/",
            category: "furniture",
            summary: "Modoko lüks koltuk takımları ve seramik masa koleksiyonları için ürün vitrini.",
            tags: ["Modoko", "Mobilya", "Katalog"]
        },
        {
            name: "Just Evora",
            domain: "justevora.com",
            url: "https://justevora.com/",
            category: "furniture",
            summary: "Özel üretim mobilya modelleri ve ücretsiz iç mimarlık hizmetleri kurumsal sitesi.",
            tags: ["İç Mimarlık", "Özel Üretim", "Kurumsal"]
        },
        {
            name: "Şahzen Perde",
            domain: "sahzenperde.com",
            url: "https://sahzenperde.com/",
            category: "furniture",
            summary: "Ev ve proje tekstili, perde sistemleri ve dekorasyon çözümleri kurumsal web sitesi.",
            tags: ["Ev Tekstili", "Dekorasyon", "Katalog"]
        },
        {
            name: "Porto Home",
            domain: "portohome.com.tr",
            url: "https://portohome.com.tr/",
            category: "furniture",
            summary: "Modoko merkezli modern mobilya üretimi ve iç mimarlık danışmanlığı web sitesi.",
            tags: ["Modoko", "İç Mimarlık", "Mobilya"]
        },
        {
            name: "Ardeko Mobilya",
            domain: "ardekomobilya.com",
            url: "https://www.ardekomobilya.com/",
            category: "furniture",
            summary: "Ev ve yaşam alanı mobilya koleksiyonları için kurumsal ürün galerisi.",
            tags: ["Mobilya", "Ürün Galerisi", "Kurumsal"]
        },
        {
            name: "İstikbal Masko",
            domain: "istikbalmasko.com",
            url: "https://istikbalmasko.com/",
            category: "furniture",
            summary: "Masko mağaza vitrini, kampanya yönetimi ve şube iletişim web uygulaması.",
            tags: ["Masko", "Mağaza Vitrini", "SEO"]
        },
        {
            name: "Macitler Mobilya",
            domain: "macitler.com.tr",
            url: "https://macitler.com.tr/",
            category: "furniture",
            summary: "Modern mobilya tasarımları, projeler ve şube ağı sunumu için kurumsal web sitesi.",
            tags: ["Mobilya", "Kurumsal Web", "Analitik"]
        },
        {
            name: "Hevin Mobilya",
            domain: "hevin.com.tr",
            url: "https://hevin.com.tr/",
            category: "furniture",
            summary: "Modern ev mobilyaları ve yaşam alanı koleksiyonları kurumsal ürün portalı.",
            tags: ["Mobilya", "Katalog", "Responsive"]
        },
        {
            name: "KG Project",
            domain: "kgproject.com.tr",
            url: "https://kgproject.com.tr/",
            category: "furniture",
            summary: "İç mimarlık, dekorasyon ve özel üretim proje uygulamaları kurumsal vitrini.",
            tags: ["İç Mimarlık", "Proje Portföyü", "Çok Dilli"]
        },
        {
            name: "Rotatek Teknik Kompansatör",
            domain: "rotatekas.com",
            url: "https://rotatekas.com/tr",
            category: "industrial",
            summary: "Endüstriyel kompansatör ve bağlantı elemanları üreticisi için teknik katalog portalı.",
            tags: ["Sanayi & Üretim", "Teknik Katalog", "Çok Dilli"]
        },
        {
            name: "Eva İklimlendirme",
            domain: "evaiklimlendirme.com",
            url: "https://www.evaiklimlendirme.com/",
            category: "industrial",
            summary: "İklimlendirme sistemleri ve mühendislik çözümleri için kurumsal tanıtım ve ürün altyapısı.",
            tags: ["İklimlendirme", "Mühendislik", "Kurumsal"]
        },
        {
            name: "Ayancık Ahşap",
            domain: "ayancikahsap.com.tr",
            url: "https://ayancikahsap.com.tr/",
            category: "industrial",
            summary: "Bio pellet, lambri ve yalı baskı ahşap üretim tesisleri kurumsal ürün kataloğu.",
            tags: ["Ahşap & Üretim", "Katalog", "Kurumsal"]
        },
        {
            name: "Balkan Servis",
            domain: "balkanservis.com",
            url: "https://www.balkanservis.com/",
            category: "industrial",
            summary: "İstanbul geneli klima ve kombi teknik servis hizmetleri ve randevu talep sitesi.",
            tags: ["İklimlendirme Servisi", "Randevu Formu", "SEO"]
        },
        {
            name: "HAN VANA",
            domain: "hanvana.com",
            url: "https://www.hanvana.com/",
            category: "industrial",
            summary: "Endüstriyel vana ve akış kontrol ekipmanları üretimi için kurumsal ürün kataloğu.",
            tags: ["Endüstriyel Vana", "Sanayi", "Ürün Kataloğu"]
        },
        {
            name: "Emek Keson Kuyu",
            domain: "emekkesonkuyu.com.tr",
            url: "https://emekkesonkuyu.com.tr/",
            category: "industrial",
            summary: "Keson kuyu, drenaj ve zemin altyapı mühendislik hizmetleri kurumsal web sitesi.",
            tags: ["Altyapı Mühendisliği", "Kurumsal", "SEO"]
        },
        {
            name: "Özel Çarem Rehabilitasyon",
            domain: "caremrehabilitasyon.com",
            url: "https://caremrehabilitasyon.com/",
            category: "corporate",
            summary: "Özel eğitim ve rehabilitasyon merkezi programları ve kurumsal bilgilendirme sitesi.",
            tags: ["Eğitim & Sağlık", "Kurumsal Web", "Erişilebilir"]
        },
        {
            name: "MHN Nakliyat",
            domain: "mhn.com.tr",
            url: "https://mhn.com.tr/",
            category: "corporate",
            summary: "Lojistik ve profesyonel taşımacılık hizmetleri için teklif ve kurumsal web sitesi.",
            tags: ["Lojistik & Nakliyat", "Teklif Formu", "Kurumsal"]
        }
    ];

    const INITIAL_LIMIT = 12;

    function normalizeTr(str) {
        return (str || "")
            .toLowerCase()
            .replace(/ğ/g, "g")
            .replace(/ü/g, "u")
            .replace(/ş/g, "s")
            .replace(/ı/g, "i")
            .replace(/i̇/g, "i")
            .replace(/ö/g, "o")
            .replace(/ç/g, "c");
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function initProjects() {
        const gridEl = document.getElementById("projects-grid");
        const filterBarEl = document.getElementById("project-filter-bar");
        const searchInputEl = document.getElementById("project-search");
        const searchClearEl = document.getElementById("project-search-clear");
        const statusTextEl = document.getElementById("projects-status-text");
        const toggleAllBtnEl = document.getElementById("toggle-all-projects");
        const emptyStateEl = document.getElementById("projects-empty-state");
        const resetFiltersBtnEl = document.getElementById("reset-project-filters");

        if (!gridEl || !filterBarEl) return;

        let activeCategory = "all";
        let searchQuery = "";
        let showAll = false;

        // Calculate exact counts per category
        const counts = { all: PROJECTS.length, ecommerce: 0, furniture: 0, industrial: 0, corporate: 0 };
        PROJECTS.forEach((p) => {
            if (counts[p.category] !== undefined) {
                counts[p.category] += 1;
            }
        });

        // Update filter button counts dynamically so counts are always exact
        filterBarEl.querySelectorAll(".filter-btn").forEach((btn) => {
            const cat = btn.getAttribute("data-filter");
            const countSpan = btn.querySelector(".filter-count");
            if (countSpan && counts[cat] !== undefined) {
                countSpan.textContent = counts[cat];
            }
        });

        function render() {
            const normQuery = normalizeTr(searchQuery.trim());

            const filtered = PROJECTS.filter((project) => {
                const matchCat = activeCategory === "all" || project.category === activeCategory;
                if (!matchCat) return false;
                if (!normQuery) return true;

                const haystack = normalizeTr(
                    [
                        project.name,
                        project.domain,
                        project.summary,
                        CATEGORY_META[project.category]?.label || "",
                        ...(project.tags || [])
                    ].join(" ")
                );
                return haystack.includes(normQuery);
            });

            const isFiltered = activeCategory !== "all" || normQuery.length > 0;
            const visibleProjects = (!isFiltered && !showAll)
                ? filtered.slice(0, INITIAL_LIMIT)
                : filtered;

            if (visibleProjects.length === 0) {
                gridEl.innerHTML = "";
                if (emptyStateEl) emptyStateEl.hidden = false;
            } else {
                if (emptyStateEl) emptyStateEl.hidden = true;
                gridEl.innerHTML = visibleProjects.map((project) => {
                    const catLabel = CATEGORY_META[project.category]?.label || "";
                    const tagsHtml = (project.tags || [])
                        .map((tag) => `<span class="dev-tag">${escapeHtml(tag)}</span>`)
                        .join("");
                    const featuredBadge = project.featured
                        ? `<span class="featured-pill" title="Öne Çıkan Proje"><i class="bi bi-star-fill"></i></span>`
                        : "";

                    return `
                        <article class="project-dev-card" data-category="${escapeHtml(project.category)}">
                            <div class="card-terminal-bar">
                                <div class="window-dots" aria-hidden="true">
                                    <span></span><span></span><span></span>
                                </div>
                                <a class="domain-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(project.url)}">
                                    <i class="bi bi-lock-fill"></i>
                                    <span>${escapeHtml(project.domain)}</span>
                                </a>
                                <span class="live-status" title="Canlı Yayında">
                                    <span class="live-dot"></span>200 OK
                                </span>
                            </div>
                            <div class="card-body-dev">
                                <div class="card-meta-row">
                                    <span class="category-chip">${escapeHtml(catLabel)}</span>
                                    ${featuredBadge}
                                </div>
                                <h5 class="project-title">${escapeHtml(project.name)}</h5>
                                <p class="project-summary">${escapeHtml(project.summary)}</p>
                                <div class="dev-tags-row">${tagsHtml}</div>
                            </div>
                            <div class="card-footer-dev">
                                <a class="visit-btn" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">
                                    <span>Siteyi İncele</span>
                                    <i class="bi bi-box-arrow-up-right"></i>
                                </a>
                            </div>
                        </article>
                    `;
                }).join("");
            }

            // Update status text
            if (statusTextEl) {
                if (filtered.length === 0) {
                    statusTextEl.textContent = "Eşleşen proje bulunamadı.";
                } else if (!isFiltered && !showAll && filtered.length > INITIAL_LIMIT) {
                    statusTextEl.innerHTML = `<strong>${visibleProjects.length}</strong> / <strong>${filtered.length}</strong> proje gösteriliyor · Tüm listeyi görmek için aşağıdan genişletebilirsiniz`;
                } else {
                    statusTextEl.innerHTML = `<strong>${visibleProjects.length}</strong> proje listeleniyor (Toplam ${PROJECTS.length} canlı web sitesi)`;
                }
            }

            // Update Show All / Collapse button
            if (toggleAllBtnEl) {
                if (isFiltered || filtered.length <= INITIAL_LIMIT) {
                    toggleAllBtnEl.hidden = true;
                } else {
                    toggleAllBtnEl.hidden = false;
                    toggleAllBtnEl.innerHTML = showAll
                        ? `<i class="bi bi-chevron-up"></i> İlk ${INITIAL_LIMIT} Projeyi Göster`
                        : `<i class="bi bi-grid-3x3-gap"></i> Tüm Projeleri Göster (${PROJECTS.length})`;
                }
            }

            // Show/hide search clear button
            if (searchClearEl) {
                searchClearEl.hidden = searchQuery.length === 0;
            }
        }

        // Filter click handlers
        filterBarEl.addEventListener("click", (e) => {
            const btn = e.target.closest(".filter-btn");
            if (!btn) return;
            filterBarEl.querySelectorAll(".filter-btn").forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
            activeCategory = btn.getAttribute("data-filter") || "all";
            render();
        });

        // Search input handler
        if (searchInputEl) {
            searchInputEl.addEventListener("input", () => {
                searchQuery = searchInputEl.value;
                render();
            });
        }

        if (searchClearEl && searchInputEl) {
            searchClearEl.addEventListener("click", () => {
                searchInputEl.value = "";
                searchQuery = "";
                searchInputEl.focus();
                render();
            });
        }

        if (toggleAllBtnEl) {
            toggleAllBtnEl.addEventListener("click", () => {
                showAll = !showAll;
                render();
                if (!showAll) {
                    const workSec = document.getElementById("work");
                    if (workSec) workSec.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
        }

        if (resetFiltersBtnEl) {
            resetFiltersBtnEl.addEventListener("click", () => {
                activeCategory = "all";
                searchQuery = "";
                showAll = false;
                if (searchInputEl) searchInputEl.value = "";
                filterBarEl.querySelectorAll(".filter-btn").forEach((b) => {
                    const isAll = b.getAttribute("data-filter") === "all";
                    b.classList.toggle("active", isAll);
                    b.setAttribute("aria-pressed", isAll ? "true" : "false");
                });
                render();
            });
        }

        render();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProjects);
    } else {
        initProjects();
    }
})();
