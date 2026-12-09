import type { Place } from '../../types';

/** Beyoğlu/Galata/Karaköy, Beşiktaş & the Bosphorus shore, Upper Bosphorus. */
export const europeanPlaces: Place[] = [
  // ───────────────────────── Beyoğlu, Galata & Karaköy ─────────────────────────
  {
    id: 'ist-galata-bridge', districtId: 'beyoglu', category: 'experience', paid: false,
    lat: 41.0201, lng: 28.9735, minutes: 30,
    name: { en: 'Walk the Galata Bridge', ar: 'المشي على جسر غلطة', tr: 'Galata Köprüsü’nde yürüyüş' },
    description: {
      en: 'Rows of fishermen cast their lines over the Golden Horn while trams, ferries and seagulls pass. Mosques fill the skyline behind you.',
      ar: 'صفوف من الصيادين يرمون صنانيرهم فوق القرن الذهبي بينما تمرّ الترامات والعبّارات والنوارس، والمآذن ترسم الأفق خلفك.',
      tr: 'Tramvaylar, vapurlar ve martılar geçerken balıkçılar oltalarını Haliç’e atar; arkanızda silueti camiler doldurur.',
    },
    tip: {
      en: 'Cross at golden hour. The lower deck has fish restaurants right on the water.',
      ar: 'اعبر الجسر في الساعة الذهبية قبل الغروب، وفي الطابق السفلي مطاعم سمك على الماء مباشرة.',
      tr: 'Altın saatte geçin. Alt katta tam suyun üstünde balık restoranları var.',
    },
  },
  {
    id: 'ist-arap-mosque', districtId: 'beyoglu', category: 'mosque', gem: true, paid: false,
    lat: 41.0237, lng: 28.9715, minutes: 20,
    name: { en: 'Arap Mosque', ar: 'جامع العرب', tr: 'Arap Camii' },
    description: {
      en: 'A former 14th-century Dominican church in Galata. Its minaret is a Gothic bell tower, and you won’t find another one like it in Istanbul.',
      ar: 'كنيسة دومينيكانية سابقة من القرن الرابع عشر في غلطة، مئذنتها برج أجراس قوطي فريد لا مثيل له في إسطنبول.',
      tr: 'Galata’da 14. yüzyıldan kalma eski bir Dominiken kilisesi. Minaresi bir Gotik çan kulesi; İstanbul’da bir benzeri yok.',
    },
    tip: {
      en: 'Wander the old Perşembe Pazarı hardware streets around it. It’s an authentic slice of Galata.',
      ar: 'تجوّل في شوارع "برشمبه بازاري" للأدوات المعدنية من حوله؛ قطعة أصيلة من غلطة.',
      tr: 'Etrafındaki eski Perşembe Pazarı hırdavatçı sokaklarında dolaşın; Galata’nın otantik bir parçası.',
    },
  },
  {
    id: 'ist-kilic-ali-hamam', districtId: 'beyoglu', category: 'experience', gem: true, paid: true,
    lat: 41.0268, lng: 28.9810, minutes: 90,
    name: { en: 'Kılıç Ali Pasha Hamam', ar: 'حمّام قليج علي باشا', tr: 'Kılıç Ali Paşa Hamamı' },
    description: {
      en: 'A 16th-century Mimar Sinan bathhouse, restored with great care. A real Turkish bath under a light-filled dome.',
      ar: 'حمّام من القرن السادس عشر من تصميم المعمار سنان، رُمّم بعناية فائقة؛ حمّام تركي حقيقي تحت قبة مغمورة بالضوء.',
      tr: 'Özenle restore edilmiş 16. yüzyıl Mimar Sinan hamamı. Işıkla dolu bir kubbenin altında gerçek bir Türk hamamı.',
    },
    tip: {
      en: 'Book ahead. Some hours are for women only and some for men only, so check the schedule.',
      ar: 'احجز مسبقًا. بعض الساعات مخصصة للنساء وبعضها للرجال، فراجع الجدول.',
      tr: 'Önceden rezervasyon yapın. Bazı saatler kadınlara, bazıları erkeklere ayrılmış; programa bakın.',
    },
  },
  {
    id: 'ist-istanbul-modern', districtId: 'beyoglu', category: 'museum', paid: true,
    lat: 41.0256, lng: 28.9825, minutes: 90,
    name: { en: 'Istanbul Modern', ar: 'متحف إسطنبول للفن الحديث', tr: 'İstanbul Modern' },
    description: {
      en: 'Türkiye’s leading modern art museum, in a shimmering Renzo Piano building right on the Bosphorus.',
      ar: 'أبرز متاحف الفن الحديث في تركيا، في مبنى لامع من تصميم رينزو بيانو على ضفة البوسفور مباشرة.',
      tr: 'Türkiye’nin önde gelen modern sanat müzesi, Boğaz’ın hemen kıyısında Renzo Piano imzalı ışıltılı bir binada.',
    },
    tip: {
      en: 'The café terrace has one of the best waterside views in Karaköy.',
      ar: 'شرفة المقهى فيها من أجمل الإطلالات المائية في كاراكوي.',
      tr: 'Kafe terası Karaköy’ün en güzel deniz manzaralarından birine sahip.',
    },
  },
  {
    id: 'ist-salt-galata', districtId: 'beyoglu', category: 'museum', gem: true, paid: false,
    lat: 41.0236, lng: 28.9750, minutes: 45,
    name: { en: 'SALT Galata', ar: 'سالت غلطة', tr: 'SALT Galata' },
    description: {
      en: 'The grand 1890s Ottoman Bank building is now a free cultural centre, with a research library, exhibitions and the old bank vaults.',
      ar: 'مبنى البنك العثماني الفخم من تسعينيات القرن التاسع عشر صار مركزًا ثقافيًا مجانيًا: مكتبة بحثية ومعارض وخزائن البنك القديمة.',
      tr: '1890’lardan kalma görkemli Osmanlı Bankası binası bugün ücretsiz bir kültür merkezi: araştırma kütüphanesi, sergiler ve eski banka kasaları.',
    },
    tip: {
      en: 'Go down to the vaults, then rest in the beautiful reading room upstairs.',
      ar: 'انزل إلى الخزائن، ثم استرح في قاعة القراءة الجميلة في الطابق العلوي.',
      tr: 'Kasalara inin, sonra üst kattaki güzel okuma salonunda dinlenin.',
    },
  },
  {
    id: 'ist-kamondo', districtId: 'beyoglu', category: 'historic', gem: true, paid: false,
    lat: 41.0237, lng: 28.9746, minutes: 10,
    name: { en: 'Kamondo Stairs', ar: 'درج كاموندو', tr: 'Kamondo Merdivenleri' },
    description: {
      en: 'Elegant curving stairs from the 1870s, built by the Camondo banking family. They are one of Istanbul’s most photographed small details.',
      ar: 'درج أنيق متعرّج من سبعينيات القرن التاسع عشر بنته عائلة كاموندو المصرفية، ومن أكثر التفاصيل الصغيرة تصويرًا في إسطنبول.',
      tr: 'Bankacı Kamondo ailesinin 1870’lerde yaptırdığı zarif, kıvrımlı merdivenler. İstanbul’un en çok fotoğraflanan küçük detaylarından.',
    },
    tip: {
      en: 'Shoot from the top looking down to capture the double curve.',
      ar: 'صوّر من الأعلى إلى الأسفل لتلتقط الانحناءة المزدوجة.',
      tr: 'Çift kıvrımı yakalamak için yukarıdan aşağıya çekin.',
    },
  },
  {
    id: 'ist-galata-tower', districtId: 'beyoglu', category: 'viewpoint', must: true, paid: true,
    lat: 41.0256, lng: 28.9742, minutes: 45,
    name: { en: 'Galata Tower', ar: 'برج غلطة', tr: 'Galata Kulesi' },
    description: {
      en: 'A Genoese stone tower from 1348 with a 360° balcony over the Golden Horn, the old city and the Bosphorus.',
      ar: 'برج حجري جنوي من عام 1348 بشرفة دائرية 360° تطل على القرن الذهبي والمدينة القديمة والبوسفور.',
      tr: '1348’den kalma Ceneviz taş kulesi; Haliç, tarihi yarımada ve Boğaz’a 360° bakan bir balkon.',
    },
    tip: {
      en: 'The line is long at sunset. Go at opening time, or enjoy the tower from the cafés in the square.',
      ar: 'الطابور طويل وقت الغروب؛ اذهب مع الافتتاح أو استمتع بمنظر البرج من مقاهي الساحة.',
      tr: 'Gün batımında kuyruk uzun. Açılışta gidin ya da kuleyi meydandaki kafelerden seyredin.',
    },
  },
  {
    id: 'ist-tunel', districtId: 'beyoglu', category: 'experience', gem: true, paid: true,
    lat: 41.0270, lng: 28.9740, minutes: 10,
    name: { en: 'Ride the 1875 Tünel', ar: 'ركوب قطار "تونيل" (1875)', tr: '1875 Tünel’e binin' },
    description: {
      en: 'The world’s second-oldest underground railway after London’s. It’s a 90-second funicular ride from Karaköy up to Beyoğlu.',
      ar: 'ثاني أقدم قطار أنفاق في العالم بعد لندن: رحلة قطار جبلي مدتها 90 ثانية من كاراكوي صعودًا إلى بك أوغلو.',
      tr: 'Londra’dan sonra dünyanın en eski ikinci yeraltı treni: Karaköy’den Beyoğlu’na 90 saniyelik bir füniküler yolculuğu.',
    },
    tip: {
      en: 'It saves your legs climbing the hill. Use your Istanbulkart.',
      ar: 'يوفّر عليك صعود التلة؛ استخدم بطاقة "إسطنبول كارت".',
      tr: 'Yokuşu tırmanmaktan kurtarır. İstanbulkart’ınızı kullanın.',
    },
  },
  {
    id: 'ist-mevlevi', districtId: 'beyoglu', category: 'museum', gem: true, paid: true,
    lat: 41.0285, lng: 28.9740, minutes: 40,
    name: { en: 'Galata Mevlevi Lodge', ar: 'التكية المولوية في غلطة', tr: 'Galata Mevlevihanesi' },
    description: {
      en: 'A 15th-century whirling dervish lodge with a wooden semahane hall and a quiet garden cemetery. Real sema ceremonies are held here on some days.',
      ar: 'تكية للدراويش المولوية من القرن الخامس عشر، فيها قاعة سماع خشبية ومقبرة حديقة هادئة، وتُقام فيها مراسم السماع الحقيقية في بعض الأيام.',
      tr: '15. yüzyıldan kalma bir Mevlevi tekkesi: ahşap semahane ve sakin bir hazire. Bazı günler gerçek sema törenleri yapılır.',
    },
    tip: {
      en: 'Ask at the entrance about sema dates. This is a spiritual ceremony, not a show.',
      ar: 'اسأل عند المدخل عن مواعيد السماع؛ إنها شعيرة روحية لا عرضًا ترفيهيًا.',
      tr: 'Sema tarihlerini girişte sorun. Bu bir gösteri değil, manevi bir ayin.',
    },
  },
  {
    id: 'ist-museum-innocence', districtId: 'beyoglu', category: 'museum', gem: true, paid: true,
    lat: 41.0316, lng: 28.9787, minutes: 60,
    name: { en: 'Museum of Innocence', ar: 'متحف البراءة', tr: 'Masumiyet Müzesi' },
    description: {
      en: 'Nobel laureate Orhan Pamuk built a real museum for the objects in his novel, a moving time capsule of 1970s Istanbul.',
      ar: 'بنى الحائز على نوبل أورهان باموق متحفًا حقيقيًا لأغراض روايته؛ كبسولة زمنية مؤثرة لإسطنبول السبعينيات.',
      tr: 'Nobel ödüllü Orhan Pamuk romanındaki nesneler için gerçek bir müze kurdu; 1970’ler İstanbul’unun dokunaklı bir zaman kapsülü.',
    },
    tip: {
      en: 'Bring the novel: the ticket printed inside gets you in for free.',
      ar: 'أحضر الرواية معك: التذكرة المطبوعة بداخلها تُدخلك مجانًا.',
      tr: 'Romanı getirin: içindeki bilet sizi ücretsiz sokar.',
    },
  },
  {
    id: 'ist-cukurcuma', districtId: 'beyoglu', category: 'neighborhood', gem: true, paid: false,
    lat: 41.0310, lng: 28.9805, minutes: 60,
    name: { en: 'Çukurcuma & Cihangir', ar: 'تشوكورجوما وجيهانغير', tr: 'Çukurcuma ve Cihangir' },
    description: {
      en: 'Bohemian hills of antique shops, vintage stores, street cats and terrace cafés, where artists and writers live.',
      ar: 'تلال بوهيمية من محلات التحف والأغراض العتيقة وقطط الشوارع ومقاهي الشرفات، حيث يسكن الفنانون والكتّاب.',
      tr: 'Antikacılar, vintage dükkânlar, sokak kedileri ve teras kafelerle bohem tepeler; sanatçılar ve yazarlar burada yaşar.',
    },
    tip: {
      en: 'Have breakfast in Cihangir, then follow Çukurcuma Street downhill shop by shop.',
      ar: 'افطر في جيهانغير، ثم انزل شارع تشوكورجوما متنقّلًا من محل إلى آخر.',
      tr: 'Cihangir’de kahvaltı yapın, sonra Çukurcuma Caddesi’ni dükkân dükkân aşağı inin.',
    },
  },
  {
    id: 'ist-pera-museum', districtId: 'beyoglu', category: 'museum', paid: true,
    lat: 41.0317, lng: 28.9755, minutes: 60,
    name: { en: 'Pera Museum', ar: 'متحف بيرا', tr: 'Pera Müzesi' },
    description: {
      en: 'Home of "The Tortoise Trainer" by Osman Hamdi Bey, Türkiye’s most famous painting, plus Orientalist art and Anatolian weights and measures.',
      ar: 'يضمّ لوحة "مدرّب السلاحف" لعثمان حمدي بك، أشهر لوحة في تركيا، إلى جانب الفن الاستشراقي والأوزان والمقاييس الأناضولية.',
      tr: 'Türkiye’nin en ünlü tablosu, Osman Hamdi Bey’in "Kaplumbağa Terbiyecisi" burada; Oryantalist resimler ve Anadolu ağırlık ve ölçüleriyle.',
    },
    tip: {
      en: 'Check what temporary exhibition is on. They’re often world-class.',
      ar: 'تحقّق من المعرض المؤقت المقام؛ غالبًا ما يكون بمستوى عالمي.',
      tr: 'Hangi geçici serginin olduğuna bakın; çoğu zaman dünya çapında oluyor.',
    },
  },
  {
    id: 'ist-st-antoine', districtId: 'beyoglu', category: 'church', gem: true, paid: false,
    lat: 41.0322, lng: 28.9768, minutes: 15,
    name: { en: 'St. Anthony of Padua Church', ar: 'كنيسة القديس أنطونيوس البادوي', tr: 'Sent Antuan Kilisesi' },
    description: {
      en: 'Istanbul’s largest Catholic church, a red-brick neo-Gothic surprise hiding behind a courtyard on busy İstiklal Avenue.',
      ar: 'أكبر كنيسة كاثوليكية في إسطنبول، مفاجأة قوطية حديثة من الطوب الأحمر تختبئ خلف فناء في شارع الاستقلال المزدحم.',
      tr: 'İstanbul’un en büyük Katolik kilisesi, kalabalık İstiklal Caddesi’nde bir avlunun arkasına saklanmış kırmızı tuğlalı neo-Gotik bir sürpriz.',
    },
    tip: {
      en: 'It’s a peaceful break from the crowds on İstiklal. Visitors are welcome outside services.',
      ar: 'استراحة هادئة من زحام شارع الاستقلال، والزوار مرحّب بهم خارج أوقات القدّاس.',
      tr: 'İstiklal kalabalığından huzurlu bir mola. Ayin saatleri dışında ziyaretçilere açık.',
    },
  },
  {
    id: 'ist-istiklal', districtId: 'beyoglu', category: 'neighborhood', must: true, paid: false,
    lat: 41.0340, lng: 28.9780, minutes: 90,
    name: { en: 'İstiklal Avenue & the red tram', ar: 'شارع الاستقلال والترام الأحمر', tr: 'İstiklal Caddesi ve nostaljik tramvay' },
    description: {
      en: 'A buzzing 1.4 km pedestrian avenue of 19th-century façades, arcades, bookshops and music, with the nostalgic red tram rolling through.',
      ar: 'شارع للمشاة بطول 1.4 كم يعجّ بالحياة: واجهات من القرن التاسع عشر وممرات ومكتبات وموسيقى، والترام الأحمر الحنين يشقّه.',
      tr: '19. yüzyıl cepheleri, pasajları, kitapçıları ve müziğiyle 1,4 km’lik hareketli bir yaya caddesi; içinden kırmızı nostaljik tramvay geçer.',
    },
    tip: {
      en: 'Step into Çiçek Pasajı and the side passages. The real charm is off the main street.',
      ar: 'ادخل "تشيتشك باساجي" والممرات الجانبية؛ السحر الحقيقي بعيدًا عن الشارع الرئيسي.',
      tr: 'Çiçek Pasajı’na ve yan pasajlara girin; asıl büyü ana caddenin dışında.',
    },
  },

  // ───────────────────────── Beşiktaş & the Bosphorus shore ─────────────────────────
  {
    id: 'ist-dolmabahce', districtId: 'besiktas', category: 'palace', must: true, paid: true,
    lat: 41.0391, lng: 29.0004, minutes: 120,
    name: { en: 'Dolmabahçe Palace', ar: 'قصر دولمة بهجة', tr: 'Dolmabahçe Sarayı' },
    description: {
      en: 'A dazzling 19th-century palace of crystal and gold on the Bosphorus. Atatürk passed away here in 1938, and the clocks still show 9:05.',
      ar: 'قصر مبهر من القرن التاسع عشر من الكريستال والذهب على البوسفور، توفي فيه أتاتورك عام 1938 ولا تزال ساعاته تشير إلى 9:05.',
      tr: 'Boğaz kıyısında kristal ve altından göz kamaştırıcı bir 19. yüzyıl sarayı. Atatürk 1938’de burada vefat etti; saatler hâlâ 9.05’i gösterir.',
    },
    tip: {
      en: 'Usually closed on Mondays. Don’t miss the 4.5-tonne crystal chandelier in the ceremonial hall.',
      ar: 'يُغلق عادةً يوم الاثنين. لا تفوّت الثريّا الكريستالية التي تزن 4.5 طن في قاعة المراسم.',
      tr: 'Genellikle pazartesi kapalı. Muayede Salonu’ndaki 4,5 tonluk kristal avizeyi kaçırmayın.',
    },
  },
  {
    id: 'ist-naval-museum', districtId: 'besiktas', category: 'museum', gem: true, paid: true,
    lat: 41.0420, lng: 29.0070, minutes: 60,
    name: { en: 'Istanbul Naval Museum', ar: 'متحف إسطنبول البحري', tr: 'İstanbul Deniz Müzesi' },
    description: {
      en: 'The sultans’ ornate imperial caïques, long gilded rowing boats, are displayed in a dramatic hall. It’s one of the city’s most underrated museums.',
      ar: 'زوارق السلاطين الإمبراطورية المزخرفة، وهي قوارب تجديف طويلة مذهّبة، معروضة في قاعة مهيبة؛ من أكثر متاحف المدينة استحقاقًا للاهتمام.',
      tr: 'Padişahların süslü, yaldızlı saltanat kayıkları etkileyici bir salonda sergileniyor. Şehrin en hak ettiği ilgiyi görmeyen müzelerinden.',
    },
    tip: {
      en: 'It’s right by the Beşiktaş ferry pier, so it’s easy to combine with Dolmabahçe.',
      ar: 'يقع بجوار رصيف عبّارات بشكتاش مباشرة، فيسهل جمعه مع قصر دولمة بهجة.',
      tr: 'Beşiktaş iskelesinin hemen yanında; Dolmabahçe ile birleştirmesi kolay.',
    },
  },
  {
    id: 'ist-yildiz-park', districtId: 'besiktas', category: 'nature', gem: true, paid: false,
    lat: 41.0490, lng: 29.0130, minutes: 60,
    name: { en: 'Yıldız Park', ar: 'حديقة يلدز', tr: 'Yıldız Parkı' },
    description: {
      en: 'The former imperial gardens: a green hill of old trees, ponds and Ottoman pavilions where locals come for weekend breakfast.',
      ar: 'الحدائق الإمبراطورية السابقة: تلة خضراء من الأشجار المعمّرة والبرك والأجنحة العثمانية، يقصدها الأهالي لفطور عطلة نهاية الأسبوع.',
      tr: 'Eski saray bahçeleri: yaşlı ağaçlar, havuzlar ve Osmanlı köşkleriyle yeşil bir tepe; yerliler hafta sonu kahvaltısına gelir.',
    },
    tip: {
      en: 'Have breakfast at the Malta Köşkü pavilion, with a view through the trees to the Bosphorus.',
      ar: 'تناول الفطور في جناح "مالطا كوشكو" مع منظر البوسفور بين الأشجار.',
      tr: 'Ağaçların arasından Boğaz’a bakan Malta Köşkü’nde kahvaltı yapın.',
    },
  },
  {
    id: 'ist-ortakoy', districtId: 'besiktas', category: 'mosque', must: true, paid: false,
    lat: 41.0473, lng: 29.0270, minutes: 45,
    name: { en: 'Ortaköy Mosque & kumpir', ar: 'جامع أورتاكوي والكومبير', tr: 'Ortaköy Camii ve kumpir' },
    description: {
      en: 'An elegant baroque mosque sitting right on the water under the Bosphorus Bridge. It’s the classic postcard shot.',
      ar: 'مسجد باروكي أنيق يجلس على حافة الماء تحت جسر البوسفور؛ صورة البطاقة البريدية الكلاسيكية.',
      tr: 'Boğaz Köprüsü’nün altında, tam suyun kıyısında zarif bir barok cami. Klasik kartpostal karesi.',
    },
    tip: {
      en: 'Then eat a kumpir (stuffed baked potato) and a waffle from the stalls behind the square.',
      ar: 'بعدها تذوّق "كومبير" (بطاطا مخبوزة محشوة) ووافل من الأكشاك خلف الساحة.',
      tr: 'Ardından meydanın arkasındaki tezgâhlardan kumpir ve waffle yiyin.',
    },
  },
  {
    id: 'ist-arnavutkoy', districtId: 'besiktas', category: 'neighborhood', gem: true, paid: false,
    lat: 41.0680, lng: 29.0430, minutes: 60,
    name: { en: 'Arnavutköy & Bebek shore', ar: 'ساحل أرناؤوط كوي وبيبك', tr: 'Arnavutköy ve Bebek sahili' },
    description: {
      en: 'Rows of painted Ottoman wooden mansions (yalı) along the water, fish restaurants and one of the loveliest seaside walks in the city.',
      ar: 'صفوف من القصور الخشبية العثمانية الملوّنة (اليالي) على الماء، ومطاعم سمك، وواحد من أجمل ممرات المشي البحرية في المدينة.',
      tr: 'Su kenarında sıra sıra boyalı ahşap Osmanlı yalıları, balık restoranları ve şehrin en güzel sahil yürüyüşlerinden biri.',
    },
    tip: {
      en: 'Walk from Arnavutköy to Bebek, then get the famous almond cookies at a Bebek bakery.',
      ar: 'امشِ من أرناؤوط كوي إلى بيبك، ثم اشترِ بسكويت اللوز الشهير من أحد مخابز بيبك.',
      tr: 'Arnavutköy’den Bebek’e yürüyün, sonra Bebek’teki bir fırından meşhur bademli kurabiyeden alın.',
    },
  },
  {
    id: 'ist-rumeli-hisari', districtId: 'besiktas', category: 'historic', must: true, paid: true,
    lat: 41.0848, lng: 29.0560, minutes: 60,
    name: { en: 'Rumeli Fortress', ar: 'قلعة روملي حصار', tr: 'Rumeli Hisarı' },
    description: {
      en: 'Built in about four months in 1452 by Mehmed II to control the Bosphorus before the conquest. Its towers rise steeply above the strait.',
      ar: 'بناها محمد الفاتح في نحو أربعة أشهر عام 1452 للسيطرة على البوسفور قبيل الفتح، وأبراجها ترتفع بحدّة فوق المضيق.',
      tr: 'Fetihten önce Boğaz’ı kontrol etmek için Fatih Sultan Mehmed tarafından 1452’de yaklaşık dört ayda yapıldı. Kuleleri boğazın üstünde dikçe yükselir.',
    },
    tip: {
      en: 'Check if it’s open before going. Either way, the café-lined street below is lovely.',
      ar: 'تأكد من أنها مفتوحة قبل الذهاب؛ وفي كل الأحوال الشارع المليء بالمقاهي أسفلها جميل.',
      tr: 'Gitmeden açık mı diye kontrol edin. Her hâlükârda altındaki kafelerle dolu sokak çok güzel.',
    },
  },
  {
    id: 'ist-ashiyan', districtId: 'besiktas', category: 'museum', gem: true,
    lat: 41.0820, lng: 29.0520, minutes: 30,
    name: { en: 'Aşiyan Museum', ar: 'متحف آشيان', tr: 'Aşiyan Müzesi' },
    description: {
      en: 'Poet Tevfik Fikret’s hillside wooden house, now a small literary museum with one of the most peaceful Bosphorus views anywhere.',
      ar: 'بيت الشاعر توفيق فكرت الخشبي على سفح التلة، صار متحفًا أدبيًا صغيرًا بأحد أهدأ مناظر البوسفور على الإطلاق.',
      tr: 'Şair Tevfik Fikret’in yamaçtaki ahşap evi; bugün küçük bir edebiyat müzesi ve Boğaz’ın en huzurlu manzaralarından biri.',
    },
    tip: {
      en: 'Walk up from the shore. The garden is a perfect quiet stop.',
      ar: 'اصعد إليه مشيًا من الساحل؛ الحديقة محطة هدوء مثالية.',
      tr: 'Sahilden yürüyerek çıkın; bahçesi mükemmel bir sessiz mola.',
    },
  },
  {
    id: 'ist-emirgan', districtId: 'besiktas', category: 'nature', paid: false,
    lat: 41.1090, lng: 29.0530, minutes: 75,
    name: { en: 'Emirgan Park', ar: 'حديقة أميرغان', tr: 'Emirgan Korusu' },
    description: {
      en: 'One of the city’s largest parks, famous for its millions of tulips every April, with pavilions and lakes.',
      ar: 'من أكبر حدائق المدينة، مشهورة بملايين زهور التوليب كل أبريل، وفيها أجنحة وبحيرات.',
      tr: 'Şehrin en büyük parklarından; her nisan milyonlarca lalesiyle ünlü, köşkleri ve gölleriyle.',
    },
    tip: {
      en: 'Visit the Sakıp Sabancı Museum next door, known for Ottoman calligraphy and big international shows.',
      ar: 'زر متحف صاقب سابانجي المجاور، المعروف بالخط العثماني والمعارض العالمية الكبرى.',
      tr: 'Osmanlı hat sanatı ve büyük uluslararası sergileriyle bilinen yandaki Sakıp Sabancı Müzesi’ni de gezin.',
    },
  },

  // ───────────────────────── Upper Bosphorus & the North ─────────────────────────
  {
    id: 'ist-bosphorus-cruise', districtId: 'bosphorus', category: 'experience', must: true, paid: true,
    lat: 41.0177, lng: 28.9746, minutes: 360,
    name: { en: 'Full Bosphorus ferry cruise', ar: 'رحلة العبّارة الكاملة في البوسفور', tr: 'Uzun Boğaz Turu vapuru' },
    description: {
      en: 'The public ferry from Eminönü zig-zags between Europe and Asia all the way to Anadolu Kavağı near the Black Sea. Palaces, yalıs and fortresses slide past.',
      ar: 'العبّارة العامة من أمين أونو تتنقّل بين أوروبا وآسيا حتى أناضولو كاواغي قرب البحر الأسود، والقصور واليالي والقلاع تمرّ أمامك.',
      tr: 'Eminönü’nden kalkan şehir hatları vapuru Avrupa ile Asya arasında zikzak çizerek Karadeniz yakınındaki Anadolu Kavağı’na kadar gider; saraylar, yalılar ve hisarlar yanınızdan akar.',
    },
    tip: {
      en: 'Take the public Şehir Hatları ferry, not tour boats. Sit on the left side going up, and bring simit for the seagulls.',
      ar: 'اركب عبّارة "شهير هاتلاري" العامة لا القوارب السياحية، واجلس على الجانب الأيسر في الذهاب، واحمل السميت للنوارس.',
      tr: 'Tur teknesi değil, Şehir Hatları vapuruna binin. Giderken sol tarafta oturun, martılar için simit alın.',
    },
  },
  {
    id: 'ist-yoros', districtId: 'bosphorus', category: 'viewpoint', gem: true, paid: false,
    lat: 41.1795, lng: 29.0912, minutes: 60,
    name: { en: 'Yoros Castle', ar: 'قلعة يوروس', tr: 'Yoros Kalesi' },
    description: {
      en: 'Byzantine–Genoese ruins on a hilltop where the Bosphorus meets the Black Sea. It’s the end of the ferry line and a world away from the city.',
      ar: 'أطلال بيزنطية جنوية على قمة تلة حيث يلتقي البوسفور بالبحر الأسود؛ آخر خط العبّارة وعالم آخر بعيد عن صخب المدينة.',
      tr: 'Boğaz’ın Karadeniz’le buluştuğu tepede Bizans–Ceneviz kalıntıları. Vapur hattının sonu ve şehirden bambaşka bir dünya.',
    },
    tip: {
      en: 'Walk up from the Anadolu Kavağı pier (about 20 minutes), then have fried mussels by the water.',
      ar: 'اصعد مشيًا من رصيف أناضولو كاواغي (نحو 20 دقيقة)، ثم تذوّق بلح البحر المقلي على الماء.',
      tr: 'Anadolu Kavağı iskelesinden yürüyerek çıkın (yaklaşık 20 dk), sonra deniz kenarında midye tava yiyin.',
    },
  },
  {
    id: 'ist-belgrad-forest', districtId: 'bosphorus', category: 'nature', gem: true, paid: false,
    lat: 41.1830, lng: 28.9870, minutes: 120,
    name: { en: 'Belgrad Forest', ar: 'غابة بلغراد', tr: 'Belgrad Ormanı' },
    description: {
      en: 'A huge oak and beech forest with walking trails, picnic spots and old Ottoman water dams. It’s Istanbul’s green lungs.',
      ar: 'غابة شاسعة من البلوط والزان فيها ممرات للمشي وأماكن للنزهة وسدود مياه عثمانية قديمة؛ رئة إسطنبول الخضراء.',
      tr: 'Yürüyüş parkurları, piknik alanları ve eski Osmanlı bentleriyle dev bir meşe ve kayın ormanı. İstanbul’un yeşil akciğeri.',
    },
    tip: {
      en: 'Neşet Suyu is a popular starting point. Go on a weekday for a calmer forest.',
      ar: '"نشأت صويو" نقطة انطلاق شائعة؛ اذهب في يوم عمل لغابة أهدأ.',
      tr: 'Neşet Suyu popüler bir başlangıç noktası. Daha sakin bir orman için hafta içi gidin.',
    },
  },
  {
    id: 'ist-rumeli-feneri', districtId: 'bosphorus', category: 'viewpoint', gem: true, paid: false,
    lat: 41.2333, lng: 29.1120, minutes: 90,
    name: { en: 'Rumeli Feneri lighthouse', ar: 'منارة روملي فنري', tr: 'Rumeli Feneri' },
    description: {
      en: 'A fishing village and lighthouse at the very mouth of the Bosphorus, with wild cliffs, a small fortress and fresh fish.',
      ar: 'قرية صيادين ومنارة عند مدخل البوسفور تمامًا، بمنحدرات صخرية برّية وقلعة صغيرة وسمك طازج.',
      tr: 'Boğaz’ın tam ağzında bir balıkçı köyü ve deniz feneri: vahşi kayalıklar, küçük bir kale ve taze balık.',
    },
    tip: {
      en: 'Walk out onto the rocks around the lighthouse for wild Black Sea views. Wear proper shoes.',
      ar: 'امشِ على الصخور حول المنارة لتطلّ على البحر الأسود البرّي، وارتدِ حذاءً مناسبًا.',
      tr: 'Vahşi Karadeniz manzarası için fenerin etrafındaki kayalıklara yürüyün. Uygun ayakkabı giyin.',
    },
  },
];
