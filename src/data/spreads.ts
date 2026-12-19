import type { DeckType } from "./tarot-deck";

export type SpreadIconKey =
  | "single"
  | "three"
  | "celtic"
  | "love"
  | "decision"
  | "weekly"
  | "monthly"
  | "mind"
  | "career"
  | "horseshoe"
  | "return"
  | "shah"
  | "free";

export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

export interface SpreadDefinition {
  id: string;
  deck: DeckType;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  cardCount: number;
  featured: boolean;
  icon: SpreadIconKey;
  positions: SpreadPosition[];
}

export const SPREADS: SpreadDefinition[] = [
  // ==================== TAROT SPREADS ====================
  {
    id: "tek-kart",
    deck: "tarot",
    name: "Tek Kart Açılımı",
    shortName: "Tek Kart",
    subtitle: "Anlık Odak",
    description: "Net bir soru veya günün enerjisi için doğrudan ve yalın bir içgörü.",
    cardCount: 1,
    featured: true,
    icon: "single",
    positions: [
      {
        index: 1,
        name: "Ana Mesaj",
        description: "Şu an dikkatini vermen gereken temel tema ve rehberlik.",
      },
    ],
  },
  {
    id: "uc-kart",
    deck: "tarot",
    name: "Üç Kart Açılımı",
    shortName: "Üç Kart",
    subtitle: "Geçmiş • Şimdi • Gelecek",
    description: "Bir durumun nereden geldiğini, şu anki dinamiklerini ve olası yönünü gösterir.",
    cardCount: 3,
    featured: true,
    icon: "three",
    positions: [
      {
        index: 1,
        name: "Geçmiş",
        description: "Bugünkü durumu şekillendiren kökler ve önceki etkiler.",
      },
      {
        index: 2,
        name: "Şimdi",
        description: "İçinde bulunduğun anın enerjisi ve temel gerçeği.",
      },
      {
        index: 3,
        name: "Gelecek",
        description: "Mevcut yönelim sürerse belirecek olası gelişme.",
      },
    ],
  },
  {
    id: "kelt-haci",
    deck: "tarot",
    name: "Kelt Haçı Açılımı",
    shortName: "Kelt Haçı",
    subtitle: "10 Kartlık Derin Analiz",
    description: "Karmaşık meseleleri içsel, dışsal, bilinçdışı ve sonuç katmanlarıyla inceler.",
    cardCount: 10,
    featured: true,
    icon: "celtic",
    positions: [
      { index: 1, name: "Mevcut Durum", description: "Konunun kalbi ve şu anki ana enerji." },
      { index: 2, name: "Kesişen Etki", description: "Seni zorlayan ya da destekleyen çapraz etken." },
      { index: 3, name: "Bilinçdışı Temel", description: "Yüzeyin altındaki derin motivasyon ve kökler." },
      { index: 4, name: "Yakın Geçmiş", description: "Geride kalmakta olan son etkiler." },
      { index: 5, name: "Bilinçli Hedef", description: "Ulaşmak istediğin en yüksek olasılık veya niyet." },
      { index: 6, name: "Yakın Gelecek", description: "Önümüzdeki dönemde belirecek yeni sayfa." },
      { index: 7, name: "Senin Tutumun", description: "Kendini bu süreçte nasıl konumlandırdığın." },
      { index: 8, name: "Dış Çevre", description: "Çevrendeki insanların ve koşulların etkisi." },
      { index: 9, name: "Umutlar ve Korkular", description: "İçten içe beklediğin veya çekindiğin nokta." },
      { index: 10, name: "Olası Sonuç", description: "Tüm bu dinamiklerin birleştiği nihai sentez." },
    ],
  },
  {
    id: "ask-iliski",
    deck: "tarot",
    name: "Aşk & İlişki Açılımı",
    shortName: "Aşk & İlişki",
    subtitle: "5 Kartlık Bağ Analizi",
    description: "İki kişi arasındaki duygusal dinamikleri, beklentileri ve ortak potansiyeli aydınlatır.",
    cardCount: 5,
    featured: true,
    icon: "love",
    positions: [
      { index: 1, name: "Senin Duyguların", description: "Bu ilişkideki içsel duruşun ve ihtiyacın." },
      { index: 2, name: "Karşı Tarafın Enerjisi", description: "Diğer kişinin yaklaşımı ve hisleri." },
      { index: 3, name: "Ortak Bağ", description: "Aranızdaki temel çekim ve bağlantı noktası." },
      { index: 4, name: "Zorluk / Kör Nokta", description: "İletişimde veya dengede dikkat isteyen alan." },
      { index: 5, name: "İlişkinin Potansiyeli", description: "Birlikte gelişebilecek en sağlıklı yön." },
    ],
  },
  {
    id: "karar-iki-secenek",
    deck: "tarot",
    name: "Karar / İki Seçenek Açılımı",
    shortName: "Karar & İki Seçenek",
    subtitle: "5 Kartlık Yol Ayrımı",
    description: "İki farklı seçenek arasında kaldığında her iki yolun sonuçlarını kıyaslar.",
    cardCount: 5,
    featured: false,
    icon: "decision",
    positions: [
      { index: 1, name: "Karar Noktası", description: "Şu anki içsel ikilem ve odak noktası." },
      { index: 2, name: "1. Seçeneğin Süreci", description: "İlk yolu seçtiğinde seni bekleyen deneyim." },
      { index: 3, name: "1. Seçeneğin Sonucu", description: "İlk yolun orta vadeli getirisi." },
      { index: 4, name: "2. Seçeneğin Süreci", description: "İkinci yolu seçtiğinde seni bekleyen deneyim." },
      { index: 5, name: "2. Seçeneğin Sonucu", description: "İkinci yolun orta vadeli getirisi." },
    ],
  },
  {
    id: "haftalik",
    deck: "tarot",
    name: "Haftalık Rehberlik",
    shortName: "Haftalık",
    subtitle: "7 Günlük Akış",
    description: "Pazartesi'den Pazar'a haftanın her günü için öne çıkan tema.",
    cardCount: 7,
    featured: false,
    icon: "weekly",
    positions: [
      { index: 1, name: "Pazartesi", description: "Haftaya başlangıç enerjisi." },
      { index: 2, name: "Salı", description: "Aksiyon ve odak noktası." },
      { index: 3, name: "Çarşamba", description: "Hafta ortası dengesi ve iletişim." },
      { index: 4, name: "Perşembe", description: "Gelişim ve fırsat alanı." },
      { index: 5, name: "Cuma", description: "İlişkiler ve yaratıcı ifade." },
      { index: 6, name: "Cumartesi", description: "Dinlenme ve keyif." },
      { index: 7, name: "Pazar", description: "İçsel değerlendirme ve hazırlık." },
    ],
  },
  {
    id: "aylik",
    deck: "tarot",
    name: "Aylık Döngü Açılımı",
    shortName: "Aylık",
    subtitle: "5 Kartlık Ay Haritası",
    description: "Önümüzdeki ayın ana temasını, fırsatlarını ve dikkat edilmesi gereken alanları özetler.",
    cardCount: 5,
    featured: false,
    icon: "monthly",
    positions: [
      { index: 1, name: "Ayın Ana Teması", description: "Bu ayı tanımlayan genel atmosfer." },
      { index: 2, name: "Fırsatlar", description: "Değerlendirebileceğin destekleyici alanlar." },
      { index: 3, name: "Dikkat Alanı", description: "Sınırlarını veya sabrını koruman gereken konu." },
      { index: 4, name: "İçsel Ders", description: "Bu ay sana farkındalık kazandıracak deneyim." },
      { index: 5, name: "Ay Sonu Hediyesi", description: "Döngü kapanırken elinde kalacak kazanım." },
    ],
  },
  {
    id: "zihin-beden-ruh",
    deck: "tarot",
    name: "Zihin – Beden – Ruh",
    shortName: "Zihin • Beden • Ruh",
    subtitle: "3 Kartlık İçsel Denge",
    description: "Düşünsel, fiziksel ve duygusal/ruhsal dengenizi kontrol eder.",
    cardCount: 3,
    featured: false,
    icon: "mind",
    positions: [
      { index: 1, name: "Zihin", description: "Düşünce kalıpların ve zihinsel yüklerin." },
      { index: 2, name: "Beden", description: "Fiziksel enerjin, pratik gerçekliğin ve sağlığın." },
      { index: 3, name: "Ruh", description: "İçsel huzurun, sezgin ve duygusal tatminin." },
    ],
  },
  {
    id: "kariyer-yol",
    deck: "tarot",
    name: "Kariyer & Yön Açılımı",
    shortName: "Kariyer & Yön",
    subtitle: "4 Kartlık İş ve Üretim",
    description: "İş hayatı, projeler ve maddi yönelimler için net stratejik bakış.",
    cardCount: 4,
    featured: false,
    icon: "career",
    positions: [
      { index: 1, name: "Mevcut Konum", description: "İş veya üretim hayatındaki şimdiki durumun." },
      { index: 2, name: "Güçlü Yanın", description: "Şu an elindeki en değerli beceri veya avantaj." },
      { index: 3, name: "Engel", description: "İlerlemeni yavaşlatan dışsal veya içsel etken." },
      { index: 4, name: "Sonraki Adım", description: "Atabileceğin en somut ve yapıcı hamle." },
    ],
  },
  {
    id: "at-nali",
    deck: "tarot",
    name: "At Nalı Açılımı",
    shortName: "At Nalı",
    subtitle: "7 Kartlık Kapsamlı Bakış",
    description: "Sorunun geçmişinden çevresel etkilere ve somut tavsiyeye uzanan klasik 7 kartlı açılım.",
    cardCount: 7,
    featured: false,
    icon: "horseshoe",
    positions: [
      { index: 1, name: "Geçmiş", description: "Konuyu başlatan geçmiş etkenler." },
      { index: 2, name: "Şimdi", description: "İçinde bulunduğun durum." },
      { index: 3, name: "Gizli Etkenler", description: "Henüz fark etmediğin arka plan dinamikleri." },
      { index: 4, name: "Engeller", description: "Aşılması gereken zorluklar." },
      { index: 5, name: "Çevre", description: "İnsanların ve dış koşulların rolü." },
      { index: 6, name: "Tavsiye", description: "En sağlıklı yaklaşım biçimi." },
      { index: 7, name: "Sonuç", description: "Mevcut akışın olası sonucu." },
    ],
  },
  {
    id: "serbest",
    deck: "tarot",
    name: "Serbest Masa Açılımı",
    shortName: "Serbest Açılım",
    subtitle: "Fotoğraftan Dinamik Dizilim",
    description: "Fiziksel masaya dizdiğin kart sayısına göre otomatik uyarlanan özel dizilim.",
    cardCount: 0,
    featured: false,
    icon: "free",
    positions: [],
  },

  // ==================== KATİNA SPREADS ====================
  {
    id: "katina-tek-kart",
    deck: "katina",
    name: "Katina Tek Kart",
    shortName: "Tek Kart",
    subtitle: "Günün İlişki Mesajı",
    description: "Aşk ve ilişki enerjin için tek kartta yalın ve doğrudan Katina mesajı.",
    cardCount: 1,
    featured: true,
    icon: "single",
    positions: [
      {
        index: 1,
        name: "Günün İlişki Mesajı",
        description: "Bugün kalbindeki meseleyle ilgili öne çıkan ana işaret.",
      },
    ],
  },
  {
    id: "katina-uc-kart",
    deck: "katina",
    name: "Katina 3 Kart Açılımı",
    shortName: "3 Kart",
    subtitle: "Geçmiş • Şimdi • Gelecek",
    description: "İlişkinin köklerini, mevcut duygusal havasını ve yakın gidişatını özetler.",
    cardCount: 3,
    featured: true,
    icon: "three",
    positions: [
      {
        index: 1,
        name: "Geçmiş",
        description: "İlişkiyi bugüne getiren geçmiş duygusal izler ve olaylar.",
      },
      {
        index: 2,
        name: "Şimdi",
        description: "Şu an aranızda dönen enerji ve temel durum.",
      },
      {
        index: 3,
        name: "Gelecek",
        description: "Mevcut niyetler sürerse belirecek yakın gelişme.",
      },
    ],
  },
  {
    id: "katina-ask",
    deck: "katina",
    name: "Katina Aşk Açılımı",
    shortName: "Aşk Açılımı",
    subtitle: "5 Kartlık Duygu Haritası",
    description: "Aklındaki kişinin duygularını, niyetini, aradaki engeli, gizli kalanı ve gidişatı inceler.",
    cardCount: 5,
    featured: true,
    icon: "love",
    positions: [
      { index: 1, name: "Onun Duyguları", description: "Karşı tarafın sana karşı hissettiği temel duygu." },
      { index: 2, name: "Niyeti", description: "Sana ve ilişkiye dair gerçek yaklaşımı veya planı." },
      { index: 3, name: "Engel", description: "Aranızda duran sorun, korku veya mesafe sebebi." },
      { index: 4, name: "Gizli Kalan", description: "Söylenmeyen, perde arkasında kalan duygu veya etken." },
      { index: 5, name: "Gidişat", description: "Bu bağın önümüzdeki dönemde izleyeceği olası yön." },
    ],
  },
  {
    id: "katina-donus",
    deck: "katina",
    name: "İlişki & Eski Sevgili / Dönüş",
    shortName: "Eski Sevgili / Dönüş",
    subtitle: "7 Kartlık Derin İnceleme",
    description: "Uzaklaşma sebebini, karşı tarafın güncel hislerini, dönüş engelini ve iletişim ihtimalini açığa çıkarır.",
    cardCount: 7,
    featured: true,
    icon: "return",
    positions: [
      { index: 1, name: "Geçmişteki Bağ", description: "Sizi bir araya getiren ve ayakta tutan temel bağ." },
      { index: 2, name: "Ayrılık / Mesafe Sebebi", description: "Araya mesafe sokan asıl kırılma noktası." },
      { index: 3, name: "Onun Şu Anki Hisleri", description: "Şu an sana dair içinde taşıdığı duygusal hal." },
      { index: 4, name: "Aklından Geçenler", description: "Seninle ve geçmişle ilgili düşünceleri." },
      { index: 5, name: "Dönüşün Önündeki Engel", description: "Adım atmasını zorlaştıran içsel veya dışsal engel." },
      { index: 6, name: "Yakın Adım / İletişim", description: "Yakın dönemde beklenen haber veya yaklaşım." },
      { index: 7, name: "Olası Seyir", description: "Bu bağın nasıl bir dengeye oturabileceği." },
    ],
  },
  {
    id: "katina-buyuk-sah",
    deck: "katina",
    name: "Büyük Katina / Şah Açılımı",
    shortName: "Büyük Katina / Şah",
    subtitle: "9 Kartlık İlişki Röntgeni",
    description: "3×3 şah düzeninde ilişkinin kalbini, her iki tarafın enerjisini, gizli etkenleri ve nihai gidişatı inceler.",
    cardCount: 9,
    featured: false,
    icon: "shah",
    positions: [
      { index: 1, name: "İlişkinin Kalbi", description: "Şu an ilişkinin merkezinde atan ana tema." },
      { index: 2, name: "Senin Enerjin", description: "Senin bu bağdaki duruşun, beklentin ve ihtiyacın." },
      { index: 3, name: "Onun Enerjisi", description: "Karşı tarafın ruh hali ve yaklaşım biçimi." },
      { index: 4, name: "Ortak Çekim & Tutku", description: "İkinizi birbirine bağlayan çekim ve uyum." },
      { index: 5, name: "Gizli Etken / 3. Faktör", description: "Gözden kaçan dış etki, çevre veya saklı durum." },
      { index: 6, name: "Geçmişin Gölgesi", description: "Hâlâ etkisini sürdüren geçmiş deneyim." },
      { index: 7, name: "Yakın Gelecek", description: "Kısa vadede belirecek gelişme ve haberler." },
      { index: 8, name: "Rehber Tavsiye", description: "Bu süreçte senin için en sağlıklı tutum." },
      { index: 9, name: "Nihai Gidişat", description: "Tüm kartların birleştiği olası sonuç tablosu." },
    ],
  },
  {
    id: "katina-serbest",
    deck: "katina",
    name: "Serbest Katina Açılımı",
    shortName: "Serbest Katina",
    subtitle: "Fotoğraftan Dinamik Dizilim",
    description: "Masaya dizilen fiziksel Katina kartlarının sayısına göre uyarlanan serbest dizilim.",
    cardCount: 0,
    featured: false,
    icon: "free",
    positions: [],
  },
];

export const FEATURED_SPREADS = SPREADS.filter((s) => s.deck === "tarot" && s.featured);
export const OTHER_SPREADS = SPREADS.filter(
  (s) => s.deck === "tarot" && !s.featured && s.id !== "serbest"
);
export const KATINA_SPREADS = SPREADS.filter(
  (s) => s.deck === "katina" && s.id !== "katina-serbest"
);

export function getSpreadsForDeck(deck: DeckType): SpreadDefinition[] {
  return SPREADS.filter((s) => s.deck === deck);
}

export function getSpreadById(id: string): SpreadDefinition {
  return SPREADS.find((s) => s.id === id) ?? SPREADS[0];
}

export function getPositionLabel(spread: SpreadDefinition, indexZeroBased: number): SpreadPosition {
  const existing = spread.positions[indexZeroBased];
  if (existing) return existing;
  return {
    index: indexZeroBased + 1,
    name: `${indexZeroBased + 1}. Kart`,
    description: `Masadaki ${indexZeroBased + 1}. sıradaki kartın taşıdığı mesaj.`,
  };
}
