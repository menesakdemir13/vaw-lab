export const locales = ['en', 'tr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type ProjectStatus = 'live' | 'development' | 'planned';
export type ProjectCategory = 'database' | 'tool' | 'education';

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const withoutLocale = clean.replace(/^\/(en|tr|ar)(?=\/|$)/, '');
  if (!withoutLocale || withoutLocale === '/') {
    return `/${targetLocale}`;
  }
  return `/${targetLocale}${withoutLocale.startsWith('/') ? withoutLocale : `/${withoutLocale}`}`;
}

export function formatCatalogNumber(order: number, locale: Locale): string {
  const padded = String(order).padStart(2, '0');
  if (locale === 'ar') {
    return `رقم ${padded}`; /* <!-- AR: gözden geçirilecek --> */
  }
  return `No. ${padded}`;
}

export function formatYearMonth(ym: string, locale: Locale): string {
  const match = /^(\d{4})-(\d{2})/.exec(ym.trim());
  if (!match) return ym;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const date = new Date(Date.UTC(year, month, 1));
  const localeTag = locale === 'ar' ? 'ar-EG' : locale === 'tr' ? 'tr-TR' : 'en-GB';
  return new Intl.DateTimeFormat(localeTag, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

export function formatFullDate(isoDate: string, locale: Locale): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate.trim());
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const localeTag = locale === 'ar' ? 'ar-EG' : locale === 'tr' ? 'tr-TR' : 'en-GB';
  return new Intl.DateTimeFormat(localeTag, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export const dictionary = {
  en: {
    siteName: 'Vaw Lab',
    siteTagline:
      'Digital databases, calculation instruments, and educational works in Islamic economics and commercial jurisprudence.',
    meta: {
      homeTitle: 'Vaw Lab — Catalogue of Digital Works',
      homeDescription:
        'Vaw Lab develops digital databases, calculation tools, and educational works in Islamic economics, fiqh al-muamalat, and Arabic studies.',
      projectsTitle: 'Catalogue of Works — Vaw Lab',
      projectsDescription:
        'Complete catalogue of digital databases, calculation instruments, and educational projects developed under Vaw Lab.',
      notesTitle: 'Editorial Notes — Vaw Lab',
      notesDescription: 'Brief announcements, working notes, and catalogue updates from Vaw Lab.',
      aboutTitle: 'About — Vaw Lab',
      aboutDescription: 'Purpose, editorial method, and founding notes of Vaw Lab.',
      contactTitle: 'Correspondence — Vaw Lab',
      contactDescription: 'Editorial correspondence and contact information for Vaw Lab.',
      notFoundTitle: '404: Entry Not Found — Vaw Lab',
      notFoundDescription: 'The requested page or catalogue entry could not be found.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      mainNav: 'Primary navigation',
      languageSwitcher: 'Language selection',
      openMenu: 'Menu',
      closeMenu: 'Close',
      categoryFilter: 'Filter catalogue by category',
      emblemAlt: 'Vaw Lab emblem — Arabic letter Waw',
    },
    nav: {
      home: 'Index',
      projects: 'Catalogue',
      notes: 'Notes',
      about: 'About',
      contact: 'Contact',
    },
    languages: {
      en: 'EN',
      tr: 'TR',
      ar: 'عربي', /* <!-- AR: gözden geçirilecek --> */
      enFull: 'English',
      trFull: 'Türkçe',
      arFull: 'العربية', /* <!-- AR: gözden geçirilecek --> */
    },
    home: {
      imprintLabel: 'Catalogue of Digital Works',
      leadStatement:
        'An independent roof initiative producing research databases, calculation instruments, and structured educational applications in Islamic economics, fiqh al-muamalat, and language pedagogy.',
      whyLabel: 'Editorial Rationale',
      whyTitle: 'Why Vaw Lab',
      whyBody:
        'Placeholder text — Classical legal corpora, contemporary fatwa resolutions, and scattered scholarly bibliographies often remain locked in unindexed print volumes or isolated PDFs. Vaw Lab approaches software with the habits of an academic press: careful source attribution, transparent methodology, restrained interfaces, and durable static architecture built for students, researchers, and practitioners.',
      selectedProjectsLabel: 'Selected Works',
      selectedProjectsTitle: 'From the Catalogue',
      viewAllProjects: 'Complete Catalogue',
      latestNotesLabel: 'Dispatches',
      latestNotesTitle: 'Editorial Notes',
      viewAllNotes: 'All Notes',
    },
    catalog: {
      label: 'Catalogue',
      title: 'Works & Instruments',
      intro:
        'Placeholder text — Each entry below represents an independent digital publication, reference database, or study instrument maintained under the Vaw Lab imprint.',
      filterAll: 'All Works',
      entriesCount: (count: number) => (count === 1 ? '1 entry' : `${count} entries`),
      emptyCategory: 'No entries are currently listed under this category.',
      categories: {
        database: 'Database',
        tool: 'Tool',
        education: 'Education',
      },
      statuses: {
        live: 'Published',
        development: 'In Development',
        planned: 'Planned',
      },
      fields: {
        number: 'Catalogue No.',
        status: 'Status',
        category: 'Classification',
        startDate: 'Initiated',
        externalUrl: 'Publication Link',
      },
      visitProject: 'Visit Live Project',
      backToCatalog: 'Back to Catalogue',
      readEntry: 'Read Entry',
      draftBodyNotice: 'Placeholder description — final editorial text will be added prior to publication.',
    },
    notes: {
      label: 'Notes & Announcements',
      title: 'Working Notes',
      intro:
        'Placeholder text — Brief notices regarding new releases, methodological revisions, and archival updates.',
      readNote: 'Read Note',
      backToNotes: 'Back to Notes',
      publishedOn: 'Dated',
    },
    about: {
      label: 'Imprint & Method',
      title: 'About Vaw Lab',
      purposeLabel: '01 / Purpose',
      purposeTitle: 'Scope & Editorial Principles',
      purposeP1:
        'Placeholder text — Vaw Lab is an umbrella initiative dedicated to developing reliable digital works in three intersecting fields: Islamic economics, commercial jurisprudence (fiqh al-muamalat), and classical-to-modern Arabic education.',
      purposeP2:
        'Placeholder text — Rather than treating software as ephemeral commercial products, each project is conceived as a long-term reference work. Citations, juristic distinctions across legal schools (madhahib), and calculation assumptions are documented openly so readers can verify every step.',
      founderLabel: '02 / Stewardship',
      founderTitle: 'Founder & Editorial Direction',
      founderBody:
        'Placeholder text — Biographical notes on the founder, academic background, institutional collaborations, and advisory contributors will be placed in this section.',
    },
    contact: {
      label: 'Correspondence',
      title: 'Contact',
      intro:
        'Placeholder text — For scholarly correspondence, source corrections, bibliographic contributions, or institutional inquiries, please write directly by electronic mail.',
      emailLabel: 'Editorial Desk',
      emailNote: 'No web forms or automated trackers are used on this site; direct correspondence is preferred.',
    },
    notFound: {
      code: 'Error 404',
      title: 'Entry Not Found in Catalogue',
      body: 'The page or reference address you requested does not exist or has been moved to another shelf.',
      returnHome: 'Return to Front Page',
      browseCatalog: 'Browse the Catalogue',
    },
    colophon: {
      label: 'Colophon',
      imprint: 'Vaw Lab — Digital Catalogue & Research Imprint.',
      typographyLabel: 'Typography',
      typographyText:
        'Typeset in EB Garamond, Source Serif 4, and IBM Plex Mono; Arabic set in Amiri and Noto Naskh Arabic.',
      correspondenceLabel: 'Correspondence',
      rights: 'Draft edition. Prepared as a static archival publication.',
    },
  },

  tr: {
    siteName: 'Vaw Lab',
    siteTagline:
      'İslam iktisadı, muamelât fıkhı ve eğitim alanlarında dijital veri tabanları, hesaplama araçları ve öğretim uygulamaları.',
    meta: {
      homeTitle: 'Vaw Lab — Dijital Eserler Kataloğu',
      homeDescription:
        'Vaw Lab; İslam iktisadı, muamelât fıkhı ve eğitim alanlarında veri tabanları, hesaplama araçları ve dijital uygulamalar üreten çatı kuruluştur.',
      projectsTitle: 'Proje Kataloğu — Vaw Lab',
      projectsDescription:
        'Vaw Lab çatısı altında geliştirilen dijital veri tabanları, hesaplama araçları ve eğitim projelerinin tam kataloğu.',
      notesTitle: 'Notlar ve Duyurular — Vaw Lab',
      notesDescription: 'Vaw Lab çalışmalarına dair kısa duyurular, çalışma notları ve katalog güncellemeleri.',
      aboutTitle: 'Hakkında — Vaw Lab',
      aboutDescription: 'Vaw Lab kuruluş amacı, yayın ilkeleri ve kurucu bilgileri.',
      contactTitle: 'İletişim — Vaw Lab',
      contactDescription: 'Vaw Lab yazışma ve iletişim bilgileri.',
      notFoundTitle: '404: Kayıt Bulunamadı — Vaw Lab',
      notFoundDescription: 'Aradığınız sayfa veya katalog girdisi bulunamadı.',
    },
    a11y: {
      skipToContent: 'Ana içeriğe geç',
      mainNav: 'Ana menü',
      languageSwitcher: 'Dil seçimi',
      openMenu: 'Menü',
      closeMenu: 'Kapat',
      categoryFilter: 'Kataloğu kategoriye göre süz',
      emblemAlt: 'Vaw Lab amblemi — Arapça Vav harfi',
    },
    nav: {
      home: 'Ana Sayfa',
      projects: 'Katalog',
      notes: 'Notlar',
      about: 'Hakkında',
      contact: 'İletişim',
    },
    languages: {
      en: 'EN',
      tr: 'TR',
      ar: 'عربي', /* <!-- AR: gözden geçirilecek --> */
      enFull: 'English',
      trFull: 'Türkçe',
      arFull: 'العربية', /* <!-- AR: gözden geçirilecek --> */
    },
    home: {
      imprintLabel: 'Dijital Çalışmalar Kataloğu',
      leadStatement:
        'İslam iktisadı, muamelât fıkhı ve dil öğretimi alanlarında veri tabanları, hesaplama araçları ve yapılandırılmış eğitim uygulamaları üreten bağımsız çatı kuruluş.',
      whyLabel: 'Yayın Gerekçesi',
      whyTitle: 'Neden Vaw Lab?',
      whyBody:
        'Yer tutucu metin — Klasik fıkıh birikimi, güncel fetva kararları ve İslam iktisadı literatürü çoğu zaman taranması güç basılı ciltlerde yahut dağınık belgelerde kalmaktadır. Vaw Lab, dijital araçları ilmî bir yayınevi titizliğiyle ele alır: kaynak gösterimi açık, hesaplama kâideleri şeffaf, arayüzü sade ve uzun ömürlü çalışmalar üretmeyi amaçlar.',
      selectedProjectsLabel: 'Seçili Girdiler',
      selectedProjectsTitle: 'Katalogdan Seçkiler',
      viewAllProjects: 'Tüm Kataloğu Gör',
      latestNotesLabel: 'Kayıtlar',
      latestNotesTitle: 'Son Notlar',
      viewAllNotes: 'Tüm Notlar',
    },
    catalog: {
      label: 'Katalog',
      title: 'Projeler ve Araçlar',
      intro:
        'Yer tutucu metin — Aşağıdaki her bir katalog girdisi, Vaw Lab çatısı altında sürdürülen bağımsız bir veri tabanını, hesaplama aracını veya eğitim uygulamasını temsil eder.',
      filterAll: 'Tümü',
      entriesCount: (count: number) => `${count} girdi`,
      emptyCategory: 'Bu kategoride henüz listelenmiş bir proje bulunmuyor.',
      categories: {
        database: 'Veri Tabanı',
        tool: 'Araç',
        education: 'Eğitim',
      },
      statuses: {
        live: 'Yayında',
        development: 'Geliştiriliyor',
        planned: 'Planlanıyor',
      },
      fields: {
        number: 'Katalog No.',
        status: 'Durum',
        category: 'Kategori',
        startDate: 'Başlangıç',
        externalUrl: 'Erişim Adresi',
      },
      visitProject: 'Siteye Git',
      backToCatalog: 'Kataloğa Dön',
      readEntry: 'İncele',
      draftBodyNotice: 'Yer tutucu açıklama — nihâî metin yayın öncesinde eklenecektir.',
    },
    notes: {
      label: 'Duyurular ve Kayıtlar',
      title: 'Notlar',
      intro:
        'Yer tutucu metin — Yeni projeler, yöntem güncellemeleri ve katalog duyurularına dair kısa kayıtlar.',
      readNote: 'Notu Oku',
      backToNotes: 'Notlara Dön',
      publishedOn: 'Tarih',
    },
    about: {
      label: 'Kuruluş ve Usûl',
      title: 'Hakkında',
      purposeLabel: '01 / Amaç',
      purposeTitle: 'Kuruluşun Amacı ve Çalışma İlkeleri',
      purposeP1:
        'Yer tutucu metin — Vaw Lab; İslam iktisadı, muamelât fıkhı ve Arapça öğretimi alanlarında araştırmacıların, öğrencilerin ve uygulayıcıların ihtiyaç duyduğu güvenilir dijital kaynakları üretmek üzere kurulmuş bir çatı yapıdır.',
      purposeP2:
        'Yer tutucu metin — Geliştirilen her proje, geçici bir yazılım ürünü olarak değil, kaynakçası ve usûlü denetlenebilir uzun soluklu bir telif eser anlayışıyla kurgulanır. Mezhep görüşleri, fetva referansları ve hesaplama ölçütleri kullanıcıya açık biçimde sunulur.',
      founderLabel: '02 / Kurucu',
      founderTitle: 'Kurucu ve Yayın Yönetimi',
      founderBody:
        'Yer tutucu metin — Kurucu özgeçmişi, akademik çalışma alanları, katkıda bulunan araştırmacılar ve kurumsal iş birliklerine dair bilgiler bu bölümde yer alacaktır.',
    },
    contact: {
      label: 'Yazışma',
      title: 'İletişim',
      intro:
        'Yer tutucu metin — İlmî katkılar, kaynak düzeltmeleri, literatür önerileri ve iş birliği talepleri için doğrudan e-posta yoluyla iletişime geçebilirsiniz.',
      emailLabel: 'Yazışma Adresi',
      emailNote: 'Bu sitede iletişim formu veya izleme kodu kullanılmamaktadır; doğrudan e-posta tercih edilir.',
    },
    notFound: {
      code: 'Hata 404',
      title: 'Katalog Girdisi Bulunamadı',
      body: 'Aradığınız sayfa mevcut değil yahut başka bir adrese taşınmış olabilir.',
      returnHome: 'Ana Sayfaya Dön',
      browseCatalog: 'Kataloğa Göz At',
    },
    colophon: {
      label: 'Künye',
      imprint: 'Vaw Lab — Dijital Proje Kataloğu ve Araştırma Çatısı.',
      typographyLabel: 'Dizgi ve Yazı Tipleri',
      typographyText:
        'Latin metinler EB Garamond, Source Serif 4 ve IBM Plex Mono; Arapça metinler Amiri ve Noto Naskh Arabic ile dizilmiştir.',
      correspondenceLabel: 'İletişim',
      rights: 'Taslak nüsha. Statik arşiv yayını olarak hazırlanmıştır.',
    },
  },

  ar: {
    siteName: 'Vaw Lab',
    siteTagline:
      'قَوَاعِدُ بَيَانَاتٍ رَقْمِيَّةٌ، وَأَدَوَاتٌ حِسَابِيَّةٌ، وَتَطْبِيقَاتٌ تَعْلِيمِيَّةٌ فِي الاِقْتِصَادِ الإِسْلَامِيِّ وَفِقْهِ المُعَامَلَاتِ.', /* <!-- AR: gözden geçirilecek --> */
    meta: {
      homeTitle: 'واو لاب (Vaw Lab) — فهرس الأعمال الرقمية', /* <!-- AR: gözden geçirilecek --> */
      homeDescription:
        'مؤسسة مظلية تطوّر قواعد بيانات رقمية وأدوات حسابية وتطبيقات تعليمية في الاقتصاد الإسلامي وفقه المعاملات وتعليم العربية.', /* <!-- AR: gözden geçirilecek --> */
      projectsTitle: 'فهرس المشاريع — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      projectsDescription:
        'الفهرس الكامل لقواعد البيانات والأدوات الحسابية والمشاريع التعليمية الصادرة عن واو لاب.', /* <!-- AR: gözden geçirilecek --> */
      notesTitle: 'المذكرات والإعلانات — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      notesDescription: 'إعلانات موجزة ومذكرات عمل وتحديثات الفهرس من واو لاب.', /* <!-- AR: gözden geçirilecek --> */
      aboutTitle: 'عن المؤسسة — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      aboutDescription: 'أهداف مؤسسة واو لاب ومنهجها التحريري ومعلومات التأسيس.', /* <!-- AR: gözden geçirilecek --> */
      contactTitle: 'المراسلة — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      contactDescription: 'عنوان المراسلة والتواصل مع واو لاب.', /* <!-- AR: gözden geçirilecek --> */
      notFoundTitle: '404: لم يُعثر على الصفحة — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      notFoundDescription: 'الصفحة أو المادة المطلوبة غير موجودة في الفهرس.', /* <!-- AR: gözden geçirilecek --> */
    },
    a11y: {
      skipToContent: 'انتقل إلى المحتوى الرئيسي', /* <!-- AR: gözden geçirilecek --> */
      mainNav: 'القائمة الرئيسية', /* <!-- AR: gözden geçirilecek --> */
      languageSwitcher: 'اختيار اللغة', /* <!-- AR: gözden geçirilecek --> */
      openMenu: 'القائمة', /* <!-- AR: gözden geçirilecek --> */
      closeMenu: 'إغلاق', /* <!-- AR: gözden geçirilecek --> */
      categoryFilter: 'تصفية الفهرس حسب التصنيف', /* <!-- AR: gözden geçirilecek --> */
      emblemAlt: 'شعار واو لاب — حرف الواو العربي', /* <!-- AR: gözden geçirilecek --> */
    },
    nav: {
      home: 'الرئيسية', /* <!-- AR: gözden geçirilecek --> */
      projects: 'الفهرس', /* <!-- AR: gözden geçirilecek --> */
      notes: 'مذكرات', /* <!-- AR: gözden geçirilecek --> */
      about: 'عن المؤسسة', /* <!-- AR: gözden geçirilecek --> */
      contact: 'تواصل', /* <!-- AR: gözden geçirilecek --> */
    },
    languages: {
      en: 'EN',
      tr: 'TR',
      ar: 'عربي', /* <!-- AR: gözden geçirilecek --> */
      enFull: 'English',
      trFull: 'Türkçe',
      arFull: 'العربية', /* <!-- AR: gözden geçirilecek --> */
    },
    home: {
      imprintLabel: 'فهرس الإصدارات الرقمية', /* <!-- AR: gözden geçirilecek --> */
      leadStatement:
        'مُؤَسَّسَةٌ مُسْتَقِلَّةٌ تُعْنَى بِبِنَاءِ قَوَاعِدِ البَيَانَاتِ العِلْمِيَّةِ، وَأَدَوَاتِ الحِسَابِ الشَّرْعِيِّ، وَالبَرَامِجِ التَّعْلِيمِيَّةِ فِي مَجَالَاتِ الاِقْتِصَادِ الإِسْلَامِيِّ وَفِقْهِ المُعَامَلَاتِ وَتَعْلِيمِ اللُّغَةِ العَرَبِيَّةِ.', /* <!-- AR: gözden geçirilecek --> */
      whyLabel: 'المنطلق التحريري', /* <!-- AR: gözden geçirilecek --> */
      whyTitle: 'لماذا واو لاب؟', /* <!-- AR: gözden geçirilecek --> */
      whyBody:
        'نصٌّ مؤقت — كثيرٌ من المدوّنات الفقهية وقرارات المجامع والفتاوى المعاصرة وأدبيات الاقتصاد الإسلامي لا تزال متفرقةً في مطبوعاتٍ أو ملفاتٍ غير مفهرسة. تتعامل «واو لاب» مع البرمجيات بروح دار النشر العلمية: توثيقُ المصادر بدقة، ووضوحُ المنهج، وهدوءُ التصميم، واستدامةُ البنية الرقمية لخدمة الباحثين والطلبة.', /* <!-- AR: gözden geçirilecek --> */
      selectedProjectsLabel: 'مواد مختارة', /* <!-- AR: gözden geçirilecek --> */
      selectedProjectsTitle: 'من فهرس المشاريع', /* <!-- AR: gözden geçirilecek --> */
      viewAllProjects: 'عرض الفهرس الكامل', /* <!-- AR: gözden geçirilecek --> */
      latestNotesLabel: 'إعلانات موجزة', /* <!-- AR: gözden geçirilecek --> */
      latestNotesTitle: 'آخر المذكرات', /* <!-- AR: gözden geçirilecek --> */
      viewAllNotes: 'جميع المذكرات', /* <!-- AR: gözden geçirilecek --> */
    },
    catalog: {
      label: 'الفهرس العام', /* <!-- AR: gözden geçirilecek --> */
      title: 'المشاريع والأدوات', /* <!-- AR: gözden geçirilecek --> */
      intro:
        'نصٌّ مؤقت — يمثّل كلُّ مدخلٍ في هذا الفهرس مشروعاً رقمياً مستقلاً، سواء أكان قاعدة بياناتٍ مرجعية أم أداةً حسابية أم تطبيقاً تعليمياً.', /* <!-- AR: gözden geçirilecek --> */
      filterAll: 'الكل', /* <!-- AR: gözden geçirilecek --> */
      entriesCount: (count: number) => `${count} مواد`, /* <!-- AR: gözden geçirilecek --> */
      emptyCategory: 'لا توجد مشاريع مدرجة تحت هذا التصنيف حالياً.', /* <!-- AR: gözden geçirilecek --> */
      categories: {
        database: 'قاعدة بيانات', /* <!-- AR: gözden geçirilecek --> */
        tool: 'أداة', /* <!-- AR: gözden geçirilecek --> */
        education: 'تعليم', /* <!-- AR: gözden geçirilecek --> */
      },
      statuses: {
        live: 'متاح حالياً', /* <!-- AR: gözden geçirilecek --> */
        development: 'قيد التطوير', /* <!-- AR: gözden geçirilecek --> */
        planned: 'قيد التخطيط', /* <!-- AR: gözden geçirilecek --> */
      },
      fields: {
        number: 'رقم الفهرس', /* <!-- AR: gözden geçirilecek --> */
        status: 'الحالة', /* <!-- AR: gözden geçirilecek --> */
        category: 'التصنيف', /* <!-- AR: gözden geçirilecek --> */
        startDate: 'تاريخ البدء', /* <!-- AR: gözden geçirilecek --> */
        externalUrl: 'رابط المشروع', /* <!-- AR: gözden geçirilecek --> */
      },
      visitProject: 'زيارة الموقع', /* <!-- AR: gözden geçirilecek --> */
      backToCatalog: 'العودة إلى الفهرس', /* <!-- AR: gözden geçirilecek --> */
      readEntry: 'التفاصيل', /* <!-- AR: gözden geçirilecek --> */
      draftBodyNotice: 'وصفٌ مؤقت — سيُضاف النص النهائي المعتمد قبل النشر الرسمي.', /* <!-- AR: gözden geçirilecek --> */
    },
    notes: {
      label: 'إعلانات ومذكرات', /* <!-- AR: gözden geçirilecek --> */
      title: 'مذكرات العمل', /* <!-- AR: gözden geçirilecek --> */
      intro:
        'نصٌّ مؤقت — إشعارات مقتضبة حول الإصدارات الجديدة والتحديثات المنهجية وإضافات الفهرس.', /* <!-- AR: gözden geçirilecek --> */
      readNote: 'قراءة المذكرة', /* <!-- AR: gözden geçirilecek --> */
      backToNotes: 'العودة إلى المذكرات', /* <!-- AR: gözden geçirilecek --> */
      publishedOn: 'التاريخ', /* <!-- AR: gözden geçirilecek --> */
    },
    about: {
      label: 'التعريف والمنهج', /* <!-- AR: gözden geçirilecek --> */
      title: 'عن واو لاب', /* <!-- AR: gözden geçirilecek --> */
      purposeLabel: '٠١ / الغاية', /* <!-- AR: gözden geçirilecek --> */
      purposeTitle: 'رسالة المؤسسة وضوابط العمل', /* <!-- AR: gözden geçirilecek --> */
      purposeP1:
        'نصٌّ مؤقت — «واو لاب» مبادرةٌ مظلّية تهدف إلى تطوير أعمال رقمية رصينة في ثلاثة ميادين متكاملة: الاقتصاد الإسلامي، وفقه المعاملات المالية، وتعليم اللغة العربية.', /* <!-- AR: gözden geçirilecek --> */
      purposeP2:
        'نصٌّ مؤقت — يُبنى كلُّ مشروعٍ بوصفه عملاً مرجعياً طويل الأمد، لا منتجاً تجارياً عابراً؛ مع العناية بعزو الأقوال إلى مصادرها، وبيان الفروق المذهبية، وتوضيح الأسس الحسابية بشفافية تامة.', /* <!-- AR: gözden geçirilecek --> */
      founderLabel: '٠٢ / التأسيس', /* <!-- AR: gözden geçirilecek --> */
      founderTitle: 'المؤسس والإشراف العلمي', /* <!-- AR: gözden geçirilecek --> */
      founderBody:
        'نصٌّ مؤقت — ستُدرج في هذا القسم نبذةٌ تعريفية عن المؤسس، والخلفية الأكاديمية، والباحثين المشاركين، وأوجه التعاون العلمي.', /* <!-- AR: gözden geçirilecek --> */
    },
    contact: {
      label: 'المراسلة', /* <!-- AR: gözden geçirilecek --> */
      title: 'التواصل', /* <!-- AR: gözden geçirilecek --> */
      intro:
        'نصٌّ مؤقت — للمراسلات العلمية، أو استدراك المصادر، أو المقترحات البحثية، يُرجى التواصل مباشرةً عبر البريد الإلكتروني.', /* <!-- AR: gözden geçirilecek --> */
      emailLabel: 'عنوان المراسلة', /* <!-- AR: gözden geçirilecek --> */
      emailNote: 'لا يستخدم هذا الموقع نماذج مراسلة أو برمجيات تتبّع؛ وتُفضَّل المراسلة المباشرة عبر البريد.', /* <!-- AR: gözden geçirilecek --> */
    },
    notFound: {
      code: 'خطأ ٤٠٤', /* <!-- AR: gözden geçirilecek --> */
      title: 'لم يُعثر على المادة المطلوبة', /* <!-- AR: gözden geçirilecek --> */
      body: 'الصفحة التي تبحث عنها غير موجودة في الفهرس أو ربما نُقلت إلى عنوان آخر.', /* <!-- AR: gözden geçirilecek --> */
      returnHome: 'العودة إلى الرئيسية', /* <!-- AR: gözden geçirilecek --> */
      browseCatalog: 'تصفح الفهرس', /* <!-- AR: gözden geçirilecek --> */
    },
    colophon: {
      label: 'حرد المتن (الكولوفون)', /* <!-- AR: gözden geçirilecek --> */
      imprint: 'واو لاب (Vaw Lab) — فهرس المشاريع والأعمال الرقمية.', /* <!-- AR: gözden geçirilecek --> */
      typographyLabel: 'الخطوط والصفّ الطباعي', /* <!-- AR: gözden geçirilecek --> */
      typographyText:
        'صُفَّت الحروف اللاتينية بخطوط EB Garamond و Source Serif 4 و IBM Plex Mono، والحروف العربية بخطَّي Amiri و Noto Naskh Arabic.', /* <!-- AR: gözden geçirilecek --> */
      correspondenceLabel: 'المراسلة', /* <!-- AR: gözden geçirilecek --> */
      rights: 'نسخة تمهيدية. أُعدَّت بوصفها نشرةً رقميةً ثابتة.', /* <!-- AR: gözden geçirilecek --> */
    },
  },
} as const;

export function t(locale: Locale) {
  return dictionary[locale];
}
