import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  ChevronRight,
  Facebook,
  Globe,
  Image as ImageIcon,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Search,
  X
} from 'lucide-react';
import {
  caravanCategories,
  caravans,
  partCategories,
  parts,
  siteSettings
} from './data/products';

const dict = {
  tr: {
    nav: {
      home: 'Ana Sayfa',
      mfg: 'Üretim',
      catalog: 'Karavanlar',
      store: 'Yedek Parça',
      faq: 'SSS',
      registration: 'Marka Tescil',
      contact: 'İletişim'
    },
    hero: {
      title: 'River Karavan',
      sub: 'Kurumsal üretim disipliniyle özel karavan, dönüşüm ve profesyonel yedek parça çözümleri.',
      cta1: 'Karavanları İncele',
      cta2: 'Parça Kataloğu'
    },
    catalog: {
      title: 'Karavan Modelleri',
      subtitle: 'River Karavan model portföyünü teknik öne çıkanlarıyla inceleyin.',
      filterAll: 'Tüm Tipler',
      specs: 'Teknik Öne Çıkanlar'
    },
    store: {
      title: 'Yedek Parça Kataloğu',
      subtitle: 'Karavan üretimi ve servis süreçlerinde kullanılan seçili profesyonel ekipmanlar.',
      search: 'Ürün ara',
      categories: 'Kategoriler'
    }
  },
  en: {
    nav: {
      home: 'Home',
      mfg: 'Manufacturing',
      catalog: 'Caravans',
      store: 'Parts',
      faq: 'FAQ',
      registration: 'Trademark',
      contact: 'Contact'
    },
    hero: {
      title: 'River Caravan',
      sub: 'Custom caravan, conversion and professional spare part solutions with a corporate manufacturing discipline.',
      cta1: 'Explore Caravans',
      cta2: 'Parts Catalog'
    },
    catalog: {
      title: 'Caravan Models',
      subtitle: 'Explore the River Caravan model portfolio with technical highlights.',
      filterAll: 'All Types',
      specs: 'Technical Highlights'
    },
    store: {
      title: 'Spare Parts Catalog',
      subtitle: 'Selected professional equipment used in caravan production and service.',
      search: 'Search products',
      categories: 'Categories'
    }
  }
};

const upsertMetaTag = (name, content, attr = 'name') => {
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const normalizePhoneForWhatsApp = (value) => String(value || '').replace(/\D/g, '');

const buildWhatsAppLink = (productName) => {
  const phone = normalizePhoneForWhatsApp(siteSettings.whatsappNumber);
  const text = encodeURIComponent(siteSettings.quoteTemplate.replaceAll('{urun}', productName || 'River Karavan ürünleri'));
  return `https://wa.me/${phone}?text=${text}`;
};

function WhatsAppIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="currentColor"
    >
      <path d="M19.05 4.91A9.8 9.8 0 0 0 12.04 2 9.93 9.93 0 0 0 2.1 11.93c0 1.75.46 3.45 1.33 4.95L2 22l5.25-1.38a9.95 9.95 0 0 0 4.79 1.22h.01a9.93 9.93 0 0 0 7-16.93ZM12.05 20.15h-.01a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36 8.26 8.26 0 0 1 8.26-8.25 8.2 8.2 0 0 1 5.84 2.42 8.27 8.27 0 0 1-5.84 14.05Zm4.52-6.18c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.16.25-.64.8-.78.96-.14.17-.29.19-.54.07-.25-.13-1.04-.39-1.98-1.23a7.39 7.39 0 0 1-1.37-1.7c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.07-.13-.56-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.65.31-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.58.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.07-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/riverkaravan',
    Icon: Instagram
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/river.karavan',
    Icon: Facebook
  }
];

const imageCandidates = (src, fallbacks = []) => {
  const candidates = [src, ...fallbacks].filter(Boolean);
  return [...new Set(candidates.flatMap((candidate) => {
    try {
      const decoded = decodeURI(candidate);
      return decoded === candidate ? [candidate] : [candidate, decoded];
    } catch {
      return [candidate];
    }
  }))];
};

function ProductImage({ src, alt, className = 'h-full w-full object-cover', fallbacks = [], loading = 'lazy' }) {
  const candidates = imageCandidates(src, fallbacks);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [candidates.join('|')]);

  if (!candidates.length) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
        <ImageIcon size={42} />
      </div>
    );
  }

  if (activeIndex >= candidates.length) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
        <ImageIcon size={42} />
      </div>
    );
  }

  return (
    <img
      src={candidates[activeIndex]}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setActiveIndex((index) => index + 1)}
    />
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-emerald-700">{eyebrow}</p>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 text-lg leading-8 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function DetailModal({ item, type, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = item?.images?.length ? item.images : [item?.image].filter(Boolean);
  const isCaravan = type === 'caravan';

  useEffect(() => {
    setActiveImage(0);
  }, [item?.id]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl lg:flex-row">
        <div className="bg-slate-100 p-4 lg:w-3/5">
          <div className="relative h-[340px] overflow-hidden rounded-lg bg-white md:h-[520px]">
            <ProductImage src={images[activeImage] || item.image} alt={item.name} className="h-full w-full object-cover" fallbacks={images} />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg bg-slate-950/85 p-2 text-white transition hover:bg-slate-950"
              aria-label="Detayı kapat"
            >
              <X size={20} />
            </button>
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 bg-white ${activeImage === index ? 'border-emerald-700' : 'border-white hover:border-slate-400'}`}
                >
                  <ProductImage src={image} alt="" className="h-full w-full object-cover" fallbacks={images} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="overflow-y-auto p-6 md:p-9 lg:w-2/5">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-emerald-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              {isCaravan ? item.type : item.category}
            </span>
            {!isCaravan && (
              <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">{item.code}</span>
            )}
          </div>
          <h2 className="text-3xl font-extrabold leading-tight text-slate-950">{item.name}</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{isCaravan ? item.tagline : item.summary}</p>

          {isCaravan ? (
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                ['Kapasite', item.capacity],
                ['Teslim', item.delivery],
                ['Ölçü', item.dimensions],
                ['Garanti', item.warranty]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Fiyatlandırma</p>
              <p className="mt-2 text-xl font-extrabold text-slate-950">{item.priceLabel}</p>
            </div>
          )}

          <div className="mt-7">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-wider text-slate-500">Özellikler</p>
            <div className="flex flex-wrap gap-2">
              {item.specs.map((spec) => (
                <span key={spec} className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 space-y-3">
            {(isCaravan ? item.equipment : item.details).map((detail) => (
              <div key={detail.label} className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-extrabold text-slate-950">{detail.label}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{detail.value}</p>
              </div>
            ))}
          </div>

          {isCaravan && (
            <div className="mt-7">
              <p className="mb-3 text-sm font-extrabold uppercase tracking-wider text-slate-500">Proje Notları</p>
              <ul className="space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <a
            href={buildWhatsAppLink(item.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-4 font-extrabold text-white transition hover:bg-slate-800"
          >
            <WhatsAppIcon size={20} />
            Teklif Al
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [lang, setLang] = useState('tr');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCaravanType, setSelectedCaravanType] = useState('all');
  const [selectedPartCategory, setSelectedPartCategory] = useState('all');
  const [partSearch, setPartSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const t = dict[lang];

  const navigate = (view) => {
    window.location.hash = '';
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    setSelectedItem(null);
    window.scrollTo(0, 0);
  };

  const filteredCaravans = useMemo(() => (
    selectedCaravanType === 'all'
      ? caravans
      : caravans.filter((item) => item.type === selectedCaravanType)
  ), [selectedCaravanType]);

  const normalizedPartSearch = partSearch.trim().toLocaleLowerCase('tr');
  const filteredParts = useMemo(() => parts.filter((item) => {
    const matchesCategory = selectedPartCategory === 'all' || item.category === selectedPartCategory;
    const haystack = `${item.name} ${item.category} ${item.code} ${item.summary}`.toLocaleLowerCase('tr');
    return matchesCategory && (!normalizedPartSearch || haystack.includes(normalizedPartSearch));
  }), [normalizedPartSearch, selectedPartCategory]);

  useEffect(() => {
    const seoByView = {
      home: ['River Karavan | Özel Karavan Üretimi ve Yedek Parça', 'Kurumsal karavan üretimi, dönüşüm projeleri ve profesyonel ürün kataloğu.'],
      mfg: ['Karavan Üretimi | River Karavan', '3D tasarım, endüstriyel imalat, iç montaj ve kalite kontrol süreçleriyle profesyonel karavan üretimi.'],
      catalog: ['Karavan Modelleri | River Karavan', 'River Karavan özel üretim modellerini teknik detayları ve proje özellikleriyle inceleyin.'],
      store: ['Yedek Parça Kataloğu | River Karavan', 'Elektrik, tesisat, iç donanım, dış donanım ve güvenlik ürünlerinden oluşan profesyonel parça kataloğu.'],
      faq: ['SSS | River Karavan', 'River Karavan üretim ve teslimat süreçleriyle ilgili sık sorulan sorular.'],
      registration: ['Marka Tescil | River Karavan', 'River Karavan marka tescil belgesi.'],
      contact: ['İletişim | River Karavan', 'Karavan üretimi, dönüşüm ve yedek parça talepleri için River Karavan iletişim bilgileri.']
    };

    const [title, description] = seoByView[currentView] || seoByView.home;
    const activeProduct = selectedItem?.item;
    document.title = activeProduct ? `${activeProduct.name} | River Karavan` : title;
    upsertMetaTag('description', activeProduct?.summary || activeProduct?.tagline || description);
    upsertMetaTag('og:title', activeProduct ? `${activeProduct.name} | River Karavan` : title, 'property');
    upsertMetaTag('og:description', activeProduct?.summary || activeProduct?.tagline || description, 'property');
  }, [currentView, selectedItem]);

  const navItems = [
    ['home', t.nav.home],
    ['mfg', t.nav.mfg],
    ['catalog', t.nav.catalog],
    ['store', t.nav.store],
    ['faq', t.nav.faq],
    ['registration', t.nav.registration],
    ['contact', t.nav.contact]
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-stone-50/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button type="button" onClick={() => navigate('home')} className="flex items-center gap-3 text-left">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-slate-950 p-1">
              <img src="/logo.png" alt="River Karavan logo" className="h-full w-full object-contain" />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-black uppercase tracking-tight text-slate-950">River Karavan</span>
            </span>
          </button>

          <div className="hidden items-center gap-6 text-sm font-bold md:flex">
            {navItems.map(([view, label]) => (
              <button
                key={view}
                type="button"
                onClick={() => navigate(view)}
                className={`transition hover:text-emerald-700 ${currentView === view ? 'text-emerald-700' : 'text-slate-700'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-emerald-700 hover:text-emerald-700"
                  aria-label={`River Karavan ${label}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLang((value) => (value === 'tr' ? 'en' : 'tr'))}
              className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-emerald-700 md:flex"
            >
              <Globe size={16} />
              {lang.toUpperCase()}
            </button>
            <button type="button" onClick={() => setIsMobileMenuOpen((value) => !value)} className="rounded-lg border border-slate-200 bg-white p-2 md:hidden">
              {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="space-y-1">
              {navItems.map(([view, label]) => (
                <button key={view} type="button" onClick={() => navigate(view)} className="block w-full rounded-lg px-3 py-3 text-left font-bold text-slate-700 hover:bg-slate-50">
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-stone-50 px-3 py-3 text-sm font-extrabold text-slate-700 transition hover:border-emerald-700 hover:text-emerald-700"
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {selectedItem && (
        <DetailModal
          item={selectedItem.item}
          type={selectedItem.type}
          onClose={() => setSelectedItem(null)}
        />
      )}

      <main>
        {currentView === 'home' && (
          <>
            <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950">
              <ProductImage src="/production/exterior.jpeg" alt="River Karavan üretim görseli" className="absolute inset-0 h-full w-full object-cover opacity-50" loading="eager" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.92),rgba(2,6,23,0.58),rgba(2,6,23,0.2))]" />
              <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">{t.hero.title}</h1>
                  <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-100">{t.hero.sub}</p>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <button onClick={() => navigate('catalog')} className="inline-flex h-14 items-center justify-center rounded-lg bg-emerald-600 px-6 font-extrabold text-white shadow-xl transition hover:bg-emerald-700">
                      {t.hero.cta1}
                      <ChevronRight className="ml-2" size={19} />
                    </button>
                    <button onClick={() => navigate('store')} className="inline-flex h-14 items-center justify-center rounded-lg border border-white/60 px-6 font-extrabold text-white transition hover:bg-white hover:text-slate-950">
                      {t.hero.cta2}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="Kurumsal Yaklaşım"
                title="Karavan üretiminde proje, malzeme ve servis akışı birlikte planlanır."
                subtitle="River Karavan, özel üretim karavan modelleri ve yedek parça taleplerini atölye tecrübesiyle ele alır; ihtiyaç, kullanım senaryosu ve teslim sonrası destek aynı çizgide değerlendirilir."
              />
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {[
                  ['Atölye Standardı', 'Şasi, tesisat ve iç donanım kararları servis erişimi ve uzun ömür dikkate alınarak planlanır.'],
                  ['Net Ürün Bilgisi', 'Karavan modelleri ve yedek parçalar teknik özellikleriyle incelenebilir, talep süreci hızlıca başlatılabilir.'],
                  ['Türkiye Geneli Talep', 'Karavan ve parça ihtiyaçları doğrudan teklif akışına yönlendirilir, proje detayları ekip tarafından netleştirilir.']
                ].map(([title, text]) => (
                  <div key={title} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
                    <h3 className="text-xl font-extrabold text-slate-950">{title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {currentView === 'mfg' && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Üretim Süreci"
              title="Özel karavan üretiminde proje, imalat ve teslimat çizgisi net tutulur."
              subtitle="River Karavan projeleri ihtiyaç analizi, teknik yerleşim, endüstriyel imalat ve teslim eğitimi adımlarıyla yürütülür."
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {[
                ['01', 'Keşif ve Teknik Planlama', '/production/exterior.jpeg', 'Kişi sayısı, rota, enerji tüketimi ve araç sınıfına göre teknik ihtiyaç listesi çıkarılır.'],
                ['02', 'İmalat ve Montaj', '/production/interior-kitchen.jpeg', 'Mobilya, elektrik, su ve gövde uygulamaları servis edilebilir bir düzenle tamamlanır.'],
                ['03', 'Kontrol ve Teslim', '/production/interior-finish.jpeg', 'Su, elektrik, bağlantı ve kullanım kontrolleri yapılarak teslim eğitimi verilir.']
              ].map(([step, title, image, text]) => (
                <article key={step} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  <div className="h-64">
                    <ProductImage src={image} alt={title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-7">
                    <p className="text-sm font-black uppercase tracking-[0.24em] text-emerald-700">{step}</p>
                    <h2 className="mt-3 text-2xl font-extrabold text-slate-950">{title}</h2>
                    <p className="mt-4 leading-7 text-slate-600">{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 rounded-lg bg-slate-950 p-8 text-white md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {[
                  ['Mühendislik', 'Ağırlık dağılımı, enerji ihtiyacı ve tesisat güzergahı proje başında netleştirilir.'],
                  ['Malzeme', 'Karavan kullanımına uygun marin ve endüstriyel sınıf bileşenler tercih edilir.'],
                  ['Servis', 'Ürün tesliminden sonra bakım, revizyon ve yedek parça ihtiyaçları desteklenir.']
                ].map(([title, text]) => (
                  <div key={title}>
                    <h3 className="text-xl font-extrabold">{title}</h3>
                    <p className="mt-3 leading-7 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {currentView === 'catalog' && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
              <SectionHeading eyebrow="Karavan Portföyü" title={t.catalog.title} subtitle={t.catalog.subtitle} />
              <div className="flex flex-wrap gap-2">
                {['all', ...caravanCategories].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedCaravanType(filter)}
                    className={`rounded-lg border px-4 py-2 text-sm font-extrabold transition ${selectedCaravanType === filter ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-700'}`}
                  >
                    {filter === 'all' ? t.catalog.filterAll : filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {filteredCaravans.map((van) => (
                <article key={van.id} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <button type="button" onClick={() => setSelectedItem({ item: van, type: 'caravan' })} className="block w-full text-left">
                    <div className="relative h-72 overflow-hidden">
                      <ProductImage src={van.image} alt={van.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" fallbacks={van.images} />
                      <span className="absolute left-4 top-4 rounded-md bg-emerald-700 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-white">{van.type}</span>
                    </div>
                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-slate-950">{van.name}</h2>
                      <p className="mt-3 min-h-16 leading-7 text-slate-600">{van.tagline}</p>
                      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-lg bg-stone-50 p-3">
                          <p className="font-bold text-slate-500">Kapasite</p>
                          <p className="mt-1 font-extrabold text-slate-950">{van.capacity}</p>
                        </div>
                        <div className="rounded-lg bg-stone-50 p-3">
                          <p className="font-bold text-slate-500">Teslim</p>
                          <p className="mt-1 font-extrabold text-slate-950">{van.delivery}</p>
                        </div>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {van.specs.slice(0, 4).map((spec) => (
                          <span key={spec} className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700">{spec}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                  <div className="border-t border-slate-100 p-5">
                    <a href={buildWhatsAppLink(van.name)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 font-extrabold text-white transition hover:bg-slate-800">
                      Teklif Al
                      <ChevronRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {currentView === 'store' && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Parça Kataloğu" title={t.store.title} subtitle={t.store.subtitle} />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
              <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
                <label className="mb-2 block text-sm font-extrabold text-slate-900">{t.store.search}</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={partSearch}
                    onChange={(event) => setPartSearch(event.target.value)}
                    placeholder="Kod, ad veya kategori"
                    className="w-full rounded-lg border border-slate-200 bg-stone-50 py-3 pl-10 pr-3 text-sm font-semibold outline-none transition focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <p className="mb-3 mt-7 text-sm font-extrabold text-slate-900">{t.store.categories}</p>
                <div className="space-y-2">
                  {['all', ...partCategories].map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedPartCategory(category)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-bold transition ${selectedPartCategory === category ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      <span>{category === 'all' ? 'Tüm Parçalar' : category}</span>
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              </aside>

              <div>
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-500">{filteredParts.length} / {parts.length} ürün gösteriliyor</p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredParts.map((part) => (
                    <article key={part.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                      <button type="button" onClick={() => setSelectedItem({ item: part, type: 'part' })} className="block w-full text-left">
                        <div className="relative h-52 bg-stone-100">
                          <ProductImage src={part.image} alt={part.name} className="h-full w-full object-cover" fallbacks={part.images} />
                          <span className="absolute left-3 top-3 rounded-md bg-slate-950/85 px-2.5 py-1 text-xs font-bold text-white">{part.category}</span>
                        </div>
                        <div className="p-6">
                          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-700">{part.code}</p>
                          <h2 className="text-xl font-extrabold leading-snug text-slate-950">{part.name}</h2>
                          <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{part.summary}</p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {part.specs.slice(0, 3).map((spec) => (
                              <span key={spec} className="rounded-md bg-stone-100 px-2.5 py-1.5 text-xs font-bold text-slate-700">{spec}</span>
                            ))}
                          </div>
                        </div>
                      </button>
                      <div className="flex items-center justify-between border-t border-slate-100 p-5">
                        <span className="text-sm font-extrabold text-slate-600">{part.priceLabel}</span>
                        <a href={buildWhatsAppLink(part.name)} onClick={(event) => event.stopPropagation()} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-slate-800">
                          Teklif Al
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
                {filteredParts.length === 0 && (
                  <div className="rounded-lg border border-slate-200 bg-white p-12 text-center text-slate-500">
                    <Package className="mx-auto mb-4 h-12 w-12 opacity-35" />
                    <p className="text-lg font-bold">Arama kriterlerine uygun ürün bulunamadı.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {currentView === 'contact' && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="İletişim"
              title="Teklif, üretim ve servis talepleri için doğrudan iletişim."
              subtitle="Ürün kartlarından teklif alabilir veya aşağıdaki iletişim kanallarından River Karavan ekibine ulaşabilirsiniz."
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
                <div className="space-y-6">
                  {[
                    [MapPin, 'Adres', 'Fevzi Çakmak Mahallesi Gülistan Caddesi, Atiker 3 Sanayi Sitesi 3. Blok 21/M, 42060 Karatay/Konya'],
                    [Phone, 'Telefon', '+90 539 596 21 26 | +90 501 138 91 26 | 0850 242 04 20'],
                    [Mail, 'E-posta', 'iletisim@riverkaravan.com']
                  ].map(([Icon, label, value]) => (
                    <div key={label} className="flex gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                        <Icon size={22} />
                      </span>
                      <div>
                        <p className="font-extrabold text-slate-950">{label}</p>
                        <p className="mt-1 leading-7 text-slate-600">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a href={buildWhatsAppLink('River Karavan')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-4 font-extrabold text-white transition hover:bg-emerald-800">
                  <WhatsAppIcon size={20} />
                  WhatsApp ile Görüş
                </a>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-stone-50 px-4 py-3 text-sm font-extrabold text-slate-700 transition hover:border-emerald-700 hover:bg-white hover:text-emerald-700"
                    >
                      <Icon size={18} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <ProductImage src="/production/exterior.jpeg" alt="River Karavan Konya üretim" className="h-full min-h-[360px] w-full object-cover" />
              </div>
            </div>
          </section>
        )}

        {currentView === 'faq' && (
          <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="SSS"
              title="Sık sorulan sorular"
              subtitle="Üretim, teslimat, ürün kataloğu ve teklif akışıyla ilgili temel bilgiler."
            />
            <div className="space-y-4">
              {[
                ['Ürün bilgileri nasıl güncel tutuluyor?', 'Karavan ve yedek parça listeleri teknik özellikler, görseller ve teklif yönlendirmeleriyle birlikte düzenli olarak güncellenir.'],
                ['Fiyatlar neden teklif üzerine?', 'Karavan projeleri ve bazı parçalar ölçü, montaj, stok ve teslimat koşullarına göre değiştiği için net fiyat teklif aşamasında hazırlanır.'],
                ['Kendi aracımla dönüşüm yaptırabilir miyim?', 'Evet. Araç teknik uygunluk açısından değerlendirilir ve kullanılabilir dönüşüm paketi proje bazında hazırlanır.'],
                ['Türkiye geneli destek var mı?', 'Karavan teslimatı, yedek parça sevkiyatı ve servis yönlendirmeleri Türkiye genelinde planlanabilir.']
              ].map(([question, answer]) => (
                <article key={question} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-extrabold text-slate-950">{question}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {currentView === 'registration' && (
          <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Marka Tescil" title="River Karavan marka tescil belgesi" subtitle="Kurumsal güven ve marka varlığı için tescil belgesi site içinde erişilebilir tutuldu." />
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <img src="/river%20karavan.marka-tescil-.png" alt="River Karavan marka tescil belgesi" className="h-auto w-full rounded-md object-contain" />
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-14 text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white/10 p-1">
                <img src="/logo.png" alt="River Karavan logo" className="h-full w-full object-contain" />
              </span>
              <span className="text-xl font-black uppercase text-white">River Karavan</span>
            </div>
            <p className="text-sm leading-7 text-slate-400">Özel karavan üretimi, dönüşüm projeleri ve profesyonel yedek parça kataloğu.</p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">Kurumsal</h3>
            <div className="space-y-3 text-sm">
              <button onClick={() => navigate('mfg')} className="block hover:text-emerald-300">Üretim</button>
              <button onClick={() => navigate('registration')} className="block hover:text-emerald-300">Marka Tescil</button>
              <button onClick={() => navigate('contact')} className="block hover:text-emerald-300">İletişim</button>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">Katalog</h3>
            <div className="space-y-3 text-sm">
              <button onClick={() => navigate('catalog')} className="block hover:text-emerald-300">Karavanlar</button>
              <button onClick={() => navigate('store')} className="block hover:text-emerald-300">Yedek Parçalar</button>
              <button onClick={() => navigate('faq')} className="block hover:text-emerald-300">SSS</button>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">Teklif Akışı</h3>
            <p className="text-sm leading-7 text-slate-400">Karavan ve yedek parça talepleri ürün detaylarından doğrudan iletişim kanalına yönlendirilir.</p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-emerald-600"
                  aria-label={`River Karavan ${label}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 px-4 pt-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          &copy; 2021 River Karavan. Tüm hakları saklıdır.
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <a href={`tel:+${normalizePhoneForWhatsApp(siteSettings.whatsappNumber)}`} className="flex items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 font-extrabold text-white shadow-2xl transition hover:bg-slate-800" aria-label="Hemen ara">
          <Phone size={18} />
          <span className="text-sm">Ara</span>
        </a>
        {socialLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-2xl ring-1 ring-slate-200 transition hover:text-emerald-700 sm:flex"
            aria-label={`River Karavan ${label}`}
          >
            <Icon size={22} />
          </a>
        ))}
        <a href={buildWhatsAppLink('River Karavan ürünleri')} target="_blank" rel="noopener noreferrer" className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_18px_40px_rgba(15,118,67,0.35)] ring-4 ring-white/90 transition hover:bg-[#168447] focus:outline-none focus:ring-4 focus:ring-emerald-200" aria-label="WhatsApp iletişim">
          <WhatsAppIcon size={34} />
        </a>
      </div>
    </div>
  );
}
