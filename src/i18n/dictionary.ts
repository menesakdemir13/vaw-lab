export const locales = ['en', 'tr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type ProjectStatus = 'live' | 'development' | 'planned';
export type ProjectCategory = 'database' | 'tool' | 'education';
export type ProjectTone = 'malachite' | 'vermilion' | 'lapis' | 'saffron' | 'sand';

export const projectTones: ProjectTone[] = ['malachite', 'vermilion', 'lapis', 'saffron', 'sand'];

/** Explicit tone if set in frontmatter, otherwise cycle through the palette by catalogue order. */
export function resolveTone(order: number, tone?: ProjectTone): ProjectTone {
  if (tone) return tone;
  const cycle: ProjectTone[] = ['malachite', 'vermilion', 'lapis', 'saffron'];
  return cycle[(order - 1) % cycle.length];
}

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

const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/** Two-digit index ("01"); Arabic-Indic digits on Arabic pages. */
export function formatIndex(order: number, locale: Locale): string {
  const padded = String(order).padStart(2, '0');
  if (locale === 'ar') {
    return padded.replace(/\d/g, (d) => arabicDigits[Number(d)]);
  }
  return padded;
}

export function formatCatalogNumber(order: number, locale: Locale): string {
  if (locale === 'ar') {
    return `رقم ${formatIndex(order, locale)}`; /* <!-- AR: gözden geçirilecek --> */
  }
  return `No. ${formatIndex(order, locale)}`;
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

/** Contact address used on the contact page and in the footer. */
export const contactEmail = 'hello@example.com';

export const dictionary = {
  en: {
    siteName: 'Vaw Lab',
    siteTagline:
      'Digital databases, calculation instruments, and educational works in Islamic economics and commercial jurisprudence.',
    meta: {
      homeTitle: 'Vaw Lab — Classical sources and digital instruments',
      homeDescription:
        'Vaw Lab develops digital databases, calculation tools, and educational works in Islamic economics, fiqh al-muamalat, and Arabic studies.',
      projectsTitle: 'Catalogue of Works — Vaw Lab',
      projectsDescription:
        'Complete catalogue of digital databases, calculation instruments, and educational projects developed under Vaw Lab.',
      notesTitle: 'Notes — Vaw Lab',
      notesDescription: 'Brief announcements, working notes, and catalogue updates from Vaw Lab.',
      aboutTitle: 'About — Vaw Lab',
      aboutDescription: 'Purpose, editorial method, and founding notes of Vaw Lab.',
      contactTitle: 'Contact — Vaw Lab',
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
      backToTop: 'Back to top',
    },
    nav: {
      home: 'Home',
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
      kicker: 'Digital works in Islamic economics & commercial jurisprudence',
      heroLine1: 'Classical sources',
      heroLine2: 'digital instruments.',
      heroSentence: 'Classical sources and digital instruments.',
      wawWord: 'wāw',
      wawPos: 'conj.',
      wawDefinition:
        'The twenty-seventh letter of the Arabic alphabet. On its own it means “and”: the letter that joins one thing to the next.',
      leadStatement:
        'Vaw Lab is an independent imprint building research databases, calculation tools and structured learning applications for Islamic economics, fiqh al-muamalat and Arabic. Each work connects a classical body of knowledge to the people who need to use it today.',
      ctaCatalogue: 'Browse the catalogue',
      ctaAbout: 'About the imprint',
      fieldsLabel: 'Fields',
      fieldsTitle: 'Three fields, <em>one</em> method.',
      fieldsIntro:
        'The works in the catalogue sit where law, economy and language meet. Each project begins with the sources and is built so that readers can check every step.',
      fields: [
        {
          ar: 'فقه المعاملات',
          name: 'Commercial Jurisprudence',
          text: 'Contracts, rulings and fatwas on trade and finance, indexed and traceable to their source.',
        },
        {
          ar: 'الاقتصاد الإسلامي',
          name: 'Islamic Economics',
          text: 'Literature, data and calculation for zakat, purification and participation finance.',
        },
        {
          ar: 'تعليم العربية',
          name: 'Arabic Education',
          text: 'Structured paths into the language in which the sources are written.',
        },
      ],
      selectedProjectsLabel: 'The Catalogue',
      selectedProjectsTitle: 'Works in <em>progress</em> & in print.',
      viewAllProjects: 'Complete catalogue',
      whyLabel: 'Method',
      whyTitle: 'Software with the habits of a scholarly press.',
      whyBody:
        'Classical legal corpora, contemporary fatwa resolutions and scholarly bibliographies are often locked in unindexed print volumes or scattered files. Vaw Lab treats each tool as a reference work, not a passing product.',
      principles: [
        {
          title: 'Attributed',
          text: 'Every ruling, figure and quotation points back to the source it came from.',
        },
        {
          title: 'Transparent',
          text: 'Methods, school differences and calculation assumptions are stated openly.',
        },
        {
          title: 'Restrained',
          text: 'Interfaces stay quiet so that the material itself can speak.',
        },
        {
          title: 'Durable',
          text: 'Light, static builds meant to outlast trends, frameworks and servers.',
        },
      ],
      latestNotesLabel: 'Notes',
      latestNotesTitle: 'From the desk.',
      viewAllNotes: 'All notes',
    },
    catalog: {
      label: 'Catalogue',
      title: 'Works & <em>instruments</em>',
      intro:
        'Each entry is an independent digital publication: a reference database, a calculation instrument or a study application, maintained under the Vaw Lab imprint.',
      filterAll: 'All works',
      entriesCount: (count: number) => (count === 1 ? '1 entry' : `${count} entries`),
      emptyCategory: 'No entries are currently listed under this category.',
      categories: {
        database: 'Database',
        tool: 'Tool',
        education: 'Education',
      },
      statuses: {
        live: 'Live',
        development: 'In development',
        planned: 'Planned',
      },
      fields: {
        number: 'Catalogue no.',
        status: 'Status',
        category: 'Classification',
        startDate: 'Initiated',
        externalUrl: 'Publication link',
      },
      visitProject: 'Open the project',
      backToCatalog: 'Catalogue',
      readEntry: 'Read entry',
      nextWork: 'Next in the catalogue',
      draftBodyNotice: 'Placeholder description — final editorial text will be added prior to publication.',
    },
    notes: {
      label: 'Notes',
      title: 'Working <em>notes</em>',
      intro: 'Short notices on new releases, methodological revisions and catalogue updates.',
      readNote: 'Read note',
      backToNotes: 'All notes',
      publishedOn: 'Dated',
    },
    about: {
      label: 'About',
      title: 'An imprint for <em>useful</em> scholarship.',
      purposeLabel: 'Purpose',
      purposeTitle: 'Scope & editorial principles',
      purposeP1:
        'Vaw Lab is an umbrella initiative dedicated to developing reliable digital works in three intersecting fields: Islamic economics, commercial jurisprudence (fiqh al-muamalat), and classical-to-modern Arabic education.',
      purposeP2:
        'Rather than treating software as an ephemeral product, each project is conceived as a long-term reference work. Citations, juristic distinctions across the schools of law (madhāhib) and calculation assumptions are documented openly so that readers can verify every step.',
      quote: 'What is not traceable to a source does not belong in the catalogue.',
      founderLabel: 'Stewardship',
      founderTitle: 'Founder & editorial direction',
      founderBody:
        'Placeholder text — Biographical notes on the founder, academic background, institutional collaborations, and advisory contributors will be placed in this section.',
    },
    contact: {
      label: 'Contact',
      title: 'Write to <em>us</em>.',
      intro:
        'For scholarly correspondence, source corrections, bibliographic contributions or institutional enquiries, please write directly by email.',
      emailLabel: 'Editorial desk',
      emailNote: 'No web forms or trackers are used on this site. Direct correspondence is preferred.',
      topicsLabel: 'We are glad to hear about',
      topics: ['Corrections to a source or ruling', 'Bibliographic additions', 'Collaboration & institutional use', 'Teaching with the tools'],
    },
    notFound: {
      code: '404',
      title: 'This entry is not on the shelf.',
      body: 'The page or reference you requested does not exist, or it has been moved to another shelf.',
      returnHome: 'Return home',
      browseCatalog: 'Browse the catalogue',
    },
    footer: {
      statement: 'Classical sources and digital instruments.',
      navLabel: 'Index',
      languagesLabel: 'Languages',
      correspondenceLabel: 'Correspondence',
      rights: 'Draft edition. Built as a static, tracker-free publication.',
    },
  },

  tr: {
    siteName: 'Vaw Lab',
    siteTagline:
      'İslam iktisadı, muamelât fıkhı ve eğitim alanlarında dijital veri tabanları, hesaplama araçları ve öğretim uygulamaları.',
    meta: {
      homeTitle: 'Vaw Lab — Klasik kaynaklar ve dijital araçlar',
      homeDescription:
        'Vaw Lab; İslam iktisadı, muamelât fıkhı ve eğitim alanlarında veri tabanları, hesaplama araçları ve dijital uygulamalar üreten çatı kuruluştur.',
      projectsTitle: 'Katalog — Vaw Lab',
      projectsDescription:
        'Vaw Lab çatısı altında geliştirilen dijital veri tabanları, hesaplama araçları ve eğitim projelerinin tam kataloğu.',
      notesTitle: 'Notlar — Vaw Lab',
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
      backToTop: 'Başa dön',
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
      kicker: 'İslam iktisadı ve muamelât fıkhında dijital çalışmalar',
      heroLine1: 'Klasik kaynaklar',
      heroLine2: 'dijital araçlar.',
      heroSentence: 'Klasik kaynaklar ve dijital araçlar.',
      wawWord: 'vâv',
      wawPos: 'bağlaç',
      wawDefinition:
        'Arap alfabesinin yirmi yedinci harfi. Tek başına “ve” anlamına gelir: bir şeyi ötekine bağlayan harftir.',
      leadStatement:
        'Vaw Lab; İslam iktisadı, muamelât fıkhı ve Arapça alanlarında araştırma veri tabanları, hesaplama araçları ve yapılandırılmış öğretim uygulamaları üreten bağımsız bir çatı kuruluştur. Her çalışma, klasik bir ilim birikimini bugün ona ihtiyaç duyanlarla buluşturur.',
      ctaCatalogue: 'Kataloğa göz at',
      ctaAbout: 'Vaw Lab hakkında',
      fieldsLabel: 'Alanlar',
      fieldsTitle: 'Üç alan, <em>tek</em> usûl.',
      fieldsIntro:
        'Katalogdaki çalışmalar hukukun, iktisadın ve dilin kesiştiği yerde durur. Her proje kaynaktan başlar ve okuyucunun her adımı denetleyebileceği biçimde kurulur.',
      fields: [
        {
          ar: 'فقه المعاملات',
          name: 'Muamelât Fıkhı',
          text: 'Ticaret ve finansa dair akitler, hükümler ve fetvalar; dizinlenmiş ve kaynağına kadar izlenebilir.',
        },
        {
          ar: 'الاقتصاد الإسلامي',
          name: 'İslam İktisadı',
          text: 'Zekât, arınma ve katılım finansı için literatür, veri ve hesaplama.',
        },
        {
          ar: 'تعليم العربية',
          name: 'Arapça Eğitimi',
          text: 'Kaynakların yazıldığı dile açılan yapılandırılmış öğrenme yolları.',
        },
      ],
      selectedProjectsLabel: 'Katalog',
      selectedProjectsTitle: 'Yayında ve <em>hazırlıkta</em> olan eserler.',
      viewAllProjects: 'Tüm katalog',
      whyLabel: 'Usûl',
      whyTitle: 'İlmî bir yayınevinin titizliğiyle yazılım.',
      whyBody:
        'Klasik fıkıh birikimi, güncel fetva kararları ve İslam iktisadı literatürü çoğu zaman taranması güç basılı ciltlerde yahut dağınık belgelerde kalır. Vaw Lab her aracı geçici bir ürün olarak değil, bir başvuru eseri olarak ele alır.',
      principles: [
        {
          title: 'Kaynaklı',
          text: 'Her hüküm, rakam ve alıntı geldiği kaynağa geri bağlanır.',
        },
        {
          title: 'Şeffaf',
          text: 'Yöntemler, mezhep farkları ve hesaplama kabulleri açıkça belirtilir.',
        },
        {
          title: 'Sade',
          text: 'Arayüz geri planda durur; söz malzemenin kendisine bırakılır.',
        },
        {
          title: 'Kalıcı',
          text: 'Modaların, çerçevelerin ve sunucuların ömrünü aşacak hafif, statik yapılar.',
        },
      ],
      latestNotesLabel: 'Notlar',
      latestNotesTitle: 'Masadan notlar.',
      viewAllNotes: 'Tüm notlar',
    },
    catalog: {
      label: 'Katalog',
      title: 'Eserler ve <em>araçlar</em>',
      intro:
        'Her girdi bağımsız bir dijital yayındır: Vaw Lab çatısı altında sürdürülen bir başvuru veri tabanı, hesaplama aracı ya da öğretim uygulaması.',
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
        number: 'Katalog no.',
        status: 'Durum',
        category: 'Kategori',
        startDate: 'Başlangıç',
        externalUrl: 'Erişim adresi',
      },
      visitProject: 'Projeyi aç',
      backToCatalog: 'Katalog',
      readEntry: 'İncele',
      nextWork: 'Katalogda sıradaki',
      draftBodyNotice: 'Yer tutucu açıklama — nihâî metin yayın öncesinde eklenecektir.',
    },
    notes: {
      label: 'Notlar',
      title: 'Çalışma <em>notları</em>',
      intro: 'Yeni yayınlar, yöntem güncellemeleri ve katalog duyurularına dair kısa kayıtlar.',
      readNote: 'Notu oku',
      backToNotes: 'Tüm notlar',
      publishedOn: 'Tarih',
    },
    about: {
      label: 'Hakkında',
      title: '<em>İşe yarayan</em> ilim için bir çatı.',
      purposeLabel: 'Amaç',
      purposeTitle: 'Kuruluşun amacı ve çalışma ilkeleri',
      purposeP1:
        'Vaw Lab; İslam iktisadı, muamelât fıkhı ve Arapça öğretimi alanlarında araştırmacıların, öğrencilerin ve uygulayıcıların ihtiyaç duyduğu güvenilir dijital kaynakları üretmek üzere kurulmuş bir çatı yapıdır.',
      purposeP2:
        'Geliştirilen her proje, geçici bir yazılım ürünü olarak değil, kaynakçası ve usûlü denetlenebilir uzun soluklu bir telif eser anlayışıyla kurgulanır. Mezhep görüşleri, fetva referansları ve hesaplama ölçütleri kullanıcıya açık biçimde sunulur.',
      quote: 'Kaynağına kadar izlenemeyen bir bilgi kataloğa girmez.',
      founderLabel: 'Kurucu',
      founderTitle: 'Kurucu ve yayın yönetimi',
      founderBody:
        'Yer tutucu metin — Kurucu özgeçmişi, akademik çalışma alanları, katkıda bulunan araştırmacılar ve kurumsal iş birliklerine dair bilgiler bu bölümde yer alacaktır.',
    },
    contact: {
      label: 'İletişim',
      title: 'Bize <em>yazın</em>.',
      intro:
        'İlmî katkılar, kaynak düzeltmeleri, literatür önerileri ve iş birliği talepleri için doğrudan e-posta yoluyla iletişime geçebilirsiniz.',
      emailLabel: 'Yazışma adresi',
      emailNote: 'Bu sitede iletişim formu veya izleme kodu kullanılmaz. Doğrudan e-posta tercih edilir.',
      topicsLabel: 'Memnuniyetle okuruz',
      topics: ['Bir kaynak ya da hükme dair düzeltmeler', 'Literatür eklemeleri', 'İş birliği ve kurumsal kullanım', 'Araçlarla ders işlemek'],
    },
    notFound: {
      code: '404',
      title: 'Bu girdi rafta yok.',
      body: 'Aradığınız sayfa mevcut değil yahut başka bir rafa taşınmış olabilir.',
      returnHome: 'Ana sayfaya dön',
      browseCatalog: 'Kataloğa göz at',
    },
    footer: {
      statement: 'Klasik kaynaklar ve dijital araçlar.',
      navLabel: 'Dizin',
      languagesLabel: 'Diller',
      correspondenceLabel: 'İletişim',
      rights: 'Taslak nüsha. İzleme kodu içermeyen statik bir yayın olarak hazırlanmıştır.',
    },
  },

  ar: {
    siteName: 'Vaw Lab',
    siteTagline:
      'قَوَاعِدُ بَيَانَاتٍ رَقْمِيَّةٌ، وَأَدَوَاتٌ حِسَابِيَّةٌ، وَتَطْبِيقَاتٌ تَعْلِيمِيَّةٌ فِي الاِقْتِصَادِ الإِسْلَامِيِّ وَفِقْهِ المُعَامَلَاتِ.', /* <!-- AR: gözden geçirilecek --> */
    meta: {
      homeTitle: 'واو لاب (Vaw Lab) — المصادر الأصيلة والأدوات الرقمية', /* <!-- AR: gözden geçirilecek --> */
      homeDescription:
        'مؤسسة مظلية تطوّر قواعد بيانات رقمية وأدوات حسابية وتطبيقات تعليمية في الاقتصاد الإسلامي وفقه المعاملات وتعليم العربية.', /* <!-- AR: gözden geçirilecek --> */
      projectsTitle: 'فهرس المشاريع — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      projectsDescription:
        'الفهرس الكامل لقواعد البيانات والأدوات الحسابية والمشاريع التعليمية الصادرة عن واو لاب.', /* <!-- AR: gözden geçirilecek --> */
      notesTitle: 'المذكرات — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      notesDescription: 'إعلانات موجزة ومذكرات عمل وتحديثات الفهرس من واو لاب.', /* <!-- AR: gözden geçirilecek --> */
      aboutTitle: 'عن المؤسسة — واو لاب', /* <!-- AR: gözden geçirilecek --> */
      aboutDescription: 'أهداف مؤسسة واو لاب ومنهجها التحريري ومعلومات التأسيس.', /* <!-- AR: gözden geçirilecek --> */
      contactTitle: 'التواصل — واو لاب', /* <!-- AR: gözden geçirilecek --> */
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
      backToTop: 'العودة إلى الأعلى', /* <!-- AR: gözden geçirilecek --> */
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
      kicker: 'أعمال رقمية في الاقتصاد الإسلامي وفقه المعاملات', /* <!-- AR: gözden geçirilecek --> */
      heroLine1: 'المصادر الأصيلة', /* <!-- AR: gözden geçirilecek --> */
      heroLine2: 'الأدوات الرقمية.', /* <!-- AR: gözden geçirilecek --> */
      heroSentence: 'المصادر الأصيلة والأدوات الرقمية.', /* <!-- AR: gözden geçirilecek --> */
      wawWord: 'الواو', /* <!-- AR: gözden geçirilecek --> */
      wawPos: 'حرف عطف', /* <!-- AR: gözden geçirilecek --> */
      wawDefinition:
        'الحرف السابع والعشرون من حروف الهجاء العربية، وهو في العطف يفيد مطلق الجمع: يصل الشيءَ بالشيء.', /* <!-- AR: gözden geçirilecek --> */
      leadStatement:
        'واو لاب مؤسسةٌ مستقلة تُعنى ببناء قواعد البيانات العلمية، وأدوات الحساب الشرعي، والبرامج التعليمية في الاقتصاد الإسلامي وفقه المعاملات وتعليم العربية؛ يصل كلُّ عملٍ منها تراثاً علمياً أصيلاً بمن يحتاج إليه اليوم.', /* <!-- AR: gözden geçirilecek --> */
      ctaCatalogue: 'تصفّح الفهرس', /* <!-- AR: gözden geçirilecek --> */
      ctaAbout: 'عن المؤسسة', /* <!-- AR: gözden geçirilecek --> */
      fieldsLabel: 'الميادين', /* <!-- AR: gözden geçirilecek --> */
      fieldsTitle: 'ثلاثة ميادين، <em>ومنهجٌ</em> واحد.', /* <!-- AR: gözden geçirilecek --> */
      fieldsIntro:
        'تقع أعمال الفهرس حيث يلتقي الفقه والاقتصاد واللغة؛ يبدأ كل مشروع من المصادر، ويُبنى بحيث يستطيع القارئ التحقق من كل خطوة.', /* <!-- AR: gözden geçirilecek --> */
      fields: [
        {
          ar: 'فقه المعاملات',
          name: 'فقه المعاملات', /* <!-- AR: gözden geçirilecek --> */
          text: 'العقود والأحكام والفتاوى المتعلقة بالتجارة والمال، مفهرسةً وموثّقةً إلى مصادرها.', /* <!-- AR: gözden geçirilecek --> */
        },
        {
          ar: 'الاقتصاد الإسلامي',
          name: 'الاقتصاد الإسلامي', /* <!-- AR: gözden geçirilecek --> */
          text: 'الأدبيات والبيانات والحساب في الزكاة والتطهير والتمويل التشاركي.', /* <!-- AR: gözden geçirilecek --> */
        },
        {
          ar: 'تعليم العربية',
          name: 'تعليم العربية', /* <!-- AR: gözden geçirilecek --> */
          text: 'مسارات تعليمية منظّمة إلى اللغة التي كُتبت بها المصادر.', /* <!-- AR: gözden geçirilecek --> */
        },
      ],
      selectedProjectsLabel: 'الفهرس', /* <!-- AR: gözden geçirilecek --> */
      selectedProjectsTitle: 'أعمالٌ منشورة <em>وأخرى</em> قيد الإعداد.', /* <!-- AR: gözden geçirilecek --> */
      viewAllProjects: 'الفهرس الكامل', /* <!-- AR: gözden geçirilecek --> */
      whyLabel: 'المنهج', /* <!-- AR: gözden geçirilecek --> */
      whyTitle: 'برمجياتٌ بروح دار النشر العلمية.', /* <!-- AR: gözden geçirilecek --> */
      whyBody:
        'كثيرٌ من المدوّنات الفقهية وقرارات المجامع وأدبيات الاقتصاد الإسلامي لا تزال حبيسة مطبوعاتٍ أو ملفاتٍ غير مفهرسة. تتعامل واو لاب مع كل أداةٍ بوصفها عملاً مرجعياً، لا منتجاً عابراً.', /* <!-- AR: gözden geçirilecek --> */
      principles: [
        {
          title: 'التوثيق', /* <!-- AR: gözden geçirilecek --> */
          text: 'كلُّ حكمٍ ورقمٍ ونقلٍ يُعزى إلى مصدره.', /* <!-- AR: gözden geçirilecek --> */
        },
        {
          title: 'الشفافية', /* <!-- AR: gözden geçirilecek --> */
          text: 'تُبيَّن المناهج والفروق المذهبية وأسس الحساب بوضوح.', /* <!-- AR: gözden geçirilecek --> */
        },
        {
          title: 'الاقتصاد في التصميم', /* <!-- AR: gözden geçirilecek --> */
          text: 'واجهاتٌ هادئة تترك المادةَ العلمية تتكلم.', /* <!-- AR: gözden geçirilecek --> */
        },
        {
          title: 'الاستدامة', /* <!-- AR: gözden geçirilecek --> */
          text: 'بنيةٌ خفيفة ثابتة تبقى بعد زوال الصيحات والأطر والخوادم.', /* <!-- AR: gözden geçirilecek --> */
        },
      ],
      latestNotesLabel: 'مذكرات', /* <!-- AR: gözden geçirilecek --> */
      latestNotesTitle: 'من مكتب التحرير.', /* <!-- AR: gözden geçirilecek --> */
      viewAllNotes: 'جميع المذكرات', /* <!-- AR: gözden geçirilecek --> */
    },
    catalog: {
      label: 'الفهرس', /* <!-- AR: gözden geçirilecek --> */
      title: 'المشاريع <em>والأدوات</em>', /* <!-- AR: gözden geçirilecek --> */
      intro:
        'يمثّل كلُّ مدخلٍ في هذا الفهرس إصداراً رقمياً مستقلاً: قاعدة بياناتٍ مرجعية، أو أداةً حسابية، أو تطبيقاً تعليمياً.', /* <!-- AR: gözden geçirilecek --> */
      filterAll: 'الكل', /* <!-- AR: gözden geçirilecek --> */
      entriesCount: (count: number) => `${count} مواد`, /* <!-- AR: gözden geçirilecek --> */
      emptyCategory: 'لا توجد مشاريع مدرجة تحت هذا التصنيف حالياً.', /* <!-- AR: gözden geçirilecek --> */
      categories: {
        database: 'قاعدة بيانات', /* <!-- AR: gözden geçirilecek --> */
        tool: 'أداة', /* <!-- AR: gözden geçirilecek --> */
        education: 'تعليم', /* <!-- AR: gözden geçirilecek --> */
      },
      statuses: {
        live: 'متاح', /* <!-- AR: gözden geçirilecek --> */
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
      visitProject: 'افتح المشروع', /* <!-- AR: gözden geçirilecek --> */
      backToCatalog: 'الفهرس', /* <!-- AR: gözden geçirilecek --> */
      readEntry: 'التفاصيل', /* <!-- AR: gözden geçirilecek --> */
      nextWork: 'التالي في الفهرس', /* <!-- AR: gözden geçirilecek --> */
      draftBodyNotice: 'وصفٌ مؤقت — سيُضاف النص النهائي المعتمد قبل النشر الرسمي.', /* <!-- AR: gözden geçirilecek --> */
    },
    notes: {
      label: 'مذكرات', /* <!-- AR: gözden geçirilecek --> */
      title: 'مذكرات <em>العمل</em>', /* <!-- AR: gözden geçirilecek --> */
      intro: 'إشعارات مقتضبة حول الإصدارات الجديدة والتحديثات المنهجية وإضافات الفهرس.', /* <!-- AR: gözden geçirilecek --> */
      readNote: 'قراءة المذكرة', /* <!-- AR: gözden geçirilecek --> */
      backToNotes: 'جميع المذكرات', /* <!-- AR: gözden geçirilecek --> */
      publishedOn: 'التاريخ', /* <!-- AR: gözden geçirilecek --> */
    },
    about: {
      label: 'عن المؤسسة', /* <!-- AR: gözden geçirilecek --> */
      title: 'مؤسسةٌ للعلم <em>النافع</em>.', /* <!-- AR: gözden geçirilecek --> */
      purposeLabel: 'الغاية', /* <!-- AR: gözden geçirilecek --> */
      purposeTitle: 'رسالة المؤسسة وضوابط العمل', /* <!-- AR: gözden geçirilecek --> */
      purposeP1:
        '«واو لاب» مبادرةٌ مظلّية تهدف إلى تطوير أعمال رقمية رصينة في ثلاثة ميادين متكاملة: الاقتصاد الإسلامي، وفقه المعاملات المالية، وتعليم اللغة العربية.', /* <!-- AR: gözden geçirilecek --> */
      purposeP2:
        'يُبنى كلُّ مشروعٍ بوصفه عملاً مرجعياً طويل الأمد، لا منتجاً تجارياً عابراً؛ مع العناية بعزو الأقوال إلى مصادرها، وبيان الفروق المذهبية، وتوضيح الأسس الحسابية بشفافية تامة.', /* <!-- AR: gözden geçirilecek --> */
      quote: 'ما لا يُعزى إلى مصدره لا مكان له في الفهرس.', /* <!-- AR: gözden geçirilecek --> */
      founderLabel: 'التأسيس', /* <!-- AR: gözden geçirilecek --> */
      founderTitle: 'المؤسس والإشراف العلمي', /* <!-- AR: gözden geçirilecek --> */
      founderBody:
        'نصٌّ مؤقت — ستُدرج في هذا القسم نبذةٌ تعريفية عن المؤسس، والخلفية الأكاديمية، والباحثين المشاركين، وأوجه التعاون العلمي.', /* <!-- AR: gözden geçirilecek --> */
    },
    contact: {
      label: 'التواصل', /* <!-- AR: gözden geçirilecek --> */
      title: 'راسِلونا.', /* <!-- AR: gözden geçirilecek --> */
      intro:
        'للمراسلات العلمية، أو استدراك المصادر، أو المقترحات البحثية، يُرجى التواصل مباشرةً عبر البريد الإلكتروني.', /* <!-- AR: gözden geçirilecek --> */
      emailLabel: 'عنوان المراسلة', /* <!-- AR: gözden geçirilecek --> */
      emailNote: 'لا يستخدم هذا الموقع نماذج مراسلة أو برمجيات تتبّع؛ وتُفضَّل المراسلة المباشرة.', /* <!-- AR: gözden geçirilecek --> */
      topicsLabel: 'يسرّنا أن نتلقى', /* <!-- AR: gözden geçirilecek --> */
      topics: [
        'استدراكاً على مصدر أو حكم', /* <!-- AR: gözden geçirilecek --> */
        'إضافاتٍ ببليوغرافية', /* <!-- AR: gözden geçirilecek --> */
        'مقترحات تعاونٍ واستخدامٍ مؤسسي', /* <!-- AR: gözden geçirilecek --> */
        'تجارب التدريس بالأدوات', /* <!-- AR: gözden geçirilecek --> */
      ],
    },
    notFound: {
      code: '٤٠٤', /* <!-- AR: gözden geçirilecek --> */
      title: 'هذه المادة ليست على الرف.', /* <!-- AR: gözden geçirilecek --> */
      body: 'الصفحة التي تبحث عنها غير موجودة في الفهرس أو ربما نُقلت إلى رفٍّ آخر.', /* <!-- AR: gözden geçirilecek --> */
      returnHome: 'العودة إلى الرئيسية', /* <!-- AR: gözden geçirilecek --> */
      browseCatalog: 'تصفح الفهرس', /* <!-- AR: gözden geçirilecek --> */
    },
    footer: {
      statement: 'المصادر الأصيلة والأدوات الرقمية.', /* <!-- AR: gözden geçirilecek --> */
      navLabel: 'الفهرس', /* <!-- AR: gözden geçirilecek --> */
      languagesLabel: 'اللغات', /* <!-- AR: gözden geçirilecek --> */
      correspondenceLabel: 'المراسلة', /* <!-- AR: gözden geçirilecek --> */
      rights: 'نسخة تمهيدية، أُعدَّت نشرةً رقميةً ثابتة بلا برمجيات تتبّع.', /* <!-- AR: gözden geçirilecek --> */
    },
  },
} as const;

export function t(locale: Locale) {
  return dictionary[locale];
}
