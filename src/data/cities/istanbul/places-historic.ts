import type { Place } from '../../types';

/** Historic Peninsula (Sultanahmet & Eminönü), Fatih/Fener/Balat, Eyüp. */
export const historicPlaces: Place[] = [
  // ───────────────────────── Sultanahmet & Eminönü ─────────────────────────
  {
    id: 'ist-hagia-sophia', districtId: 'sultanahmet', category: 'mosque', must: true, paid: true,
    lat: 41.0086, lng: 28.9802, minutes: 75,
    name: { en: 'Hagia Sophia', ar: 'آيا صوفيا', tr: 'Ayasofya' },
    description: {
      en: 'Built by Justinian in 537, this giant dome was the largest building in the world for almost a thousand years: church, mosque, museum and mosque again.',
      ar: 'بناها الإمبراطور جستنيان عام 537، وظلت قبتها العملاقة أكبر مبنى في العالم قرابة ألف عام؛ كنيسة ثم مسجد ثم متحف ثم مسجد من جديد.',
      tr: 'Justinianus tarafından 537’de inşa edilen bu dev kubbe neredeyse bin yıl dünyanın en büyük yapısıydı: kilise, cami, müze ve yeniden cami.',
    },
    tip: {
      en: 'Go right at opening time and avoid Friday noon prayers. Shoulders and knees covered; women bring a scarf.',
      ar: 'اذهب مع وقت الافتتاح وتجنّب صلاة الجمعة. غطِّ الكتفين والركبتين، ويُستحسن أن تحمل النساء وشاحًا.',
      tr: 'Açılış saatinde gidin, cuma namazı saatinden kaçının. Omuz ve dizler kapalı olmalı; kadınlar eşarp getirsin.',
    },
  },
  {
    id: 'ist-blue-mosque', districtId: 'sultanahmet', category: 'mosque', must: true, paid: false,
    lat: 41.0054, lng: 28.9768, minutes: 40,
    name: { en: 'Blue Mosque (Sultan Ahmed)', ar: 'المسجد الأزرق (السلطان أحمد)', tr: 'Sultanahmet Camii' },
    description: {
      en: 'Six minarets and more than 20,000 hand-painted İznik tiles give this 17th-century mosque its famous blue glow.',
      ar: 'ستة مآذن وأكثر من عشرين ألف بلاطة إزنيق مرسومة يدويًا تمنح هذا المسجد العائد للقرن السابع عشر توهّجه الأزرق الشهير.',
      tr: 'Altı minaresi ve 20.000’den fazla el boyaması İznik çinisiyle bu 17. yüzyıl camisi ünlü mavi ışıltısını alır.',
    },
    tip: {
      en: 'It closes to visitors during the five daily prayers, so check prayer times and arrive 30 minutes after one ends.',
      ar: 'يُغلق أمام الزوار أثناء الصلوات الخمس؛ راجع مواقيت الصلاة وتعال بعد انتهاء إحداها بنصف ساعة.',
      tr: 'Beş vakit namaz sırasında ziyarete kapanır. Namaz vakitlerine bakın ve bir vakitten 30 dakika sonra gelin.',
    },
  },
  {
    id: 'ist-topkapi', districtId: 'sultanahmet', category: 'palace', must: true, paid: true,
    lat: 41.0115, lng: 28.9834, minutes: 180,
    name: { en: 'Topkapı Palace', ar: 'قصر طوب قابي', tr: 'Topkapı Sarayı' },
    description: {
      en: 'Home of the Ottoman sultans for nearly 400 years: courtyards, the Harem, the imperial treasury and holy relics, all above the Bosphorus.',
      ar: 'مقرّ السلاطين العثمانيين قرابة 400 عام: أفنية وحرملك وخزينة سلطانية وأمانات مقدسة، تطل جميعها على البوسفور.',
      tr: 'Yaklaşık 400 yıl Osmanlı padişahlarının evi: avlular, Harem, Hazine ve Kutsal Emanetler, hepsi Boğaz’a bakar.',
    },
    tip: {
      en: 'Closed on Tuesdays. Get the ticket that includes the Harem; it is the best part. Allow at least three hours.',
      ar: 'مغلق يوم الثلاثاء. اشترِ التذكرة التي تشمل الحرملك فهو أجمل ما فيه، وخصّص ثلاث ساعات على الأقل.',
      tr: 'Salı günleri kapalı. Harem dahil bileti alın, en güzel kısmı orası. En az üç saat ayırın.',
    },
  },
  {
    id: 'ist-basilica-cistern', districtId: 'sultanahmet', category: 'historic', must: true, paid: true,
    lat: 41.0084, lng: 28.9779, minutes: 45,
    name: { en: 'Basilica Cistern', ar: 'صهريج البازيليك', tr: 'Yerebatan Sarnıcı' },
    description: {
      en: 'A 6th-century underground forest of 336 columns lit in amber, with two mysterious Medusa heads at its far end.',
      ar: 'غابة تحت الأرض من 336 عمودًا تعود للقرن السادس، مضاءة بلون كهرماني، وفي نهايتها رأسا ميدوسا الغامضان.',
      tr: '6. yüzyıldan kalma, kehribar ışıkla aydınlatılmış 336 sütunlu bir yeraltı ormanı; en sonunda iki gizemli Medusa başı.',
    },
    tip: {
      en: 'Lines are shortest early morning. Ask about the evening ticket for fewer crowds and occasional concerts.',
      ar: 'الطوابير أقصر صباحًا. اسأل عن التذكرة المسائية لزحام أقل وحفلات موسيقية أحيانًا.',
      tr: 'Kuyruk en kısa sabah erken saatte. Daha az kalabalık ve ara sıra konserler için akşam biletini sorun.',
    },
  },
  {
    id: 'ist-hippodrome', districtId: 'sultanahmet', category: 'historic', paid: false,
    lat: 41.0060, lng: 28.9752, minutes: 20,
    name: { en: 'Hippodrome & the Obelisk', ar: 'ميدان السباق والمسلّة', tr: 'Hipodrom ve Dikilitaş' },
    description: {
      en: 'Once Constantinople’s chariot-racing arena. Today you can still see a 3,500-year-old Egyptian obelisk, the bronze Serpent Column and the German Fountain.',
      ar: 'كان ميدان سباق العربات في القسطنطينية. لا تزال هنا مسلة مصرية عمرها 3500 عام، والعمود الأفعواني البرونزي، والنافورة الألمانية.',
      tr: 'Bir zamanlar Konstantinopolis’in araba yarışı alanıydı. Bugün 3.500 yıllık Mısır dikilitaşı, Yılanlı Sütun ve Alman Çeşmesi hâlâ ayakta.',
    },
    tip: {
      en: 'Look at the obelisk’s marble base: it shows Emperor Theodosius watching the races from his box.',
      ar: 'تأمّل قاعدة المسلة الرخامية: إنها تصوّر الإمبراطور ثيودوسيوس وهو يشاهد السباقات من مقصورته.',
      tr: 'Dikilitaşın mermer kaidesine bakın: İmparator Theodosius’u locasından yarışları izlerken gösterir.',
    },
  },
  {
    id: 'ist-mosaic-museum', districtId: 'sultanahmet', category: 'museum', gem: true, paid: true,
    lat: 41.0055, lng: 28.9770, minutes: 35,
    name: { en: 'Great Palace Mosaic Museum', ar: 'متحف فسيفساء القصر الكبير', tr: 'Büyük Saray Mozaikleri Müzesi' },
    description: {
      en: 'Hidden behind the Arasta Bazaar: the surviving floor of the Byzantine emperors’ palace, with hunters, griffins and village scenes in tiny stones.',
      ar: 'مخبّأ خلف سوق أراستا: أرضية ما تبقى من قصر الأباطرة البيزنطيين، فيها صيادون وعنقاوات ومشاهد ريفية من حجارة دقيقة.',
      tr: 'Arasta Çarşısı’nın arkasında gizli: Bizans imparatorlarının sarayından kalan zemin; minik taşlarla avcılar, griffonlar ve köy sahneleri.',
    },
    tip: {
      en: 'Most people walk straight past it. It’s quiet, so give the details time.',
      ar: 'يمرّ معظم الناس بجانبه دون أن ينتبهوا. المكان هادئ، فخذ وقتك مع التفاصيل.',
      tr: 'Çoğu kişi önünden geçip gider. Sakin bir yer; detaylara zaman ayırın.',
    },
  },
  {
    id: 'ist-little-hagia-sophia', districtId: 'sultanahmet', category: 'mosque', gem: true, paid: false,
    lat: 41.0027, lng: 28.9727, minutes: 25,
    name: { en: 'Little Hagia Sophia', ar: 'آيا صوفيا الصغرى', tr: 'Küçük Ayasofya Camii' },
    description: {
      en: 'Built a few years before its famous big sister, this 6th-century church-turned-mosque is a peaceful, almost secret masterpiece with a shady tea garden.',
      ar: 'بُنيت قبل شقيقتها الكبرى الشهيرة ببضع سنوات؛ كنيسة من القرن السادس صارت مسجدًا، تحفة هادئة شبه سرّية ومعها حديقة شاي ظليلة.',
      tr: 'Ünlü ablasından birkaç yıl önce yapılmış 6. yüzyıl kilisesi, sonra cami. Huzurlu, neredeyse gizli bir başyapıt; gölgeli bir çay bahçesiyle.',
    },
    tip: {
      en: 'Walk down from the Blue Mosque through the old lanes and stop for çay in the madrasa courtyard.',
      ar: 'انزل إليها من المسجد الأزرق عبر الأزقة القديمة، واشرب الشاي في فناء المدرسة.',
      tr: 'Sultanahmet’ten eski sokaklardan inin, medrese avlusunda bir çay için.',
    },
  },
  {
    id: 'ist-sokollu', districtId: 'sultanahmet', category: 'mosque', gem: true, paid: false,
    lat: 41.0039, lng: 28.9716, minutes: 25,
    name: { en: 'Sokollu Mehmed Pasha Mosque', ar: 'مسجد صوقوللو محمد باشا', tr: 'Sokollu Mehmed Paşa Camii' },
    description: {
      en: 'A small Mimar Sinan jewel with some of the finest İznik tiles anywhere, and small fragments of the Black Stone of the Kaaba set above the door and mihrab.',
      ar: 'جوهرة صغيرة للمعمار سنان فيها من أروع بلاط إزنيق، وقطع صغيرة من الحجر الأسود مثبّتة فوق الباب والمحراب.',
      tr: 'Mimar Sinan’ın küçük bir mücevheri: en güzel İznik çinilerinden bazıları ve kapı ile mihrabın üstüne yerleştirilmiş Hacerülesved parçaları.',
    },
    tip: {
      en: 'It’s often locked between prayers. Come just before a prayer time or ask the caretaker kindly.',
      ar: 'غالبًا ما يكون مغلقًا بين الصلوات؛ تعال قبيل وقت الصلاة أو اطلب من القيّم بلطف.',
      tr: 'Namaz aralarında çoğu zaman kilitlidir. Vakitten hemen önce gelin ya da görevliye nazikçe sorun.',
    },
  },
  {
    id: 'ist-serefiye', districtId: 'sultanahmet', category: 'historic', gem: true,
    lat: 41.0081, lng: 28.9727, minutes: 25,
    name: { en: 'Şerefiye Cistern (Theodosius)', ar: 'صهريج شرفية (ثيودوسيوس)', tr: 'Şerefiye Sarnıcı' },
    description: {
      en: 'Even older than the Basilica Cistern (5th century). This small restored cistern hosts quiet light-and-sound projections on its columns.',
      ar: 'أقدم من صهريج البازيليك (القرن الخامس). صهريج صغير مرمَّم يُعرض فيه عرض ضوئي هادئ على أعمدته.',
      tr: 'Yerebatan’dan bile eski (5. yüzyıl). Restore edilmiş bu küçük sarnıçta sütunlara sakin ışık gösterileri yansıtılır.',
    },
    tip: {
      en: 'It’s a perfect alternative when Yerebatan has a long line. It’s only a 5-minute walk away.',
      ar: 'بديل مثالي حين يكون طابور صهريج البازيليك طويلًا، وهو على بُعد 5 دقائق سيرًا فقط.',
      tr: 'Yerebatan’ın kuyruğu uzunsa harika bir alternatif, sadece 5 dakika yürüme mesafesinde.',
    },
  },
  {
    id: 'ist-archaeology', districtId: 'sultanahmet', category: 'museum', paid: true,
    lat: 41.0117, lng: 28.9813, minutes: 90,
    name: { en: 'Istanbul Archaeology Museums', ar: 'متاحف إسطنبول الأثرية', tr: 'İstanbul Arkeoloji Müzeleri' },
    description: {
      en: 'Home of the breathtaking Alexander Sarcophagus and the Treaty of Kadesh, one of the oldest peace treaties ever found.',
      ar: 'تضمّ تابوت الإسكندر المذهل ومعاهدة قادش، إحدى أقدم معاهدات السلام المكتشفة.',
      tr: 'Nefes kesen İskender Lahdi’ne ve bilinen en eski barış antlaşmalarından Kadeş Antlaşması’na ev sahipliği yapar.',
    },
    tip: {
      en: 'Combine it with Topkapı and Gülhane Park. All three share the same walls.',
      ar: 'اجمعه مع قصر طوب قابي وحديقة كلخانة، فهي جميعًا داخل الأسوار نفسها.',
      tr: 'Topkapı ve Gülhane Parkı ile birleştirin; üçü de aynı surların içinde.',
    },
  },
  {
    id: 'ist-gulhane', districtId: 'sultanahmet', category: 'nature', paid: false,
    lat: 41.0130, lng: 28.9813, minutes: 40,
    name: { en: 'Gülhane Park', ar: 'حديقة كلخانة', tr: 'Gülhane Parkı' },
    description: {
      en: 'The palace’s former rose garden: plane trees, tulips in April, the Roman Goths’ Column, and tea gardens at the far end looking onto the Bosphorus.',
      ar: 'حديقة الورود السابقة للقصر: أشجار الدُّلب، وزهور التوليب في أبريل، وعمود القوط الروماني، وحدائق شاي في طرفها تطل على البوسفور.',
      tr: 'Sarayın eski gül bahçesi: çınarlar, nisanda laleler, Roma dönemi Gotlar Sütunu ve uçta Boğaz’a bakan çay bahçeleri.',
    },
    tip: {
      en: 'Walk all the way to the end for the Bosphorus view at the tea terraces.',
      ar: 'امشِ حتى آخرها لتستمتع بمنظر البوسفور من مصاطب الشاي.',
      tr: 'Çay bahçelerindeki Boğaz manzarası için sonuna kadar yürüyün.',
    },
  },
  {
    id: 'ist-grand-bazaar', districtId: 'sultanahmet', category: 'bazaar', must: true, paid: false,
    lat: 41.0107, lng: 28.9681, minutes: 90,
    name: { en: 'Grand Bazaar', ar: 'البازار الكبير (القبالي تشارشي)', tr: 'Kapalıçarşı' },
    description: {
      en: 'One of the oldest and largest covered markets in the world: over 60 streets and thousands of shops selling carpets, lamps, gold and leather.',
      ar: 'من أقدم وأكبر الأسواق المسقوفة في العالم: أكثر من 60 شارعًا وآلاف المحلات للسجاد والفوانيس والذهب والجلود.',
      tr: 'Dünyanın en eski ve en büyük kapalı çarşılarından: 60’tan fazla sokak, halı, lamba, altın ve deri satan binlerce dükkân.',
    },
    tip: {
      en: 'Closed on Sundays. Bargain with a smile, and look for the hidden hans (inner courtyards) around it.',
      ar: 'مغلق يوم الأحد. فاوض بابتسامة، وابحث عن الخانات المخفية (الأفنية الداخلية) من حوله.',
      tr: 'Pazar günleri kapalı. Gülümseyerek pazarlık yapın, etrafındaki gizli hanları keşfedin.',
    },
  },
  {
    id: 'ist-valide-han', districtId: 'sultanahmet', category: 'viewpoint', gem: true, paid: false,
    lat: 41.0118, lng: 28.9713, minutes: 30,
    name: { en: 'Büyük Valide Han rooftop', ar: 'سطح خان بيوك والدة', tr: 'Büyük Valide Han çatısı' },
    description: {
      en: 'A crumbling 17th-century caravanserai full of small workshops. Its rooftop gives one of the most cinematic views of the old city.',
      ar: 'خان قوافل متهالك من القرن السابع عشر مليء بالورش الصغيرة، ومن سطحه أحد أكثر المناظر سينمائية للمدينة القديمة.',
      tr: 'Küçük atölyelerle dolu, yıpranmış bir 17. yüzyıl kervansarayı. Çatısından eski şehrin en sinematik manzaralarından biri görünür.',
    },
    tip: {
      en: 'Roof access is unofficial: ask politely, a caretaker may guide you for a small tip. Be careful, there are no railings.',
      ar: 'الصعود للسطح غير رسمي: اسأل بلطف، وقد يرافقك أحد القيّمين مقابل إكرامية صغيرة. انتبه، لا توجد حواجز.',
      tr: 'Çatıya çıkış resmî değil: nazikçe sorun, bir görevli küçük bir bahşişle eşlik edebilir. Dikkat, korkuluk yok.',
    },
  },
  {
    id: 'ist-suleymaniye', districtId: 'sultanahmet', category: 'mosque', must: true, paid: false,
    lat: 41.0162, lng: 28.9639, minutes: 50,
    name: { en: 'Süleymaniye Mosque', ar: 'جامع السليمانية', tr: 'Süleymaniye Camii' },
    description: {
      en: 'Mimar Sinan’s masterpiece for Suleiman the Magnificent, crowning the city’s third hill. Suleiman and Hürrem rest in tombs in its garden.',
      ar: 'تحفة المعمار سنان للسلطان سليمان القانوني، تتوّج التلّ الثالث للمدينة، وفي حديقتها ضريحا سليمان وهُرّم.',
      tr: 'Mimar Sinan’ın Kanuni Sultan Süleyman için yaptığı başyapıt, şehrin üçüncü tepesini taçlandırır. Bahçesinde Süleyman ve Hürrem’in türbeleri var.',
    },
    tip: {
      en: 'Go to the back terrace for a Golden Horn view, then eat kuru fasulye (bean stew) on the street outside.',
      ar: 'اذهب إلى الشرفة الخلفية لمنظر القرن الذهبي، ثم تذوّق "كورو فاصوليا" (يخنة الفاصولياء) في الشارع المقابل.',
      tr: 'Haliç manzarası için arka terasa geçin, sonra karşı sokakta kuru fasulye yiyin.',
    },
  },
  {
    id: 'ist-rustem-pasha', districtId: 'sultanahmet', category: 'mosque', gem: true, paid: false,
    lat: 41.0177, lng: 28.9685, minutes: 25,
    name: { en: 'Rüstem Pasha Mosque', ar: 'مسجد رستم باشا', tr: 'Rüstem Paşa Camii' },
    description: {
      en: 'Hidden above the market shops, reached by a narrow staircase. Every surface is covered in İznik tiles, arguably the most beautiful tiles in the city.',
      ar: 'مخبّأ فوق محلات السوق ويُصعد إليه بدرج ضيق، وكل جدار فيه مكسو ببلاط إزنيق؛ ربما أجمل بلاط في المدينة.',
      tr: 'Çarşı dükkânlarının üstünde gizli, dar bir merdivenle çıkılır. Her yüzeyi İznik çinisi; belki de şehrin en güzel çinileri.',
    },
    tip: {
      en: 'The entrance is easy to miss: look for the stairs on Hasırcılar Street near the Spice Bazaar.',
      ar: 'من السهل أن يفوتك المدخل: ابحث عن الدرج في شارع حصيرجيلار قرب سوق التوابل.',
      tr: 'Girişi gözden kaçırmak kolay: Mısır Çarşısı yakınında Hasırcılar Caddesi’ndeki merdivenleri arayın.',
    },
  },
  {
    id: 'ist-spice-bazaar', districtId: 'sultanahmet', category: 'bazaar', must: true, paid: false,
    lat: 41.0166, lng: 28.9706, minutes: 45,
    name: { en: 'Spice Bazaar', ar: 'سوق التوابل (السوق المصري)', tr: 'Mısır Çarşısı' },
    description: {
      en: 'A 17th-century market bursting with the colours and scents of spices, Turkish delight, dried fruits and teas.',
      ar: 'سوق من القرن السابع عشر يفيض بألوان وروائح التوابل والحلقوم والفواكه المجففة والشاي.',
      tr: 'Baharat, lokum, kuru meyve ve çayların renk ve kokularıyla dolu 17. yüzyıl çarşısı.',
    },
    tip: {
      en: 'The streets behind it, where locals shop, are cheaper and even more lively.',
      ar: 'الشوارع خلفه حيث يتسوّق أهل المدينة أرخص وأكثر حيوية.',
      tr: 'Arkasındaki, yerlilerin alışveriş yaptığı sokaklar daha ucuz ve daha canlı.',
    },
  },
  {
    id: 'ist-balik-ekmek', districtId: 'sultanahmet', category: 'experience', paid: true,
    lat: 41.0172, lng: 28.9718, minutes: 30,
    name: { en: 'Fish sandwich at Eminönü', ar: 'سندويش السمك في أمين أونو', tr: 'Eminönü’nde balık ekmek' },
    description: {
      en: 'Grilled fish in bread, cooked right by the water while ferries come and go. A true Istanbul ritual.',
      ar: 'سمك مشوي في الخبز يُطهى على حافة الماء بينما تروح العبّارات وتجيء؛ طقس إسطنبولي أصيل.',
      tr: 'Vapurlar gelip giderken suyun kenarında pişen balık ekmek. Tam bir İstanbul ritüeli.',
    },
    tip: {
      en: 'Have it with a glass of şalgam (turnip juice) or pickle juice like the locals do.',
      ar: 'تناوله مع كأس من "شلغم" (عصير اللفت) أو ماء المخلل كما يفعل أهل المدينة.',
      tr: 'Yerliler gibi yanında şalgam ya da turşu suyu için.',
    },
  },
  {
    id: 'ist-sirkeci', districtId: 'sultanahmet', category: 'historic', gem: true, paid: false,
    lat: 41.0150, lng: 28.9770, minutes: 20,
    name: { en: 'Sirkeci Station (Orient Express)', ar: 'محطة سيركجي (قطار الشرق السريع)', tr: 'Sirkeci Garı (Şark Ekspresi)' },
    description: {
      en: 'The romantic 1890 terminus of the legendary Orient Express, with stained glass, a small railway museum and an old-world restaurant.',
      ar: 'المحطة الرومانسية الأخيرة لقطار الشرق السريع الأسطوري (1890)، بزجاجها الملوّن ومتحف صغير للسكك الحديدية ومطعم عتيق.',
      tr: 'Efsanevi Şark Ekspresi’nin 1890 tarihli romantik son durağı: vitraylar, küçük bir demiryolu müzesi ve eski usul bir restoran.',
    },
    tip: {
      en: 'Agatha Christie fans: the station restaurant is named after the train. Sit there for a coffee.',
      ar: 'لعشّاق أغاثا كريستي: مطعم المحطة يحمل اسم القطار؛ اجلس لتناول القهوة هناك.',
      tr: 'Agatha Christie hayranları: gar restoranı trenin adını taşır. Bir kahve için oturun.',
    },
  },

  // ───────────────────────── Fatih, Fener & Balat ─────────────────────────
  {
    id: 'ist-valens', districtId: 'fatih', category: 'historic', paid: false,
    lat: 41.0156, lng: 28.9550, minutes: 15,
    name: { en: 'Valens Aqueduct', ar: 'قناة فالنس المائية', tr: 'Bozdoğan Kemeri' },
    description: {
      en: 'Completed in 368 AD, these Roman arches carried water to the city for 1,500 years, and traffic still drives underneath.',
      ar: 'اكتملت عام 368م، ونقلت هذه الأقواس الرومانية الماء إلى المدينة طوال 1500 عام، ولا تزال السيارات تمرّ تحتها.',
      tr: 'MS 368’de tamamlanan bu Roma kemerleri 1.500 yıl şehre su taşıdı. Trafik hâlâ altından akıyor.',
    },
    tip: {
      en: 'Saraçhane Park at its foot is a good place to see the arches without the traffic.',
      ar: 'حديقة سراجخانة عند قاعدتها مكان مثالي لرؤية الأقواس بعيدًا عن الزحام.',
      tr: 'Dibindeki Saraçhane Parkı, kemerleri trafiksiz görmek için ideal.',
    },
  },
  {
    id: 'ist-zeyrek', districtId: 'fatih', category: 'mosque', gem: true, paid: false,
    lat: 41.0198, lng: 28.9566, minutes: 30,
    name: { en: 'Zeyrek Mosque (Pantokrator)', ar: 'مسجد زيرك (البانتوكراتور)', tr: 'Zeyrek Camii (Pantokrator)' },
    description: {
      en: 'A 12th-century Byzantine monastery-church in a sleepy neighbourhood of wooden houses, recently beautifully restored.',
      ar: 'كنيسة دير بيزنطية من القرن الثاني عشر في حيّ هادئ من البيوت الخشبية، رُمّمت مؤخرًا ترميمًا رائعًا.',
      tr: 'Ahşap evlerle dolu uykulu bir mahallede, son yıllarda güzelce restore edilmiş 12. yüzyıl Bizans manastır kilisesi.',
    },
    tip: {
      en: 'Have tea or lunch on the terrace of Zeyrekhane next door. The Golden Horn view is superb.',
      ar: 'اشرب الشاي أو تناول الغداء على شرفة "زيرك خانة" المجاورة؛ منظر القرن الذهبي رائع.',
      tr: 'Hemen yanındaki Zeyrekhane’nin terasında çay ya da öğle yemeği; Haliç manzarası muhteşem.',
    },
  },
  {
    id: 'ist-fatih-mosque', districtId: 'fatih', category: 'mosque', paid: false,
    lat: 41.0194, lng: 28.9497, minutes: 30,
    name: { en: 'Fatih Mosque', ar: 'جامع الفاتح', tr: 'Fatih Camii' },
    description: {
      en: 'Built on the site of the Church of the Holy Apostles. Mehmed the Conqueror, who took Constantinople in 1453, is buried in its garden.',
      ar: 'بُني مكان كنيسة الرسل المقدسين، وفي حديقته يرقد السلطان محمد الفاتح الذي فتح القسطنطينية عام 1453.',
      tr: 'Havariler Kilisesi’nin yerine inşa edildi. 1453’te İstanbul’u fetheden Fatih Sultan Mehmed bahçesindeki türbede yatıyor.',
    },
    tip: {
      en: 'On Wednesdays the huge Çarşamba street market fills the streets nearby. It’s very local and very lively.',
      ar: 'يوم الأربعاء يملأ سوق "تشارشامبا" الشعبي الضخم الشوارع المجاورة؛ تجربة محلية نابضة بالحياة.',
      tr: 'Çarşamba günleri dev Çarşamba Pazarı çevre sokakları doldurur. Tam yerli, çok canlı.',
    },
  },
  {
    id: 'ist-chora', districtId: 'fatih', category: 'mosque', must: true, paid: true,
    lat: 41.0313, lng: 28.9390, minutes: 50,
    name: { en: 'Chora (Kariye Mosque)', ar: 'خورا (جامع كاريه)', tr: 'Kariye Camii (Khora)' },
    description: {
      en: 'Home to the most beautiful Byzantine mosaics and frescoes in the world: golden scenes of the life of Mary and Jesus, glowing on every vault.',
      ar: 'تضمّ أجمل الفسيفساء واللوحات الجصية البيزنطية في العالم: مشاهد ذهبية من حياة مريم والمسيح تتلألأ في كل قبة.',
      tr: 'Dünyanın en güzel Bizans mozaik ve fresklerine ev sahipliği yapar: her tonozda parlayan Meryem ve İsa’nın hayatından altın sahneler.',
    },
    tip: {
      en: 'Walk along the Theodosian city walls nearby, then go down to Balat.',
      ar: 'تمشَّ بمحاذاة أسوار ثيودوسيوس القريبة، ثم انزل إلى بلاط.',
      tr: 'Yakındaki Theodosius surları boyunca yürüyün, sonra Balat’a inin.',
    },
  },
  {
    id: 'ist-tekfur', districtId: 'fatih', category: 'palace', gem: true, paid: true,
    lat: 41.0340, lng: 28.9407, minutes: 40,
    name: { en: 'Tekfur Palace Museum', ar: 'متحف قصر تكفور', tr: 'Tekfur Sarayı Müzesi' },
    description: {
      en: 'The last surviving Byzantine palace, built into the land walls. Later it became an Ottoman tile workshop, and its tiles are shown inside.',
      ar: 'آخر قصر بيزنطي باقٍ، مبنيّ داخل الأسوار البرية، تحوّل لاحقًا إلى ورشة عثمانية للبلاط ويعرض بلاطها في الداخل.',
      tr: 'Kara surlarına yaslanan, ayakta kalan son Bizans sarayı. Sonra Osmanlı çini atölyesine dönüştü; çinileri içeride sergileniyor.',
    },
    tip: {
      en: 'Climb to the top floor for views along the 1,600-year-old walls.',
      ar: 'اصعد إلى الطابق العلوي لتطلّ على الأسوار التي يبلغ عمرها 1600 عام.',
      tr: '1.600 yıllık surlar boyunca manzara için en üst kata çıkın.',
    },
  },
  {
    id: 'ist-fethiye', districtId: 'fatih', category: 'museum', gem: true, paid: true,
    lat: 41.0293, lng: 28.9465, minutes: 30,
    name: { en: 'Pammakaristos (Fethiye Museum)', ar: 'باماكاريستوس (متحف فتحية)', tr: 'Fethiye Müzesi (Pammakaristos)' },
    description: {
      en: 'A tiny chapel with golden Byzantine mosaics, often called a "mini-Chora", and almost always empty.',
      ar: 'مصلّى صغير بفسيفساء بيزنطية ذهبية، يُلقّب غالبًا بـ"خورا الصغيرة"، ويكاد يكون خاليًا دائمًا.',
      tr: 'Altın Bizans mozaikleriyle minicik bir şapel, sık sık "küçük Kariye" denir, neredeyse her zaman boştur.',
    },
    tip: {
      en: 'Look up at Christ Pantokrator in the dome, surrounded by twelve prophets.',
      ar: 'ارفع رأسك إلى صورة المسيح الضابط الكل في القبة، يحيط به اثنا عشر نبيًا.',
      tr: 'Kubbede on iki peygamberle çevrili Pantokrator İsa’ya bakın.',
    },
  },
  {
    id: 'ist-balat', districtId: 'fatih', category: 'neighborhood', must: true, paid: false,
    lat: 41.0306, lng: 28.9467, minutes: 90,
    name: { en: 'Balat’s colourful streets', ar: 'شوارع بلاط الملوّنة', tr: 'Balat’ın renkli sokakları' },
    description: {
      en: 'Rainbow-coloured houses on steep cobbled lanes, antique shops, quirky cafés and churches, synagogues and mosques side by side.',
      ar: 'بيوت بألوان قوس قزح على أزقة مرصوفة منحدرة، ومحلات تحف ومقاهٍ طريفة، وكنائس وكُنُس ومساجد متجاورة.',
      tr: 'Dik arnavut kaldırımlı sokaklarda gökkuşağı renkli evler, antikacılar, ilginç kafeler ve yan yana kilise, sinagog ve camiler.',
    },
    tip: {
      en: 'Kiremit Street is the famous photo spot. Go early before the crowds and be respectful, people live here.',
      ar: 'شارع "كيرميت" هو مكان الصور الشهير؛ اذهب باكرًا قبل الزحام واحترم السكان، فهذه بيوتهم.',
      tr: 'Kiremit Caddesi meşhur fotoğraf noktası. Kalabalıktan önce erkenden gidin ve saygılı olun, burada insanlar yaşıyor.',
    },
  },
  {
    id: 'ist-red-castle', districtId: 'fatih', category: 'historic', gem: true, paid: false,
    lat: 41.0290, lng: 28.9490, minutes: 15,
    name: { en: 'The "Red Castle" (Phanar Greek School)', ar: '"القلعة الحمراء" (المدرسة اليونانية في الفنار)', tr: '"Kırmızı Mektep" (Fener Rum Lisesi)' },
    description: {
      en: 'A huge red-brick school from 1881 towering over Fener like a castle. It is still a working school.',
      ar: 'مدرسة ضخمة من الطوب الأحمر تعود إلى 1881 تعلو حيّ الفنار كأنها قلعة، ولا تزال مدرسة تعمل حتى اليوم.',
      tr: '1881’den kalma, Fener’in üzerinde bir kale gibi yükselen dev kırmızı tuğla okul. Hâlâ eğitim veriyor.',
    },
    tip: {
      en: 'You can’t usually go in. The best view of it is from the waterfront park below.',
      ar: 'لا يُسمح عادةً بالدخول؛ أفضل منظر لها من حديقة الواجهة البحرية في الأسفل.',
      tr: 'Genelde içeri girilemez; en iyi manzara aşağıdaki sahil parkından.',
    },
  },
  {
    id: 'ist-iron-church', districtId: 'fatih', category: 'church', gem: true, paid: false,
    lat: 41.0310, lng: 28.9497, minutes: 20,
    name: { en: 'Bulgarian Iron Church', ar: 'الكنيسة الحديدية البلغارية', tr: 'Bulgar Demir Kilisesi' },
    description: {
      en: 'St. Stephen’s Church was made entirely of cast iron in Vienna, shipped down the Danube in pieces and assembled on the Golden Horn in 1898.',
      ar: 'كنيسة القديس ستيفان صُنعت بالكامل من الحديد المصبوب في فيينا، ونُقلت قطعًا عبر الدانوب وجُمّعت على القرن الذهبي عام 1898.',
      tr: 'Sveti Stefan Kilisesi tamamen dökme demirden Viyana’da yapıldı, parça parça Tuna’dan getirildi ve 1898’de Haliç kıyısında birleştirildi.',
    },
    tip: {
      en: 'Tap a wall gently: it really is metal. The gardens make a calm stop on the Fener–Balat walk.',
      ar: 'اطرق الجدار بلطف: إنه معدن فعلًا. حديقتها محطة هادئة في جولة الفنار وبلاط.',
      tr: 'Duvara hafifçe vurun: gerçekten metal. Bahçesi Fener–Balat yürüyüşünde sakin bir mola.',
    },
  },
  {
    id: 'ist-patriarchate', districtId: 'fatih', category: 'church', paid: false,
    lat: 41.0293, lng: 28.9520, minutes: 20,
    name: { en: 'Ecumenical Patriarchate (St. George)', ar: 'البطريركية المسكونية (كنيسة القديس جاورجيوس)', tr: 'Fener Rum Patrikhanesi (Aya Yorgi)' },
    description: {
      en: 'The spiritual centre of Orthodox Christianity worldwide since the 17th century, with a richly gilded iconostasis.',
      ar: 'المركز الروحي للمسيحية الأرثوذكسية حول العالم منذ القرن السابع عشر، بحاجز أيقونات مُذهّب فاخر.',
      tr: '17. yüzyıldan beri dünya Ortodoksluğunun manevi merkezi; zengin yaldızlı bir ikonostasisi var.',
    },
    tip: {
      en: 'Dress modestly and keep quiet, as services are often going on.',
      ar: 'ارتدِ ملابس محتشمة والتزم الهدوء، فكثيرًا ما تُقام الصلوات.',
      tr: 'Ayinler sık yapılır; edepli giyinin ve sessiz olun.',
    },
  },
  {
    id: 'ist-yedikule', districtId: 'fatih', category: 'historic', gem: true, paid: true,
    lat: 40.9935, lng: 28.9230, minutes: 50,
    name: { en: 'Yedikule Fortress', ar: 'قلعة يديكولة (الأبراج السبعة)', tr: 'Yedikule Hisarı' },
    description: {
      en: 'The "Fortress of Seven Towers" joins the Byzantine Golden Gate to Ottoman towers. It was once a treasury and a notorious prison.',
      ar: '"قلعة الأبراج السبعة" تجمع البوابة الذهبية البيزنطية بأبراج عثمانية، وكانت خزينةً وسجنًا سيّئ السمعة.',
      tr: '"Yedi Kuleli Hisar", Bizans’ın Altın Kapı’sını Osmanlı kuleleriyle birleştirir; bir zamanlar hazine ve meşhur bir zindandı.',
    },
    tip: {
      en: 'Far from the tourist trail. Climb the walls for views of the sea of Marmara and the land walls.',
      ar: 'بعيدة عن مسارات السياح؛ اصعد الأسوار لتطلّ على بحر مرمرة والأسوار البرية.',
      tr: 'Turist rotasından uzak. Marmara ve kara surları manzarası için surlara çıkın.',
    },
  },

  // ───────────────────────── Eyüp & the Golden Horn ─────────────────────────
  {
    id: 'ist-eyup-sultan', districtId: 'eyup', category: 'mosque', must: true, paid: false,
    lat: 41.0477, lng: 28.9338, minutes: 40,
    name: { en: 'Eyüp Sultan Mosque', ar: 'جامع أبي أيوب الأنصاري', tr: 'Eyüp Sultan Camii' },
    description: {
      en: 'One of the holiest sites in Türkiye: the resting place of Abu Ayyub al-Ansari, companion and standard-bearer of the Prophet Muhammad (peace be upon him).',
      ar: 'من أقدس الأماكن في تركيا: مثوى الصحابي الجليل أبي أيوب الأنصاري رضي الله عنه، حامل لواء النبي صلى الله عليه وسلم.',
      tr: 'Türkiye’nin en kutsal mekânlarından: Hz. Muhammed’in (s.a.v.) sancaktarı Ebû Eyyûb el-Ensârî’nin türbesi.',
    },
    tip: {
      en: 'Very busy on Fridays and religious holidays, but that’s also when the atmosphere is most moving.',
      ar: 'مزدحم جدًا أيام الجمعة والأعياد، لكن الأجواء حينها تكون أكثر روحانية وتأثيرًا.',
      tr: 'Cuma ve bayramlarda çok kalabalık olur, ama atmosfer de en etkileyici o zaman.',
    },
  },
  {
    id: 'ist-pierre-loti', districtId: 'eyup', category: 'viewpoint', paid: false,
    lat: 41.0533, lng: 28.9339, minutes: 45,
    name: { en: 'Pierre Loti Hill', ar: 'تلة بيير لوتي', tr: 'Pierre Loti Tepesi' },
    description: {
      en: 'A hilltop café named after the French novelist who loved it, with a sweeping view down the whole Golden Horn.',
      ar: 'مقهى على قمة تلة يحمل اسم الروائي الفرنسي الذي عشقه، بإطلالة بانورامية على القرن الذهبي كله.',
      tr: 'Burayı seven Fransız romancının adını taşıyan tepe kafesi; tüm Haliç’e uzanan geniş bir manzara.',
    },
    tip: {
      en: 'Take the cable car up and walk down through the old Eyüp cemetery. Come at sunset.',
      ar: 'اصعد بالتلفريك وانزل مشيًا عبر مقبرة أيوب القديمة، والأجمل عند الغروب.',
      tr: 'Teleferikle çıkın, eski Eyüp mezarlığının içinden yürüyerek inin. Gün batımında gelin.',
    },
  },
  {
    id: 'ist-rahmi-koc', districtId: 'eyup', category: 'museum', gem: true, paid: true,
    lat: 41.0423, lng: 28.9490, minutes: 120,
    name: { en: 'Rahmi M. Koç Museum', ar: 'متحف رحمي م. كوتش', tr: 'Rahmi M. Koç Müzesi' },
    description: {
      en: 'An enormous, joyful museum of trains, planes, submarines, classic cars and old machines, set in an Ottoman anchor foundry.',
      ar: 'متحف ضخم مبهج للقطارات والطائرات والغواصات والسيارات الكلاسيكية والآلات القديمة، داخل مسبك مراسٍ عثماني.',
      tr: 'Bir Osmanlı çapa dökümhanesinde trenler, uçaklar, denizaltılar, klasik arabalar ve eski makinelerle dolu kocaman, neşeli bir müze.',
    },
    tip: {
      en: 'Brilliant with kids. Check opening days before you go, and reach it by the Golden Horn ferry.',
      ar: 'رائع مع الأطفال. تحقّق من أيام الافتتاح قبل الذهاب، واذهب إليه بعبّارة القرن الذهبي.',
      tr: 'Çocuklarla harika. Gitmeden açık günleri kontrol edin ve Haliç vapuruyla ulaşın.',
    },
  },
  {
    id: 'ist-santral', districtId: 'eyup', category: 'museum', gem: true,
    lat: 41.0660, lng: 28.9460, minutes: 60,
    name: { en: 'santralistanbul Energy Museum', ar: 'متحف الطاقة سانترال إسطنبول', tr: 'santralistanbul Enerji Müzesi' },
    description: {
      en: 'The Ottoman Empire’s first power plant, now an industrial museum with giant turbines and a steampunk control room, on a university campus.',
      ar: 'أول محطة كهرباء في الدولة العثمانية، صارت متحفًا صناعيًا بتوربينات عملاقة وغرفة تحكّم بطابع "ستيم بانك" داخل حرم جامعي.',
      tr: 'Osmanlı’nın ilk elektrik santrali, bugün dev türbinleri ve steampunk kontrol odasıyla bir üniversite kampüsünde endüstri müzesi.',
    },
    tip: {
      en: 'Almost no tourists come here. Photographers love the control room.',
      ar: 'لا يكاد يأتيه السياح، والمصوّرون يعشقون غرفة التحكم.',
      tr: 'Neredeyse hiç turist gelmez. Fotoğrafçılar kontrol odasına bayılır.',
    },
  },
];
