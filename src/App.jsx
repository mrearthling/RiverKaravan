import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, X, ShoppingCart, Globe, Phone, MapPin, Mail, 
  ChevronRight, Wrench, Settings, Package, LayoutDashboard,
  Search, Filter, Plus, Trash2, CheckCircle2, MessageSquare, Lock, LogOut,
  Image as ImageIcon, UploadCloud, Tag, Box, DollarSign, Home, Pencil, Save
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, getDocs } from 'firebase/firestore';

// --- FIREBASE INITIALIZATION ---
const firebaseConfig = {
  apiKey: "AIzaSyBGu-jeMtpBDJTdUsx2_CAaHEJ5UEohZlU",
  authDomain: "river-2b8f1.firebaseapp.com",
  projectId: "river-2b8f1",
  storageBucket: "river-2b8f1.firebasestorage.app",
  messagingSenderId: "62739098238",
  appId: "1:62739098238:web:169d757285f654cb43862f",
  measurementId: "G-VN9D1DW3ZJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = import.meta.env.VITE_APP_ID
  || (typeof __app_id !== 'undefined' ? __app_id : 'river-karavan-app');
const adminUids = (import.meta.env.VITE_ADMIN_UIDS || '')
  .split(',')
  .map((uid) => uid.trim())
  .filter(Boolean);

const isAdminUser = (authUser) => {
  if (!authUser) return false;
  return adminUids.includes(authUser.uid);
};

// --- MOCK DATA ---
const initialCaravans = [
  { id: 1, type: 'Off-road', name: 'Nomad X-Treme', price: 45000, image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800', specs: ['Sleeps 4', 'Solar Equipped', 'Reinforced Chassis'] },
  { id: 2, type: 'Campervan', name: 'Alpine Sprinter', price: 62000, image: 'https://images.unsplash.com/photo-1563122870-6b0b48a0af09?auto=format&fit=crop&q=80&w=800', specs: ['Sleeps 2', 'Full Kitchen', 'AWD'] },
];

const initialParts = [
  { id: 101, category: 'Electrical', name: '200W Monocrystalline Solar Panel', price: 250, image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=400' },
  { id: 102, category: 'Plumbing', name: '12V Water Pump 3.0 GPM', price: 65, image: 'https://images.unsplash.com/photo-1585834885827-0466487e6fa5?auto=format&fit=crop&q=80&w=400' },
];

const defaultCaravanCategories = ['Off-road', 'Campervan', 'Trailer'];
const defaultPartCategories = ['Electrical', 'Plumbing', 'Hardware', 'Interior', 'Exterior'];

const normalizeCategoryId = (value) => value
  .toLocaleLowerCase('tr')
  .trim()
  .replace(/\s+/g, '-')
  .replace(/[^a-z0-9-_]/g, '')
  .slice(0, 48);

const getItemImages = (item) => {
  const images = Array.isArray(item?.images) ? item.images.filter(Boolean) : [];
  if (images.length > 0) return images;
  return item?.image ? [item.image] : [];
};

const formatCaravanPrice = (price) => {
  const value = Number(price);
  return value > 0 ? `₺${value.toLocaleString('tr-TR')}` : 'Teklif Alın';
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

const compressImageFile = (file, maxWidth = 760, quality = 0.66) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onerror = reject;
  reader.onload = (event) => {
    const img = new window.Image();
    img.onerror = reject;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

function CaravanImageGallery({ item, alt }) {
  const images = getItemImages(item);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [item?.id, images.length]);

  const activeImage = images[activeIndex] || images[0];

  if (!activeImage) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <ImageIcon size={44} />
      </div>
    );
  }

  return (
    <>
      <img src={activeImage} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      {images.length > 1 && (
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={`${image.slice(0, 36)}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded border-2 bg-white shadow-md transition ${activeIndex === index ? 'border-orange-500' : 'border-white/80 opacity-80 hover:opacity-100'}`}
              aria-label={`${alt} gorsel ${index + 1}`}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

// --- TRANSLATIONS ---
const dict = {
  en: {
    nav: { home: 'Home', mfg: 'Manufacturing', catalog: 'Caravans', store: 'Parts Store', faq: 'FAQ', registration: 'Trademark', contact: 'Contact' },
    hero: { title: 'Engineered for Adventure.', sub: 'Premium custom caravan builds & industrial-grade parts.', cta1: 'Explore Caravans', cta2: 'Shop Parts' },
    mfg: { title: 'Custom Caravan Build & Manufacturing', desc: 'Bridging craftsmanship and modern engineering.', step1: '3D CAD Design', step1Desc: 'Precise 3D modeling for structural integrity.', step2: 'Industrial Fabrication', step2Desc: 'Heavy-duty steel and lightweight composites.', step3: 'Interior Assembly', step3Desc: 'Premium materials and smart systems.' },
    catalog: { title: 'Caravan Models', filterAll: 'All Types', viewDetails: 'View Details', specs: 'Specifications' },
    store: { title: 'Caravan Parts Store', search: 'Search parts...', categories: 'Categories', addToCart: 'Add to Cart' },
    contact: { title: 'Contact & Location', name: 'Name', email: 'Email', message: 'Message...', send: 'Send Inquiry', address: 'Konya, Türkiye' },
    admin: { 
      title: 'Management Panel', inventory: 'Inventory', orders: 'Orders', revenue: 'Total Revenue', addProduct: 'Add Product',
      loginTitle: 'Admin Login', username: 'Username', password: 'Password', enter: 'Login', logout: 'Logout', invalidLogin: 'Invalid credentials!',
      addCaravan: 'Add New Caravan', addPart: 'Add New Part', nameLabel: 'Name', typeLabel: 'Type', priceLabel: 'Price (TL)', imageLabel: 'Upload Image', specsLabel: 'Specs (comma separated)', categoryLabel: 'Category', delete: 'Delete', save: 'Save Product', actionSuccess: 'Action Successful', cancel: 'Cancel',
      caravanList: 'Caravan Management', partList: 'Parts Management', loadDefaults: 'Load Default Data', dashboard: 'Dashboard', backToSite: 'Back to Website', noImage: 'No Image Selected'
    },
    cart: { title: 'Shopping Cart', empty: 'Your cart is empty', total: 'Total', checkout: 'Proceed to Checkout' },
    common: { price: 'Price' },
    faq: {
      title: 'Frequently Asked Questions',
      intro: 'Here you can find answers to the most common questions about River Karavan, production processes and delivery.',
      q1: 'How long does it take to build a caravan?',
      a1: 'After design approval, the production period for a fully custom caravan is typically 8–12 weeks, depending on the level of customization and current production load.',
      q2: 'Do you offer homologation, inspection and registration assistance?',
      a2: 'We guide you in TUV/inspection, registration and traffic procedures in line with current legal requirements. Details may vary depending on the vehicle class.',
      q3: 'Can I bring my own base vehicle?',
      a3: 'Yes. You can bring your own panel van or off-road trailer. We inspect the vehicle and then present a technical feasibility report.',
      q4: 'Is there warranty on the caravan and equipment?',
      a4: 'We provide warranty on manufacturing and installed equipment within the scope of the contract. Warranty durations vary by product group.',
      q5: 'Do you ship outside of Konya?',
      a5: 'Yes. We provide delivery support to all provinces of Türkiye and optionally door-to-door transport with our logistics partners.'
    }
  },
  tr: {
    nav: { home: 'Ana Sayfa', mfg: 'Üretim', catalog: 'Karavanlar', store: 'Yedek Parça', faq: 'SSS', registration: 'Marka Tescil', contact: 'İletişim' },
    hero: { title: 'Macera İçin Mühendislik.', sub: 'Özel karavan üretimleri ve endüstriyel sınıf parçalar.', cta1: 'Karavanları İncele', cta2: 'Parça Satın Al' },
    mfg: { title: 'Özel Karavan Üretimi', desc: 'El işçiliği ile modern mühendisliği bir araya getiriyor.', step1: '3D CAD Tasarım', step1Desc: 'Yapısal bütünlük için hassas 3D modelleme.', step2: 'Endüstriyel İmalat', step2Desc: 'Ağır hizmet çeliği ve hafif kompozitler.', step3: 'İç Montaj', step3Desc: 'Birinci sınıf malzemeler ve akıllı sistemler.' },
    catalog: { title: 'Karavan Modelleri', filterAll: 'Tüm Tipler', viewDetails: 'Detayları Gör', specs: 'Özellikler' },
    store: { title: 'Karavan Parça Mağazası', search: 'Parça ara...', categories: 'Kategoriler', addToCart: 'Sepete Ekle' },
    contact: { title: 'İletişim & Konum', name: 'İsim', email: 'E-posta', message: 'Mesajınız...', send: 'Talep Gönder', address: 'Konya, Türkiye' },
    admin: { 
      title: 'Yönetim Paneli', inventory: 'Toplam Ürün', orders: 'Aktif Siparişler', revenue: 'Toplam Ziyaret', addProduct: 'Yeni Ekle',
      loginTitle: 'River Yönetici Girişi', username: 'Kullanıcı Adı', password: 'Şifre', enter: 'Giriş Yap', logout: 'Çıkış Yap', invalidLogin: 'Hatalı kullanıcı adı veya şifre!',
      addCaravan: 'Yeni Karavan Ekle', addPart: 'Yeni Parça Ekle', nameLabel: 'Ürün Adı', typeLabel: 'Tipi', priceLabel: 'Fiyat (TL)', imageLabel: 'Görsel Yükle (Zorunlu)', specsLabel: 'Özellikler (Virgülle ayırın)', categoryLabel: 'Kategori', delete: 'Sil', save: 'Ürünü Kaydet', actionSuccess: 'İşlem Başarılı', cancel: 'İptal Et',
      caravanList: 'Karavan Yönetimi', partList: 'Parça Yönetimi', loadDefaults: 'Test Verilerini Yükle', dashboard: 'Gösterge Paneli', backToSite: 'Siteye Dön', noImage: 'Henüz Görsel Seçilmedi'
    },
    cart: { title: 'Alışveriş Sepeti', empty: 'Sepetiniz boş', total: 'Toplam', checkout: 'Ödemeye Geç' },
    common: { price: 'Fiyat' },
    faq: {
      title: 'Sık Sorulan Sorular',
      intro: 'River Karavan, üretim süreçleri ve teslimatla ilgili en sık sorulan soruların cevaplarını burada bulabilirsiniz.',
      q1: 'Bir karavanın üretimi ne kadar sürüyor?',
      a1: 'Tasarımın netleşmesinden sonra, tamamen özel üretim bir karavanın imalat süresi genellikle 8–12 hafta arasındadır. Bu süre, özelleştirme seviyesine ve o anki üretim yoğunluğuna göre değişebilir.',
      q2: 'Muayene, tescil ve ruhsat işlemlerinde destek veriyor musunuz?',
      a2: 'Güncel mevzuata uygun şekilde TUV/muayene, tescil ve trafik işlemleri konusunda yönlendirme ve dokümantasyon desteği sağlıyoruz. Detaylar araç sınıfına göre değişebilir.',
      q3: 'Kendi aracımı getirebilir miyim?',
      a3: 'Evet. Kendi panelvan veya off-road römorkunuzu getirebilirsiniz. Araç, teknik uygunluk açısından kontrol edilir ve size uygun dönüşüm seçenekleri sunulur.',
      q4: 'Karavan ve ekipmanlar için garanti var mı?',
      a4: 'Sözleşme kapsamı dahilinde imalat ve montajını yaptığımız ekipmanlarda garanti desteği sunuyoruz. Garanti süreleri ürün grubuna göre değişiklik gösterebilir.',
      q5: 'Sadece Konya’ya mı teslimat yapıyorsunuz?',
      a5: 'Hayır. Türkiye’nin tüm illerine teslimat ve istenirse kapıdan kapıya nakliye çözümleri için lojistik iş ortaklarımızla çalışıyoruz.'
    }
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [lang, setLang] = useState('tr');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // --- ADMIN PANEL STATES ---
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', pass: '' });
  const [adminTab, setAdminTab] = useState('dashboard');
  const [showFormModal, setShowFormModal] = useState(null); // 'caravan' or 'part'
  const [editingCaravanId, setEditingCaravanId] = useState(null);
  const [editingPartId, setEditingPartId] = useState(null);
  const [categoryEditState, setCategoryEditState] = useState({ type: null, id: null, name: '' });
  const [caravanAdminSearch, setCaravanAdminSearch] = useState('');
  const [partAdminSearch, setPartAdminSearch] = useState('');
  
  const [newCaravan, setNewCaravan] = useState({ name: '', type: 'Off-road', price: '', image: '', images: [], specs: '' });
  const [newPart, setNewPart] = useState({ name: '', category: 'Electrical', price: '', image: '', images: [] });
  const [caravanCategories, setCaravanCategories] = useState([]);
  const [partCategoriesManaged, setPartCategoriesManaged] = useState([]);
  const [newCaravanCategoryName, setNewCaravanCategoryName] = useState('');
  const [newPartCategoryName, setNewPartCategoryName] = useState('');
  const [siteSettings, setSiteSettings] = useState({
    whatsappNumber: '905395962126',
    quoteTemplate: 'Merhaba, {urun} icin fiyat teklifi almak istiyorum.'
  });
  const [settingsDraft, setSettingsDraft] = useState({
    whatsappNumber: '905395962126',
    quoteTemplate: 'Merhaba, {urun} icin fiyat teklifi almak istiyorum.'
  });

  // --- FIREBASE DATA STATES ---
  const [caravansList, setCaravansList] = useState([]);
  const [partsList, setPartsList] = useState([]);
  const [selectedCaravanType, setSelectedCaravanType] = useState('all');
  const [partSearch, setPartSearch] = useState('');
  const [selectedPartCategory, setSelectedPartCategory] = useState('all');
  const [selectedPart, setSelectedPart] = useState(null);
  const [selectedPartImageIndex, setSelectedPartImageIndex] = useState(0);
  const [resolvedAppId, setResolvedAppId] = useState(appId);

  // 1. Track authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      setIsAdminAuth(isAdminUser(authUser));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const detectDataAppId = async () => {
      const candidates = [...new Set([appId, 'river-karavan-app', firebaseConfig.appId])].filter(Boolean);
      for (const candidate of candidates) {
        try {
          const snap = await getDocs(collection(db, 'artifacts', candidate, 'public', 'data', 'caravans'));
          if (!snap.empty) {
            setResolvedAppId(candidate);
            return;
          }
        } catch {
          // ignore and continue to next candidate
        }
      }
      setResolvedAppId(appId);
    };
    detectDataAppId();
  }, []);

  const dataAppId = resolvedAppId || appId;

  useEffect(() => {
    const settingsRef = doc(db, 'artifacts', dataAppId, 'public', 'data', 'settings', 'site');
    const unsubscribeSettings = onSnapshot(settingsRef, (snapshot) => {
      const data = snapshot.exists() ? snapshot.data() : {};
      const nextSettings = {
        whatsappNumber: String(data.whatsappNumber || '905395962126'),
        quoteTemplate: String(data.quoteTemplate || 'Merhaba, {urun} icin fiyat teklifi almak istiyorum.')
      };
      setSiteSettings(nextSettings);
      setSettingsDraft(nextSettings);
    });
    return () => unsubscribeSettings();
  }, [dataAppId]);

  // 2. Fetch Data from Database Real-time
  useEffect(() => {
    const caravansRef = collection(db, 'artifacts', dataAppId, 'public', 'data', 'caravans');
    const unsubscribeCaravans = onSnapshot(caravansRef, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (Number(a.sortOrder ?? 9999) - Number(b.sortOrder ?? 9999)) || String(a.name || '').localeCompare(String(b.name || ''), 'tr'));
        setCaravansList(data);
      } else {
         setCaravansList([]); 
      }
    }, (error) => { console.error("Firebase Snapshot Hatası:", error) }); 

    const partsRef = collection(db, 'artifacts', dataAppId, 'public', 'data', 'parts');
    const unsubscribeParts = onSnapshot(partsRef, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (Number(a.sortOrder ?? 9999) - Number(b.sortOrder ?? 9999)) || String(a.name || '').localeCompare(String(b.name || ''), 'tr'));
        setPartsList(data);
      } else {
         setPartsList([]); 
      }
    }, (error) => { console.error("Firebase Snapshot Hatası:", error) }); 

    const caravanCategoriesRef = collection(db, 'artifacts', dataAppId, 'public', 'data', 'caravanCategories');
    const unsubscribeCaravanCategories = onSnapshot(caravanCategoriesRef, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs
          .map((docItem) => ({ id: docItem.id, ...docItem.data() }))
          .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'tr'));
        setCaravanCategories(data);
      } else {
        setCaravanCategories([]);
      }
    }, (error) => { console.error("Firebase Snapshot Hatası:", error) });

    const partCategoriesRef = collection(db, 'artifacts', dataAppId, 'public', 'data', 'partCategories');
    const unsubscribePartCategories = onSnapshot(partCategoriesRef, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs
          .map((docItem) => ({ id: docItem.id, ...docItem.data() }))
          .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'tr'));
        setPartCategoriesManaged(data);
      } else {
        setPartCategoriesManaged([]);
      }
    }, (error) => { console.error("Firebase Snapshot Hatası:", error) });

    return () => {
      unsubscribeCaravans();
      unsubscribeParts();
      unsubscribeCaravanCategories();
      unsubscribePartCategories();
    };
  }, [dataAppId]);

  // URL Check for /adminpanel
  useEffect(() => {
    const checkHash = () => {
      if (window.location.pathname.includes('adminpanel') || window.location.hash.includes('adminpanel')) {
        setCurrentView('admin');
      } else if (currentView === 'admin') {
        setCurrentView('home');
      }
    };
    
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [currentView]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!adminUids.length) {
      showToast('Admin UID listesi tanimli degil (VITE_ADMIN_UIDS).');
      return;
    }
    try {
      const credential = await signInWithEmailAndPassword(auth, loginForm.email.trim(), loginForm.pass);
      if (!isAdminUser(credential.user)) {
        await signOut(auth);
        showToast(t.admin.invalidLogin);
        return;
      }
      setLoginForm({ email: '', pass: '' });
      showToast(t.admin.actionSuccess);
    } catch {
      showToast(t.admin.invalidLogin);
    }
  };

  // --- IMAGE UPLOAD & COMPRESSION HANDLER ---
  const handleImageUpload = async (e, type) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    try {
      const selectedFiles = type === 'caravan' ? files.slice(0, 8) : files.slice(0, 6);
      const compressedImages = await Promise.all(
        selectedFiles.map((file) => compressImageFile(file, type === 'caravan' ? 760 : 800, type === 'caravan' ? 0.66 : 0.7))
      );

      if (type === 'caravan') {
        setNewCaravan((prev) => ({ ...prev, image: compressedImages[0], images: compressedImages }));
      } else {
        setNewPart((prev) => ({ ...prev, image: compressedImages[0], images: compressedImages }));
      }
    } catch (err) {
      console.error('Image compression error:', err);
      alert('Gorsel islenemedi. Lutfen farkli bir dosya deneyin.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddCaravan = async (e) => {
    e.preventDefault();
    if (!isAdminAuth) return;
    if (!newCaravan.image) { alert("Lütfen bir görsel yükleyin."); return; }

    const caravanImages = getItemImages(newCaravan);
    const newId = Date.now().toString();
    const specsArray = newCaravan.specs.split(',').map(s => s.trim()).filter(s => s);
    const caravanData = { ...newCaravan, id: newId, image: caravanImages[0], images: caravanImages, price: Number(newCaravan.price), specs: specsArray };
    
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'caravans', newId), caravanData);
    setNewCaravan({ name: '', type: caravanTypes[0] || defaultCaravanCategories[0], price: '', image: '', images: [], specs: '' });
    setShowFormModal(null);
    showToast(t.admin.actionSuccess);
  };

  const handleDeleteCaravan = async (id) => {
    if (!isAdminAuth) return;
    if(window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) {
      await deleteDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'caravans', id.toString()));
      showToast(t.admin.actionSuccess);
    }
  };

  const handleAddPart = async (e) => {
    e.preventDefault();
    if (!isAdminAuth) return;
    const partImages = getItemImages(newPart);
    if (!partImages.length) { alert("Lutfen bir gorsel yukleyin."); return; }

    const newId = Date.now().toString();
    const partData = { ...newPart, id: newId, image: partImages[0], images: partImages, price: Number(newPart.price) };
    
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'parts', newId), partData);
    setNewPart({ name: '', category: partCategories[0] || defaultPartCategories[0], price: '', image: '', images: [] });
    setShowFormModal(null);
    showToast(t.admin.actionSuccess);
  };

  const handleDeletePart = async (id) => {
    if (!isAdminAuth) return;
    if(window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) {
      await deleteDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'parts', id.toString()));
      showToast(t.admin.actionSuccess);
    }
  };

  const handleEditCaravan = (caravan) => {
    const specsValue = Array.isArray(caravan.specs) ? caravan.specs.join(', ') : String(caravan.specs || '');
    setNewCaravan({
      name: caravan.name || '',
      type: caravan.type || caravanTypes[0] || defaultCaravanCategories[0],
      price: caravan.price ?? '',
      image: getItemImages(caravan)[0] || '',
      images: getItemImages(caravan),
      specs: specsValue
    });
    setEditingCaravanId(caravan.id);
    setShowFormModal('caravan');
  };

  const handleEditPart = (part) => {
    setNewPart({
      name: part.name || '',
      category: part.category || partCategories[0] || defaultPartCategories[0],
      price: part.price ?? '',
      image: getItemImages(part)[0] || '',
      images: getItemImages(part)
    });
    setEditingPartId(part.id);
    setShowFormModal('part');
  };

  const handleUpdateCaravan = async (e) => {
    e.preventDefault();
    if (!isAdminAuth || !editingCaravanId) return;
    if (!newCaravan.image) { alert("Lütfen bir görsel yükleyin."); return; }

    const caravanImages = getItemImages(newCaravan);
    const specsArray = newCaravan.specs.split(',').map(s => s.trim()).filter(s => s);
    const caravanData = { ...newCaravan, id: editingCaravanId, image: caravanImages[0], images: caravanImages, price: Number(newCaravan.price), specs: specsArray };
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'caravans', editingCaravanId.toString()), caravanData);
    setEditingCaravanId(null);
    setNewCaravan({ name: '', type: caravanTypes[0] || defaultCaravanCategories[0], price: '', image: '', images: [], specs: '' });
    setShowFormModal(null);
    showToast('Karavan guncellendi.');
  };

  const handleUpdatePart = async (e) => {
    e.preventDefault();
    if (!isAdminAuth || !editingPartId) return;
    const partImages = getItemImages(newPart);
    if (!partImages.length) { alert("Lutfen bir gorsel yukleyin."); return; }

    const partData = { ...newPart, id: editingPartId, image: partImages[0], images: partImages, price: Number(newPart.price) };
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'parts', editingPartId.toString()), partData);
    setEditingPartId(null);
    setNewPart({ name: '', category: partCategories[0] || defaultPartCategories[0], price: '', image: '', images: [] });
    setShowFormModal(null);
    showToast('Parca guncellendi.');
  };

  const handleSeedData = async () => {
    if (!isAdminAuth) return;
    initialCaravans.forEach(async (c) => await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'caravans', c.id.toString()), { ...c, images: getItemImages(c) }));
    initialParts.forEach(async (p) => await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', 'parts', p.id.toString()), p));
    showToast(t.admin.actionSuccess);
  };

  const handleAddCategory = async (type) => {
    if (!isAdminAuth) return;
    const rawName = type === 'caravan' ? newCaravanCategoryName : newPartCategoryName;
    const name = rawName.trim();
    if (!name) return;

    const existingNames = (type === 'caravan' ? caravanCategories : partCategoriesManaged).map((item) => String(item.name || '').toLocaleLowerCase('tr'));
    if (existingNames.includes(name.toLocaleLowerCase('tr'))) {
      showToast('Bu kategori zaten mevcut.');
      return;
    }

    const categoryId = normalizeCategoryId(name);
    if (!categoryId) {
      showToast('Kategori adi gecersiz.');
      return;
    }

    const collectionName = type === 'caravan' ? 'caravanCategories' : 'partCategories';
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', collectionName, categoryId), { name });

    if (type === 'caravan') setNewCaravanCategoryName('');
    if (type === 'part') setNewPartCategoryName('');
    showToast(t.admin.actionSuccess);
  };

  const handleDeleteCategory = async (type, categoryName, id) => {
    if (!isAdminAuth) return;

    const inUse = type === 'caravan'
      ? caravansList.some((item) => item.type === categoryName)
      : partsList.some((item) => item.category === categoryName);

    if (inUse) {
      showToast('Bu kategori urunlerde kullanildigi icin silinemez.');
      return;
    }

    const collectionName = type === 'caravan' ? 'caravanCategories' : 'partCategories';
    await deleteDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', collectionName, id));
    showToast(t.admin.actionSuccess);
  };

  const startCategoryEdit = (type, item) => {
    setCategoryEditState({ type, id: item.id, name: item.name || '' });
  };

  const saveCategoryEdit = async () => {
    if (!isAdminAuth || !categoryEditState.id || !categoryEditState.type) return;
    const newName = categoryEditState.name.trim();
    if (!newName) return;

    const list = categoryEditState.type === 'caravan' ? caravanCategories : partCategoriesManaged;
    const currentItem = list.find((item) => item.id === categoryEditState.id);
    if (!currentItem) return;
    const currentName = String(currentItem.name || '');

    const alreadyExists = list.some((item) => item.id !== categoryEditState.id && String(item.name || '').toLocaleLowerCase('tr') === newName.toLocaleLowerCase('tr'));
    if (alreadyExists) {
      showToast('Bu kategori zaten mevcut.');
      return;
    }

    const collectionName = categoryEditState.type === 'caravan' ? 'caravanCategories' : 'partCategories';
    await setDoc(doc(db, 'artifacts', dataAppId, 'public', 'data', collectionName, categoryEditState.id), { name: newName });

    const affectedDocs = categoryEditState.type === 'caravan' ? caravansList : partsList;
    const fieldName = categoryEditState.type === 'caravan' ? 'type' : 'category';
    await Promise.all(
      affectedDocs
        .filter((item) => item[fieldName] === currentName)
        .map((item) => setDoc(
          doc(db, 'artifacts', dataAppId, 'public', 'data', categoryEditState.type === 'caravan' ? 'caravans' : 'parts', item.id.toString()),
          { ...item, [fieldName]: newName }
        ))
    );

    setCategoryEditState({ type: null, id: null, name: '' });
    showToast('Kategori guncellendi.');
  };

  const t = dict[lang];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const normalizePhoneForWhatsApp = (value) => String(value || '').replace(/\D/g, '');
  const renderQuoteMessage = (productName) => {
    const safeName = productName || 'urun';
    return siteSettings.quoteTemplate.replaceAll('{urun}', safeName);
  };
  const buildWhatsAppLink = (productName) => {
    const phone = normalizePhoneForWhatsApp(siteSettings.whatsappNumber) || '905395962126';
    const text = encodeURIComponent(renderQuoteMessage(productName));
    return `https://wa.me/${phone}?text=${text}`;
  };

  const handleSaveSettings = async () => {
    if (!isAdminAuth) return;
    const cleanedNumber = normalizePhoneForWhatsApp(settingsDraft.whatsappNumber);
    if (!cleanedNumber) {
      showToast('WhatsApp numarasi gecersiz.');
      return;
    }
    const cleanedTemplate = settingsDraft.quoteTemplate.trim() || 'Merhaba, {urun} icin fiyat teklifi almak istiyorum.';
    await setDoc(
      doc(db, 'artifacts', dataAppId, 'public', 'data', 'settings', 'site'),
      { whatsappNumber: cleanedNumber, quoteTemplate: cleanedTemplate }
    );
    showToast('Site ayarlari kaydedildi.');
  };

  const navigate = (view) => {
    window.location.hash = ''; // Clear hash if navigating inside site
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const formImages = showFormModal === 'caravan' ? getItemImages(newCaravan) : getItemImages(newPart);
  const detectedCaravanTypes = useMemo(
    () => [...new Set(caravansList.map((item) => item.type).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr')),
    [caravansList]
  );
  const managedCaravanTypes = useMemo(
    () => caravanCategories.map((item) => item.name).filter(Boolean),
    [caravanCategories]
  );
  const caravanTypes = managedCaravanTypes.length ? managedCaravanTypes : (detectedCaravanTypes.length ? detectedCaravanTypes : defaultCaravanCategories);
  const filteredCaravans = useMemo(
    () => (selectedCaravanType === 'all'
      ? caravansList
      : caravansList.filter((item) => item.type === selectedCaravanType)),
    [caravansList, selectedCaravanType]
  );
  const detectedPartCategories = useMemo(
    () => [...new Set(partsList.map((item) => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr')),
    [partsList]
  );
  const managedPartCategories = useMemo(
    () => partCategoriesManaged.map((item) => item.name).filter(Boolean),
    [partCategoriesManaged]
  );
  const partCategories = managedPartCategories.length ? managedPartCategories : (detectedPartCategories.length ? detectedPartCategories : defaultPartCategories);
  const visibleCaravanCategoryRows = useMemo(
    () => [...new Set([...detectedCaravanTypes, ...managedCaravanTypes])]
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .map((name) => {
        const managed = caravanCategories.find((item) => item.name === name);
        return { name, id: managed?.id || null, managed: Boolean(managed) };
      }),
    [detectedCaravanTypes, managedCaravanTypes, caravanCategories]
  );
  const visiblePartCategoryRows = useMemo(
    () => [...new Set([...detectedPartCategories, ...managedPartCategories])]
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .map((name) => {
        const managed = partCategoriesManaged.find((item) => item.name === name);
        return { name, id: managed?.id || null, managed: Boolean(managed) };
      }),
    [detectedPartCategories, managedPartCategories, partCategoriesManaged]
  );
  useEffect(() => {
    if (!caravanTypes.length) return;
    setNewCaravan((prev) => (caravanTypes.includes(prev.type) ? prev : { ...prev, type: caravanTypes[0] }));
    setSelectedCaravanType((prev) => (prev === 'all' || caravanTypes.includes(prev) ? prev : 'all'));
  }, [caravanTypes]);

  useEffect(() => {
    if (!partCategories.length) return;
    setNewPart((prev) => (partCategories.includes(prev.category) ? prev : { ...prev, category: partCategories[0] }));
    setSelectedPartCategory((prev) => (prev === 'all' || partCategories.includes(prev) ? prev : 'all'));
  }, [partCategories]);
  const normalizedPartSearch = partSearch.trim().toLocaleLowerCase('tr');
  const filteredParts = useMemo(() => partsList.filter((item) => {
    const matchesCategory = selectedPartCategory === 'all' || item.category === selectedPartCategory;
    const haystack = `${item.name || ''} ${item.category || ''}`.toLocaleLowerCase('tr');
    const matchesSearch = !normalizedPartSearch || haystack.includes(normalizedPartSearch);
    return matchesCategory && matchesSearch;
  }), [partsList, selectedPartCategory, normalizedPartSearch]);
  const normalizedCaravanAdminSearch = caravanAdminSearch.trim().toLocaleLowerCase('tr');
  const adminFilteredCaravans = useMemo(() => caravansList.filter((item) => {
    const haystack = `${item.name || ''} ${item.type || ''}`.toLocaleLowerCase('tr');
    return !normalizedCaravanAdminSearch || haystack.includes(normalizedCaravanAdminSearch);
  }), [caravansList, normalizedCaravanAdminSearch]);
  const normalizedPartAdminSearch = partAdminSearch.trim().toLocaleLowerCase('tr');
  const adminFilteredParts = useMemo(() => partsList.filter((item) => {
    const haystack = `${item.name || ''} ${item.category || ''}`.toLocaleLowerCase('tr');
    return !normalizedPartAdminSearch || haystack.includes(normalizedPartAdminSearch);
  }), [partsList, normalizedPartAdminSearch]);
  const isEditingProduct = Boolean(editingCaravanId || editingPartId);
  const activeProductType = showFormModal === 'caravan' ? 'caravan' : 'part';

  const openPartDetails = (part) => {
    setSelectedPart(part);
    setSelectedPartImageIndex(0);
  };
  const selectedPartImages = useMemo(() => (selectedPart ? getItemImages(selectedPart) : []), [selectedPart]);

  useEffect(() => {
    const seoByView = {
      home: {
        title: 'River Karavan | Özel Karavan Üretimi ve Yedek Parça',
        description: 'Özel üretim karavan modelleri, karavan yedek parça ve Türkiye geneli sevkiyat çözümleri.'
      },
      mfg: {
        title: 'Karavan Üretimi | River Karavan',
        description: '3D tasarım, endüstriyel imalat, iç montaj ve kalite kontrol süreçleriyle profesyonel karavan üretimi.'
      },
      catalog: {
        title: 'Karavan Modelleri | River Karavan',
        description: 'Off-road, campervan ve trailer karavan modellerini teknik özellikleriyle inceleyin.'
      },
      store: {
        title: 'Karavan Yedek Parça Mağazası | River Karavan',
        description: 'Elektrik, tesisat, iç ve dış donanım dahil karavan yedek parça kategorilerini keşfedin.'
      },
      faq: {
        title: 'SSS | River Karavan',
        description: 'River Karavan üretim ve teslimat süreçleriyle ilgili sık sorulan sorular ve cevapları.'
      },
      registration: {
        title: 'Marka Tescil | River Karavan',
        description: 'River Karavan marka tescil görseli.'
      },
      contact: {
        title: 'İletişim | River Karavan',
        description: 'Karavan üretimi, dönüşüm ve yedek parça talepleri için River Karavan ile iletişime geçin.'
      },
      admin: {
        title: 'Admin Panel | River Karavan',
        description: 'River Karavan yönetim paneli.'
      }
    };

    const activeSeo = seoByView[currentView] || seoByView.home;
    const dynamicTitle = selectedPart?.name
      ? `${selectedPart.name} | Karavan Yedek Parça | River Karavan`
      : activeSeo.title;
    const dynamicDescription = selectedPart?.name
      ? `${selectedPart.name} ürünü, karavan yedek parça kategorisinde River Karavan mağazasında yer almaktadır.`
      : activeSeo.description;

    document.title = dynamicTitle;
    upsertMetaTag('description', dynamicDescription);
    upsertMetaTag('og:title', dynamicTitle, 'property');
    upsertMetaTag('og:description', dynamicDescription, 'property');
    upsertMetaTag('twitter:title', dynamicTitle);
    upsertMetaTag('twitter:description', dynamicDescription);
  }, [currentView, selectedPart]);

  // --- ADMIN PANEL FULLSCREEN RENDER ---
  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-slate-100 font-sans flex flex-col md:flex-row relative">
        {toast && (
          <div className="fixed top-6 right-4 z-50 bg-slate-900 text-white px-6 py-3 rounded shadow-xl flex items-center gap-2">
            <CheckCircle2 size={20} className="text-emerald-400" /> <span className="font-medium">{toast}</span>
          </div>
        )}
        
        {!isAdminAuth ? (
          <div className="flex-1 flex items-center justify-center bg-slate-900 px-4">
             <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border border-slate-200">
                <div className="flex justify-center mb-6">
                  <div className="bg-orange-100 p-4 rounded-full"><Lock className="text-orange-600 h-8 w-8" /></div>
                </div>
                <h2 className="text-2xl font-extrabold text-center text-slate-900 mb-6">{t.admin.loginTitle}</h2>
                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                    <input type="email" required value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.password}</label>
                    <input type="password" required value={loginForm.pass} onChange={(e) => setLoginForm({...loginForm, pass: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                  <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg transition-colors shadow-md mt-4">
                    {t.admin.enter}
                  </button>
                  <button type="button" onClick={() => navigate('home')} className="w-full text-center text-slate-500 hover:text-slate-900 font-semibold text-sm mt-4">
                    &larr; {t.admin.backToSite}
                  </button>
                </form>
             </div>
          </div>
        ) : (
          <>
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col shadow-2xl z-20">
              <div className="p-6 flex items-center gap-3 border-b border-slate-800">
                <Wrench className="h-8 w-8 text-orange-500" />
                <span className="text-xl font-extrabold text-white tracking-tight uppercase">River<span className="text-emerald-500">Admin</span></span>
              </div>
              <div className="flex-1 py-6 px-4 space-y-2">
                <button onClick={() => setAdminTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${adminTab === 'dashboard' ? 'bg-orange-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                  <LayoutDashboard size={20} /> {t.admin.dashboard}
                </button>
                <button onClick={() => setAdminTab('caravans')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${adminTab === 'caravans' ? 'bg-emerald-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                  <Box size={20} /> {t.admin.caravanList}
                </button>
                <button onClick={() => setAdminTab('parts')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${adminTab === 'parts' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                  <Tag size={20} /> {t.admin.partList}
                </button>
                <button onClick={() => setAdminTab('categories')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${adminTab === 'categories' ? 'bg-violet-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                  <Filter size={20} /> Kategori Yönetimi
                </button>
                <button onClick={() => setAdminTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${adminTab === 'settings' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                  <Settings size={20} /> Site Ayarlari
                </button>
              </div>
              <div className="p-4 border-t border-slate-800 space-y-2">
                 <button onClick={() => navigate('home')} className="w-full flex items-center gap-3 px-4 py-2 text-sm rounded-lg hover:bg-slate-800 transition">
                  <Home size={16} /> {t.admin.backToSite}
                </button>
                <button onClick={() => signOut(auth)} className="w-full flex items-center gap-3 px-4 py-2 text-sm rounded-lg hover:bg-red-900/50 text-red-400 transition">
                  <LogOut size={16} /> {t.admin.logout}
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-6 md:p-10">
              <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-extrabold text-slate-900">
                  {adminTab === 'dashboard'
                    ? t.admin.dashboard
                    : adminTab === 'caravans'
                      ? t.admin.caravanList
                      : adminTab === 'parts'
                        ? t.admin.partList
                        : adminTab === 'categories'
                          ? 'Kategori Yönetimi'
                          : 'Site Ayarlari'}
                </h1>
                {caravansList.length === 0 && partsList.length === 0 && adminTab === 'dashboard' && (
                  <button onClick={handleSeedData} className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded font-bold shadow transition text-sm">
                    {t.admin.loadDefaults}
                  </button>
                )}
              </div>

              {/* Dashboard Tab */}
              {adminTab === 'dashboard' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className="bg-emerald-100 p-4 rounded-xl text-emerald-600"><Box size={28} /></div>
                    <div><p className="text-slate-500 font-bold text-sm uppercase">Kayıtlı Karavan</p><p className="text-3xl font-extrabold text-slate-900">{caravansList.length}</p></div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className="bg-blue-100 p-4 rounded-xl text-blue-600"><Tag size={28} /></div>
                    <div><p className="text-slate-500 font-bold text-sm uppercase">Yedek Parça</p><p className="text-3xl font-extrabold text-slate-900">{partsList.length}</p></div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className="bg-orange-100 p-4 rounded-xl text-orange-600"><ShoppingCart size={28} /></div>
                    <div><p className="text-slate-500 font-bold text-sm uppercase">Sistem Durumu</p><p className="text-xl font-extrabold text-emerald-600">Aktif & Bulutta</p></div>
                  </div>
                </div>
              )}

              {/* Caravans Tab */}
              {adminTab === 'caravans' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <h2 className="font-bold text-slate-800">Tüm Karavan Modelleri</h2>
                    <button onClick={() => { setEditingCaravanId(null); setEditingPartId(null); setShowFormModal('caravan'); }} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition shadow-md">
                      <Plus size={18} /> {t.admin.addProduct}
                    </button>
                  </div>
                  <div className="p-4 border-b border-slate-100 bg-white">
                    <div className="relative max-w-md">
                      <input type="text" value={caravanAdminSearch} onChange={(e) => setCaravanAdminSearch(e.target.value)} placeholder="Karavan ara (ad/tip)" className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:border-emerald-500" />
                      <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100 text-slate-600 text-xs uppercase font-bold">
                        <tr><th className="p-4">Görsel</th><th className="p-4">Adı</th><th className="p-4">Tip</th><th className="p-4">Fiyat</th><th className="p-4 text-right">İşlem</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {adminFilteredCaravans.map(c => {
                          const cImages = getItemImages(c);
                          return (
                          <tr key={c.id} className="hover:bg-slate-50 transition">
                            <td className="p-4">
                              <div className="relative w-16 h-12">
                                <img src={cImages[0] || c.image} alt={c.name} className="w-16 h-12 object-cover rounded shadow-sm border" />
                                {cImages.length > 1 && <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 shadow">+{cImages.length - 1}</span>}
                              </div>
                            </td>
                            <td className="p-4 font-bold text-slate-900">{c.name}</td>
                            <td className="p-4"><span className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-bold">{c.type}</span></td>
                            <td className="p-4 font-bold text-emerald-600">{formatCaravanPrice(c.price)}</td>
                            <td className="p-4 text-right">
                              <button onClick={() => handleEditCaravan(c)} className="text-slate-700 hover:bg-slate-100 p-2 rounded transition mr-1"><Pencil size={18}/></button>
                              <button onClick={() => handleDeleteCaravan(c.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition"><Trash2 size={20}/></button>
                            </td>
                          </tr>
                        )})}
                        {adminFilteredCaravans.length === 0 && (<tr><td colSpan="5" className="p-8 text-center text-slate-500">Aramaya uygun karavan bulunamadi.</td></tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Parts Tab */}
              {adminTab === 'parts' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <h2 className="font-bold text-slate-800">Tüm Yedek Parçalar</h2>
                    <button onClick={() => { setEditingCaravanId(null); setEditingPartId(null); setShowFormModal('part'); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition shadow-md">
                      <Plus size={18} /> {t.admin.addProduct}
                    </button>
                  </div>
                  <div className="p-4 border-b border-slate-100 bg-white">
                    <div className="relative max-w-md">
                      <input type="text" value={partAdminSearch} onChange={(e) => setPartAdminSearch(e.target.value)} placeholder="Parca ara (ad/kategori)" className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:border-blue-500" />
                      <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100 text-slate-600 text-xs uppercase font-bold">
                        <tr><th className="p-4">Görsel</th><th className="p-4">Adı</th><th className="p-4">Kategori</th><th className="p-4">Fiyat</th><th className="p-4 text-right">İşlem</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {adminFilteredParts.map(p => {
                          const pImages = getItemImages(p);
                          return (
                          <tr key={p.id} className="hover:bg-slate-50 transition">
                            <td className="p-4">
                              <div className="relative w-12 h-12">
                                <img src={pImages[0] || p.image} alt={p.name} className="w-12 h-12 object-cover rounded shadow-sm border" />
                                {pImages.length > 1 && <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 shadow">+{pImages.length - 1}</span>}
                              </div>
                            </td>
                            <td className="p-4 font-bold text-slate-900">{p.name}</td>
                            <td className="p-4"><span className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-bold">{p.category}</span></td>
                            <td className="p-4 font-bold text-emerald-600">{formatCaravanPrice(p.price)}</td>
                            <td className="p-4 text-right">
                              <button onClick={() => handleEditPart(p)} className="text-slate-700 hover:bg-slate-100 p-2 rounded transition mr-1"><Pencil size={18}/></button>
                              <button onClick={() => handleDeletePart(p.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition"><Trash2 size={20}/></button>
                            </td>
                          </tr>
                        )})}
                        {adminFilteredParts.length === 0 && (<tr><td colSpan="5" className="p-8 text-center text-slate-500">Aramaya uygun parca bulunamadi.</td></tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === 'categories' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                      <h2 className="font-bold text-slate-800">Karavan Kategorileri</h2>
                    </div>
                    <div className="p-4 border-b border-slate-100 flex gap-2">
                      <input
                        type="text"
                        value={newCaravanCategoryName}
                        onChange={(e) => setNewCaravanCategoryName(e.target.value)}
                        placeholder="Yeni karavan kategorisi"
                        className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:border-emerald-500"
                      />
                      <button type="button" onClick={() => handleAddCategory('caravan')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-bold">
                        Ekle
                      </button>
                    </div>
                    <div className="p-2">
                      {visibleCaravanCategoryRows.length ? visibleCaravanCategoryRows.map((item) => (
                        <div key={`caravan-${item.id || item.name}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
                          {categoryEditState.type === 'caravan' && categoryEditState.id === item.id ? (
                            <input value={categoryEditState.name} onChange={(e) => setCategoryEditState((prev) => ({ ...prev, name: e.target.value }))} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg mr-2" />
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800">{item.name}</span>
                              {!item.managed && <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">aktif</span>}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            {item.managed && categoryEditState.type === 'caravan' && categoryEditState.id === item.id ? (
                              <>
                                <button type="button" onClick={saveCategoryEdit} className="text-emerald-600 hover:bg-emerald-50 p-2 rounded transition"><Save size={16} /></button>
                                <button type="button" onClick={() => setCategoryEditState({ type: null, id: null, name: '' })} className="text-slate-600 hover:bg-slate-100 p-2 rounded transition"><X size={16} /></button>
                              </>
                            ) : item.managed ? (
                              <button type="button" onClick={() => startCategoryEdit('caravan', item)} className="text-slate-700 hover:bg-slate-100 p-2 rounded transition"><Pencil size={16} /></button>
                            ) : (
                              <button type="button" onClick={() => { setNewCaravanCategoryName(item.name); handleAddCategory('caravan'); }} className="text-emerald-700 hover:bg-emerald-50 px-2 py-1 rounded text-xs font-bold">Kayda Al</button>
                            )}
                            {item.managed && (
                              <button type="button" onClick={() => handleDeleteCategory('caravan', item.name, item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition">
                                <Trash2 size={18} />
                              </button>
                            )}
                          </div>
                        </div>
                      )) : (
                        <p className="p-4 text-sm text-slate-500">Kayitli kategori yok. Urunlerden algilanan tipler kullaniliyor.</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                      <h2 className="font-bold text-slate-800">Parça Kategorileri</h2>
                    </div>
                    <div className="p-4 border-b border-slate-100 flex gap-2">
                      <input
                        type="text"
                        value={newPartCategoryName}
                        onChange={(e) => setNewPartCategoryName(e.target.value)}
                        placeholder="Yeni parca kategorisi"
                        className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:border-blue-500"
                      />
                      <button type="button" onClick={() => handleAddCategory('part')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-bold">
                        Ekle
                      </button>
                    </div>
                    <div className="p-2">
                      {visiblePartCategoryRows.length ? visiblePartCategoryRows.map((item) => (
                        <div key={`part-${item.id || item.name}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
                          {categoryEditState.type === 'part' && categoryEditState.id === item.id ? (
                            <input value={categoryEditState.name} onChange={(e) => setCategoryEditState((prev) => ({ ...prev, name: e.target.value }))} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg mr-2" />
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800">{item.name}</span>
                              {!item.managed && <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">aktif</span>}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            {item.managed && categoryEditState.type === 'part' && categoryEditState.id === item.id ? (
                              <>
                                <button type="button" onClick={saveCategoryEdit} className="text-emerald-600 hover:bg-emerald-50 p-2 rounded transition"><Save size={16} /></button>
                                <button type="button" onClick={() => setCategoryEditState({ type: null, id: null, name: '' })} className="text-slate-600 hover:bg-slate-100 p-2 rounded transition"><X size={16} /></button>
                              </>
                            ) : item.managed ? (
                              <button type="button" onClick={() => startCategoryEdit('part', item)} className="text-slate-700 hover:bg-slate-100 p-2 rounded transition"><Pencil size={16} /></button>
                            ) : (
                              <button type="button" onClick={() => { setNewPartCategoryName(item.name); handleAddCategory('part'); }} className="text-emerald-700 hover:bg-emerald-50 px-2 py-1 rounded text-xs font-bold">Kayda Al</button>
                            )}
                            {item.managed && (
                              <button type="button" onClick={() => handleDeleteCategory('part', item.name, item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition">
                                <Trash2 size={18} />
                              </button>
                            )}
                          </div>
                        </div>
                      )) : (
                        <p className="p-4 text-sm text-slate-500">Kayitli kategori yok. Urunlerden algilanan kategoriler kullaniliyor.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'settings' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 max-w-3xl">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Teklif Akisi Ayarlari</h2>
                  <p className="text-slate-500 mb-6">
                    Bu alandaki bilgiler, sitedeki tum "Teklif Al" butonlarinda kullanilir.
                  </p>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">WhatsApp Numarasi</label>
                      <input
                        type="text"
                        value={settingsDraft.whatsappNumber}
                        onChange={(e) => setSettingsDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }))}
                        placeholder="Ornek: 905395962126"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Teklif Mesaj Sablonu</label>
                      <textarea
                        rows="4"
                        value={settingsDraft.quoteTemplate}
                        onChange={(e) => setSettingsDraft((prev) => ({ ...prev, quoteTemplate: e.target.value }))}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                      />
                      <p className="text-xs text-slate-500 mt-2">
                        Urun adini otomatik eklemek icin <code>{'{urun}'}</code> ifadesini kullanin.
                      </p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                      <p className="text-xs font-bold text-slate-500 mb-1">Onizleme</p>
                      <p className="text-sm text-slate-700">{(settingsDraft.quoteTemplate || '').replaceAll('{urun}', 'Ornek Urun')}</p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleSaveSettings}
                        className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-lg shadow"
                      >
                        Ayarlari Kaydet
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Add Product Modal */}
              {showFormModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                    <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                      <h2 className="text-xl font-bold text-slate-900">
                        {showFormModal === 'caravan'
                          ? (editingCaravanId ? 'Karavan Duzenle' : t.admin.addCaravan)
                          : (editingPartId ? 'Parca Duzenle' : t.admin.addPart)}
                      </h2>
                      <button onClick={() => { setShowFormModal(null); setEditingCaravanId(null); setEditingPartId(null); }} className="text-slate-500 hover:text-red-500"><X size={24} /></button>
                    </div>
                    
                    <div className="p-6 overflow-y-auto">
                      <form id="addProductForm" onSubmit={showFormModal === 'caravan' ? (editingCaravanId ? handleUpdateCaravan : handleAddCaravan) : (editingPartId ? handleUpdatePart : handleAddPart)} className="space-y-5">
                        
                        {/* Image Upload Area */}
                        <div className="mb-6">
                          <label className="block text-sm font-bold text-slate-700 mb-2">{t.admin.imageLabel}</label>
                          <div className="flex items-center gap-6">
                            <label className="flex-1 border-2 border-dashed border-slate-300 rounded-xl p-8 hover:bg-slate-50 hover:border-emerald-500 transition cursor-pointer text-center group">
                               <UploadCloud size={40} className="mx-auto text-slate-400 group-hover:text-emerald-500 mb-2" />
                               <span className="text-sm font-bold text-slate-600 group-hover:text-emerald-600">Bilgisayardan Seç</span>
                               <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageUpload(e, showFormModal)} />
                               <span className="block text-xs text-slate-400 mt-1">{showFormModal === 'caravan' ? 'En fazla 8 gorsel' : 'En fazla 6 gorsel'}</span>
                            </label>
                            <div className="w-48 min-h-32 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 p-2">
                               {formImages.length ? (
                                  <div className="grid grid-cols-2 gap-2 w-full">
                                    {formImages.slice(0, 4).map((image, index) => (
                                      <div key={`${image.slice(0, 36)}-${index}`} className="relative h-14 overflow-hidden rounded-lg border border-slate-200 bg-white">
                                        <img src={image} alt="Preview" className="w-full h-full object-cover" />
                                        {index === 3 && formImages.length > 4 && <div className="absolute inset-0 bg-slate-900/70 text-white flex items-center justify-center text-xs font-bold">+{formImages.length - 4}</div>}
                                      </div>
                                    ))}
                                  </div>
                               ) : (
                                  <div className="text-center text-slate-400 text-xs"><ImageIcon size={24} className="mx-auto mb-1 opacity-50"/>{t.admin.noImage}</div>
                               )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                           <div>
                              <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.nameLabel}</label>
                              <input type="text" required value={showFormModal === 'caravan' ? newCaravan.name : newPart.name} onChange={e => showFormModal === 'caravan' ? setNewCaravan({...newCaravan, name: e.target.value}) : setNewPart({...newPart, name: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-emerald-500" />
                           </div>
                           <div>
                              <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.priceLabel}</label>
                              <input type="number" required value={showFormModal === 'caravan' ? newCaravan.price : newPart.price} onChange={e => showFormModal === 'caravan' ? setNewCaravan({...newCaravan, price: e.target.value}) : setNewPart({...newPart, price: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-emerald-500" />
                           </div>
                           
                           {showFormModal === 'caravan' ? (
                             <>
                               <div>
                                  <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.typeLabel}</label>
                                  <select value={newCaravan.type} onChange={e => setNewCaravan({...newCaravan, type: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-emerald-500 bg-white">
                                    {caravanTypes.map((typeOption) => (
                                      <option key={typeOption} value={typeOption}>{typeOption}</option>
                                    ))}
                                  </select>
                               </div>
                               <div className="md:col-span-2">
                                  <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.specsLabel}</label>
                                  <input type="text" placeholder="Örn: Güneş Paneli, 2 Kişilik, 4x4" required value={newCaravan.specs} onChange={e => setNewCaravan({...newCaravan, specs: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-emerald-500" />
                               </div>
                             </>
                           ) : (
                             <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">{t.admin.categoryLabel}</label>
                                <select value={newPart.category} onChange={e => setNewPart({...newPart, category: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-emerald-500 bg-white">
                                  {partCategories.map((categoryOption) => (
                                    <option key={categoryOption} value={categoryOption}>{categoryOption}</option>
                                  ))}
                                </select>
                             </div>
                           )}
                        </div>
                      </form>
                    </div>

                    <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
                       <button onClick={() => { setShowFormModal(null); setEditingCaravanId(null); setEditingPartId(null); }} className="px-6 py-3 font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition">{t.admin.cancel}</button>
                       <button type="submit" form="addProductForm" className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg shadow-lg transition">{isEditingProduct && activeProductType === 'caravan' && editingCaravanId ? 'Degisiklikleri Kaydet' : isEditingProduct && activeProductType === 'part' && editingPartId ? 'Degisiklikleri Kaydet' : t.admin.save}</button>
                    </div>
                  </div>
                </div>
              )}
            </main>
          </>
        )}
      </div>
    );
  }

  // --- PUBLIC LAYOUT RENDER ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-6 py-3 rounded shadow-xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={20} className="text-emerald-400" /> <span className="font-medium">{toast}</span>
        </div>
      )}

      {/* NAVBAR (Admin button removed) */}
      <nav className="bg-slate-900 text-slate-100 sticky top-0 z-40 shadow-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center cursor-pointer" onClick={() => navigate('home')}>
              <div className="h-12 w-12 mr-3 shrink-0 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="River Karavan logo" className="h-full w-full object-contain" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight uppercase">River<span className="text-emerald-500">Karavan</span></span>
            </div>

            <div className="hidden md:flex items-center space-x-8 font-semibold">
              <button onClick={() => navigate('home')} className={`hover:text-orange-500 transition-colors ${currentView === 'home' ? 'text-orange-500' : ''}`}>{t.nav.home}</button>
              <button onClick={() => navigate('mfg')} className={`hover:text-orange-500 transition-colors ${currentView === 'mfg' ? 'text-orange-500' : ''}`}>{t.nav.mfg}</button>
              <button onClick={() => navigate('catalog')} className={`hover:text-orange-500 transition-colors ${currentView === 'catalog' ? 'text-orange-500' : ''}`}>{t.nav.catalog}</button>
              <button onClick={() => navigate('store')} className={`hover:text-orange-500 transition-colors ${currentView === 'store' ? 'text-orange-500' : ''}`}>{t.nav.store}</button>
              <button onClick={() => navigate('faq')} className={`hover:text-orange-500 transition-colors ${currentView === 'faq' ? 'text-orange-500' : ''}`}>{t.nav.faq}</button>
              <button onClick={() => navigate('registration')} className={`hover:text-orange-500 transition-colors ${currentView === 'registration' ? 'text-orange-500' : ''}`}>{t.nav.registration}</button>
              <button onClick={() => navigate('contact')} className={`hover:text-orange-500 transition-colors ${currentView === 'contact' ? 'text-orange-500' : ''}`}>{t.nav.contact}</button>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={() => setLang(lang === 'en' ? 'tr' : 'en')} className="flex items-center text-sm font-bold bg-slate-800 px-3 py-1.5 rounded hover:bg-slate-700 transition">
                <Globe size={16} className="mr-2 text-emerald-500" />
                {lang.toUpperCase()}
              </button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-slate-300">
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700 p-4 space-y-3 font-semibold">
             <button onClick={() => navigate('home')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.home}</button>
             <button onClick={() => navigate('mfg')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.mfg}</button>
             <button onClick={() => navigate('catalog')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.catalog}</button>
             <button onClick={() => navigate('store')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.store}</button>
             <button onClick={() => navigate('faq')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.faq}</button>
             <button onClick={() => navigate('registration')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.registration}</button>
             <button onClick={() => navigate('contact')} className="block w-full text-left py-2 hover:text-orange-500">{t.nav.contact}</button>
          </div>
        )}
      </nav>

      {selectedPart && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-3/5 bg-slate-100 p-4 flex flex-col gap-4">
              <div className="relative h-[360px] lg:h-[520px] bg-white rounded-xl border border-slate-200 flex items-center justify-center p-6">
                <img src={selectedPartImages[selectedPartImageIndex] || selectedPartImages[0] || selectedPart.image} alt={selectedPart.name} className="max-h-full max-w-full object-contain" />
                <button onClick={() => setSelectedPart(null)} className="absolute top-3 right-3 bg-slate-900/80 text-white p-2 rounded-lg hover:bg-slate-900">
                  <X size={20} />
                </button>
              </div>
              {selectedPartImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {selectedPartImages.map((image, index) => (
                    <button key={`${image.slice(0, 36)}-${index}`} type="button" onClick={() => setSelectedPartImageIndex(index)} className={`h-20 w-24 shrink-0 rounded-lg border-2 bg-white p-1 ${selectedPartImageIndex === index ? 'border-orange-500' : 'border-slate-200 hover:border-slate-400'}`}>
                      <img src={image} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:w-2/5 p-8 overflow-y-auto">
              <span className="inline-flex bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-lg mb-4">{selectedPart.category}</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">{selectedPart.name}</h2>
              <p className="text-slate-600 mb-8">River Karavan yedek parca katalog urunu. Detayli fiyat ve stok bilgisi icin iletisime gecebilirsiniz.</p>
              <div className="flex items-center justify-between border-t border-b border-slate-200 py-5 mb-6">
                <span className="text-slate-500 font-bold">Fiyat</span>
                <span className="text-xl font-extrabold text-emerald-700">Teklif Uzerine</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a href={buildWhatsAppLink(selectedPart.name)} target="_blank" rel="noopener noreferrer" className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                  <MessageSquare size={18} /> Teklif Al
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-grow">
        
        {/* --- HOME VIEW --- */}
        {currentView === 'home' && (
          <div>
            <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=2000" alt="Caravan in nature" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-900 opacity-75"></div>
              </div>
              <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">{t.hero.title}</h1>
                <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light">{t.hero.sub}</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button onClick={() => navigate('catalog')} className="w-64 h-14 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded-lg transition-all flex items-center justify-center text-center shadow-lg shadow-black/30">
                    {t.hero.cta1} <ChevronRight className="ml-2" />
                  </button>
                  <button onClick={() => navigate('store')} className="w-64 h-14 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded-lg transition-all flex items-center justify-center text-center shadow-lg shadow-black/30">
                    {t.hero.cta2}
                  </button>
                </div>
                <div className="mt-4 flex justify-center">
                  <a
                    href={`tel:+${normalizePhoneForWhatsApp(siteSettings.whatsappNumber)}`}
                    className="w-64 h-14 bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded-lg transition-all flex items-center justify-center text-center shadow-lg shadow-black/30"
                  >
                    <Phone size={18} className="mr-2" />
                    İletişime Geç
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-emerald-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-8 border border-emerald-700/50 rounded-2xl bg-emerald-800/20 backdrop-blur hover:bg-emerald-800/40 transition">
                  <Wrench className="mx-auto h-12 w-12 text-orange-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Özel İmalat</h3>
                  <p className="text-emerald-100/80">Karavanları uzman tesisimizde şasiden başlayarak üretiyoruz.</p>
                </div>
                <div className="p-8 border border-emerald-700/50 rounded-2xl bg-emerald-800/20 backdrop-blur hover:bg-emerald-800/40 transition">
                  <Globe className="mx-auto h-12 w-12 text-orange-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Türkiye Geneli Sevkiyat</h3>
                  <p className="text-emerald-100/80">Premium parçaları ve karavanları Türkiye'nin her yerine ulaştırıyoruz.</p>
                </div>
                <div className="p-8 border border-emerald-700/50 rounded-2xl bg-emerald-800/20 backdrop-blur hover:bg-emerald-800/40 transition">
                  <Settings className="mx-auto h-12 w-12 text-orange-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">OEM Parçalar</h3>
                  <p className="text-emerald-100/80">Endüstriyel sınıf karavan bileşenlerinde doğrudan tedarikçiyiz.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- MANUFACTURING VIEW --- */}
        {currentView === 'mfg' && (
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{t.mfg.title}</h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">{t.mfg.desc} River Karavan’da her proje, atölyeye girmeden önce mühendislik ekibimiz tarafından analiz edilir ve ihtiyaçlarınıza göre konumlandırılır.</p>
            </div>

            <div className="space-y-24">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2"><img src="/production/exterior.jpeg" alt="River Karavan dis govde" className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover" /></div>
                <div className="md:w-1/2">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-orange-100 text-orange-600 font-extrabold text-2xl mb-6 shadow-sm">1</div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.mfg.step1}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {t.mfg.step1Desc} Kullanım senaryonuza göre ağırlık merkezi, aks yükleri, oturma ve yatak düzenleri dijital ortamda çözümlenir.
                    Böylece yola çıkmadan önce güvenlik ve konfor dengesini kağıt üzerinde değil, model üzerinde görmüş olursunuz.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row-reverse items-center gap-12">
                <div className="md:w-1/2"><img src="/production/interior-kitchen.jpeg" alt="River Karavan mutfak ve ic montaj" className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover" /></div>
                <div className="md:w-1/2">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-emerald-100 text-emerald-700 font-extrabold text-2xl mb-6 shadow-sm">2</div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.mfg.step2}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {t.mfg.step2Desc} Şasi güçlendirmeleri, kabin yapısı, su ve elektrik tesisat güzergâhları uzun yol ve off-road şartları
                    göz önüne alınarak planlanır; tüm kritik bağlantılar civata ve kaynak kombinasyonlarıyla güvence altına alınır.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2"><img src="/production/interior-finish.jpeg" alt="River Karavan ic bitis detaylari" className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover" /></div>
                <div className="md:w-1/2">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-slate-200 text-slate-800 font-extrabold text-2xl mb-6 shadow-sm">3</div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.mfg.step3}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {t.mfg.step3Desc} Ahşap işçiliği, döşeme ve kaplamalar; bakım ve temizlik kolaylığı dikkate alınarak seçilir.
                    Son aşamada su testleri, elektrik yük testleri ve iç mekân gürültü/izolasyon kontrolleri yapılır.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 md:p-10">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Neden River Karavan Üretimi?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Mühendislik Odaklı Yaklaşım</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Her proje; statik hesap, ağırlık dağılımı ve elektrik yükü açısından değerlendirilir.
                      Böylece uzun yıllar sorunsuz kullanabileceğiniz, güvenli bir alt yapı elde edersiniz.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Endüstriyel Malzeme Seçimi</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Karavanlarımızda marin ve endüstriyel sınıf bağlantı elemanları, kablolar ve yalıtım malzemeleri tercih ederiz.
                      Ev tipi ürünlerden kaçınarak titreşim ve nemden etkilenmeyen çözümler kullanırız.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Sonrası Destek ve Yedek Parça</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Üretim bittiğinde ilişki bitmez; tüm projeler için uzun vadeli yedek parça ve revizyon desteği sunarız.
                      İhtiyaç halinde karavanınız yıllar sonra bile atölyemize geri gelebilir.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 text-slate-50 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="md:w-1/3">
                  <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Teslimat Süreciniz Nasıl İşliyor?</h2>
                  <p className="text-slate-200 text-sm leading-relaxed">
                    İlk telefon görüşmesinden anahtar teslimine kadar net ve şeffaf bir takvimle ilerliyoruz.
                    Her aşamada görsel ve video ile bilgilendirme yaparak projenizi uzaktan da takip edebilmenizi sağlıyoruz.
                  </p>
                </div>
                <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">Adım 1</p>
                    <h3 className="font-bold mb-2">Keşif & Teklif</h3>
                    <p className="text-sm text-slate-200">
                      İhtiyaçlarınızı dinleyip kabaca rota, kişi sayısı ve bütçeye göre size özel bir taslak teklif hazırlıyoruz.
                    </p>
                  </div>
                  <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">Adım 2</p>
                    <h3 className="font-bold mb-2">Üretim & Raporlama</h3>
                    <p className="text-sm text-slate-200">
                      Onaylanan projeyi imalata alıyor, belirli kilometre taşlarında size fotoğraf ve video raporları iletiyoruz.
                    </p>
                  </div>
                  <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">Adım 3</p>
                    <h3 className="font-bold mb-2">Teslim & Eğitim</h3>
                    <p className="text-sm text-slate-200">
                      Karavanı teslim ederken tüm sistemlerin kullanımını detaylıca anlatıyor, ilk yolculuğunuz için pratik tavsiyeler paylaşıyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- CATALOG VIEW --- */}
        {currentView === 'catalog' && (
          <div className="bg-slate-100 py-16 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-300 pb-6">
                <div>
                  <h1 className="text-4xl font-extrabold text-slate-900">{t.catalog.title}</h1>
                  <p className="text-slate-500 mt-2">River Karavan Özel Üretim Serisi</p>
                </div>
                <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
                  {['all', ...caravanTypes].map((filter, i) => (
                    <button key={i} onClick={() => setSelectedCaravanType(filter)} className={`px-4 py-2 text-sm font-semibold rounded-full border transition-colors shadow-sm ${selectedCaravanType === filter ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-300 hover:bg-slate-900 hover:text-white'}`}>
                      {filter === 'all' ? t.catalog.filterAll : filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                {filteredCaravans.map(van => (
                  <div key={van.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group border border-slate-200 hover:border-orange-500 transition-colors">
                    <div className="relative h-72 overflow-hidden bg-slate-100 flex items-center justify-center">
                      <CaravanImageGallery item={van} alt={van.name} />
                      <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-md">
                        {van.type}
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-bold text-slate-900">{van.name}</h3>
                        <span className="text-xl font-extrabold text-orange-600">Teklif Alın</span>
                      </div>
                      <div className="mb-8">
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-3">{t.catalog.specs}</p>
                        <div className="flex flex-wrap gap-2">
                          {van.specs && van.specs.map((spec, i) => (
                            <span key={i} className="bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg">{spec}</span>
                          ))}
                        </div>
                      </div>
                      <a
                        href={buildWhatsAppLink(van.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center shadow-md"
                      >
                        Teklif Al <ChevronRight size={18} className="ml-2" />
                      </a>
                    </div>
                  </div>
                ))}
                {filteredCaravans.length === 0 && (
                  <div className="col-span-1 md:col-span-2 text-center py-20 text-slate-500 bg-white rounded-2xl border border-slate-200">
                     <Package size={48} className="mx-auto mb-4 opacity-30" />
                     <p className="text-xl font-semibold">Şu anda listelenecek karavan bulunmuyor.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- STORE VIEW --- */}
        {currentView === 'store' && (
          <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10">
            <div className="lg:w-1/4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-28">
                <h2 className="text-xl font-bold text-slate-900 mb-6">{t.store.search}</h2>
                <div className="relative mb-8">
                  <input type="text" value={partSearch} onChange={(e) => setPartSearch(e.target.value)} placeholder="Parca adi veya kategori" className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                  <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
                </div>
                
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><Filter size={18} className="text-emerald-600" /> {t.store.categories}</h2>
                <ul className="space-y-2 font-medium text-slate-600">
                  {['all', ...partCategories].map(cat => (
                    <li key={cat}>
                      <button type="button" onClick={() => setSelectedPartCategory(cat)} className={`w-full flex items-center justify-between p-2 rounded-lg transition text-left ${selectedPartCategory === cat ? 'bg-emerald-50 text-emerald-700 font-bold' : 'hover:bg-slate-50 hover:text-emerald-600'}`}>
                        <span>{cat === 'all' ? 'Tum Parcalar' : cat}</span>
                        <ChevronRight size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
                {(partSearch || selectedPartCategory !== 'all') && (
                  <button type="button" onClick={() => { setPartSearch(''); setSelectedPartCategory('all'); }} className="mt-6 w-full text-sm font-bold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg py-2">
                    Filtreleri temizle
                  </button>
                )}
              </div>
            </div>

            <div className="lg:w-3/4">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                <h1 className="text-3xl font-extrabold text-slate-900">{t.store.title}</h1>
                <span className="text-sm font-bold text-slate-500">{filteredParts.length} / {partsList.length} urun</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredParts.map(part => {
                  const partImages = getItemImages(part);
                  return (
                  <div key={part.id} onClick={() => openPartDetails(part)} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-slate-200 overflow-hidden flex flex-col cursor-pointer">
                    <div className="h-56 bg-slate-100 relative flex items-center justify-center p-4">
                       <img src={partImages[0] || part.image} alt={part.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                       <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white text-xs px-2.5 py-1 rounded-lg font-semibold">{part.category}</span>
                       {partImages.length > 1 && <span className="absolute bottom-3 right-3 bg-white/90 text-slate-900 text-xs px-2.5 py-1 rounded-lg font-bold shadow">{partImages.length} gorsel</span>}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-bold text-lg text-slate-900 mb-2 flex-1 leading-snug">{part.name}</h3>
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 gap-3">
                        <span className="text-sm font-bold text-slate-500">Fiyat bilgisi icin teklif aliniz</span>
                        <a
                          href={buildWhatsAppLink(part.name)}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold py-2.5 px-4 rounded-lg"
                        >
                          Teklif Al
                        </a>
                      </div>
                    </div>
                  </div>
                )})}
                 {filteredParts.length === 0 && (
                  <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-20 text-slate-500 bg-white rounded-2xl border border-slate-200">
                     <Package size={48} className="mx-auto mb-4 opacity-30" />
                     <p className="text-xl font-semibold">Şu anda yedek parça bulunmuyor.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- CONTACT VIEW --- */}
        {currentView === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-12 text-center">{t.contact.title}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-200">
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); showToast('Inquiry Sent Successfully!'); }}>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.name}</label>
                    <input type="text" required className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition bg-slate-50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.email}</label>
                    <input type="email" required className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition bg-slate-50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.message}</label>
                    <textarea required rows="5" className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition bg-slate-50 focus:bg-white"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-colors text-lg shadow-lg">
                    {t.contact.send}
                  </button>
                </form>
              </div>

              <div className="space-y-8">
                <div className="bg-slate-900 text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><Wrench size={100} /></div>
                  <h3 className="text-2xl font-bold mb-8 relative z-10">Headquarters</h3>
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-start">
                      <div className="bg-slate-800 p-3 rounded-xl mr-5"><MapPin className="text-orange-500" size={24} /></div>
                      <p className="text-lg text-slate-300 mt-1">
                        Fevzi Çakmak Mahallesi Gülistan Caddesi, Atiker 3 Sanayi Sitesi 3. Blok 21/M,
                        42060 Karatay/Konya – River Karavan
                      </p>
                    </div>
                    <div className="flex items-center">
                      <div className="bg-slate-800 p-3 rounded-xl mr-5"><Phone className="text-orange-500" size={24} /></div>
                      <div className="text-lg text-slate-300 font-medium space-y-1">
                        <p>GSM 1: +90 539 596 21 26</p>
                        <p>GSM 2: +90 501 138 91 26</p>
                        <p>Sabit Hat: 0850 242 04 20</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="bg-slate-800 p-3 rounded-xl mr-5"><Mail className="text-orange-500" size={24} /></div>
                      <p className="text-lg text-slate-300">iletisim@riverkaravan.com</p>
                    </div>
                  </div>
                </div>

                <div className="h-64 bg-slate-200 rounded-3xl overflow-hidden relative border border-slate-300 shadow-md">
                   <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map Location" className="w-full h-full object-cover opacity-60 mix-blend-multiply" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-bold flex items-center gap-3">
                        <MapPin size={20} className="text-emerald-400" />
                        River Karavan HQ
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- FAQ / SSS VIEW --- */}
        {currentView === 'faq' && (
          <div className="max-w-5xl mx-auto px-4 py-16">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-4">{t.faq.title}</h1>
              <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">{t.faq.intro}</p>
            </div>

            <div className="space-y-4">
              {[
                { q: t.faq.q1, a: t.faq.a1 },
                { q: t.faq.q2, a: t.faq.a2 },
                { q: t.faq.q3, a: t.faq.a3 },
                { q: t.faq.q4, a: t.faq.a4 },
                { q: t.faq.q5, a: t.faq.a5 }
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="px-5 py-4 border-b border-slate-100">
                    <p className="font-semibold text-slate-900">{item.q}</p>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-sm md:text-base text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center text-sm text-slate-500">
              {lang === 'tr'
                ? 'Listede yer almayan tüm sorularınız için iletişim formundan veya WhatsApp hattımızdan bize ulaşabilirsiniz.'
                : 'If you cannot find your question here, feel free to reach us via the contact form or WhatsApp.'}
            </div>
          </div>
        )}

        {currentView === 'registration' && (
          <div className="min-h-[calc(100vh-160px)] bg-slate-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-6xl bg-white rounded-2xl border border-slate-200 shadow-xl p-4 md:p-6">
              <img
                src="/river%20karavan.marka-tescil-.png"
                alt="River Karavan marka tescil belgesi"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 mr-3 shrink-0 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src="/logo.png" alt="River Karavan logo" className="h-full w-full object-contain" />
                </div>
                <span className="font-extrabold text-2xl text-slate-100 uppercase tracking-tight">River<span className="text-emerald-500">Karavan</span></span>
              </div>
            <p className="text-sm leading-relaxed">Endüstriyel sınıf karavan üretimi ve premium yedek parça e-ticareti.</p>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 uppercase tracking-wider text-sm">Kurumsal</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => navigate('home')} className="hover:text-emerald-400 transition">Ana Sayfa</button></li>
              <li><button onClick={() => navigate('mfg')} className="hover:text-emerald-400 transition">Üretim</button></li>
              <li><button onClick={() => navigate('registration')} className="hover:text-emerald-400 transition">Marka Tescil</button></li>
              <li><button onClick={() => navigate('contact')} className="hover:text-emerald-400 transition">İletişim</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 uppercase tracking-wider text-sm">Mağaza</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => navigate('catalog')} className="hover:text-emerald-400 transition">Karavanlar</button></li>
              <li><button onClick={() => navigate('store')} className="hover:text-emerald-400 transition">Yedek Parça</button></li>
              <li><button className="hover:text-emerald-400 transition">Kargo Politikası</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 uppercase tracking-wider text-sm">Bülten</h4>
            <div className="flex">
              <input type="email" placeholder="E-posta adresi" className="bg-slate-900 border border-slate-800 px-4 py-3 w-full rounded-l-xl outline-none focus:border-emerald-500 text-slate-200 transition" />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-r-xl font-bold transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 text-sm text-center">
          &copy; 2021 River Karavan. Tüm hakları saklıdır.
        </div>
      </footer>

      {/* --- FLOATING CONTACT BUTTONS --- */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <a
          href={`tel:+${normalizePhoneForWhatsApp(siteSettings.whatsappNumber)}`}
          className="bg-slate-900 text-white px-4 py-3 rounded-full shadow-2xl hover:bg-slate-800 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          aria-label="Hemen Ara"
        >
          <Phone size={18} />
          <span className="text-sm font-bold">Ara</span>
        </a>
        <a
          href={buildWhatsAppLink('River Karavan urunleri')}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all transform hover:scale-110 flex items-center justify-center"
          aria-label="WhatsApp Iletisim"
        >
          <MessageSquare size={28} />
        </a>
      </div>
    </div>
  );
}
