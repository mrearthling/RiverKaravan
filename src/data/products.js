const asset = (path) => encodeURI(path);

export const siteSettings = {
  whatsappNumber: '905395962126',
  quoteTemplate: 'Merhaba, {urun} hakkinda detayli bilgi ve fiyat teklifi almak istiyorum.'
};

export const caravanCategories = ['Premium', 'Eco', 'Aile', 'Ticari', 'Özel Seri'];

export const partCategories = ['Gövde Paneli', 'Kapı ve Pencere', 'Şasi ve Dingil', 'Su Sistemi', 'Aydınlatma', 'Aksesuar'];

export const caravans = [
  {
    id: '390-premium',
    name: '390 Premium',
    type: 'Premium',
    tagline: 'Kompakt ölçülerde yüksek konfor, kaliteli iç işçilik ve dengeli yol performansı sunan premium çekme karavan.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/catalog/karavanlar/390-premium/390-premium-01.jpeg'),
    images: [
      asset('/assets/catalog/karavanlar/390-premium/390-premium-01.jpeg'),
      asset('/assets/catalog/karavanlar/390-premium/390-premium-02.jpeg'),
      asset('/assets/catalog/karavanlar/390-premium/390-premium-03.jpeg'),
      asset('/assets/catalog/karavanlar/390-premium/390-premium-04.jpeg'),
      asset('/assets/catalog/karavanlar/390-premium/390-premium-05.jpeg')
    ],
    capacity: '2 + 1 kişi',
    delivery: '6-8 hafta',
    dimensions: '390 cm gövde sınıfı',
    warranty: '24 ay üretim garantisi',
    specs: ['Premium iç mobilya', 'Kompakt gövde', 'Mutfak modülü', 'Geniş depolama', 'LED aydınlatma'],
    highlights: [
      'Kısa gövde yapısına rağmen günlük kullanım için verimli iç yerleşim sunar',
      'Uzun yol titreşimlerine uygun kilitli kapak ve bağlantı detayları kullanılır',
      'Çift kişilik kullanım ve hafta sonu rotaları için dengeli bir konfor seviyesi sağlar'
    ],
    equipment: [
      { label: 'Yerleşim', value: 'Oturma, yatak ve mutfak alanı kompakt gövdede verimli şekilde çözümlenir' },
      { label: 'Mobilya', value: 'CNC kesim gövde, kilitli kapaklar ve kolay temizlenen yüzeyler' },
      { label: 'Opsiyon', value: 'Solar hazırlık, tente, dış duş ve ek depolama çözümleri eklenebilir' }
    ]
  },
  {
    id: 'bufe-karavan',
    name: 'Büfe Karavan',
    type: 'Ticari',
    tagline: 'Satış, servis ve etkinlik kullanımı için tasarlanmış, kurumsal operasyonlara uygun mobil büfe çözümü.',
    priceLabel: 'Proje Bazlı Teklif',
    image: asset('/assets/karavanlar/2 BÜFE KARAVAN/WhatsApp Image 2026-04-08 at 12.59.38.jpeg'),
    images: [
      asset('/assets/karavanlar/2 BÜFE KARAVAN/WhatsApp Image 2026-04-08 at 12.59.38.jpeg'),
      asset('/assets/karavanlar/2 BÜFE KARAVAN/WhatsApp Image 2026-04-08 at 12.59.38 (1).jpeg'),
      asset('/assets/karavanlar/2 BÜFE KARAVAN/WhatsApp Image 2026-04-08 at 12.59.38 (2).jpeg'),
      asset('/assets/karavanlar/2 BÜFE KARAVAN/WhatsApp Image 2026-04-08 at 12.59.38 (3).jpeg')
    ],
    capacity: 'Operasyonel kullanım',
    delivery: '8-10 hafta',
    dimensions: 'Proje ölçüsüne göre',
    warranty: '24 ay üretim garantisi',
    specs: ['Satış penceresi', 'Servis tezgahı', 'Kurumsal kaplama', 'Elektrik altyapısı', 'Ticari planlama'],
    highlights: [
      'Marka kimliği, ürün servis akışı ve müşteri temas noktaları birlikte planlanır',
      'Günlük yoğun kullanıma uygun tezgah, kapak ve depolama çözümleri uygulanır',
      'Etkinlik, sahil, festival ve sabit nokta satış kurgularına göre özelleştirilebilir'
    ],
    equipment: [
      { label: 'Ticari Alan', value: 'Servis penceresi, tezgah ve ürün hazırlık alanları proje ihtiyacına göre konumlandırılır' },
      { label: 'Elektrik', value: 'Aydınlatma, priz grupları ve ekipman hatları yük hesabına göre hazırlanır' },
      { label: 'Dış Görünüm', value: 'Kurumsal renk, folyo ve tabela uygulamaları için uygun yüzey planlanır' }
    ]
  },
  {
    id: 'gokyuzu-eco',
    name: 'Gökyüzü Eco',
    type: 'Eco',
    tagline: 'Ekonomik sınıfta hafif, kullanışlı ve sade iç yerleşime sahip başlangıç seviyesi karavan.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.53.53.jpeg'),
    images: [
      asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.53.53.jpeg'),
      asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.54.02.jpeg'),
      asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.54.12.jpeg'),
      asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.54.21.jpeg'),
      asset('/assets/karavanlar/3 GÖKYÜZÜ ECO/WhatsApp Image 2026-03-30 at 17.54.35.jpeg')
    ],
    capacity: '2 kişi',
    delivery: '5-7 hafta',
    dimensions: 'Eco kompakt gövde',
    warranty: '24 ay üretim garantisi',
    specs: ['Hafif yapı', 'Sade iç plan', 'Ekonomik paket', 'Temel mutfak', 'Kompakt depolama'],
    highlights: [
      'İlk karavanını almak isteyen kullanıcılar için sade ve ulaşılabilir paket sunar',
      'Ağırlık ve maliyet dengesi korunarak temel konfor ihtiyaçlarına odaklanır',
      'İstenirse sonraki dönemlerde ekipman ve aksesuar yükseltmelerine uygundur'
    ],
    equipment: [
      { label: 'Paket', value: 'Temel yaşam, uyku ve depolama ihtiyaçlarını karşılayan ekonomik kurgu' },
      { label: 'Kullanım', value: 'Hafta sonu kampları ve kısa rotalar için pratik bir başlangıç modeli' },
      { label: 'Yükseltme', value: 'Solar, tente ve dış donanım eklemeleri opsiyonel olarak planlanabilir' }
    ]
  },
  {
    id: 'jumbo-cnc',
    name: 'Jumbo CNC',
    type: 'Premium',
    tagline: 'CNC işçilik, geniş iç hacim ve güçlü depolama çözümleriyle üst segment aile karavanı.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 17.59.29.jpeg'),
    images: [
      asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 17.59.29.jpeg'),
      asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 17.59.37.jpeg'),
      asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 17.59.44.jpeg'),
      asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 17.59.54.jpeg'),
      asset('/assets/karavanlar/4 JUMBO CNC/WhatsApp Image 2026-03-30 at 18.00.06.jpeg')
    ],
    capacity: '4 kişi',
    delivery: '8-11 hafta',
    dimensions: 'Jumbo aile gövdesi',
    warranty: '24 ay üretim garantisi',
    specs: ['CNC mobilya', 'Aile planı', 'Geniş oturma', 'Yüksek depolama', 'Premium kaplama'],
    highlights: [
      'Aile kullanımında oturma, uyku ve depolama alanları birbirini kesmeyecek şekilde planlanır',
      'CNC kesim mobilya yapısı daha net birleşim, temiz yüzey ve kurumsal bitiş kalitesi sağlar',
      'Uzun konaklamalarda eşya ve ekipman yönetimi için yüksek hacimli dolaplar sunar'
    ],
    equipment: [
      { label: 'İç Hacim', value: 'Aile kullanımı için geniş oturma alanı ve dönüşebilir yatak düzeni' },
      { label: 'Mobilya', value: 'CNC kesim gövde, premium kaplama ve kilitli dolap mekanizmaları' },
      { label: 'Konfor', value: 'Aydınlatma, mutfak, havalandırma ve aksesuar seçenekleri projeye göre belirlenir' }
    ]
  },
  {
    id: 'jumbo-eco',
    name: 'Jumbo Eco',
    type: 'Eco',
    tagline: 'Geniş gövde avantajını ekonomik paketle birleştiren, aile kullanımına uygun karavan modeli.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/karavanlar/5 JUMBO ECO/WhatsApp Image 2026-03-30 at 17.48.44.jpeg'),
    images: [
      asset('/assets/karavanlar/5 JUMBO ECO/WhatsApp Image 2026-03-30 at 17.48.44.jpeg'),
      asset('/assets/karavanlar/5 JUMBO ECO/WhatsApp Image 2026-03-30 at 17.48.51.jpeg'),
      asset('/assets/karavanlar/5 JUMBO ECO/WhatsApp Image 2026-03-30 at 17.49.01.jpeg'),
      asset('/assets/karavanlar/5 JUMBO ECO/WhatsApp Image 2026-03-30 at 17.49.09.jpeg')
    ],
    capacity: '3 + 1 kişi',
    delivery: '7-9 hafta',
    dimensions: 'Jumbo eco gövde',
    warranty: '24 ay üretim garantisi',
    specs: ['Geniş gövde', 'Ekonomik paket', 'Aile kullanımı', 'Pratik mutfak', 'Depolama modülleri'],
    highlights: [
      'Geniş iç hacim ihtiyacını premium olmayan, daha ulaşılabilir paketle karşılar',
      'Aile kampı ve uzun hafta sonu kullanımları için temel konfor dengesini korur',
      'İhtiyaç halinde elektrik ve dış donanım paketleriyle büyütülebilir'
    ],
    equipment: [
      { label: 'Yerleşim', value: 'Geniş oturma ve yatak düzeniyle aile kullanımına uygun plan' },
      { label: 'Maliyet', value: 'Gereksiz donanım yükünden kaçınan dengeli ekonomik paket' },
      { label: 'Opsiyon', value: 'Solar, dış mutfak, tente ve ilave depolama seçenekleri eklenebilir' }
    ]
  },
  {
    id: 'jumbo-l-mutfak-eco',
    name: 'Jumbo L Mutfak Eco',
    type: 'Eco',
    tagline: 'L mutfak yerleşimiyle hazırlık alanını büyüten, geniş gövdeli ekonomik aile karavanı.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/karavanlar/6 JUMBO L MUTFAK ECO/WhatsApp Image 2026-03-30 at 17.50.14.jpeg'),
    images: [
      asset('/assets/karavanlar/6 JUMBO L MUTFAK ECO/WhatsApp Image 2026-03-30 at 17.50.14.jpeg'),
      asset('/assets/karavanlar/6 JUMBO L MUTFAK ECO/WhatsApp Image 2026-03-30 at 17.50.28.jpeg'),
      asset('/assets/karavanlar/6 JUMBO L MUTFAK ECO/WhatsApp Image 2026-03-30 at 17.50.36.jpeg'),
      asset('/assets/karavanlar/6 JUMBO L MUTFAK ECO/WhatsApp Image 2026-03-30 at 17.50.46.jpeg')
    ],
    capacity: '3 + 1 kişi',
    delivery: '7-10 hafta',
    dimensions: 'Jumbo L mutfak gövdesi',
    warranty: '24 ay üretim garantisi',
    specs: ['L mutfak', 'Geniş tezgah', 'Eco paket', 'Aile planı', 'Dolap hacmi'],
    highlights: [
      'Mutfakta daha fazla hazırlık alanı isteyen kullanıcılar için L yerleşim avantajı sağlar',
      'Geniş gövde içinde oturma ve mutfak akışı birbirini engellemeden çözümlenir',
      'Ekonomik paket çizgisi korunurken günlük kullanım ergonomisi güçlendirilir'
    ],
    equipment: [
      { label: 'Mutfak', value: 'L tezgah kurgusu, evye alanı ve alt dolap depolaması' },
      { label: 'Yaşam', value: 'Aile kullanımına uygun oturma/yatak dönüşümü ve aydınlatma düzeni' },
      { label: 'Servis', value: 'Su ve elektrik hatlarına bakım erişimi dikkate alınarak montaj yapılır' }
    ]
  },
  {
    id: 'luxo-family',
    name: 'Luxo Family',
    type: 'Aile',
    tagline: 'Aile konforunu önceliklendiren, geniş yaşam alanı ve yüksek donanım seviyesiyle öne çıkan model.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/catalog/karavanlar/luxo-family/luxo-family-01.jpeg'),
    images: [
      asset('/assets/catalog/karavanlar/luxo-family/luxo-family-01.jpeg'),
      asset('/assets/catalog/karavanlar/luxo-family/luxo-family-02.jpeg'),
      asset('/assets/catalog/karavanlar/luxo-family/luxo-family-03.jpeg'),
      asset('/assets/catalog/karavanlar/luxo-family/luxo-family-04.jpeg'),
      asset('/assets/catalog/karavanlar/luxo-family/luxo-family-05.jpeg')
    ],
    capacity: '4 kişi',
    delivery: '9-12 hafta',
    dimensions: 'Aile sınıfı geniş gövde',
    warranty: '24 ay üretim garantisi',
    specs: ['Aile planı', 'Premium detaylar', 'Geniş yatak', 'Yüksek konfor', 'Uzun konaklama'],
    highlights: [
      'Çocuklu ailelerin uzun konaklama ihtiyaçlarına uygun depolama ve hareket alanı sunar',
      'Konfor ekipmanları, mobilya kalitesi ve kaplama detayları üst segmentte tutulur',
      'Dört kişilik kullanımda günlük akışı kolaylaştıracak alan ayrımları planlanır'
    ],
    equipment: [
      { label: 'Konfor', value: 'Geniş yatak, oturma grubu, mutfak ve depolama alanları dengeli kurgulanır' },
      { label: 'Donanım', value: 'İsteğe göre sıcak su, klima, solar ve tente paketleri eklenebilir' },
      { label: 'Kullanım', value: 'Aile tatilleri, uzun rota ve dört mevsim paketleri için uygundur' }
    ]
  },
  {
    id: 'premium-l-mutfak',
    name: 'Premium L Mutfak',
    type: 'Premium',
    tagline: 'Premium iç donanım ile L mutfak ergonomisini birleştiren, detaylı ve kurumsal bitişli model.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-01.jpeg'),
    images: [
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-01.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-02.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-03.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-04.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-05.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-06.jpeg'),
      asset('/assets/catalog/karavanlar/premium-l-mutfak/premium-l-mutfak-07.jpeg')
    ],
    capacity: '3 + 1 kişi',
    delivery: '8-11 hafta',
    dimensions: 'Premium L mutfak gövdesi',
    warranty: '24 ay üretim garantisi',
    specs: ['Premium L mutfak', 'Geniş tezgah', 'Üst kalite mobilya', 'Gizli depolama', 'Konfor paketi'],
    highlights: [
      'Mutfak kullanımı yoğun olan müşteriler için geniş tezgah ve dolap hacmi sunar',
      'Premium kaplama ve mobilya detayları kurumsal kalite algısını güçlendirir',
      'Uzun rotalarda hem konfor hem de pratik servis erişimi dikkate alınır'
    ],
    equipment: [
      { label: 'Mutfak', value: 'L formunda geniş tezgah, evye, alt dolap ve ekipman hazırlıkları' },
      { label: 'Premium Paket', value: 'Kaplama, aydınlatma, kilitli kapak ve detay işçiliği üst segmentte uygulanır' },
      { label: 'Opsiyon', value: 'Buzdolabı, sıcak su, solar ve dış yaşam paketleri eklenebilir' }
    ]
  },
  {
    id: 'river-ruya',
    name: 'River Rüya',
    type: 'Özel Seri',
    tagline: 'Markaya özel karakter taşıyan, güçlü görsel duruşu ve detaylı iç işçiliğiyle öne çıkan özel seri.',
    priceLabel: 'Proje Bazlı Teklif',
    image: asset('/assets/catalog/karavanlar/river-ruya/river-ruya-01.jpeg'),
    images: [
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-01.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-02.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-03.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-04.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-05.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-06.jpeg'),
      asset('/assets/catalog/karavanlar/river-ruya/river-ruya-07.jpeg')
    ],
    capacity: 'Proje bazlı',
    delivery: '10-12 hafta',
    dimensions: 'Özel seri gövde',
    warranty: '24 ay üretim garantisi',
    specs: ['Özel seri', 'Kurumsal tasarım', 'Güçlü dış görünüm', 'Premium detay', 'Proje üretimi'],
    highlights: [
      'Standart paketlerin ötesinde görsel kimlik ve özel donanım beklentilerine göre geliştirilir',
      'İç ve dış detaylarda marka karakteri daha belirgin bir tasarım çizgisiyle sunulur',
      'Her üretim, proje beklentisine göre netleştirilen donanım ve kaplama kararlarıyla hazırlanır'
    ],
    equipment: [
      { label: 'Tasarım', value: 'Özel seri renk, kaplama ve detay tercihleri proje başında netleştirilir' },
      { label: 'Donanım', value: 'Elektrik, su, iç mobilya ve dış aksesuar paketleri talebe göre belirlenir' },
      { label: 'Teslim', value: 'Proje tamamlandığında kullanım eğitimi ve kontrol listesiyle teslim edilir' }
    ]
  },
  {
    id: 'tek-oval-elit-eco',
    name: 'Tek Oval Elit Eco 9',
    type: 'Özel Seri',
    tagline: 'Oval gövde karakteriyle farklılaşan, elit görünümü ekonomik paket dengesiyle birleştiren özel model.',
    priceLabel: 'Teklif Üzerine',
    image: asset('/assets/catalog/karavanlar/tek-oval-elit-eco-9/tek-oval-elit-eco-9-01.jpeg'),
    images: [
      asset('/assets/catalog/karavanlar/tek-oval-elit-eco-9/tek-oval-elit-eco-9-01.jpeg'),
      asset('/assets/catalog/karavanlar/tek-oval-elit-eco-9/tek-oval-elit-eco-9-02.jpeg'),
      asset('/assets/catalog/karavanlar/tek-oval-elit-eco-9/tek-oval-elit-eco-9-03.jpeg'),
      asset('/assets/catalog/karavanlar/tek-oval-elit-eco-9/tek-oval-elit-eco-9-04.jpeg')
    ],
    capacity: '2 kişi',
    delivery: '7-9 hafta',
    dimensions: 'Oval özel gövde',
    warranty: '24 ay üretim garantisi',
    specs: ['Oval gövde', 'Elit görünüm', 'Eco paket', 'Kompakt plan', 'Özel dış tasarım'],
    highlights: [
      'Oval gövde formu sayesinde görsel olarak standart çekme karavanlardan ayrışır',
      'Elit dış görünüm ile ekonomik paket dengesi birlikte sunulur',
      'Kompakt kullanım isteyen ancak tasarım karakterinden ödün vermek istemeyen kullanıcılar için uygundur'
    ],
    equipment: [
      { label: 'Gövde', value: 'Oval dış form, özel seri karakteri ve kompakt yaşam alanı' },
      { label: 'İç Plan', value: 'İki kişilik kullanım için yatak, oturma ve temel depolama çözümleri' },
      { label: 'Opsiyon', value: 'Tente, dış aksesuar, solar ve iç donanım yükseltmeleri eklenebilir' }
    ]
  }
];

export const parts = [
  {
    id: 'aluminyum-kompozit',
    name: 'Alüminyum Kompozit Panel',
    category: 'Gövde Paneli',
    code: 'RK-GOV-001',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/catalog/yedek-parca/aluminyum-kompozit-panel/aluminyum-kompozit-panel-01.jpg'),
    images: [
      asset('/assets/catalog/yedek-parca/aluminyum-kompozit-panel/aluminyum-kompozit-panel-01.jpg'),
      asset('/assets/catalog/yedek-parca/aluminyum-kompozit-panel/aluminyum-kompozit-panel-02.webp')
    ],
    summary: 'Karavan dış gövde ve kaplama uygulamalarında kullanılan hafif, rijit ve temiz yüzeyli panel çözümü.',
    specs: ['Hafif yapı', 'Düz yüzey', 'Kesilebilir ölçü', 'Dış kaplama uyumlu'],
    details: [
      { label: 'Kullanım', value: 'Yan panel, dış kaplama ve özel gövde uygulamaları' },
      { label: 'Uygulama', value: 'Proje ölçüsüne göre kesim ve bağlantı detayları planlanır' },
      { label: 'Avantaj', value: 'Düşük ağırlık ve kurumsal görünümlü temiz yüzey sağlar' }
    ]
  },
  {
    id: 'ctp-karavan-paneli',
    name: 'CTP Karavan Paneli',
    category: 'Gövde Paneli',
    code: 'RK-GOV-014',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/karavan-paneli CTP.jpg'),
    images: [
      asset('/assets/yedekParca/karavan-paneli CTP.jpg'),
      asset('/assets/yedekParca/CTP 2.jpg'),
      asset('/assets/yedekParca/CTP 3.jpg')
    ],
    summary: 'Karavan gövde üretimi ve onarımlarında kullanılabilen dayanımlı CTP panel grubu.',
    specs: ['CTP yüzey', 'Gövde uyumlu', 'Dayanıklı yapı', 'Servis uygulaması'],
    details: [
      { label: 'Kullanım', value: 'Gövde üretimi, panel değişimi ve yüzey onarım işleri' },
      { label: 'Planlama', value: 'Ölçü, kalınlık ve montaj yöntemi projeye göre netleştirilir' },
      { label: 'Servis', value: 'River Karavan servis uygulamalarında kullanılabilir' }
    ]
  },
  {
    id: 'karavan-kapi',
    name: 'Karavan Kapısı',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-020',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/karavan kapı.jpg'),
    images: [
      asset('/assets/yedekParca/karavan kapı.jpg'),
      asset('/assets/yedekParca/kapı abs.webp'),
      asset('/assets/yedekParca/kapı kilidi.jpg')
    ],
    summary: 'Karavan gövdesine uygun kapı, kilit ve bağlantı detaylarıyla birlikte değerlendirilen giriş sistemi.',
    specs: ['Karavan uyumlu', 'Kilit hazırlığı', 'Sızdırmaz montaj', 'Servis desteği'],
    details: [
      { label: 'Kullanım', value: 'Ana giriş kapısı, servis kapısı veya özel gövde uygulamaları' },
      { label: 'Montaj', value: 'Gövde kesiti ve sızdırmazlık detaylarına göre uygulanır' },
      { label: 'Ek Parçalar', value: 'Kilit, sineklik ve fitil seçenekleriyle birlikte tekliflendirilir' }
    ]
  },
  {
    id: 'kapi-sinekligi',
    name: 'Karavan Kapı Sinekliği',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-033',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/kapı sinekliği.jpg'),
    images: [
      asset('/assets/yedekParca/kapı sinekliği.jpg'),
      asset('/assets/yedekParca/cam sinekliği.webp')
    ],
    summary: 'Yaşam alanında havalandırmayı korurken haşere girişini azaltan kapı ve cam sineklik çözümü.',
    specs: ['Kapı uyumlu', 'Cam uyumlu', 'Hafif yapı', 'Kolay kullanım'],
    details: [
      { label: 'Kullanım', value: 'Karavan kapıları ve uygun ölçülü pencereler' },
      { label: 'Ölçü', value: 'Uygulama öncesinde net açıklık ölçüsü kontrol edilir' },
      { label: 'Konfor', value: 'Yaz aylarında iç mekanda hava akışını daha kullanışlı hale getirir' }
    ]
  },
  {
    id: 'karavan-cam-sinekligi',
    name: 'Karavan Cam Sinekliği',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-034',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/cam sinekliği.webp'),
    images: [
      asset('/assets/yedekParca/cam sinekliği.webp'),
      asset('/assets/yedekParca/kapı sinekliği.jpg')
    ],
    summary: 'Pencere açıklıklarında hava akışını korurken iç yaşam alanına haşere girişini azaltan sineklik çözümü.',
    specs: ['Pencere uyumlu', 'Havalandırma odaklı', 'Hafif yapı', 'Ölçü kontrolü'],
    details: [
      { label: 'Kullanım', value: 'Karavan yan camları, havalandırma pencereleri ve uygun servis açıklıkları' },
      { label: 'Ölçülendirme', value: 'Net açıklık, kasa payı ve montaj boşluğu uygulama öncesinde kontrol edilir' },
      { label: 'Konfor', value: 'Sıcak dönemlerde iç mekanda doğal hava dolaşımını daha kontrollü hale getirir' }
    ]
  },
  {
    id: 'pistonlu-cam',
    name: 'Pistonlu Karavan Camı',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-041',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/pistonlu cam.png'),
    images: [
      asset('/assets/yedekParca/pistonlu cam.png')
    ],
    summary: 'Karavan yan yüzeylerinde havalandırma ve doğal ışık için kullanılan piston mekanizmalı pencere.',
    specs: ['Piston mekanizma', 'Havalandırma', 'Karavan uyumlu', 'Sızdırmaz montaj'],
    details: [
      { label: 'Kullanım', value: 'Yaşam alanı, mutfak veya yatak bölümü yan cam uygulamaları' },
      { label: 'Montaj', value: 'Panel kesimi, fitil ve mastik uygulamasıyla birlikte değerlendirilir' },
      { label: 'Konfor', value: 'Kontrollü havalandırma ve iç mekanda daha ferah kullanım sağlar' }
    ]
  },
  {
    id: 'karavan-abs-kapi',
    name: 'ABS Karavan Kapısı',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-021',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/kapı abs.webp'),
    images: [
      asset('/assets/yedekParca/kapı abs.webp'),
      asset('/assets/yedekParca/karavan kapı.jpg'),
      asset('/assets/yedekParca/kapı kilidi.jpg')
    ],
    summary: 'Servis ve giriş alanlarında kullanılabilen, hafif yapı ve temiz yüzey beklentisine uygun ABS kapı alternatifi.',
    specs: ['ABS yüzey', 'Hafif gövde', 'Servis kapağı uyumlu', 'Kilit opsiyonlu'],
    details: [
      { label: 'Kullanım', value: 'Ana giriş, servis kapağı veya özel üretim gövde açıklıkları için değerlendirilebilir' },
      { label: 'Montaj', value: 'Panel kesiti, menteşe yönü, kilit merkezi ve sızdırmazlık uygulaması birlikte planlanır' },
      { label: 'Avantaj', value: 'Düşük ağırlık, kolay temizlenebilir yüzey ve düzenli dış görünüm sağlar' }
    ]
  },
  {
    id: 'karavan-kapi-kilidi',
    name: 'Karavan Kapı Kilidi',
    category: 'Kapı ve Pencere',
    code: 'RK-KP-022',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/kapı kilidi.jpg'),
    images: [
      asset('/assets/yedekParca/kapı kilidi.jpg'),
      asset('/assets/yedekParca/karavan kapı.jpg')
    ],
    summary: 'Karavan giriş ve servis kapılarında güvenli kapanma, kontrollü erişim ve yedek parça değişimi için kilit grubu.',
    specs: ['Kapı kilidi', 'Servis uyumlu', 'Güvenli kapanma', 'Montaj desteği'],
    details: [
      { label: 'Kullanım', value: 'Karavan ana kapıları, servis kapakları ve uygun özel gövde uygulamaları' },
      { label: 'Kontrol', value: 'Kapı kalınlığı, karşılık yuvası ve kol yönü montaj öncesinde doğrulanır' },
      { label: 'Servis', value: 'Mevcut kilit değişimi veya yeni kapı montajıyla birlikte tekliflendirilebilir' }
    ]
  },
  {
    id: 'karavan-su-deposu-100',
    name: '100 L Karavan Su Deposu',
    category: 'Su Sistemi',
    code: 'RK-SU-100',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/karavan su deposu 100 lt.webp'),
    images: [
      asset('/assets/yedekParca/karavan su deposu 100 lt.webp'),
      asset('/assets/yedekParca/lavoba karavan.webp')
    ],
    summary: 'Temiz su sistemi için gövde altı veya iç yerleşime göre planlanabilen 100 litrelik depo çözümü.',
    specs: ['100 L kapasite', 'Temiz su uyumlu', 'Pompa uyumlu', 'Seviye takibi opsiyonlu'],
    details: [
      { label: 'Kullanım', value: 'Mutfak, lavabo ve duş hattı temiz su beslemesi' },
      { label: 'Montaj', value: 'Ağırlık dağılımı dikkate alınarak sabitleme yapılmalıdır' },
      { label: 'Uyumluluk', value: '12V pompa, dolum ağzı ve havalandırma hattıyla birlikte planlanır' }
    ]
  },
  {
    id: 'karavan-lavabo-evye',
    name: 'Karavan Lavabo ve Evye Modülü',
    category: 'Su Sistemi',
    code: 'RK-SU-120',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/lavoba karavan.webp'),
    images: [
      asset('/assets/yedekParca/lavoba karavan.webp'),
      asset('/assets/yedekParca/karavan su deposu 100 lt.webp')
    ],
    summary: 'Mutfak veya servis alanı için temiz su hattı, gider planı ve tezgah yerleşimiyle değerlendirilen lavabo modülü.',
    specs: ['Evye alanı', 'Temiz su hattı', 'Gider uyumlu', 'Mutfak modülü'],
    details: [
      { label: 'Kullanım', value: 'Karavan mutfağı, büfe karavan servis alanı ve özel dönüşüm projeleri' },
      { label: 'Tesisat', value: 'Temiz su beslemesi, gider hattı ve pompa seçimi proje yerleşimine göre hazırlanır' },
      { label: 'Ergonomi', value: 'Tezgah yüksekliği, dolap erişimi ve servis akışı birlikte değerlendirilir' }
    ]
  },
  {
    id: 'sase-grubu',
    name: 'Karavan Şase Grubu',
    category: 'Şasi ve Dingil',
    code: 'RK-SAS-010',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/sase.webp'),
    images: [
      asset('/assets/yedekParca/sase.webp')
    ],
    summary: 'Karavan gövde taşıyıcısı için proje yüküne göre değerlendirilen şase ve bağlantı grubu.',
    specs: ['Taşıyıcı yapı', 'Proje bazlı', 'Gövde uyumlu', 'Bağlantı hazırlığı'],
    details: [
      { label: 'Kullanım', value: 'Yeni üretim ve özel gövde projelerinde taşıyıcı platform' },
      { label: 'Planlama', value: 'Aks yükü, gövde ölçüsü ve donanım ağırlığına göre hesaplanır' },
      { label: 'Servis', value: 'Dingil, fren ve bağlantı elemanlarıyla birlikte tekliflendirilir' }
    ]
  },
  {
    id: 'knott-dingil',
    name: 'Knott Dingil Seti',
    category: 'Şasi ve Dingil',
    code: 'RK-DNG-020',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/knott dingil/knott.jpg'),
    images: [
      asset('/assets/yedekParca/knott dingil/knott.jpg'),
      asset('/assets/yedekParca/knott dingil/knott 1.jpg'),
      asset('/assets/yedekParca/knott dingil/knott 2.jpg'),
      asset('/assets/yedekParca/knott dingil/knott 3.jpg'),
      asset('/assets/yedekParca/knott dingil/knott4.jpg')
    ],
    summary: 'Karavan taşıma kapasitesi ve yol güvenliği için seçilen profesyonel dingil seti.',
    specs: ['Dingil seti', 'Frenli seçenek', 'Taşıma kapasitesi', 'Servis uyumlu'],
    details: [
      { label: 'Kullanım', value: 'Çekme karavan şase ve yenileme projeleri' },
      { label: 'Seçim', value: 'Taşıma kapasitesi, iz genişliği ve fren ihtiyacına göre belirlenir' },
      { label: 'Kontrol', value: 'Montajda bağlantı, hizalama ve fren sistemi birlikte kontrol edilir' }
    ]
  },
  {
    id: 'alko-frenli-aks-dingil',
    name: 'AL-KO Frenli Aks Dingil Seti',
    category: 'Şasi ve Dingil',
    code: 'RK-DNG-021',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/knott dingil/0007056_al-ko-750kg-1400mm-torsiyonlu-frenli-aks-dingil-seti_415.jpeg'),
    images: [
      asset('/assets/yedekParca/knott dingil/0007056_al-ko-750kg-1400mm-torsiyonlu-frenli-aks-dingil-seti_415.jpeg'),
      asset('/assets/yedekParca/knott dingil/knott.jpg')
    ],
    summary: 'Frenli çekme karavan ve römork projelerinde yük, iz ve bağlantı ölçülerine göre değerlendirilen aks dingil seti.',
    specs: ['Frenli aks', 'Torsiyonlu yapı', '750 kg sınıfı', 'Proje uyumlu'],
    details: [
      { label: 'Kullanım', value: 'Yeni şase üretimi, yenileme ve frenli dingil ihtiyacı bulunan karavan projeleri' },
      { label: 'Seçim', value: 'Taşıma kapasitesi, iz genişliği, bağlantı merkezleri ve fren ekipmanı birlikte kontrol edilir' },
      { label: 'Güvenlik', value: 'Montaj sonrasında fren ayarı, bağlantı torkları ve yol kontrolü yapılmalıdır' }
    ]
  },
  {
    id: 'jarup-dingil',
    name: 'Jarup Dingil Grubu',
    category: 'Şasi ve Dingil',
    code: 'RK-DNG-031',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/jarup dingil/0685a8a9-4a1e-4942-936a-55b49221ed1e--414b7.jpg'),
    images: [
      asset('/assets/yedekParca/jarup dingil/0685a8a9-4a1e-4942-936a-55b49221ed1e--414b7.jpg'),
      asset('/assets/yedekParca/jarup dingil/0cbdbc47-fb78-486e-a525-1af3baa01e67-d22407.jpg'),
      asset('/assets/yedekParca/jarup dingil/12c1fa6f-cb46-4292-8c73-8c177eef15a7-e-2c91.jpg'),
      asset('/assets/yedekParca/jarup dingil/4386fcd2-4383-41b3-a791-277b3c20ddb5-84-4be.jpg'),
      asset('/assets/yedekParca/jarup dingil/65597e94-8b9a-415c-998b-e08ff8b5a840-5-9775.jpg'),
      asset('/assets/yedekParca/jarup dingil/a7669a77-e5da-498b-b69f-7d4e8d3b90fe-ef4f63.jpg')
    ],
    summary: 'Karavan ve römork projeleri için taşıma kapasitesine göre değerlendirilen dingil alternatifleri.',
    specs: ['Dingil grubu', 'Römork uyumlu', 'Proje seçimi', 'Yedek parça desteği'],
    details: [
      { label: 'Kullanım', value: 'Şase üretimi, yenileme ve servis uygulamaları' },
      { label: 'Planlama', value: 'İz ölçüsü, kapasite ve bağlantı noktaları kontrol edilir' },
      { label: 'Destek', value: 'Montaj ve parça uyumluluğu River Karavan tarafından değerlendirilebilir' }
    ]
  },
  {
    id: 'jant-lastik-seti',
    name: 'Karavan Jant Lastik Seti',
    category: 'Şasi ve Dingil',
    code: 'RK-JNT-013',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/jant lastik/romork-karavan-janti-13-inc-4-bijon-ag-6dfa1.jpg'),
    images: [
      asset('/assets/yedekParca/jant lastik/romork-karavan-janti-13-inc-4-bijon-ag-6dfa1.jpg'),
      asset('/assets/yedekParca/jant lastik/1524981.jpg'),
      asset('/assets/yedekParca/jant lastik/1524982.jpg'),
      asset('/assets/yedekParca/jant lastik/3328599.jpg')
    ],
    summary: 'Römork ve karavan dingil ölçülerine göre seçilen jant ve lastik kombinasyonları.',
    specs: ['13 inç seçenek', '4 bijon', 'Römork uyumlu', 'Yedek set opsiyonu'],
    details: [
      { label: 'Kullanım', value: 'Karavan, römork ve özel şase uygulamaları' },
      { label: 'Seçim', value: 'Bijon aralığı, yük endeksi ve lastik ölçüsü kontrol edilmelidir' },
      { label: 'Güvenlik', value: 'Yük kapasitesi proje ağırlığına göre değerlendirilir' }
    ]
  },
  {
    id: 'romork-karavan-janti',
    name: '13 İnç Römork Karavan Jantı',
    category: 'Şasi ve Dingil',
    code: 'RK-JNT-014',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/jant lastik/romork-karavan-janti-13-inc-4-bijon-ag-6dfa1.webp'),
    images: [
      asset('/assets/yedekParca/jant lastik/romork-karavan-janti-13-inc-4-bijon-ag-6dfa1.webp'),
      asset('/assets/yedekParca/jant lastik/romork-karavan-janti-13-inc-4-bijon-ag-6dfa1.jpg'),
      asset('/assets/yedekParca/jant lastik/1524981.jpg')
    ],
    summary: 'Römork ve çekme karavan uygulamalarında bijon yapısı ve yük kapasitesine göre seçilen 13 inç jant alternatifi.',
    specs: ['13 inç', '4 bijon', 'Römork uyumlu', 'Yedek jant'],
    details: [
      { label: 'Kullanım', value: 'Karavan, römork ve servis amaçlı yedek jant ihtiyaçları' },
      { label: 'Uyumluluk', value: 'Bijon aralığı, göbek ölçüsü ve lastik ölçüsü mevcut dingile göre doğrulanır' },
      { label: 'Planlama', value: 'Tekli jant, set veya yedek lastik kombinasyonu olarak tekliflendirilebilir' }
    ]
  },
  {
    id: 'stop-lamba',
    name: 'Karavan Stop Lambası',
    category: 'Aydınlatma',
    code: 'RK-AYD-011',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/stop lamba.jpg'),
    images: [
      asset('/assets/yedekParca/stop lamba.jpg'),
      asset('/assets/yedekParca/stop lamba 2 li.jpg')
    ],
    summary: 'Karavan arka aydınlatma ve sinyalizasyon ihtiyaçları için kullanılan stop lamba grubu.',
    specs: ['Arka aydınlatma', 'Sinyal uyumlu', 'Karavan montajı', 'Çiftli seçenek'],
    details: [
      { label: 'Kullanım', value: 'Arka stop, sinyal ve yol güvenliği aydınlatması' },
      { label: 'Montaj', value: 'Elektrik hattı, gövde bağlantısı ve sızdırmazlık birlikte yapılır' },
      { label: 'Kontrol', value: 'Teslim öncesi sinyal ve fren lambası fonksiyonları test edilir' }
    ]
  },
  {
    id: 'ikili-stop-lamba-seti',
    name: 'İkili Karavan Stop Lamba Seti',
    category: 'Aydınlatma',
    code: 'RK-AYD-012',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/stop lamba 2 li.jpg'),
    images: [
      asset('/assets/yedekParca/stop lamba 2 li.jpg'),
      asset('/assets/yedekParca/stop lamba.jpg')
    ],
    summary: 'Sağ ve sol arka aydınlatma ihtiyaçları için birlikte değerlendirilen stop, sinyal ve fren lamba seti.',
    specs: ['İkili set', 'Arka aydınlatma', 'Sinyal desteği', 'Servis montajı'],
    details: [
      { label: 'Kullanım', value: 'Karavan arka sinyalizasyonu, yenileme ve yeni üretim elektrik uygulamaları' },
      { label: 'Montaj', value: 'Kablo güzergahı, şase bağlantısı ve sızdırmazlık uygulaması birlikte yapılır' },
      { label: 'Kontrol', value: 'Fren, park ve sinyal fonksiyonları teslim öncesinde test edilmelidir' }
    ]
  },
  {
    id: 'palmiye-canta',
    name: 'Palmiye Ön Çanta',
    category: 'Aksesuar',
    code: 'RK-AKS-050',
    priceLabel: 'Teklif Alın',
    image: asset('/assets/yedekParca/palmiye ön çanta 2.jpg'),
    images: [
      asset('/assets/yedekParca/palmiye ön çanta 2.jpg'),
      asset('/assets/yedekParca/palmiye çanta.jpg')
    ],
    summary: 'Karavan ön bölümünde ek depolama ve ekipman taşıma ihtiyacı için kullanılan çanta grubu.',
    specs: ['Ön depolama', 'Aksesuar uyumlu', 'Pratik kullanım', 'Proje montajı'],
    details: [
      { label: 'Kullanım', value: 'Kablo, bağlantı ekipmanı ve kamp aksesuarı taşıma alanı' },
      { label: 'Montaj', value: 'Ön bölüm ölçüsü ve bağlantı noktalarına göre değerlendirilir' },
      { label: 'Avantaj', value: 'İç yaşam alanını kalabalıklaştırmadan ek depolama sağlar' }
    ]
  }
];
