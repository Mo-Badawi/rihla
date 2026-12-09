import type { Place } from '../../types';

/** Üsküdar, Kadıköy & Moda, Princes' Islands. */
export const asianPlaces: Place[] = [
  // ───────────────────────── Üsküdar ─────────────────────────
  {
    id: 'ist-ferry-continents', districtId: 'uskudar', category: 'experience', must: true, paid: true,
    lat: 41.0265, lng: 29.0150, minutes: 25,
    name: { en: 'Cross continents by ferry', ar: 'اعبر بين القارتين بالعبّارة', tr: 'Vapurla kıtalar arası geçiş' },
    description: {
      en: 'Sail from Europe to Asia in 20 minutes with tea in a tulip glass, a simit in hand and seagulls following the boat. It’s the most Istanbul thing you can do.',
      ar: 'أبحِر من أوروبا إلى آسيا في 20 دقيقة مع كأس شاي على شكل زهرة التوليب وسميت في يدك والنوارس تلاحق العبّارة؛ أكثر شيء إسطنبولي يمكنك فعله.',
      tr: '20 dakikada Avrupa’dan Asya’ya: ince belli bardakta çay, elinizde simit, peşinizde martılar. Yapabileceğiniz en İstanbul’ca şey.',
    },
    tip: {
      en: 'Take the Eminönü or Karaköy to Üsküdar ferry and sit outside at the back.',
      ar: 'اركب العبّارة من أمين أونو أو كاراكوي إلى أسكدار، واجلس في الخارج في المؤخرة.',
      tr: 'Eminönü ya da Karaköy’den Üsküdar vapuruna binin ve arkada dışarıda oturun.',
    },
  },
  {
    id: 'ist-mihrimah-uskudar', districtId: 'uskudar', category: 'mosque', paid: false,
    lat: 41.0270, lng: 29.0140, minutes: 20,
    name: { en: 'Mihrimah Sultan Mosque (İskele)', ar: 'جامع مهرماه سلطان (الإسكلة)', tr: 'Mihrimah Sultan (İskele) Camii' },
    description: {
      en: 'An early Mimar Sinan work for Suleiman’s daughter, greeting every ferry that arrives in Üsküdar.',
      ar: 'من أعمال المعمار سنان المبكرة لابنة السلطان سليمان، يستقبل كل عبّارة تصل إلى أسكدار.',
      tr: 'Mimar Sinan’ın Kanuni’nin kızı için yaptığı erken dönem eseri; Üsküdar’a yanaşan her vapuru karşılar.',
    },
    tip: {
      en: 'The waterfront here has fish restaurants with views back over the European side.',
      ar: 'على الواجهة البحرية هنا مطاعم سمك تطلّ على الجانب الأوروبي.',
      tr: 'Buradaki sahilde Avrupa yakasına bakan balık restoranları var.',
    },
  },
  {
    id: 'ist-semsi-pasha', districtId: 'uskudar', category: 'mosque', gem: true, paid: false,
    lat: 41.0254, lng: 29.0105, minutes: 15,
    name: { en: 'Şemsi Pasha Mosque', ar: 'جامع شمسي باشا', tr: 'Şemsi Paşa Camii' },
    description: {
      en: 'One of Mimar Sinan’s smallest mosques, sitting right at the water’s edge. Legend says no seagull ever lands on it.',
      ar: 'من أصغر مساجد المعمار سنان، يجلس على حافة الماء تمامًا، وتقول الأسطورة إن النوارس لا تحطّ عليه أبدًا.',
      tr: 'Mimar Sinan’ın en küçük camilerinden, tam suyun kıyısında. Efsaneye göre üzerine hiç martı konmaz.',
    },
    tip: {
      en: 'Arrive about an hour before sunset and keep walking south to Salacak.',
      ar: 'تعال قبل الغروب بساعة تقريبًا، وواصل المشي جنوبًا إلى سالاجاك.',
      tr: 'Gün batımından yaklaşık bir saat önce gelin ve güneye, Salacak’a doğru yürümeye devam edin.',
    },
  },
  {
    id: 'ist-salacak', districtId: 'uskudar', category: 'viewpoint', gem: true, paid: false,
    lat: 41.0195, lng: 29.0070, minutes: 45,
    name: { en: 'Salacak sunset promenade', ar: 'ممشى الغروب في سالاجاك', tr: 'Salacak’ta gün batımı' },
    description: {
      en: 'Locals sit on the seawall with tea as the sun sets behind the domes and minarets of the old city. It’s the best sunset in Istanbul, and it’s free.',
      ar: 'يجلس الأهالي على السور البحري مع الشاي بينما تغرب الشمس خلف قباب ومآذن المدينة القديمة؛ أجمل غروب في إسطنبول، ومجانًا.',
      tr: 'Yerliler çaylarıyla sahil duvarına oturur, güneş tarihi yarımadanın kubbe ve minarelerinin ardında batar. İstanbul’un en güzel gün batımı, hem de bedava.',
    },
    tip: {
      en: 'Grab a çay from a vendor and sit on the rocks. The Maiden’s Tower is right in front of you.',
      ar: 'اشترِ شايًا من أحد الباعة واجلس على الصخور؛ برج الفتاة أمامك مباشرة.',
      tr: 'Bir seyyar satıcıdan çay alıp kayalara oturun; Kız Kulesi tam karşınızda.',
    },
  },
  {
    id: 'ist-maidens-tower', districtId: 'uskudar', category: 'historic', must: true, paid: true,
    lat: 41.0211, lng: 29.0041, minutes: 60,
    name: { en: 'Maiden’s Tower', ar: 'برج الفتاة', tr: 'Kız Kulesi' },
    description: {
      en: 'A tiny tower on an islet in the Bosphorus, full of legends of princesses and prophecies. You reach it by a short boat ride.',
      ar: 'برج صغير على جزيرة صخرية في البوسفور، تحيط به أساطير الأميرات والنبوءات، ويُوصَل إليه برحلة قارب قصيرة.',
      tr: 'Boğaz’da küçük bir adacıktaki minik kule; prenses ve kehanet efsaneleriyle dolu. Kısa bir tekne yolculuğuyla ulaşılır.',
    },
    tip: {
      en: 'Boats leave from Salacak and Karaköy. Climb to the top floor for a 360° view of the city.',
      ar: 'تنطلق القوارب من سالاجاك وكاراكوي؛ اصعد إلى الطابق العلوي لإطلالة 360° على المدينة.',
      tr: 'Tekneler Salacak ve Karaköy’den kalkar. Şehre 360° bakış için en üst kata çıkın.',
    },
  },
  {
    id: 'ist-cinili-mosque', districtId: 'uskudar', category: 'mosque', gem: true, paid: false,
    lat: 41.0237, lng: 29.0254, minutes: 20,
    name: { en: 'Çinili Mosque', ar: 'الجامع المزيّن بالبلاط (تشينيلي)', tr: 'Çinili Camii' },
    description: {
      en: 'A neighbourhood mosque built in 1640 by Kösem Sultan, with walls covered in turquoise and blue tiles and an Ottoman hamam beside it.',
      ar: 'مسجد حيّ بنته كوسم سلطان عام 1640، جدرانه مكسوّة ببلاط فيروزي وأزرق، وبجانبه حمّام عثماني.',
      tr: 'Kösem Sultan’ın 1640’ta yaptırdığı, duvarları turkuaz ve mavi çinilerle kaplı bir mahalle camii; yanında bir Osmanlı hamamı var.',
    },
    tip: {
      en: 'Climb up from the Üsküdar pier through the backstreets to see a very local Istanbul.',
      ar: 'اصعد إليه من رصيف أسكدار عبر الأزقة الخلفية لترى إسطنبول محلية جدًا.',
      tr: 'Çok yerel bir İstanbul görmek için Üsküdar iskelesinden arka sokaklardan çıkın.',
    },
  },
  {
    id: 'ist-camlica', districtId: 'uskudar', category: 'viewpoint', paid: false,
    lat: 41.0270, lng: 29.0690, minutes: 60,
    name: { en: 'Çamlıca Hill', ar: 'تلة تشامليجا', tr: 'Çamlıca Tepesi' },
    description: {
      en: 'The highest hill in the city, with views over both bridges, two continents and the huge new Çamlıca Mosque.',
      ar: 'أعلى تلة في المدينة، تطلّ على الجسرين والقارتين وجامع تشامليجا الجديد الضخم.',
      tr: 'Şehrin en yüksek tepesi: iki köprü, iki kıta ve kocaman yeni Çamlıca Camii’ne bakan manzara.',
    },
    tip: {
      en: 'Come on a clear day. On a good day you can see all the way to the Princes’ Islands.',
      ar: 'تعال في يوم صافٍ؛ يمكنك أن ترى حتى جزر الأميرات في الأيام الجيدة.',
      tr: 'Açık bir günde gelin. İyi bir günde Adalar’a kadar görebilirsiniz.',
    },
  },
  {
    id: 'ist-kuzguncuk', districtId: 'uskudar', category: 'neighborhood', gem: true, paid: false,
    lat: 41.0360, lng: 29.0310, minutes: 75,
    name: { en: 'Kuzguncuk village', ar: 'قرية كوزغونجوك', tr: 'Kuzguncuk' },
    description: {
      en: 'A village of colourful wooden houses, a community garden, and a mosque, church and synagogue that have stood side by side for centuries.',
      ar: 'قرية من البيوت الخشبية الملوّنة، وحديقة مجتمعية، ومسجد وكنيسة وكنيس متجاورة منذ قرون.',
      tr: 'Renkli ahşap evler, bir mahalle bostanı ve yüzyıllardır yan yana duran cami, kilise ve sinagogdan oluşan bir köy.',
    },
    tip: {
      en: 'Many Turkish TV series are filmed here. Have a slow breakfast on İcadiye Street.',
      ar: 'يُصوَّر هنا كثير من المسلسلات التركية؛ استمتع بفطور على مهل في شارع إيجادية.',
      tr: 'Pek çok dizi burada çekilir. İcadiye Caddesi’nde ağır ağır kahvaltı yapın.',
    },
  },
  {
    id: 'ist-fethi-pasa', districtId: 'uskudar', category: 'nature', gem: true, paid: false,
    lat: 41.0330, lng: 29.0270, minutes: 45,
    name: { en: 'Fethi Pasha Grove', ar: 'غابة فتحي باشا', tr: 'Fethi Paşa Korusu' },
    description: {
      en: 'A wooded hillside park with a tea garden looking straight at the Bosphorus Bridge. Locals love it, and tourists almost never find it.',
      ar: 'حديقة مشجّرة على سفح تلة فيها حديقة شاي تطلّ مباشرة على جسر البوسفور؛ يحبها الأهالي ونادرًا ما يكتشفها السياح.',
      tr: 'Boğaz Köprüsü’ne doğrudan bakan bir çay bahçesiyle ağaçlıklı bir yamaç parkı. Yerlilerin gözdesi, turistler neredeyse hiç bulamaz.',
    },
    tip: {
      en: 'It sits right between Üsküdar and Kuzguncuk, so walk through it on your way.',
      ar: 'تقع بين أسكدار وكوزغونجوك تمامًا، فامشِ عبرها في طريقك.',
      tr: 'Üsküdar ile Kuzguncuk arasında; yolunuzun üstünde içinden geçin.',
    },
  },
  {
    id: 'ist-beylerbeyi', districtId: 'uskudar', category: 'palace', paid: true,
    lat: 41.0430, lng: 29.0410, minutes: 60,
    name: { en: 'Beylerbeyi Palace', ar: 'قصر بيلربيي', tr: 'Beylerbeyi Sarayı' },
    description: {
      en: 'A graceful 1860s summer palace on the Asian shore, where sultans hosted foreign royals. It’s more intimate than Dolmabahçe.',
      ar: 'قصر صيفي رشيق من ستينيات القرن التاسع عشر على الضفة الآسيوية، استقبل فيه السلاطين الملوك الأجانب؛ أكثر حميمية من دولمة بهجة.',
      tr: 'Asya yakasında, padişahların yabancı hükümdarları ağırladığı 1860’lardan zarif bir yazlık saray. Dolmabahçe’den daha samimi.',
    },
    tip: {
      en: 'Have a çay in the seaside garden café under the Bosphorus Bridge.',
      ar: 'اشرب الشاي في مقهى الحديقة البحرية تحت جسر البوسفور.',
      tr: 'Boğaz Köprüsü’nün altındaki sahil bahçesi kafesinde bir çay için.',
    },
  },
  {
    id: 'ist-cengelkoy', districtId: 'uskudar', category: 'experience', gem: true, paid: true,
    lat: 41.0505, lng: 29.0525, minutes: 90,
    name: { en: 'Breakfast in Çengelköy', ar: 'فطور في تشنغل كوي', tr: 'Çengelköy’de kahvaltı' },
    description: {
      en: 'A huge Turkish breakfast spread under a centuries-old plane tree, right by the water. Locals say Çengelköy cucumbers are the best.',
      ar: 'فطور تركي ضخم تحت شجرة دُلب عمرها قرون على حافة الماء؛ ويقول الأهالي إن خيار تشنغل كوي هو الأفضل.',
      tr: 'Asırlık bir çınarın altında, tam suyun kenarında koca bir serpme kahvaltı. Yerliler en iyi salatalığın Çengelköy’ün olduğunu söyler.',
    },
    tip: {
      en: 'Go on a weekday morning. On weekends the waterfront fills up by 10 am.',
      ar: 'اذهب صباح يوم عمل؛ في عطلة نهاية الأسبوع تمتلئ الواجهة البحرية قبل العاشرة.',
      tr: 'Hafta içi sabah gidin; hafta sonları sahil saat 10’a kadar dolar.',
    },
  },
  {
    id: 'ist-kucuksu', districtId: 'uskudar', category: 'palace', gem: true, paid: true,
    lat: 41.0790, lng: 29.0660, minutes: 30,
    name: { en: 'Küçüksu Pavilion', ar: 'جناح كوتشوك صو', tr: 'Küçüksu Kasrı' },
    description: {
      en: 'A jewel-box rococo pavilion where the sultans rested after hunting, sitting right on the Bosphorus.',
      ar: 'جناح روكوكو بديع كعلبة مجوهرات، كان السلاطين يستريحون فيه بعد الصيد، على ضفة البوسفور مباشرة.',
      tr: 'Padişahların av sonrası dinlendiği, tam Boğaz kıyısında bir mücevher kutusu gibi rokoko kasır.',
    },
    tip: {
      en: 'Combine it with Anadolu Hisarı, the 14th-century fortress a few minutes’ walk away.',
      ar: 'اجمعه مع "أناضولو حصار"، قلعة القرن الرابع عشر على بُعد دقائق سيرًا.',
      tr: 'Birkaç dakika yürüme mesafesindeki 14. yüzyıl kalesi Anadolu Hisarı ile birleştirin.',
    },
  },

  // ───────────────────────── Kadıköy & Moda ─────────────────────────
  {
    id: 'ist-haydarpasa', districtId: 'kadikoy', category: 'historic', gem: true, paid: false,
    lat: 40.9969, lng: 29.0190, minutes: 20,
    name: { en: 'Haydarpaşa Station', ar: 'محطة حيدر باشا', tr: 'Haydarpaşa Garı' },
    description: {
      en: 'A castle-like station from 1908, rising out of the sea. Once it was the gateway to Baghdad and the Hejaz railway.',
      ar: 'محطة تشبه القلعة من عام 1908 تنهض من البحر، كانت يومًا بوابة السكة الحديدية نحو بغداد والحجاز.',
      tr: 'Denizden yükselen, kaleyi andıran 1908 tarihli gar. Bir zamanlar Bağdat ve Hicaz demiryolunun kapısıydı.',
    },
    tip: {
      en: 'The best view is from the ferry as you arrive in Kadıköy.',
      ar: 'أفضل منظر لها من العبّارة وأنت تصل إلى قاضي كوي.',
      tr: 'En güzel görüntüsü Kadıköy’e yaklaşırken vapurdan.',
    },
  },
  {
    id: 'ist-kadikoy-market', districtId: 'kadikoy', category: 'bazaar', must: true, paid: false,
    lat: 40.9900, lng: 29.0260, minutes: 90,
    name: { en: 'Kadıköy Market', ar: 'سوق قاضي كوي', tr: 'Kadıköy Çarşısı' },
    description: {
      en: 'The tastiest streets in Istanbul: fishmongers, pickle shops, cheese, spices, and Anatolian home cooking at Çiya.',
      ar: 'ألذّ شوارع إسطنبول: باعة السمك ومحلات المخلّلات والأجبان والتوابل، والطبخ الأناضولي المنزلي في مطعم "تشيا".',
      tr: 'İstanbul’un en lezzetli sokakları: balıkçılar, turşucular, peynirciler, baharatçılar ve Çiya’da Anadolu ev yemekleri.',
    },
    tip: {
      en: 'Come hungry and graze. Try midye dolma (stuffed mussels) and Turkish coffee at a historic roaster.',
      ar: 'تعال جائعًا وتذوّق من كل شيء: جرّب "ميديه دولما" (بلح البحر المحشي) والقهوة التركية في محمصة تاريخية.',
      tr: 'Aç gelin, tadarak gezin: midye dolma deneyin, tarihi bir kahveciden Türk kahvesi için.',
    },
  },
  {
    id: 'ist-yeldegirmeni', districtId: 'kadikoy', category: 'neighborhood', gem: true, paid: false,
    lat: 40.9945, lng: 29.0290, minutes: 45,
    name: { en: 'Yeldeğirmeni murals', ar: 'جداريات يل ديرمني', tr: 'Yeldeğirmeni duvar resimleri' },
    description: {
      en: 'An old neighbourhood where whole building walls have been turned into giant murals by street artists from around the world.',
      ar: 'حيّ قديم تحوّلت فيه جدران مبانٍ كاملة إلى جداريات عملاقة بريشة فناني الشوارع من حول العالم.',
      tr: 'Dünyanın dört bir yanından sokak sanatçılarının bina duvarlarını dev resimlere çevirdiği eski bir mahalle.',
    },
    tip: {
      en: 'Wander with no plan. New murals appear often, and the cafés here are cheap and cosy.',
      ar: 'تجوّل بلا خطة؛ تظهر جداريات جديدة باستمرار، والمقاهي هنا رخيصة ودافئة.',
      tr: 'Plansız dolaşın; sık sık yeni resimler çıkıyor, kafeler ucuz ve sıcacık.',
    },
  },
  {
    id: 'ist-sureyya', districtId: 'kadikoy', category: 'historic', gem: true,
    lat: 40.9888, lng: 29.0290, minutes: 20,
    name: { en: 'Süreyya Opera House', ar: 'دار أوبرا ثريا', tr: 'Süreyya Operası' },
    description: {
      en: 'The first musical theatre on the Asian side, opened in 1927. It’s an Art Deco gem still staging opera and ballet.',
      ar: 'أول مسرح موسيقي على الجانب الآسيوي، افتُتح عام 1927؛ جوهرة "آرت ديكو" لا تزال تقدّم الأوبرا والباليه.',
      tr: '1927’de açılan Anadolu yakasının ilk müzikli tiyatrosu. Hâlâ opera ve bale sahneleyen bir Art Deco mücevheri.',
    },
    tip: {
      en: 'Tickets are surprisingly cheap. Catch a performance in the evening if you can.',
      ar: 'التذاكر رخيصة على نحو مفاجئ؛ احضر عرضًا مسائيًا إن استطعت.',
      tr: 'Biletler şaşırtıcı derecede ucuz. Fırsatınız olursa bir akşam gösterisine gidin.',
    },
  },
  {
    id: 'ist-moda', districtId: 'kadikoy', category: 'neighborhood', paid: false,
    lat: 40.9810, lng: 29.0250, minutes: 75,
    name: { en: 'Moda seaside', ar: 'ساحل مودا', tr: 'Moda sahili' },
    description: {
      en: 'A leafy, laid-back quarter with a seaside park where young Istanbul gathers at sunset, plus legendary ice cream.',
      ar: 'حيّ هادئ مشجّر بحديقة ساحلية يتجمّع فيها شباب إسطنبول عند الغروب، ومعها آيس كريم أسطوري.',
      tr: 'Gün batımında genç İstanbul’un toplandığı sahil parkıyla yeşil, rahat bir semt; bir de efsane dondurmacısı.',
    },
    tip: {
      en: 'Get an ice cream from Ali Usta and sit on the grass by the sea at sunset.',
      ar: 'خذ آيس كريم من "علي أوستا" واجلس على العشب قرب البحر عند الغروب.',
      tr: 'Ali Usta’dan dondurma alın, gün batımında deniz kenarındaki çimlere oturun.',
    },
  },

  // ───────────────────────── Princes' Islands ─────────────────────────
  {
    id: 'ist-buyukada', districtId: 'islands', category: 'neighborhood', must: true, paid: false,
    lat: 40.8740, lng: 29.1290, minutes: 240,
    name: { en: 'Büyükada', ar: 'جزيرة بيوك أدا', tr: 'Büyükada' },
    description: {
      en: 'The biggest of the Princes’ Islands has no cars. Instead there are grand wooden mansions, bougainvillea, pine hills and beach coves.',
      ar: 'أكبر جزر الأميرات بلا سيارات: قصور خشبية فخمة، وأزهار الجهنمية، وتلال صنوبر، وخلجان شاطئية.',
      tr: 'Adalar’ın en büyüğünde araba yok: görkemli ahşap köşkler, begonviller, çamlı tepeler ve koylar.',
    },
    tip: {
      en: 'Rent a bike or use the small electric buses. Take an early ferry on summer weekends.',
      ar: 'استأجر دراجة أو استخدم الحافلات الكهربائية الصغيرة، وخذ عبّارة باكرة في عطلات الصيف.',
      tr: 'Bisiklet kiralayın ya da küçük elektrikli otobüsleri kullanın. Yaz hafta sonları erken vapura binin.',
    },
  },
  {
    id: 'ist-aya-yorgi', districtId: 'islands', category: 'viewpoint', gem: true, paid: false,
    lat: 40.8540, lng: 29.1210, minutes: 90,
    name: { en: 'Aya Yorgi Hill', ar: 'تلة آيا يورغي', tr: 'Aya Yorgi Tepesi' },
    description: {
      en: 'A steep walk up to a hilltop monastery at Büyükada’s highest point, with views over the Marmara Sea and all the islands.',
      ar: 'صعود منحدر إلى دير على أعلى قمة في بيوك أدا، بإطلالة على بحر مرمرة وجميع الجزر.',
      tr: 'Büyükada’nın en yüksek noktasındaki manastıra dik bir yürüyüş; Marmara Denizi ve tüm adalara bakan manzara.',
    },
    tip: {
      en: 'The café at the top is perfect at sunset. Wear good shoes, as the path is steep and rocky.',
      ar: 'المقهى في الأعلى مثالي عند الغروب؛ ارتدِ حذاءً جيدًا لأن الطريق منحدر وصخري.',
      tr: 'Tepedeki kafe gün batımında mükemmel. İyi ayakkabı giyin, yol dik ve taşlı.',
    },
  },
  {
    id: 'ist-heybeliada', districtId: 'islands', category: 'nature', gem: true, paid: false,
    lat: 40.8780, lng: 29.0920, minutes: 180,
    name: { en: 'Heybeliada', ar: 'جزيرة هيبلي أدا', tr: 'Heybeliada' },
    description: {
      en: 'Quieter than Büyükada, with pine forest trails, swimming coves and the historic Halki Seminary on its hilltop.',
      ar: 'أهدأ من بيوك أدا: ممرات في غابات الصنوبر وخلجان للسباحة، ومدرسة "هالكي" اللاهوتية التاريخية على قمتها.',
      tr: 'Büyükada’dan daha sakin: çam ormanı patikaları, yüzme koyları ve tepesinde tarihi Heybeliada Ruhban Okulu.',
    },
    tip: {
      en: 'Walk to Değirmen Burnu for a picnic in the pines. It’s a local favourite.',
      ar: 'امشِ إلى "ديرمن بورنو" لنزهة بين الصنوبر؛ مكان مفضّل لدى الأهالي.',
      tr: 'Çamlar arasında piknik için Değirmen Burnu’na yürüyün; yerlilerin gözdesi.',
    },
  },
  {
    id: 'ist-burgazada', districtId: 'islands', category: 'museum', gem: true,
    lat: 40.8800, lng: 29.0660, minutes: 120,
    name: { en: 'Burgazada & Sait Faik’s house', ar: 'جزيرة بورغاز وبيت سعيد فائق', tr: 'Burgazada ve Sait Faik Müzesi' },
    description: {
      en: 'A tiny island where the beloved storyteller Sait Faik wrote his stories. His house is now a museum and the island is still a fishermen’s village.',
      ar: 'جزيرة صغيرة كتب فيها القاصّ المحبوب سعيد فائق قصصه، وبيته اليوم متحف، والجزيرة لا تزال قرية صيادين.',
      tr: 'Sevilen öykücü Sait Faik’in hikâyelerini yazdığı minik ada. Evi bugün müze, ada hâlâ bir balıkçı köyü.',
    },
    tip: {
      en: 'Few day-trippers stop here. Have fish at the harbour as the ferries pass.',
      ar: 'قليل من زوار اليوم الواحد يتوقفون هنا؛ تناول السمك عند الميناء والعبّارات تمرّ.',
      tr: 'Günübirlikçilerin azı burada iner. Vapurlar geçerken limanda balık yiyin.',
    },
  },
];
