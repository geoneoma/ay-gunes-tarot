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
  | "free";

export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

export interface SpreadDefinition {
  id: string;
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
  {
    id: "tek-kart",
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
    name: "Serbest Masa Açılımı",
    shortName: "Serbest Açılım",
    subtitle: "Fotoğraftan Dinamik Dizilim",
    description: "Fiziksel masaya dizdiğin kart sayısına göre otomatik uyarlanan özel dizilim.",
    cardCount: 0,
    featured: false,
    icon: "free",
    positions: [],
  },
];

export const FEATURED_SPREADS = SPREADS.filter((s) => s.featured);
export const OTHER_SPREADS = SPREADS.filter((s) => !s.featured && s.id !== "serbest");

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
