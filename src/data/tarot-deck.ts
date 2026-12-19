export type DeckType = "tarot" | "katina";
export type ArcanaType = "major" | "minor";
export type SuitType = "major" | "wands" | "cups" | "swords" | "pentacles";

export interface TarotCard {
  id: string;
  deck?: DeckType;
  categoryLabel?: string;
  aliases?: string[];
  nameTr: string;
  nameEn: string;
  numeral: string;
  number: number;
  arcana: ArcanaType;
  suit: SuitType;
  image: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  dailyMessageUpright: string;
  dailyMessageReversed: string;
}

export const TAROT_DECK: TarotCard[] = [
  // ==================== MAJOR ARCANA (0 - XXI) ====================
  {
    id: "major-00",
    nameTr: "Deli",
    nameEn: "The Fool",
    numeral: "0",
    number: 0,
    arcana: "major",
    suit: "major",
    image: "/cards/major-00.webp",
    keywordsUpright: ["Yeni başlangıç", "Özgürlük", "Spontanelik", "Güven"],
    keywordsReversed: ["Tedbirsizlik", "Tereddüt", "Gereksiz risk", "Korku"],
    dailyMessageUpright:
      "Her detayı önceden bilmek zorunda değilsin. Bugün merakla ve açık bir zihinle ilk adımı atmak için güvenli bir alan açılıyor.",
    dailyMessageReversed:
      "Adım atmadan önce ayaklarının bastığı zemini bir kez daha kontrol et; aceleci kararlar yerine bilinçli bir cesareti seç.",
  },
  {
    id: "major-01",
    nameTr: "Büyücü",
    nameEn: "The Magician",
    numeral: "I",
    number: 1,
    arcana: "major",
    suit: "major",
    image: "/cards/major-01.webp",
    keywordsUpright: ["Odaklanma", "Yaratım gücü", "Beceri", "İnisiyatif"],
    keywordsReversed: ["Dağınıklık", "Özgüven eksikliği", "Yanılsama", "Erteleme"],
    dailyMessageUpright:
      "İhtiyacın olan bilgi, kaynak ve yetenek zaten elinin altında. Bugün fikrini somut bir eyleme dönüştürme günü.",
    dailyMessageReversed:
      "Enerjini aynı anda çok fazla yere bölüyor olabilirsin. Tek bir önceliğe odaklanıp kendine duyduğun şüpheyi sustur.",
  },
  {
    id: "major-02",
    nameTr: "Azize",
    nameEn: "The High Priestess",
    numeral: "II",
    number: 2,
    arcana: "major",
    suit: "major",
    image: "/cards/major-02.webp",
    keywordsUpright: ["Sezgi", "İçsel bilgelik", "Sükunet", "Derin farkındalık"],
    keywordsReversed: ["İç sesi bastırma", "Yüzeysellik", "Sabırsızlık", "Kopukluk"],
    dailyMessageUpright:
      "Dışarıdaki gürültü biraz kısıldığında cevabın zaten içinde olduğunu fark edeceksin. Bugün acele etmeden gözlemle.",
    dailyMessageReversed:
      "Mantığınla sezgilerin arasında bir kopukluk olabilir. Başkalarının onayını aramadan önce kendi hislerine kulak ver.",
  },
  {
    id: "major-03",
    nameTr: "İmparatoriçe",
    nameEn: "The Empress",
    numeral: "III",
    number: 3,
    arcana: "major",
    suit: "major",
    image: "/cards/major-03.webp",
    keywordsUpright: ["Bereket", "Yaratıcılık", "Şefkat", "Öz-bakım"],
    keywordsReversed: ["Tükenmişlik", "İhmal", "Yaratıcı tıkanıklık", "Aşırı kontrol"],
    dailyMessageUpright:
      "Ürettiklerine ve kendine özen gösterdiğinde her şey doğal akışıyla büyür. Bugün bedenine, keyfine ve yaratıcılığına alan tanı.",
    dailyMessageReversed:
      "Herkese yetişmeye çalışırken kendi pilini tüketmiş olabilirsin. Bugün kendine şefkat göstermeyi erteleme.",
  },
  {
    id: "major-04",
    nameTr: "İmparator",
    nameEn: "The Emperor",
    numeral: "IV",
    number: 4,
    arcana: "major",
    suit: "major",
    image: "/cards/major-04.webp",
    keywordsUpright: ["Yapı", "Sınırlar", "Liderlik", "Kararlılık"],
    keywordsReversed: ["Katılık", "Kontrol takıntısı", "Otorite çatışması", "Düzensizlik"],
    dailyMessageUpright:
      "Net sınırlar ve düzenli bir plan bugün seni özgürleştirir. Dağınık konuları toparlayıp sorumluluk almaktan çekinme.",
    dailyMessageReversed:
      "Her şeyi katı kurallarla kontrol etmeye çalışmak gerginlik yaratabilir. Kararlılığını korurken esnek kalmayı dene.",
  },
  {
    id: "major-05",
    nameTr: "Aziz",
    nameEn: "The Hierophant",
    numeral: "V",
    number: 5,
    arcana: "major",
    suit: "major",
    image: "/cards/major-05.webp",
    keywordsUpright: ["Değerler", "Öğrenme", "Rehberlik", "Gelenek"],
    keywordsReversed: ["Kalıpları sorgulama", "Kendi yolunu çizme", "Özgür düşünce", "Uyumsuzluk"],
    dailyMessageUpright:
      "Kendi etik değerlerinle uyumlu kalmak sana sağlam bir zemin verir. Bugün deneyimli birinden öğrenmeye veya bildiğini paylaşmaya açıksın.",
    dailyMessageReversed:
      "Artık sana hizmet etmeyen eski bir kuralı veya beklentiyi geride bırakma zamanı. Kendi özgün yöntemine güven.",
  },
  {
    id: "major-06",
    nameTr: "Aşıklar",
    nameEn: "The Lovers",
    numeral: "VI",
    number: 6,
    arcana: "major",
    suit: "major",
    image: "/cards/major-06.webp",
    keywordsUpright: ["Uyum", "Bilinçli seçim", "Bağ kurma", "Değer bütünlüğü"],
    keywordsReversed: ["Kararsızlık", "Uyumsuzluk", "İçsel çatışma", "Kaçınma"],
    dailyMessageUpright:
      "Kalbinle değerlerinin aynı yöne baktığı net bir seçim günü. Samimi bir diyalog veya içten bir yakınlık bağları güçlendirebilir.",
    dailyMessageReversed:
      "İki seçenek veya iki duygu arasında sıkışmış hissedebilirsin. Başkalarını memnun etmek için değil, kendinle uyumlu olanı seç.",
  },
  {
    id: "major-07",
    nameTr: "Savaş Arabası",
    nameEn: "The Chariot",
    numeral: "VII",
    number: 7,
    arcana: "major",
    suit: "major",
    image: "/cards/major-07.webp",
    keywordsUpright: ["İrade", "İlerleme", "Odak", "Öz-disiplin"],
    keywordsReversed: ["Yön kaybı", "Zorlama", "Sabırsızlık", "Kontrol kaybı"],
    dailyMessageUpright:
      "Karşıt duyguları aynı hedef doğrultusunda hizaladığında hızla ilerlersin. Bugün direksiyon sende; kararlılıkla yoluna devam et.",
    dailyMessageReversed:
      "Gaza basmadan önce gerçekten gitmek istediğin yönün burası olduğundan emin ol. Kısa bir mola rotanı netleştirecek.",
  },
  {
    id: "major-08",
    nameTr: "Güç",
    nameEn: "Strength",
    numeral: "VIII",
    number: 8,
    arcana: "major",
    suit: "major",
    image: "/cards/major-08.webp",
    keywordsUpright: ["Sakin cesaret", "Şefkatli güç", "Dayanıklılık", "Öz-hakimiyet"],
    keywordsReversed: ["İçsel yorgunluk", "Öfke patlaması", "Kendine güvensizlik", "Bastırma"],
    dailyMessageUpright:
      "Gerçek güç sertlikte değil, fırtınanın ortasında bile sakin ve şefkatli kalabilmektedir. Bugün zorlukları nezaketle dönüştürebilirsin.",
    dailyMessageReversed:
      "Kendine karşı fazla sert davranıyor olabilirsin. Gücünü zorlayarak değil, dinlenip sınırlarını nazikçe koruyarak topla.",
  },
  {
    id: "major-09",
    nameTr: "Ermiş",
    nameEn: "The Hermit",
    numeral: "IX",
    number: 9,
    arcana: "major",
    suit: "major",
    image: "/cards/major-09.webp",
    keywordsUpright: ["İçe dönüş", "Sorgulama", "Bireysel alan", "Netlik"],
    keywordsReversed: ["Yalnızlaşma", "İzolasyon", "Kendiyle yüzleşmekten kaçınma"],
    dailyMessageUpright:
      "Kalabalıktan kısa bir süreliğine uzaklaşıp kendi zihnini dinlemek sana aradığın netliği verecek. Bugün sadeleşmek iyi gelir.",
    dailyMessageReversed:
      "İçe kapanmakla yalnızlaşmak arasındaki ince çizgiye dikkat et. Güvendiğin biriyle düşüncelerini paylaşmak yükünü hafifletebilir.",
  },
  {
    id: "major-10",
    nameTr: "Kader Çarkı",
    nameEn: "Wheel of Fortune",
    numeral: "X",
    number: 10,
    arcana: "major",
    suit: "major",
    image: "/cards/major-10.webp",
    keywordsUpright: ["Dönüm noktası", "Değişim", "Zamanlama", "Yeni döngü"],
    keywordsReversed: ["Direnç", "Beklenmedik aksaklık", "Tekrar eden döngü"],
    dailyMessageUpright:
      "Hayatın doğal döngüsü yeni bir yöne dönüyor. Değişime direnmek yerine karşına çıkan beklenmedik fırsatlara uyum sağla.",
    dailyMessageReversed:
      "Aynı kalıbın tekrar ettiğini hissediyorsan farklı bir tepki vermeyi dene. Kontrol edemediğin şeyleri bırakmak akışı açar.",
  },
  {
    id: "major-11",
    nameTr: "Adalet",
    nameEn: "Justice",
    numeral: "XI",
    number: 11,
    arcana: "major",
    suit: "major",
    image: "/cards/major-11.webp",
    keywordsUpright: ["Denge", "Dürüstlük", "Sorumluluk", "Objektiflik"],
    keywordsReversed: ["Adaletsizlik hissi", "Önyargı", "Sorumluluktan kaçma"],
    dailyMessageUpright:
      "Bugün kendine ve başkalarına karşı tamamen şeffaf olmak dengeyi kurar. Olaylara duygusal tepkiler yerine gerçekçi bir gözle bak.",
    dailyMessageReversed:
      "Bir durumu değerlendirirken kendi payını ya da karşı tarafın koşullarını gözden kaçırıyor olabilirsin. Dengeyi yeniden tart.",
  },
  {
    id: "major-12",
    nameTr: "Asılan Adam",
    nameEn: "The Hanged Man",
    numeral: "XII",
    number: 12,
    arcana: "major",
    suit: "major",
    image: "/cards/major-12.webp",
    keywordsUpright: ["Yeni bakış açısı", "Bilinçli duraklama", "Teslimiyet", "Farkındalık"],
    keywordsReversed: ["Gereksiz bekleyiş", "Sabırsızlık", "Boşa direnç"],
    dailyMessageUpright:
      "İşler ilerlemiyormuş gibi görünse de şu an durup olaya bambaşka bir açıdan bakma zamanı. Zorlamayı bıraktığında çözüm belirir.",
    dailyMessageReversed:
      "Sadece alışkanlıktan dolayı aynı yerde beklemeyi sürdürüyor olabilirsin. Artık harekete geçmenin veya kararı netleştirmenin vakti geldi.",
  },
  {
    id: "major-13",
    nameTr: "Ölüm",
    nameEn: "Death",
    numeral: "XIII",
    number: 13,
    arcana: "major",
    suit: "major",
    image: "/cards/major-13.webp",
    keywordsUpright: ["Dönüşüm", "Kapanış", "Yenilenme", "Eskiyi bırakma"],
    keywordsReversed: ["Değişim korkusu", "Geçmişe tutunma", "Yarım kalmışlık"],
    dailyMessageUpright:
      "Ömrünü tamamlamış bir alışkanlık, düşünce veya dönem doğal bir kapanışa ulaşıyor. Yer açtıkça hayatına taze bir nefes girecek.",
    dailyMessageReversed:
      "Gitmesi gereken bir şeye tutunmak seni yoruyor olabilir. Vedalaşmak bir kayıp değil, yeni bir başlangıcın kapısıdır.",
  },
  {
    id: "major-14",
    nameTr: "Denge",
    nameEn: "Temperance",
    numeral: "XIV",
    number: 14,
    arcana: "major",
    suit: "major",
    image: "/cards/major-14.webp",
    keywordsUpright: ["Ölçülülük", "Uyum", "Sabır", "İçsel iyileşme"],
    keywordsReversed: ["Aşırılık", "Sabırsızlık", "Dengesizlik", "Gerginlik"],
    dailyMessageUpright:
      "Uçlarda gezinmek yerine orta yolu ve sakin ritmi bulma günü. Farklı parçaları sabırla birleştirdiğinde huzurlu bir akış yakalarsın.",
    dailyMessageReversed:
      "Tempoyu biraz düşürmeye ihtiyacın var. Aşırı yüklenmek yerine günün hızını kendi nefesine göre ayarla.",
  },
  {
    id: "major-15",
    nameTr: "Şeytan",
    nameEn: "The Devil",
    numeral: "XV",
    number: 15,
    arcana: "major",
    suit: "major",
    image: "/cards/major-15.webp",
    keywordsUpright: ["Farkındalık", "Bağımlılık kalıpları", "Arzu", "Gölge yanlar"],
    keywordsReversed: ["Özgürleşme", "Zincirleri kırma", "Netleşme", "Uyanış"],
    dailyMessageUpright:
      "Seni sınırlayan bir alışkanlık ya da onay arayışıyla dürüstçe yüzleşme zamanı. Zincirin anahtarının aslında kendi elinde olduğunu gör.",
    dailyMessageReversed:
      "Seni yoran bir kalıptan veya toksik bir döngüden sıyrılmak üzeresin. Bugün özgürleşen küçük bir adım büyük fark yaratır.",
  },
  {
    id: "major-16",
    nameTr: "Kule",
    nameEn: "The Tower",
    numeral: "XVI",
    number: 16,
    arcana: "major",
    suit: "major",
    image: "/cards/major-16.webp",
    keywordsUpright: ["Ani aydınlanma", "Gerçeğin ortaya çıkışı", "Temel değişim"],
    keywordsReversed: ["Değişimi erteleme", "Yumuşak sarsıntı", "İçsel uyanış"],
    dailyMessageUpright:
      "Sağlam olmayan varsayımlar yıkıldığında geriye sadece gerçek kalır. Bugün şaşırtıcı bir farkındalık seni daha dürüst bir zemine taşıyabilir.",
    dailyMessageReversed:
      "Kaçınılmaz bir değişimi geciktirmeye çalışmak baskıyı artırabilir. Küçük düzeltmeleri şimdi yaparak büyük sarsıntıları önleyebilirsin.",
  },
  {
    id: "major-17",
    nameTr: "Yıldız",
    nameEn: "The Star",
    numeral: "XVII",
    number: 17,
    arcana: "major",
    suit: "major",
    image: "/cards/major-17.webp",
    keywordsUpright: ["Umut", "İyileşme", "İlham", "İçsel huzur"],
    keywordsReversed: ["Umutsuzluk", "İlham kaybı", "Kendine inancın azalması"],
    dailyMessageUpright:
      "Zorlu bir sürecin ardından gökyüzü yeniden açılıyor. Bugün kalbini yormadan iyileşmeye, umut etmeye ve kendi ışığına güvenmeye izin ver.",
    dailyMessageReversed:
      "Yorgunluk yüzünden büyük resmi gözden kaçırıyor olabilirsin. Bugün küçük bir umut kırıntısını bile beslemek sana iyi gelecek.",
  },
  {
    id: "major-18",
    nameTr: "Ay",
    nameEn: "The Moon",
    numeral: "XVIII",
    number: 18,
    arcana: "major",
    suit: "major",
    image: "/cards/major-18.webp",
    keywordsUpright: ["Bilinçaltı", "Rüyalar", "Belirsizlik", "Sezgisel derinlik"],
    keywordsReversed: ["Sis dağılıyor", "Gerçeğin netleşmesi", "Kaygının azalması"],
    dailyMessageUpright:
      "Her şeyin net görünmediği sisli bir anda varsayımlara kapılma. Korkularınla gerçekleri birbirinden ayırıp adım adım ilerle.",
    dailyMessageReversed:
      "Kafanı karıştıran belirsizlik yavaş yavaş dağılıyor. Gizli kalan bir detay aydınlanarak içini rahatlatabilir.",
  },
  {
    id: "major-19",
    nameTr: "Güneş",
    nameEn: "The Sun",
    numeral: "XIX",
    number: 19,
    arcana: "major",
    suit: "major",
    image: "/cards/major-19.webp",
    keywordsUpright: ["Canlılık", "Neşe", "Netlik", "Başarı"],
    keywordsReversed: ["Geçici bulutlanma", "Abartılı beklenti", "Yorgunluk"],
    dailyMessageUpright:
      "Canlılık, başarı ve neşe. Bugün parlamaktan ve emeğinin karşılığını kutlamaktan çekinme; her şey netleşiyor.",
    dailyMessageReversed:
      "Güneş bulutların ardında olsa da hâlâ orada. Kendini başkalarıyla kıyaslamadan bugünkü küçük başarılarını gör.",
  },
  {
    id: "major-20",
    nameTr: "Mahkeme",
    nameEn: "Judgement",
    numeral: "XX",
    number: 20,
    arcana: "major",
    suit: "major",
    image: "/cards/major-20.webp",
    keywordsUpright: ["İçsel çağrı", "Yeniden doğuş", "Affetme", "Uyanış"],
    keywordsReversed: ["Öz-eleştiri", "Pişmanlığa takılma", "Çağrıyı görmezden gelme"],
    dailyMessageUpright:
      "Geçmiş deneyimlerden çıkardığın derslerle kendini yargılamayı bırakıp yeni bir seviyeye geçme zamanı. İçindeki çağrıya yanıt ver.",
    dailyMessageReversed:
      "Kendini geçmişteki hataların için cezalandırmayı bırak. Öz-şefkat, ilerlemenin en güçlü anahtarıdır.",
  },
  {
    id: "major-21",
    nameTr: "Dünya",
    nameEn: "The World",
    numeral: "XXI",
    number: 21,
    arcana: "major",
    suit: "major",
    image: "/cards/major-21.webp",
    keywordsUpright: ["Tamamlanma", "Bütünlük", "Başarı", "Yeni ufuklar"],
    keywordsReversed: ["Eksik kapanış", "Son adımı erteleme", "Tamamlanmamışlık"],
    dailyMessageUpright:
      "Önemli bir döngü anlamlı bir bütünlüğe ulaşıyor. Buraya kadar geldiğin yolu takdir et ve yeni ufkuna gururla bak.",
    dailyMessageReversed:
      "Bitirmeye çok yaklaştığın bir işi yarım bırakma. Son küçük adımı tamamladığında derin bir rahatlama hissedeceksin.",
  },

  // ==================== MINOR ARCANA: WANDS (ASALAR) ====================
  {
    id: "wands-01",
    nameTr: "Asa Ası",
    nameEn: "Ace of Wands",
    numeral: "I",
    number: 1,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-01.webp",
    keywordsUpright: ["İlham kıvılcımı", "Tutku", "Yeni girişim", "Cesaret"],
    keywordsReversed: ["Motivasyon düşüklüğü", "Geciken başlangıç", "Tereddüt"],
    dailyMessageUpright:
      "İçinde taze bir heyecan ve yaratıcı enerji uyanıyor. Bu kıvılcımı küçümsemeden bugün somut bir başlangıç yap.",
    dailyMessageReversed:
      "İlhamın biraz uyukluyor olabilir; kendine baskı yapmak yerine merakını uyandıracak küçük bir adım ara.",
  },
  {
    id: "wands-02",
    nameTr: "Asa İkilisi",
    nameEn: "Two of Wands",
    numeral: "II",
    number: 2,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-02.webp",
    keywordsUpright: ["Planlama", "Vizyon", "Ufuk genişletme", "Karar"],
    keywordsReversed: ["Bilinmezlik korkusu", "Plansızlık", "Güvenli alanda kalma"],
    dailyMessageUpright:
      "Büyük resmi görüyorsun. Konfor alanının dışına çıkacak o sonraki adımı planlamak için harika bir gün.",
    dailyMessageReversed:
      "Seçenekleri kafanda fazla büyütüp hareketsiz kalma; küçük ve güvenli bir deneme bile yolunu açacaktır.",
  },
  {
    id: "wands-03",
    nameTr: "Asa Üçlüsü",
    nameEn: "Three of Wands",
    numeral: "III",
    number: 3,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-03.webp",
    keywordsUpright: ["Genişleme", "Öngörü", "İlk meyveler", "İş birliği"],
    keywordsReversed: ["Gecikmeler", "Dar bakış açısı", "Beklentilerin revizyonu"],
    dailyMessageUpright:
      "Daha önce ektiğin tohumlar yavaş yavaş ufukta görünmeye başlıyor. Stratejik sabrını koru ve ufkunu açık tut.",
    dailyMessageReversed:
      "Beklediğin bir gelişme biraz gecikiyorsa planını güncellemek için bu süreyi avantaja çevir.",
  },
  {
    id: "wands-04",
    nameTr: "Asa Dörtlüsü",
    nameEn: "Four of Wands",
    numeral: "IV",
    number: 4,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-04.webp",
    keywordsUpright: ["Kutlama", "İstikrar", "Aidiyet", "Sıcaklık"],
    keywordsReversed: ["Ev içi gerginlik", "Geçici uyumsuzluk", "Kutlamayı erteleme"],
    dailyMessageUpright:
      "Elde ettiğin küçük ya da büyük kazanımları sevdiklerinle paylaş. Bugün sıcak, destekleyici ve keyifli bir atmosfer var.",
    dailyMessageReversed:
      "Kişisel alanında veya yakın çevrende küçük pürüzler varsa açık ve nazik bir sohbetle ortamı yumuşatabilirsin.",
  },
  {
    id: "wands-05",
    nameTr: "Asa Beşlisi",
    nameEn: "Five of Wands",
    numeral: "V",
    number: 5,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-05.webp",
    keywordsUpright: ["Rekabet", "Fikir ayrılığı", "Dinamik tartışma", "Enerji dağılması"],
    keywordsReversed: ["Çatışmadan kaçınma", "Gerilimin çözülmesi", "Uzlaşma"],
    dailyMessageUpright:
      "Farklı sesler ve rekabet ortamı kafa karıştırıcı görünse de aslında seni daha net olmaya teşvik ediyor. Tartışmayı yapıcı tut.",
    dailyMessageReversed:
      "Gereksiz çekişmelerden geri çekilip enerjini gerçekten önemli olana saklamak bugün en akıllıca hamle.",
  },
  {
    id: "wands-06",
    nameTr: "Asa Altılısı",
    nameEn: "Six of Wands",
    numeral: "VI",
    number: 6,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-06.webp",
    keywordsUpright: ["Takdir", "Başarı", "Özgüven", "Görünürlük"],
    keywordsReversed: ["Onay bağımlılığı", "Göz ardı edilme hissi", "İçsel şüphe"],
    dailyMessageUpright:
      "Emeğinin karşılığını gördüğün ve takdir topladığın bir an. Kendine güvenmekten ve başardıklarını sahiplenmekten çekinme.",
    dailyMessageReversed:
      "Değerini yalnızca dışarıdan gelen alkışlara bağlama; kendi emeğini önce kendin takdir et.",
  },
  {
    id: "wands-07",
    nameTr: "Asa Yedilisi",
    nameEn: "Seven of Wands",
    numeral: "VII",
    number: 7,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-07.webp",
    keywordsUpright: ["Sınır koruma", "Duruş", "Azim", "Savunma"],
    keywordsReversed: ["Pes etme eğilimi", "Aşırı savunmacılık", "Tükenme"],
    dailyMessageUpright:
      "İnandığın değerlerin ve sınırlarının arkasında sağlam dur. Şu an pozisyonunu korumak sana güç kazandırıyor.",
    dailyMessageReversed:
      "Her eleştiriyi bir tehdit olarak görmek seni yoruyor olabilir. Hangi savaşın gerçekten senin olduğuna karar ver.",
  },
  {
    id: "wands-08",
    nameTr: "Asa Sekizlisi",
    nameEn: "Eight of Wands",
    numeral: "VIII",
    number: 8,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-08.webp",
    keywordsUpright: ["Hızlı gelişme", "Haberleşme", "Akış", "Hareket"],
    keywordsReversed: ["Gecikme", "Yanlış anlaşılma", "Acelecilik"],
    dailyMessageUpright:
      "Bekleyen işler hızlanıyor, önemli mesajlar ve fırsatlar yolda. Bugün akışa ayak uydurup hızlı yanıt vermeye hazır ol.",
    dailyMessageReversed:
      "İletişimde aceleci davranmak yanlış anlaşılmalara yol açabilir; gönder tuşuna basmadan önce mesajı bir kez daha oku.",
  },
  {
    id: "wands-09",
    nameTr: "Asa Dokuzlusu",
    nameEn: "Nine of Wands",
    numeral: "IX",
    number: 9,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-09.webp",
    keywordsUpright: ["Direnç", "Tecrübe", "Son eşik", "Tedbir"],
    keywordsReversed: ["Aşırı yorgunluk", "Şüphecilik", "Sınırların gevşemesi"],
    dailyMessageUpright:
      "Çok yol katettin ve yorulman çok doğal. Ancak hedefe neredeyse ulaştın; temkinli ama kararlı şekilde devam et.",
    dailyMessageReversed:
      "Geçmiş yaralar yüzünden herkese karşı duvar örmüş olabilirsin. Yardım kabul etmek zayıflık değildir.",
  },
  {
    id: "wands-10",
    nameTr: "Asa Onlusu",
    nameEn: "Ten of Wands",
    numeral: "X",
    number: 10,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-10.webp",
    keywordsUpright: ["Ağır yük", "Sorumluluk", "Aşırı çalışma", "Bitiş çizgisi"],
    keywordsReversed: ["Yük devretme", "Hafifleme", "Önceliklendirme"],
    dailyMessageUpright:
      "Omuzlarında gereğinden fazla sorumluluk taşıyor olabilirsin. Bugün 'hayır' demeyi veya görev paylaşmayı öğrenme günü.",
    dailyMessageReversed:
      "Sana ait olmayan yükleri bırakmaya başlıyorsun. Önceliklerini sadeleştirdikçe nefesin açılacak.",
  },
  {
    id: "wands-11",
    nameTr: "Asa Prensi",
    nameEn: "Page of Wands",
    numeral: "XI",
    number: 11,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-11.webp",
    keywordsUpright: ["Merak", "Yeni fikir", "Heves", "Keşif"],
    keywordsReversed: ["Dağınık heves", "Kararsızlık", "Başlayıp bırakma"],
    dailyMessageUpright:
      "Yeni bir konuyu öğrenmek, keşfetmek ve denemek için çocuksu bir heyecan hissedebilirsin. Merakının peşinden git.",
    dailyMessageReversed:
      "Fikirler havada uçuşuyor ama hiçbiri yere inmiyorsa en heyecan verici bir tanesini seçip küçük bir adım at.",
  },
  {
    id: "wands-12",
    nameTr: "Asa Şövalyesi",
    nameEn: "Knight of Wands",
    numeral: "XII",
    number: 12,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-12.webp",
    keywordsUpright: ["Tutkulu eylem", "Macera", "Cesaret", "Hız"],
    keywordsReversed: ["Düşünmeden atılma", "Sabırsızlık", "Yarım bırakma"],
    dailyMessageUpright:
      "Cesaret ve tutkuyla harekete geçme zamanı! İçindeki ateşi yapıcı bir maceraya veya cesur bir konuşmaya yönlendir.",
    dailyMessageReversed:
      "Öfkeyle ya da anlık heyecanla büyük kararlar vermeden önce bir nefes al; hız bazen ayrıntıları gizler.",
  },
  {
    id: "wands-13",
    nameTr: "Asa Kraliçesi",
    nameEn: "Queen of Wands",
    numeral: "XIII",
    number: 13,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-13.webp",
    keywordsUpright: ["Karizma", "Özgüven", "Sıcak liderlik", "Bağımsızlık"],
    keywordsReversed: ["Kıskançlık", "İçine kapanma", "Özgüven dalgalanması"],
    dailyMessageUpright:
      "Kendi ışığınla parladığında çevrendekilere de cesaret verirsin. Bugün sıcak, özgün ve kendinden emin duruşunu ortaya koy.",
    dailyMessageReversed:
      "Başkalarının ışığı kendi değerini azaltmaz. Enerjini kıyaslamaya değil, kendi yaratıcı ateşine yönelt.",
  },
  {
    id: "wands-14",
    nameTr: "Asa Kralı",
    nameEn: "King of Wands",
    numeral: "XIV",
    number: 14,
    arcana: "minor",
    suit: "wands",
    image: "/cards/wands-14.webp",
    keywordsUpright: ["Vizyoner liderlik", "Girişimcilik", "İlham verici güç", "Kararlılık"],
    keywordsReversed: ["Tahakküm", "Sabırsızlık", "Gerçekçi olmayan hedefler"],
    dailyMessageUpright:
      "Büyük düşünüp başkalarına da ilham verebileceğin bir gün. Vizyonunu netleştir ve cesurca liderliği üstlen.",
    dailyMessageReversed:
      "Kendi fikrinin tek doğru olduğu yanılgısına düşme; çevrendekilerin görüşlerini dinlemek planını güçlendirir.",
  },

  // ==================== MINOR ARCANA: CUPS (KUPALAR) ====================
  {
    id: "cups-01",
    nameTr: "Kupa Ası",
    nameEn: "Ace of Cups",
    numeral: "I",
    number: 1,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-01.webp",
    keywordsUpright: ["Duygusal yenilenme", "Sevgi", "Açık kalp", "İlham"],
    keywordsReversed: ["Duyguları bastırma", "İçsel kuruluk", "Kalbi kapatma"],
    dailyMessageUpright:
      "Kalbin taze bir sevgiye, şefkate ve duygusal akışa açılıyor. Bugün hissettiklerini paylaşmaktan korkma.",
    dailyMessageReversed:
      "Kırılmamak için duygularını duvarların arkasına saklıyor olabilirsin. Önce kendi kalbine nazik bir alan aç.",
  },
  {
    id: "cups-02",
    nameTr: "Kupa İkilisi",
    nameEn: "Two of Cups",
    numeral: "II",
    number: 2,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-02.webp",
    keywordsUpright: ["Karşılıklı bağ", "Uyum", "Samimi ortaklık", "Anlayış"],
    keywordsReversed: ["İletişim kopukluğu", "Dengesiz vericilik", "Uyumsuzluk"],
    dailyMessageUpright:
      "İki kişi arasında eşit, sıcak ve samimi bir buluşma enerjisi var. Duyguları açıkça konuşmak bağı derinleştirir.",
    dailyMessageReversed:
      "Bir ilişkide alma-verme dengesinin bozulduğunu hissediyorsan kırıcı olmadan kendi sınırlarını ve beklentini dile getir.",
  },
  {
    id: "cups-03",
    nameTr: "Kupa Üçlüsü",
    nameEn: "Three of Cups",
    numeral: "III",
    number: 3,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-03.webp",
    keywordsUpright: ["Dostluk", "Paylaşılan sevinç", "Topluluk", "Dayanışma"],
    keywordsReversed: ["Sosyal yorgunluk", "Dedikodu", "Aşırı dağılma"],
    dailyMessageUpright:
      "Sevdiğin arkadaşlarınla bir araya gelmek, gülmek ve dayanışmayı hissetmek ruhuna iyi gelecek.",
    dailyMessageReversed:
      "Kalabalıklar içinde bile yorgun hissediyorsan bu akşamı sadece kendine ve sessizliğe ayırman gerekebilir.",
  },
  {
    id: "cups-04",
    nameTr: "Kupa Dörtlüsü",
    nameEn: "Four of Cups",
    numeral: "IV",
    number: 4,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-04.webp",
    keywordsUpright: ["İçe kapanma", "Duygusal tatminsizlik", "Düşünme hali", "Gözden kaçan fırsat"],
    keywordsReversed: ["Uyanış", "Farkındalık", "Yeni tekliflere açıklık"],
    dailyMessageUpright:
      "Olmayana odaklanırken yanı başında sunulan güzel bir fırsatı görmüyor olabilirsin. Başını kaldırıp etrafına bak.",
    dailyMessageReversed:
      "Durgunluktan çıkıp yeniden hayata karışmaya başlıyorsun. Küçük bir değişim bile merakını canlandırabilir.",
  },
  {
    id: "cups-05",
    nameTr: "Kupa Beşlisi",
    nameEn: "Five of Cups",
    numeral: "V",
    number: 5,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-05.webp",
    keywordsUpright: ["Hayal kırıklığı", "Yas", "Kayıp odağı", "Geriye bakış"],
    keywordsReversed: ["Kabul", "İyileşme", "İleriye bakma", "Teselli"],
    dailyMessageUpright:
      "Dökülen kupalar için üzülmek çok insani; ancak arkanda hâlâ sapasağlam duran iki kupa olduğunu unutma.",
    dailyMessageReversed:
      "Geçmiş bir kırgınlığın ağırlığı hafifliyor. Yaşadıklarını kabullenip elinde kalan değerlere tutunma vakti.",
  },
  {
    id: "cups-06",
    nameTr: "Kupa Altılısı",
    nameEn: "Six of Cups",
    numeral: "VI",
    number: 6,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-06.webp",
    keywordsUpright: ["Nostalji", "Masumiyet", "Eski dostlar", "İçtenlik"],
    keywordsReversed: ["Geçmişte takılı kalma", "Büyüme çağrısı", "Gerçekçilik"],
    dailyMessageUpright:
      "Sıcak bir anı, eski bir dost veya çocukluk neşesi bugün yüzünü güldürebilir. Koşulsuz bir nezaket sana güç verir.",
    dailyMessageReversed:
      "Güzel anıları onurlandır ama bugünün fırsatlarını geçmişin gölgesinde bırakma; şimdiye dön.",
  },
  {
    id: "cups-07",
    nameTr: "Kupa Yedilisi",
    nameEn: "Seven of Cups",
    numeral: "VII",
    number: 7,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-07.webp",
    keywordsUpright: ["Çoklu seçenek", "Hayal gücü", "Kafa karışıklığı", "İllüzyon"],
    keywordsReversed: ["Netlik", "Gerçekçi seçim", "Odaklanma"],
    dailyMessageUpright:
      "Zihninde pek çok senaryo ve seçenek uçuşuyor olabilir. Parıltılı hayaller arasından gerçekten uygulanabilir olanı seç.",
    dailyMessageReversed:
      "Sis perdesi aralanıyor; artık ne istediğini ve hangi seçeneğin gerçekçi olduğunu daha net görüyorsun.",
  },
  {
    id: "cups-08",
    nameTr: "Kupa Sekizlisi",
    nameEn: "Eight of Cups",
    numeral: "VIII",
    number: 8,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-08.webp",
    keywordsUpright: ["Daha derin anlam arayışı", "Geride bırakma", "İçsel yolculuk"],
    keywordsReversed: ["Gitmekle kalmak arası kararsızlık", "Korkuyla yerinde sayma"],
    dailyMessageUpright:
      "Artık ruhunu beslemeyen bir alışkanlığı veya ortamı geride bırakıp daha anlamlı bir yol aramak cesaret ister — ve buna değebilir.",
    dailyMessageReversed:
      "Sana iyi gelmediğini bildiğin halde sırf alışkanlıktan dolayı tutunduğun ne var? Dürüstçe kendine sor.",
  },
  {
    id: "cups-09",
    nameTr: "Kupa Dokuzlusu",
    nameEn: "Nine of Cups",
    numeral: "IX",
    number: 9,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-09.webp",
    keywordsUpright: ["Memnuniyet", "Dilek", "Şükran", "Duygusal tatmin"],
    keywordsReversed: ["Yüzeysel hazlar", "İçsel boşluk", "Aşırılık"],
    dailyMessageUpright:
      "Elindeki güzelliklerin tadını çıkarma günü. İçten gelen bir şükran ve memnuniyet duygusu gününü aydınlatabilir.",
    dailyMessageReversed:
      "Dışarıdan her şey yolunda görünse de içten içe eksik kalan bir ihtiyacını fark ediyor olabilirsin. Gerçek tatmini ara.",
  },
  {
    id: "cups-10",
    nameTr: "Kupa Onlusu",
    nameEn: "Ten of Cups",
    numeral: "X",
    number: 10,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-10.webp",
    keywordsUpright: ["Duygusal doyum", "Aile/Yuva huzuru", "Uyum", "Mutluluk"],
    keywordsReversed: ["Gerçekçi olmayan ideal", "Aile içi kopukluk", "Değer çatışması"],
    dailyMessageUpright:
      "Sevdiklerinle kurduğun güven ve sıcaklık duygusu bugün sana gerçek bir yuva hissi verecek.",
    dailyMessageReversed:
      "Kusursuz bir tablo beklentisi gerçeğin güzelliğini gölgelemesin. Ufak pürüzleri samimi bir iletişimle aşabilirsin.",
  },
  {
    id: "cups-11",
    nameTr: "Kupa Prensi",
    nameEn: "Page of Cups",
    numeral: "XI",
    number: 11,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-11.webp",
    keywordsUpright: ["Nazik mesaj", "Yaratıcı sezgi", "Duyarlılık", "Sürpriz"],
    keywordsReversed: ["Alınganlık", "Duygusal kaçış", "Yaratıcı çekingenlik"],
    dailyMessageUpright:
      "İçinden gelen yaratıcı bir fikir veya kalbini ısıtacak küçük bir mesaj kapını çalabilir. Duyarlılığını bir güç olarak gör.",
    dailyMessageReversed:
      "Söylenen sözleri fazla kişisel algılamaya yatkın olabilirsin. Kendini yargılamadan önce ne hissettiğini adlandır.",
  },
  {
    id: "cups-12",
    nameTr: "Kupa Şövalyesi",
    nameEn: "Knight of Cups",
    numeral: "XII",
    number: 12,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-12.webp",
    keywordsUpright: ["Romantizm", "İdealizm", "Sanatsal akış", "Davet"],
    keywordsReversed: ["Gerçeklerden kaçış", "Tutarsız vaatler", "Duygusal dalgalanma"],
    dailyMessageUpright:
      "Kalbinin rehberliğinde hareket etmek ve estetiğe, sevgiye ya da ilhama yer açmak için zarif bir gün.",
    dailyMessageReversed:
      "Süslü sözler yerine tutarlı davranışlara bak. Hayal kurmak güzel ama ayakların yere basmaya devam etsin.",
  },
  {
    id: "cups-13",
    nameTr: "Kupa Kraliçesi",
    nameEn: "Queen of Cups",
    numeral: "XIII",
    number: 13,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-13.webp",
    keywordsUpright: ["Empati", "Duygusal olgunluk", "Şefkat", "Derin sezgi"],
    keywordsReversed: ["Başkasının yükünü taşıma", "Duygusal sınır erimesi"],
    dailyMessageUpright:
      "Empatin ve sakin dinleyiciliğin bugün hem sana hem çevrene şifa verecek. Sezgilerin oldukça berrak.",
    dailyMessageReversed:
      "Başkalarının duygusal fırtınalarını kendi içine alma. Empati kurarken sağlıklı sınırlarını korumayı unutma.",
  },
  {
    id: "cups-14",
    nameTr: "Kupa Kralı",
    nameEn: "King of Cups",
    numeral: "XIV",
    number: 14,
    arcana: "minor",
    suit: "cups",
    image: "/cards/cups-14.webp",
    keywordsUpright: ["Duygusal denge", "Bilgelik", "Sakin liderlik", "Diplomatiklik"],
    keywordsReversed: ["Bastırılmış hisler", "Pasif-agresif tutum", "İçsel çalkantı"],
    dailyMessageUpright:
      "Yoğun duyguların ortasında bile soğukkanlı ve anlayışlı kalabiliyorsun. Dengeli yaklaşımın güven veriyor.",
    dailyMessageReversed:
      "Sakin görünmek uğruna gerçek hislerini tamamen içine atma; güvenli bir şekilde ifade etmek seni rahatlatır.",
  },

  // ==================== MINOR ARCANA: SWORDS (KILIÇLAR) ====================
  {
    id: "swords-01",
    nameTr: "Kılıç Ası",
    nameEn: "Ace of Swords",
    numeral: "I",
    number: 1,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-01.webp",
    keywordsUpright: ["Zihinsel berraklık", "Hakikat", "Keskin karar", "Yeni fikir"],
    keywordsReversed: ["Zihin bulanıklığı", "Yanlış karar", "İletişim karmaşası"],
    dailyMessageUpright:
      "Zihindeki sis dağılıyor ve mesele tüm çıplaklığıyla netleşiyor. Açık ve dürüst konuşmak için güçlü bir gün.",
    dailyMessageReversed:
      "Kafan karışıkken keskin kararlar alma; önce eksik bilgileri tamamla ve düşüncelerini yazıya dök.",
  },
  {
    id: "swords-02",
    nameTr: "Kılıç İkilisi",
    nameEn: "Two of Swords",
    numeral: "II",
    number: 2,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-02.webp",
    keywordsUpright: ["İkilem", "Karar erteleme", "Gözlerini kapatma", "Denge arayışı"],
    keywordsReversed: ["Karar anı", "Bilginin açığa çıkması", "Düğümün çözülmesi"],
    dailyMessageUpright:
      "Görmezden geldiğin bir karar zihninde yer kaplamaya devam ediyor. Göz bağını çıkarıp seçeneklere sakince bak.",
    dailyMessageReversed:
      "Artık karar vermekten kaçmak yerine gerçeği kabul edip bir yöne doğru ilerlemeye hazırsın.",
  },
  {
    id: "swords-03",
    nameTr: "Kılıç Üçlüsü",
    nameEn: "Three of Swords",
    numeral: "III",
    number: 3,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-03.webp",
    keywordsUpright: ["Kalp kırıklığı", "Acı gerçek", "Duygusal arınma", "Yüzleşme"],
    keywordsReversed: ["İyileşme", "Affetme", "Acıyı geride bırakma"],
    dailyMessageUpright:
      "Can yakıcı bir gerçekle veya hayal kırıklığıyla yüzleşmek başta zor olsa da seni yanılsamadan kurtarıp iyileştirir.",
    dailyMessageReversed:
      "Kırgın bir kalp yavaş yavaş toparlanıyor. Kendine zaman tanı ve geçmişin yarasını her gün yeniden deşme.",
  },
  {
    id: "swords-04",
    nameTr: "Kılıç Dörtlüsü",
    nameEn: "Four of Swords",
    numeral: "IV",
    number: 4,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-04.webp",
    keywordsUpright: ["Dinlenme", "Zihinsel mola", "Toparlanma", "Sessizlik"],
    keywordsReversed: ["Tükenmişlik sınırı", "Dinlenmeye direnç", "Yavaşça dönüş"],
    dailyMessageUpright:
      "Sürekli düşünmek çözüm getirmez. Bugün zihnine bilinçli bir mola ver, uykunu al ve telefonundan biraz uzaklaş.",
    dailyMessageReversed:
      "Durmayı reddettikçe verimin düşebilir; küçük bir nefes molası sandığından çok daha fazlasını onaracaktır.",
  },
  {
    id: "swords-05",
    nameTr: "Kılıç Beşlisi",
    nameEn: "Five of Swords",
    numeral: "V",
    number: 5,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-05.webp",
    keywordsUpright: ["Boş zafer", "Ego çatışması", "Sürtüşme", "Sınır testi"],
    keywordsReversed: ["Barışma isteği", "Tartışmayı bitirme", "Ders çıkarma"],
    dailyMessageUpright:
      "Tartışmayı kazanmak bazen ilişkiyi kaybetmeye değer mi? Bugün haklı çıkmaktan çok huzuru ve saygıyı korumaya odaklan.",
    dailyMessageReversed:
      "Gerginliği uzatmanın kimseye faydası olmadığını fark ediyorsun. Onarıcı bir adım atmak olgunluktur.",
  },
  {
    id: "swords-06",
    nameTr: "Kılıç Altılısı",
    nameEn: "Six of Swords",
    numeral: "VI",
    number: 6,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-06.webp",
    keywordsUpright: ["Geçiş süreci", "Daha sakin sular", "İlerleme", "Uzaklaşma"],
    keywordsReversed: ["Geçmiş yüklerle gitme", "Geçişe direnç", "Yarım kalmışlık"],
    dailyMessageUpright:
      "Dalgalı bir dönem geride kalıyor ve daha sakin kıyılara doğru yol alıyorsun. Adım adım rahatlama hissedeceksin.",
    dailyMessageReversed:
      "Fiziksel ya da zihinsel olarak yeni bir yere geçerken eski endişeleri bavulunda taşımamaya özen göster.",
  },
  {
    id: "swords-07",
    nameTr: "Kılıç Yedilisi",
    nameEn: "Seven of Swords",
    numeral: "VII",
    number: 7,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-07.webp",
    keywordsUpright: ["Strateji", "Gizli plan", "Kendi kendine dürüstlük", "Kaçınma"],
    keywordsReversed: ["İtiraf", "Maskelerin düşmesi", "Yeni dürüst yaklaşım"],
    dailyMessageUpright:
      "Bir durumu kestirmeden çözmeye çalışırken kendinden ya da karşındakinden bir şey saklıyor olabilir misin? Şeffaf strateji en sağlamıdır.",
    dailyMessageReversed:
      "Saklanan bir konuyu açıkça konuşmak veya kendi içindeki gerçeği itiraf etmek büyük bir yükü kaldıracak.",
  },
  {
    id: "swords-08",
    nameTr: "Kılıç Sekizlisi",
    nameEn: "Eight of Swords",
    numeral: "VIII",
    number: 8,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-08.webp",
    keywordsUpright: ["Zihinsel kısıtlama", "Çaresizlik hissi", "Kendi kurduğun engel"],
    keywordsReversed: ["Özgürleşme", "Kısıtlayıcı inancı kırma", "Çıkış yolu görme"],
    dailyMessageUpright:
      "Kendini sıkışmış hissettiğin duvarların çoğu düşüncelerinden örülü. Küçük bir bakış açısı değişikliği çıkış kapısını gösterecek.",
    dailyMessageReversed:
      "Seni sınırlayan korkuları sorgulamaya başlıyorsun. İpleri gevşeten aslında senin kendi kararlılığın.",
  },
  {
    id: "swords-09",
    nameTr: "Kılıç Dokuzlusu",
    nameEn: "Nine of Swords",
    numeral: "IX",
    number: 9,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-09.webp",
    keywordsUpright: ["Kaygı", "Uykusuzluk", "Zihinsel felaket senaryosu", "Endişe"],
    keywordsReversed: ["Rahatlama", "Kaygıyı paylaşma", "Gerçeğe dönüş"],
    dailyMessageUpright:
      "Gece büyüyen endişeler sabah ışığında o kadar da korkutucu değildir. Zihnindeki en kötü senaryoları gerçek sanma.",
    dailyMessageReversed:
      "Seni içten içe kemiren bir kaygıyı güvendiğin biriyle konuşmak veya kağıda dökmek zihnini sakinleştirecek.",
  },
  {
    id: "swords-10",
    nameTr: "Kılıç Onlusu",
    nameEn: "Ten of Swords",
    numeral: "X",
    number: 10,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-10.webp",
    keywordsUpright: ["Zorlu bir son", "Dip nokta", "Artık bitti", "Şafak öncesi"],
    keywordsReversed: ["Toparlanma", "Yeniden ayağa kalkma", "Krizin aşılması"],
    dailyMessageUpright:
      "Zorlu bir durum nihayet sonlanıyor; artık daha fazla aşağı düşecek yer yok ve ufukta yeni bir gün ışığı beliriyor.",
    dailyMessageReversed:
      "En ağır kısmı geride bıraktın. Şimdi yavaş yavaş toparlanma ve yaralarını sarma zamanı.",
  },
  {
    id: "swords-11",
    nameTr: "Kılıç Prensi",
    nameEn: "Page of Swords",
    numeral: "XI",
    number: 11,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-11.webp",
    keywordsUpright: ["Keskin zeka", "Araştırma", "Yeni bilgi", "Açık sözlülük"],
    keywordsReversed: ["Kırıcı üslup", "Dedikodu", "Hazırlıksız konuşma"],
    dailyMessageUpright:
      "Meraklı zihnin bugün doğru soruları sorarak önemli bilgiler yakalayabilir. Öğrenmeye ve net iletişime açıksın.",
    dailyMessageReversed:
      "Düşüncelerini hızlıca söylerken kelimelerin etkisini gözden kaçırma; keskinlik nezaketle birleştiğinde değerlidir.",
  },
  {
    id: "swords-12",
    nameTr: "Kılıç Şövalyesi",
    nameEn: "Knight of Swords",
    numeral: "XII",
    number: 12,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-12.webp",
    keywordsUpright: ["Hızlı düşünce", "Doğrudanlık", "Kararlılık", "İleri atılım"],
    keywordsReversed: ["Fevrilik", "Sözlü sertlik", "Düşünmeden hareket"],
    dailyMessageUpright:
      "Odaklandığın hedefte hızlı ve net ilerleyebileceğin bir gün. Düşüncelerini cesurca savun ama etrafındakileri de dinle.",
    dailyMessageReversed:
      "Aceleyle söylenen sert bir söz sonradan pişmanlık yaratabilir. Hızını biraz yavaşlatıp nefes al.",
  },
  {
    id: "swords-13",
    nameTr: "Kılıç Kraliçesi",
    nameEn: "Queen of Swords",
    numeral: "XIII",
    number: 13,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-13.webp",
    keywordsUpright: ["Net sınırlar", "Bağımsız akıl", "Dürüstlük", "Berrak bakış"],
    keywordsReversed: ["Soğukluk", "Aşırı eleştirellik", "Duygusal mesafe"],
    dailyMessageUpright:
      "Duygusal sisin ötesini netçe görebiliyorsun. Bugün nazik ama net bir dille sınırlarını çizmek sana iyi gelecek.",
    dailyMessageReversed:
      "Kendini korumak isterken fazla mesafeli ve sert görünmeyebilirsin; dürüstlüğüne biraz şefkat ekle.",
  },
  {
    id: "swords-14",
    nameTr: "Kılıç Kralı",
    nameEn: "King of Swords",
    numeral: "XIV",
    number: 14,
    arcana: "minor",
    suit: "swords",
    image: "/cards/swords-14.webp",
    keywordsUpright: ["Analitik zeka", "Adil karar", "Otorite", "Mantık"],
    keywordsReversed: ["Katı yargı", "Manipülatif dil", "Duygudan kopukluk"],
    dailyMessageUpright:
      "Olaylara tarafsız, mantıklı ve ilkeli yaklaşarak karmaşık bir meseleyi çözebilirsin. Netlik en büyük gücün.",
    dailyMessageReversed:
      "Sadece soğuk mantıkla hüküm vermek insani bağları zedeleyebilir. Kalbin verilerini de hesaba kat.",
  },

  // ==================== MINOR ARCANA: PENTACLES (TILSIMLAR) ====================
  {
    id: "pentacles-01",
    nameTr: "Tılsım Ası",
    nameEn: "Ace of Pentacles",
    numeral: "I",
    number: 1,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-01.webp",
    keywordsUpright: ["Somut fırsat", "Bolluk tohumu", "Sağlam zemin", "Pratik başlangıç"],
    keywordsReversed: ["Kaçırılan fırsat", "Plansız harcama", "Geciken sonuç"],
    dailyMessageUpright:
      "İş, finans veya sağlık alanında ayağı yere basan güzel bir fırsat beliriyor. Küçük de olsa somut bir adım at.",
    dailyMessageReversed:
      "Yeni bir maddi girişimden önce bütçeni ve detayları dikkatlice kontrol etmek seni korur.",
  },
  {
    id: "pentacles-02",
    nameTr: "Tılsım İkilisi",
    nameEn: "Two of Pentacles",
    numeral: "II",
    number: 2,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-02.webp",
    keywordsUpright: ["Esnek denge", "Çoklu görev", "Uyum", "Zaman yönetimi"],
    keywordsReversed: ["Yetişememe hissi", "Dağınıklık", "Bütçe dengesizliği"],
    dailyMessageUpright:
      "Birden fazla sorumluluğu ritim içinde dengeliyorsun. Esnek kaldığın sürece günlük akışı keyifle yönetirsin.",
    dailyMessageReversed:
      "Her topu aynı anda havada tutmaya çalışmak yorucuysa en az acil olanı listeden geçici olarak çıkar.",
  },
  {
    id: "pentacles-03",
    nameTr: "Tılsım Üçlüsü",
    nameEn: "Three of Pentacles",
    numeral: "III",
    number: 3,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-03.webp",
    keywordsUpright: ["Ekip çalışması", "Ustalık", "Kaliteli üretim", "Ortak emek"],
    keywordsReversed: ["Uyumsuz ekip", "Takdir eksikliği", "Öz-disiplin eksiği"],
    dailyMessageUpright:
      "Birlikte üretmek ve farklı uzmanlıkları birleştirmek bugün harika sonuçlar doğurur. İşindeki özen fark ediliyor.",
    dailyMessageReversed:
      "Ortak bir projede görev paylaşımı net değilse açıkça konuşup rolleri belirlemek işleri kolaylaştırır.",
  },
  {
    id: "pentacles-04",
    nameTr: "Tılsım Dörtlüsü",
    nameEn: "Four of Pentacles",
    numeral: "IV",
    number: 4,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-04.webp",
    keywordsUpright: ["Güvenlik", "Birikim", "Koruma", "Sıkı tutma"],
    keywordsReversed: ["Paylaşmaya açılma", "Korkuyu bırakma", "Harcama kontrolü"],
    dailyMessageUpright:
      "Kaynaklarını korumak akıllıca; ancak kaybetme korkusuyla yaşamdan ve paylaşmaktan kendini mahrum bırakmadığından emin ol.",
    dailyMessageReversed:
      "Sıkı sıkıya tuttuğun bir kontrolü gevşettikçe hem zihinsel hem maddi akışının rahatladığını göreceksin.",
  },
  {
    id: "pentacles-05",
    nameTr: "Tılsım Beşlisi",
    nameEn: "Five of Pentacles",
    numeral: "V",
    number: 5,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-05.webp",
    keywordsUpright: ["Kıtlık hissi", "Zorlu dönem", "Destek arama", "Yalnızlık algısı"],
    keywordsReversed: ["Toparlanma", "Yardımın kabulü", "Işığın görülmesi"],
    dailyMessageUpright:
      "Kendini dışarıda kalmış ya da zorlanıyor hissedebilirsin ama sıcak destek aslında hemen yanı başında — istemekten çekinme.",
    dailyMessageReversed:
      "Maddi veya duygusal zorluk dönemi geride kalmaya başlıyor; yeniden güven inşa ettiğin bir evredesin.",
  },
  {
    id: "pentacles-06",
    nameTr: "Tılsım Altılısı",
    nameEn: "Six of Pentacles",
    numeral: "VI",
    number: 6,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-06.webp",
    keywordsUpright: ["Cömertlik", "Paylaşım", "Adil denge", "Destek"],
    keywordsReversed: ["Koşullu iyilik", "Tek taraflı emek", "Borç/denge sorunu"],
    dailyMessageUpright:
      "Hem vermenin hem de gerektiğinde almanın doğal dengesi. Bugün yapacağın samimi bir destek kalpleri ısıtır.",
    dailyMessageReversed:
      "İlişkilerde veya işte sürekli veren taraf olmaktan yorulduysan emeğinin karşılığını talep etmekten çekinme.",
  },
  {
    id: "pentacles-07",
    nameTr: "Tılsım Yedilisi",
    nameEn: "Seven of Pentacles",
    numeral: "VII",
    number: 7,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-07.webp",
    keywordsUpright: ["Sabırlı emek", "Değerlendirme", "Uzun vade", "Bekleyiş"],
    keywordsReversed: ["Sabırsızlık", "Verimsiz çaba", "Strateji değiştirme"],
    dailyMessageUpright:
      "Ektiğin emeklerin büyümesi zaman alır. Bugün acele etmeden şu ana kadar neyin işe yaradığını sakince değerlendir.",
    dailyMessageReversed:
      "Sana geri dönüş vermeyen bir çabaya boşuna enerji harcıyor olabilirsin; yöntemini gözden geçir.",
  },
  {
    id: "pentacles-08",
    nameTr: "Tılsım Sekizlisi",
    nameEn: "Eight of Pentacles",
    numeral: "VIII",
    number: 8,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-08.webp",
    keywordsUpright: ["Zanaat", "Özen", "Beceri geliştirme", "İstikrarlı çalışma"],
    keywordsReversed: ["Mükemmeliyetçilik", "Tekdüzelik", "Odak kaybı"],
    dailyMessageUpright:
      "Adım adım, özenle çalışarak ustalığını büyütüyorsun. Bugün küçük detaylara gösterdiğin özen uzun vadede büyük fark yaratır.",
    dailyMessageReversed:
      "Kusursuz olmaya çalışırken kendini kilitleme; işin akışına güvenip biraz esneklik tanı.",
  },
  {
    id: "pentacles-09",
    nameTr: "Tılsım Dokuzlusu",
    nameEn: "Nine of Pentacles",
    numeral: "IX",
    number: 9,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-09.webp",
    keywordsUpright: ["Öz-yeterlilik", "Zarif konfor", "Bağımsızlık", "Emek meyvesi"],
    keywordsReversed: ["Aşırı çalışma", "Kendine keyfi çok görme", "Dışa bağımlılık"],
    dailyMessageUpright:
      "Kendi emeğinle kurduğun düzenin ve bağımsızlığın keyfini çıkar. Bugün kendine kaliteli ve huzurlu bir zaman ayırmayı hak ediyorsun.",
    dailyMessageReversed:
      "Başarılarını kutlamayı unutup sadece bir sonraki göreve koşma; biraz durup sahip olduklarının tadını çıkar.",
  },
  {
    id: "pentacles-10",
    nameTr: "Tılsım Onlusu",
    nameEn: "Ten of Pentacles",
    numeral: "X",
    number: 10,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-10.webp",
    keywordsUpright: ["Kalıcı refah", "Aile mirası", "Sağlam gelecek", "Bütünlük"],
    keywordsReversed: ["Maddi belirsizlik", "Aile beklentileriyle çatışma"],
    dailyMessageUpright:
      "Uzun vadeli güven, aile desteği ve kalıcı değerler ön planda. Bugün attığın adımlar sadece bugünü değil geleceği de besliyor.",
    dailyMessageReversed:
      "Geleneksel beklentilerle kendi maddi planların arasında denge kurman gerekebilir; gerçekçi bütçe planı rahatlatır.",
  },
  {
    id: "pentacles-11",
    nameTr: "Tılsım Prensi",
    nameEn: "Page of Pentacles",
    numeral: "XI",
    number: 11,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-11.webp",
    keywordsUpright: ["Öğrenme hevesi", "Somut plan", "Yeni beceri", "Çalışkanlık"],
    keywordsReversed: ["Erteleme", "Dağınık hedefler", "Pratikten kopma"],
    dailyMessageUpright:
      "Yeni bir beceri öğrenmek, kursa başlamak veya pratik bir planı hayata geçirmek için verimli bir gün.",
    dailyMessageReversed:
      "Büyük planlar kağıt üzerinde kalmasın; bugün 15 dakikalık küçük bir uygulama bile ivme kazandırır.",
  },
  {
    id: "pentacles-12",
    nameTr: "Tılsım Şövalyesi",
    nameEn: "Knight of Pentacles",
    numeral: "XII",
    number: 12,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-12.webp",
    keywordsUpright: ["Süreklilik", "Güvenilirlik", "Sabırlı ilerleme", "Rutin"],
    keywordsReversed: ["Sıkışmış rutin", "İnatçılık", "Monotonluk"],
    dailyMessageUpright:
      "Gösterişsiz ama son derece sağlam bir tempoda ilerliyorsun. Bugün tutarlılığın ve sözünde durman sana kazandıracak.",
    dailyMessageReversed:
      "Aşırı katılaşmış bir rutinin içine sıkıştıysan gününe küçük ve tazeleyici bir değişiklik ekle.",
  },
  {
    id: "pentacles-13",
    nameTr: "Tılsım Kraliçesi",
    nameEn: "Queen of Pentacles",
    numeral: "XIII",
    number: 13,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-13.webp",
    keywordsUpright: ["Pratik şefkat", "Topraklanma", "Bereketli düzen", "Güven"],
    keywordsReversed: ["İş-yaşam dengesizliği", "Kendini ihmal etme", "Maddi endişe"],
    dailyMessageUpright:
      "Hem ayakları yere basan hem de sıcak ve besleyici bir enerjin var. Evini, bedenini ve bütçeni sevgiyle düzenlemek iyi gelecek.",
    dailyMessageReversed:
      "Herkese bakıp evi/işi çekip çevirirken kendi temel ihtiyaçlarını en sona atmadığından emin ol.",
  },
  {
    id: "pentacles-14",
    nameTr: "Tılsım Kralı",
    nameEn: "King of Pentacles",
    numeral: "XIV",
    number: 14,
    arcana: "minor",
    suit: "pentacles",
    image: "/cards/pentacles-14.webp",
    keywordsUpright: ["Finansal bilgelik", "Güven veren başarı", "İstikrar", "Cömertlik"],
    keywordsReversed: ["Aşırı materyalizm", "Risk almaktan korkma", "Katılık"],
    dailyMessageUpright:
      "Emeklerin somut ve güvenilir bir temele oturuyor. Bugün pratik zekan ve sakin kararlılığınla uzun vadeli değer üretebilirsin.",
    dailyMessageReversed:
      "Sadece maddi güvenceye odaklanırken hayatın küçük keyiflerini ve esnekliğini unutma.",
  },
];

export function getCardById(id: string): TarotCard | undefined {
  return TAROT_DECK.find((c) => c.id === id);
}

export function findCardByName(name: string): TarotCard | undefined {
  const normalized = name.trim().toLowerCase();
  return TAROT_DECK.find(
    (c) =>
      c.id.toLowerCase() === normalized ||
      c.nameEn.toLowerCase() === normalized ||
      c.nameTr.toLowerCase() === normalized
  );
}

export function drawRandomCards(count: number, allowReversed: boolean): Array<{ card: TarotCard; isReversed: boolean }> {
  const pool = [...TAROT_DECK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).map((card) => ({
    card,
    isReversed: allowReversed ? Math.random() < 0.28 : false,
  }));
}

export function getDailyCardForDate(dateStr: string, allowReversed: boolean): { card: TarotCard; isReversed: boolean } {
  let hash = 2166136261;
  for (let i = 0; i < dateStr.length; i++) {
    hash ^= dateStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const idx = Math.abs(hash) % TAROT_DECK.length;
  const isReversed = allowReversed ? Math.abs(hash >> 4) % 4 === 0 : false;
  return {
    card: TAROT_DECK[idx],
    isReversed,
  };
}
