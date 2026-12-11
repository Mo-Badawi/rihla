import type { Activity } from '../../types';

/** Things to do, part 2: sports, family, workshops & food, calm, spiritual. */
export const activitiesMore: Activity[] = [
  // ───────────────────────── 🏹 Sports ─────────────────────────
  {
    id: 'act-archery', kind: 'activity', districtId: 'activities', category: 'sports', must: true, gem: true, sunnah: true, book: true, price: 1,
    lat: 41.0530, lng: 28.9640, minutes: 120, search: 'Okçular Vakfı Okmeydanı',
    name: { en: 'Traditional Turkish archery', ar: 'الرماية التركية التقليدية بالقوس', tr: 'Geleneksel Türk okçuluğu' },
    area: { en: 'Okmeydanı, the historic archers’ field (Beyoğlu)', ar: 'أوك ميداني، ميدان الرماة التاريخي (بك أوغلو)', tr: 'Okmeydanı, tarihi okçular meydanı (Beyoğlu)' },
    description: {
      en: 'Archery is a sunnah sport, and Ottoman archers trained on this very field for centuries; marble stones still mark record shots. Traditional archery foundations here run taster lessons with horn-style Turkish bows and thumb rings.',
      ar: 'الرماية من رياضات السنّة، وعلى هذا الميدان نفسه تدرّب الرماة العثمانيون قرونًا، ولا تزال شواهد رخامية تحدّد الرميات القياسية. تقدّم مؤسسات الرماية التقليدية هنا دروسًا تجريبية بالقوس التركي وخاتم الإبهام.',
      tr: 'Okçuluk sünnet bir spordur ve Osmanlı okçuları yüzyıllarca tam bu meydanda talim etti; rekor atışları hâlâ mermer menzil taşları gösterir. Buradaki geleneksel okçuluk vakıfları Türk yayı ve zihgirle tanışma dersleri verir.',
    },
    tip: {
      en: 'Book a lesson in advance, ideally a weekend morning. Ask them to show you the menzil stones and the tekke (archers’ lodge).',
      ar: 'احجز درسًا مسبقًا، والأفضل صباح عطلة نهاية الأسبوع. اطلب أن يُروك شواهد المنزل وتكية الرماة.',
      tr: 'Dersi önceden, tercihen hafta sonu sabahına ayırtın. Menzil taşlarını ve okçular tekkesini göstermelerini isteyin.',
    },
  },
  {
    id: 'act-football', kind: 'activity', districtId: 'activities', category: 'sports', book: true, price: 2,
    lat: 41.0394, lng: 29.0027, minutes: 180,
    name: { en: 'Feel a Süper Lig match atmosphere', ar: 'عِش أجواء مباراة في الدوري التركي', tr: 'Süper Lig maç atmosferini yaşayın' },
    area: { en: 'Beşiktaş, Fenerbahçe or Galatasaray stadiums', ar: 'ملاعب بشكتاش أو فنربهتشه أو غلطة سراي', tr: 'Beşiktaş, Fenerbahçe ya da Galatasaray stadyumları' },
    season: { en: 'August to May', ar: 'من أغسطس إلى مايو', tr: 'Ağustos–mayıs' },
    description: {
      en: 'Istanbul’s stadiums are among the loudest in the world. Even a regular league match is an unforgettable wall of noise; a derby is something else.',
      ar: 'ملاعب إسطنبول من أعلى الملاعب صوتًا في العالم؛ حتى مباراة عادية في الدوري جدار من الهتاف لا يُنسى، أما الديربي فشيء آخر.',
      tr: 'İstanbul stadyumları dünyanın en gürültülüleri arasında. Sıradan bir lig maçı bile unutulmaz bir ses duvarıdır; derbi ise bambaşka.',
    },
    tip: {
      en: 'Tickets need a Passolig card (foreigners can get one online with a passport). Avoid away-fan sections and leave the derby to locals if you have children.',
      ar: 'التذاكر تحتاج بطاقة Passolig (يستطيع الأجانب استخراجها عبر الإنترنت بجواز السفر). تجنّب مدرجات جماهير الضيوف، واترك الديربي إن كان معك أطفال.',
      tr: 'Bilet için Passolig kart gerekir (yabancılar pasaportla internetten alabilir). Deplasman tribünlerinden uzak durun; çocuklarla derbiye gitmeyin.',
    },
  },
  {
    id: 'act-climbing', kind: 'activity', districtId: 'activities', category: 'sports', price: 1,
    lat: 41.1100, lng: 29.0200, minutes: 120, search: 'tırmanış salonu İstanbul',
    name: { en: 'Indoor climbing & bouldering', ar: 'التسلّق الداخلي والبولدرينغ', tr: 'Kapalı tırmanış ve bouldering' },
    area: { en: 'Climbing gyms in Maslak, Kağıthane and Kadıköy', ar: 'صالات تسلّق في مسلك وكاغيت خانه وقاضي كوي', tr: 'Maslak, Kağıthane ve Kadıköy’deki tırmanış salonları' },
    description: {
      en: 'Modern climbing gyms with colour-coded routes for every level. Day passes include shoe rental and a short intro for first-timers.',
      ar: 'صالات تسلّق حديثة فيها مسارات ملوّنة لكل المستويات. التذكرة اليومية تشمل استئجار الحذاء وشرحًا قصيرًا للمبتدئين.',
      tr: 'Her seviyeye renk kodlu rotaları olan modern tırmanış salonları. Günlük giriş, ayakkabı kirası ve ilk kez gelenlere kısa bir tanıtım içerir.',
    },
    tip: {
      en: 'A perfect rainy-day plan. Weekday afternoons are the least crowded.',
      ar: 'خطة مثالية ليوم ممطر. عصر أيام العمل هو الأقل ازدحامًا.',
      tr: 'Yağmurlu gün için ideal plan. Hafta içi öğleden sonraları en tenha zamandır.',
    },
  },
  {
    id: 'act-escape', kind: 'activity', districtId: 'activities', category: 'sports', family: true, book: true, price: 1,
    lat: 40.9900, lng: 29.0270, minutes: 90, search: 'escape room İstanbul',
    name: { en: 'Escape room challenge', ar: 'تحدّي غرفة الهروب', tr: 'Kaçış odası' },
    area: { en: 'Kadıköy, Beşiktaş & Şişli', ar: 'قاضي كوي وبشكتاش وشيشلي', tr: 'Kadıköy, Beşiktaş ve Şişli' },
    description: {
      en: 'Istanbul has dozens of escape rooms, many in English, with Ottoman, detective and adventure themes. Sixty minutes to solve the puzzles and get out.',
      ar: 'في إسطنبول عشرات غرف الهروب، كثير منها بالإنجليزية، بمواضيع عثمانية وبوليسية ومغامرات. ستون دقيقة لحلّ الألغاز والخروج.',
      tr: 'İstanbul’da Osmanlı, dedektif ve macera temalı, çoğu İngilizce oynanabilen onlarca kaçış odası var. Bulmacaları çözüp çıkmak için 60 dakika.',
    },
    tip: {
      en: 'Pick a puzzle-based room rather than a horror one if you are with children.',
      ar: 'اختر غرفة تعتمد على الألغاز لا على الرعب إن كان معك أطفال.',
      tr: 'Çocuklarla iseniz korku yerine bulmaca odaklı bir oda seçin.',
    },
  },
  {
    id: 'act-ski', kind: 'activity', districtId: 'activities', category: 'sports', price: 2, dayTrip: true,
    lat: 40.6560, lng: 30.1250, minutes: 420, search: 'Kartepe Kayak Merkezi',
    name: { en: 'Ski or snowboard at Kartepe', ar: 'التزلّج على الثلج في كارتبه', tr: 'Kartepe’de kayak ya da snowboard' },
    area: { en: 'Kartepe ski centre, Kocaeli (≈120 km east)', ar: 'مركز كارتبه للتزلّج، قوجه إيلي (≈120 كم)', tr: 'Kartepe Kayak Merkezi, Kocaeli (≈120 km)' },
    season: { en: 'December to March, when there is snow', ar: 'من ديسمبر إلى مارس حين يتوفّر الثلج', tr: 'Aralık–mart, kar olduğunda' },
    description: {
      en: 'The nearest ski slopes to Istanbul: gentle runs, ski schools for beginners and views down to the Sea of Marmara on clear days.',
      ar: 'أقرب منحدرات تزلّج إلى إسطنبول: مسارات سهلة ومدارس تزلّج للمبتدئين وإطلالة على بحر مرمرة في الأيام الصافية.',
      tr: 'İstanbul’a en yakın kayak pistleri: yumuşak pistler, yeni başlayanlar için kayak okulları ve açık havada Marmara’ya uzanan manzara.',
    },
    tip: {
      en: 'Check the snow report before you leave; the season is short. Equipment can be rented at the base.',
      ar: 'تحقّق من نشرة الثلج قبل الانطلاق؛ الموسم قصير. يمكن استئجار المعدّات عند القاعدة.',
      tr: 'Yola çıkmadan kar raporuna bakın; sezon kısadır. Ekipman tesiste kiralanabilir.',
    },
  },

  // ───────────────────────── 🎡 Family & kids ─────────────────────────
  {
    id: 'act-isfanbul', kind: 'activity', districtId: 'activities', category: 'family', family: true, price: 2,
    lat: 41.0710, lng: 28.9230, minutes: 300, search: 'Isfanbul',
    name: { en: 'Isfanbul theme park', ar: 'مدينة ملاهي إسفنبول', tr: 'Isfanbul tema parkı' },
    area: { en: 'Eyüpsultan, by the Golden Horn', ar: 'أيوب سلطان، قرب القرن الذهبي', tr: 'Eyüpsultan, Haliç yakını' },
    description: {
      en: 'Turkey’s big theme park: roller coasters, a drop tower and water rides for thrill-seekers, plus gentle rides and shows for small children.',
      ar: 'أكبر مدينة ملاهٍ في تركيا: أفعوانيات وبرج سقوط حر وألعاب مائية لعشّاق الإثارة، وألعاب هادئة للأطفال الصغار.',
      tr: 'Türkiye’nin büyük tema parkı: heyecan arayanlara hız trenleri, serbest düşüş kulesi ve su oyunları; küçük çocuklara sakin oyuncaklar.',
    },
    tip: {
      en: 'Buy tickets online and arrive at opening time; queues for the big coasters build fast in the afternoon.',
      ar: 'اشترِ التذاكر عبر الإنترنت وتعال وقت الافتتاح؛ تطول طوابير الأفعوانيات بسرعة بعد الظهر.',
      tr: 'Biletleri internetten alın ve açılışta gelin; büyük trenlerin kuyruğu öğleden sonra hızla uzar.',
    },
  },
  {
    id: 'act-kidzania', kind: 'activity', districtId: 'activities', category: 'family', family: true, price: 2,
    lat: 41.0010, lng: 29.0550, minutes: 240, search: 'KidZania İstanbul',
    name: { en: 'KidZania (kids’ city of jobs)', ar: 'كيدزانيا (مدينة المهن للأطفال)', tr: 'KidZania (çocuk meslek şehri)' },
    area: { en: 'Akasya mall, Acıbadem (Asian side)', ar: 'مول أكاسيا، أجي بادم (الجانب الآسيوي)', tr: 'Akasya AVM, Acıbadem (Anadolu yakası)' },
    description: {
      en: 'A child-size city where children aged 4 to 14 work as pilots, firefighters, doctors and chefs, earn play money and spend it.',
      ar: 'مدينة بحجم الأطفال يعمل فيها الصغار من 4 إلى 14 سنة طيّارين ورجال إطفاء وأطباء وطهاة، ويكسبون نقودًا للعب وينفقونها.',
      tr: '4–14 yaş çocukların pilot, itfaiyeci, doktor ve aşçı olarak çalıştığı, oyun parası kazanıp harcadığı çocuk boyutunda bir şehir.',
    },
    tip: {
      en: 'Most activities are in Turkish, but staff help in English. Arrive early to fit in the popular jobs.',
      ar: 'معظم الأنشطة بالتركية لكن الموظفين يساعدون بالإنجليزية. تعال مبكرًا لتلحق بالمهن الأكثر طلبًا.',
      tr: 'Etkinliklerin çoğu Türkçe ama görevliler İngilizce yardım eder. Popüler meslekler için erken gelin.',
    },
  },
  {
    id: 'act-legoland', kind: 'activity', districtId: 'activities', category: 'family', family: true, price: 2,
    lat: 41.0465, lng: 28.8965, minutes: 120, search: 'LEGOLAND Discovery Centre İstanbul',
    name: { en: 'LEGOLAND Discovery Centre', ar: 'مركز ليغولاند ديسكفري', tr: 'LEGOLAND Discovery Centre' },
    area: { en: 'Forum Istanbul mall, Bayrampaşa', ar: 'مول فوروم إسطنبول، بايرام باشا', tr: 'Forum İstanbul AVM, Bayrampaşa' },
    description: {
      en: 'Indoor LEGO world with small rides, a 4D cinema, building zones and a Miniland of Istanbul landmarks in bricks. Best for ages 3 to 10.',
      ar: 'عالم ليغو داخلي فيه ألعاب صغيرة وسينما رباعية الأبعاد ومناطق بناء ومدينة مصغّرة لمعالم إسطنبول بالمكعبات. الأنسب لأعمار 3 إلى 10 سنوات.',
      tr: 'Küçük oyuncaklar, 4D sinema, yapım alanları ve tuğlalarla İstanbul simgelerinden bir Miniland bulunan kapalı LEGO dünyası. 3–10 yaş için ideal.',
    },
    tip: {
      en: 'Adults must come with a child. Combine with Sea Life next door.',
      ar: 'لا يُسمح بدخول الكبار إلا مع طفل. اجمعه مع سي لايف المجاور.',
      tr: 'Yetişkinler ancak çocukla girebilir. Yan taraftaki Sea Life ile birleştirin.',
    },
  },
  {
    id: 'act-zoo', kind: 'activity', districtId: 'activities', category: 'family', family: true, price: 1, dayTrip: true,
    lat: 40.7720, lng: 29.3710, minutes: 240, search: 'Faruk Yalçın Hayvanat Bahçesi',
    name: { en: 'Darıca zoo & botanical park', ar: 'حديقة حيوان داريجا والحديقة النباتية', tr: 'Darıca Hayvanat Bahçesi ve Botanik Parkı' },
    area: { en: 'Darıca, Kocaeli (≈60 km east)', ar: 'داريجا، قوجه إيلي (≈60 كم)', tr: 'Darıca, Kocaeli (≈60 km)' },
    description: {
      en: 'A large, green zoo on the Marmara coast with big cats, giraffes, bird houses and a botanical garden. It makes a relaxed family day.',
      ar: 'حديقة حيوان واسعة وخضراء على ساحل مرمرة فيها السنوريات الكبيرة والزرافات وبيوت الطيور وحديقة نباتية؛ يوم عائلي هادئ.',
      tr: 'Marmara kıyısında büyük kediler, zürafalar, kuş evleri ve botanik bahçesi olan geniş, yeşil bir hayvanat bahçesi. Rahat bir aile günü.',
    },
    tip: {
      en: 'Go in the morning when the animals are most active. The Marmaray train and a short taxi ride get you there.',
      ar: 'اذهب صباحًا حين تكون الحيوانات أنشط. يوصلك قطار مرماراي ثم مشوار قصير بالتاكسي.',
      tr: 'Hayvanların en hareketli olduğu sabah gidin. Marmaray ve kısa bir taksi yolculuğuyla ulaşılır.',
    },
  },

  // ───────────────────────── 🎨 Workshops & food ─────────────────────────
  {
    id: 'act-ebru', kind: 'activity', districtId: 'activities', category: 'culture', gem: true, family: true, book: true, price: 1,
    lat: 41.0070, lng: 28.9770, minutes: 90, search: 'ebru atölyesi İstanbul',
    name: { en: 'Paper marbling (ebru) workshop', ar: 'ورشة الرسم على الماء (الإبرو)', tr: 'Ebru atölyesi' },
    area: { en: 'Workshops in Sultanahmet & Üsküdar', ar: 'ورش في السلطان أحمد وأسكدار', tr: 'Sultanahmet ve Üsküdar’daki atölyeler' },
    description: {
      en: 'Drip colours onto thickened water, comb them into tulips and waves, then lay paper on top to lift the pattern. Every sheet is unique, and you take yours home.',
      ar: 'قطّر الألوان على ماء مكثّف، ومشّطها إلى زهور توليب وأمواج، ثم ضع الورق فوقها لتلتقط النقش. كل ورقة فريدة، وتأخذ ورقتك معك.',
      tr: 'Kıvamlı suya boya serpin, tarakla lale ve dalgalara dönüştürün, sonra kâğıdı üstüne koyup deseni alın. Her kâğıt eşsizdir ve sizinki sizinle gelir.',
    },
    tip: {
      en: 'Ask the master to show you a “hatip ebrusu” with calligraphy in the middle. Great with children aged 6 and up.',
      ar: 'اطلب من المعلّم أن يريك “إبرو الخطيب” الذي يتوسّطه خط عربي. رائع مع الأطفال من سن 6 فما فوق.',
      tr: 'Ustanızdan ortasında hat olan bir “hatip ebrusu” göstermesini isteyin. 6 yaş üstü çocuklarla harika.',
    },
  },
  {
    id: 'act-calligraphy', kind: 'activity', districtId: 'activities', category: 'culture', gem: true, book: true, price: 1,
    lat: 41.0110, lng: 28.9680, minutes: 90, search: 'hat sanatı atölyesi İstanbul',
    name: { en: 'Islamic calligraphy taster lesson', ar: 'درس تجريبي في الخط العربي', tr: 'Hat sanatı tanışma dersi' },
    area: { en: 'Studios around Beyazıt & Süleymaniye', ar: 'مراسم حول بايزيد والسليمانية', tr: 'Beyazıt ve Süleymaniye çevresindeki atölyeler' },
    description: {
      en: 'Cut your own reed pen (kalem), learn how the letters are measured in dots and write a basmala in thuluth or naskh with a master calligrapher.',
      ar: 'ابرِ قلم القصب بنفسك، وتعلّم كيف تُقاس الحروف بالنقاط، واكتب البسملة بخط الثلث أو النسخ مع خطّاط متقن.',
      tr: 'Kendi kamış kaleminizi açın, harflerin noktayla nasıl ölçüldüğünü öğrenin ve bir hattat eşliğinde sülüs ya da nesih ile besmele yazın.',
    },
    tip: {
      en: 'The old bookshops around Beyazıt sell beautiful practice copybooks (meşk).',
      ar: 'في المكتبات القريبة كراسات تمرين (مشق) جميلة.',
      tr: 'Yakındaki kitapçılarda güzel meşk defterleri bulunur.',
    },
  },
  {
    id: 'act-tiles', kind: 'activity', districtId: 'activities', category: 'culture', family: true, book: true, price: 1,
    lat: 41.0080, lng: 28.9760, minutes: 120, search: 'çini atölyesi İstanbul',
    name: { en: 'İznik tile painting workshop', ar: 'ورشة رسم بلاط إزنيق', tr: 'İznik çini boyama atölyesi' },
    area: { en: 'Sultanahmet & Kadıköy studios', ar: 'مراسم في السلطان أحمد وقاضي كوي', tr: 'Sultanahmet ve Kadıköy atölyeleri' },
    description: {
      en: 'Trace a classic tulip-and-carnation design onto a tile, fill it with cobalt blue and coral red, and collect it fired a few days later (or have it shipped).',
      ar: 'انقل تصميمًا كلاسيكيًا من التوليب والقرنفل على بلاطة، ولوّنه بالأزرق الكوبالتي والأحمر المرجاني، واستلمه مشويًا بعد أيام (أو اطلب شحنه).',
      tr: 'Klasik bir lale-karanfil desenini çiniye aktarın, kobalt mavisi ve mercan kırmızısıyla boyayın, birkaç gün sonra pişmiş hâlini alın (ya da kargolatın).',
    },
    tip: {
      en: 'Do it at the start of your trip so the tile is fired before you leave.',
      ar: 'افعلها في بداية رحلتك كي تُشوى البلاطة قبل مغادرتك.',
      tr: 'Çininiz siz ayrılmadan pişsin diye bunu gezinin başında yapın.',
    },
  },
  {
    id: 'act-cooking', kind: 'activity', districtId: 'activities', category: 'culture', book: true, price: 2,
    lat: 41.0330, lng: 28.9780, minutes: 210, search: 'Turkish cooking class Istanbul',
    name: { en: 'Turkish home-cooking class', ar: 'درس طبخ تركي منزلي', tr: 'Türk ev yemekleri kursu' },
    area: { en: 'Beyoğlu, Kadıköy & Sultanahmet kitchens', ar: 'مطابخ في بك أوغلو وقاضي كوي والسلطان أحمد', tr: 'Beyoğlu, Kadıköy ve Sultanahmet mutfakları' },
    description: {
      en: 'Shop at the market with a local cook, then make mezes, stuffed vegetables, lentil soup and baklava or künefe, and eat it all together.',
      ar: 'تسوّق من السوق مع طاهٍ محلي، ثم حضّر المقبلات والخضار المحشوة وشوربة العدس والبقلاوة أو الكنافة، وكلوها معًا.',
      tr: 'Yerel bir aşçıyla pazardan alışveriş yapın; sonra meze, dolma, mercimek çorbası ve baklava ya da künefe yapıp hep birlikte yiyin.',
    },
    tip: {
      en: 'Tell them you eat halal; most classes are happy to use halal meat or go vegetarian.',
      ar: 'أخبرهم أنك تأكل الحلال؛ معظم الدروس ترحّب باستخدام لحم حلال أو أطباق نباتية.',
      tr: 'Helal beslendiğinizi söyleyin; çoğu kurs helal et kullanır ya da vejetaryen yapar.',
    },
  },
  {
    id: 'act-breakfast-street', kind: 'activity', districtId: 'activities', category: 'culture', must: true, family: true, price: 1,
    lat: 41.0440, lng: 29.0030, minutes: 90,
    name: { en: 'Breakfast on Beşiktaş breakfast street', ar: 'الفطور في شارع الفطور ببشكتاش', tr: 'Beşiktaş Kahvaltıcılar Sokağı’nda kahvaltı' },
    area: { en: 'Kahvaltıcılar Sokağı, Beşiktaş', ar: 'زقاق الفطور، بشكتاش', tr: 'Kahvaltıcılar Sokağı, Beşiktaş' },
    description: {
      en: 'A whole lane of cafés serving the legendary Turkish “serpme” breakfast: dozens of small plates of cheese, olives, honey and clotted cream, eggs in a pan and endless tea.',
      ar: 'زقاق كامل من المقاهي يقدّم الفطور التركي “السربمه” الأسطوري: عشرات الصحون الصغيرة من الجبن والزيتون والعسل والقشطة والبيض في المقلاة وشاي بلا حدود.',
      tr: 'Efsanevi serpme kahvaltıyı sunan kafelerle dolu bir sokak: onlarca küçük tabakta peynir, zeytin, bal-kaymak, sahanda yumurta ve bitmeyen çay.',
    },
    tip: {
      en: 'One serpme plate feeds two people. Come hungry and late in the morning at weekends, when it is busiest and liveliest.',
      ar: 'طبق سربمه واحد يكفي شخصين. تعال جائعًا في أواخر الصباح في العطلة حين يكون المكان في أوج حيويته.',
      tr: 'Bir serpme iki kişiyi doyurur. Hafta sonu kuşluk vakti, en canlı olduğu saatte aç gelin.',
    },
  },
  {
    id: 'act-kanlica', kind: 'activity', districtId: 'activities', category: 'culture', gem: true, price: 1,
    lat: 41.0990, lng: 29.0660, minutes: 45,
    name: { en: 'Kanlıca yoghurt by the ferry pier', ar: 'زبادي كانليجا عند رصيف العبّارة', tr: 'Kanlıca iskelesinde yoğurt' },
    area: { en: 'Kanlıca, Beykoz (Asian Bosphorus)', ar: 'كانليجا، بيكوز (البوسفور الآسيوي)', tr: 'Kanlıca, Beykoz (Anadolu yakası Boğaz)' },
    description: {
      en: 'A 300-year-old Bosphorus tradition: thick, tangy yoghurt dusted with powdered sugar, eaten at the water’s edge as the ferries come and go.',
      ar: 'تقليد بوسفوري عمره 300 عام: زبادي كثيف حامض يُرشّ عليه السكر الناعم، يُؤكل على حافة الماء والعبّارات تروح وتجيء.',
      tr: '300 yıllık bir Boğaz geleneği: pudra şekeri serpilmiş koyu, ekşimsi yoğurt; vapurlar gelip giderken suyun kıyısında yenir.',
    },
    tip: {
      en: 'Come by the long Bosphorus ferry, which stops at Kanlıca, and walk to the Khedive’s Palace afterwards.',
      ar: 'تعال بعبّارة البوسفور الطويلة التي تتوقف في كانليجا، وامشِ بعدها إلى قصر الخديوي.',
      tr: 'Kanlıca’da duran uzun Boğaz vapuruyla gelin ve sonra Hidiv Kasrı’na yürüyün.',
    },
  },

  // ───────────────────────── 🍃 Calm & slow ─────────────────────────
  {
    id: 'act-moda-tram', kind: 'activity', districtId: 'activities', category: 'calm', family: true, price: 0,
    lat: 40.9890, lng: 29.0280, minutes: 40,
    name: { en: 'Ride the nostalgic Moda tram', ar: 'ركوب ترام مودا القديم', tr: 'Nostaljik Moda tramvayı' },
    area: { en: 'Kadıköy – Moda loop', ar: 'حلقة قاضي كوي – مودا', tr: 'Kadıköy – Moda hattı' },
    description: {
      en: 'A little red-and-cream tram rattles in a loop through Kadıköy, Moda and Bahariye. Hop off anywhere for a stroll.',
      ar: 'ترام صغير بالأحمر والكريمي يجول في حلقة عبر قاضي كوي ومودا وبهارية. انزل حيث شئت لتتمشّى.',
      tr: 'Kırmızı-krem küçük bir tramvay Kadıköy, Moda ve Bahariye arasında tur atar. Dilediğiniz yerde inip gezinin.',
    },
    tip: {
      en: 'Pay with your Istanbulkart. Sit by the window on the Moda side.',
      ar: 'ادفع ببطاقة إسطنبول كارت، واجلس قرب النافذة من جهة مودا.',
      tr: 'İstanbulkart ile ödeyin. Moda tarafında cam kenarına oturun.',
    },
  },
  {
    id: 'act-macka-cable', kind: 'activity', districtId: 'activities', category: 'calm', family: true, gem: true, price: 0,
    lat: 41.0440, lng: 28.9930, minutes: 20,
    name: { en: 'Maçka cable car over the park', ar: 'التلفريك فوق حديقة ماتشكا', tr: 'Maçka teleferiği' },
    area: { en: 'Maçka Park to Taşkışla, Şişli', ar: 'من حديقة ماتشكا إلى طاش كيشلا، شيشلي', tr: 'Maçka Parkı – Taşkışla, Şişli' },
    description: {
      en: 'A three-minute gondola glide over the treetops of Maçka Park with a glimpse of the Bosphorus. Locals use it as transport; for visitors it is a tiny joy ride.',
      ar: 'ثلاث دقائق في التلفريك فوق قمم أشجار حديقة ماتشكا مع لمحة من البوسفور؛ يستخدمه الأهالي للتنقّل، وللزوار نزهة صغيرة ممتعة.',
      tr: 'Maçka Parkı’nın ağaç tepeleri üzerinde Boğaz’a göz atan üç dakikalık bir süzülüş. Yerliler için ulaşım, ziyaretçiler için küçük bir keyif.',
    },
    tip: {
      en: 'Ride it down and walk back through the park towards Beşiktaş.',
      ar: 'انزل به، ثم عُد سيرًا عبر الحديقة نحو بشكتاش.',
      tr: 'Aşağı inin, sonra parkın içinden Beşiktaş’a doğru yürüyün.',
    },
  },
  {
    id: 'act-tulips', kind: 'activity', districtId: 'activities', category: 'calm', must: true, family: true, price: 0,
    lat: 41.1090, lng: 29.0530, minutes: 120,
    name: { en: 'Istanbul Tulip Festival', ar: 'مهرجان التوليب في إسطنبول', tr: 'İstanbul Lale Festivali' },
    area: { en: 'Emirgan Park and parks across the city', ar: 'حديقة أميرغان وحدائق المدينة', tr: 'Emirgan Korusu ve şehrin parkları' },
    season: { en: 'April', ar: 'أبريل', tr: 'Nisan' },
    description: {
      en: 'Every April millions of tulips bloom in giant patterns across the city’s parks. The tulip was born as an Ottoman symbol, and Emirgan is its heart.',
      ar: 'في كل أبريل تتفتّح ملايين زهور التوليب في تشكيلات ضخمة في حدائق المدينة. التوليب رمز عثماني، وأميرغان قلبه.',
      tr: 'Her nisan milyonlarca lale şehrin parklarında dev desenlerle açar. Lale bir Osmanlı simgesidir ve kalbi Emirgan’dır.',
    },
    tip: {
      en: 'Go on a weekday morning. Have tea at one of the three Ottoman pavilions inside the park.',
      ar: 'اذهب صباح يوم عمل، واشرب الشاي في أحد القصور العثمانية الثلاثة داخل الحديقة.',
      tr: 'Hafta içi sabah gidin. Korunun içindeki üç köşkten birinde çay için.',
    },
  },
  {
    id: 'act-migration', kind: 'activity', districtId: 'activities', category: 'calm', gem: true, price: 0,
    lat: 41.0270, lng: 29.0690, minutes: 90,
    name: { en: 'Watch the great bird migration', ar: 'شاهد هجرة الطيور الكبرى', tr: 'Büyük kuş göçünü izleyin' },
    area: { en: 'Küçük Çamlıca & Sarıyer hills', ar: 'تلال تشاملجا الصغرى وصاري ير', tr: 'Küçük Çamlıca ve Sarıyer tepeleri' },
    season: { en: 'Late August to early October', ar: 'من أواخر أغسطس إلى أوائل أكتوبر', tr: 'Ağustos sonu – ekim başı' },
    description: {
      en: 'Istanbul sits on one of the world’s great flyways. On good days thousands of storks, eagles and buzzards circle over the hills on their way to Africa.',
      ar: 'تقع إسطنبول على أحد أكبر مسارات الطيور المهاجرة في العالم. في الأيام الجيدة تحلّق آلاف اللقالق والنسور والصقور فوق التلال في طريقها إلى أفريقيا.',
      tr: 'İstanbul dünyanın en önemli göç yollarından birinin üzerindedir. İyi günlerde binlerce leylek, kartal ve şahin Afrika yolunda tepelerin üzerinde süzülür.',
    },
    tip: {
      en: 'Late morning on a sunny day with a light north wind is best. Bring binoculars.',
      ar: 'أفضل وقت أواخر الصباح في يوم مشمس مع ريح شمالية خفيفة. أحضر منظارًا.',
      tr: 'En iyisi hafif poyrazlı güneşli bir günün kuşluk vakti. Dürbün getirin.',
    },
  },
  {
    id: 'act-thermal', kind: 'activity', districtId: 'activities', category: 'calm', family: true, price: 2, dayTrip: true,
    lat: 40.6060, lng: 29.1720, minutes: 480, search: 'Yalova Termal kaplıcaları',
    name: { en: 'Thermal springs of Yalova', ar: 'الينابيع الحارة في يالوفا', tr: 'Yalova Termal kaplıcaları' },
    area: { en: 'Yalova, by fast ferry from Yenikapı (≈1 h)', ar: 'يالوفا، بالعبّارة السريعة من يني كابي (≈ساعة)', tr: 'Yalova, Yenikapı’dan hızlı feribotla (≈1 sa)' },
    description: {
      en: 'Ottoman-era hot springs in a wooded valley. Rent a private family cabin (özel aile kabini) or use the separate men’s and women’s baths, then walk to the waterfall.',
      ar: 'ينابيع حارة من العهد العثماني في وادٍ مشجّر. استأجر كابينة عائلية خاصة أو استخدم الحمّامات المنفصلة للرجال والنساء، ثم امشِ إلى الشلال.',
      tr: 'Ağaçlık bir vadide Osmanlı döneminden kalma kaplıcalar. Özel aile kabini kiralayın ya da ayrı kadın-erkek bölümlerini kullanın, sonra şelaleye yürüyün.',
    },
    tip: {
      en: 'Avoid the mixed open-air pool; book a private cabin, which is perfect for families and couples.',
      ar: 'تجنّب المسبح المكشوف المختلط، واحجز كابينة خاصة؛ مثالية للعائلات والأزواج.',
      tr: 'Karma açık havuzdan uzak durun; aileler ve çiftler için ideal olan özel kabin ayırtın.',
    },
  },

  // ───────────────────────── 🕌 Spiritual ─────────────────────────
  {
    id: 'act-fajr-eyup', kind: 'activity', districtId: 'activities', category: 'spiritual', must: true, price: 0,
    lat: 41.0478, lng: 28.9337, minutes: 90,
    name: { en: 'Fajr at Eyüp Sultan, then breakfast', ar: 'الفجر في جامع أبي أيوب الأنصاري ثم الفطور', tr: 'Eyüp Sultan’da sabah namazı ve kahvaltı' },
    area: { en: 'Eyüp Sultan Mosque', ar: 'جامع أبي أيوب الأنصاري', tr: 'Eyüp Sultan Camii' },
    description: {
      en: 'Pray at dawn beside the resting place of Abu Ayyub al-Ansari (may Allah be pleased with him), the Companion who hosted the Prophet (peace be upon him) in Madinah. The square is peaceful, with pigeons and the first tea of the day.',
      ar: 'صلِّ الفجر بجوار مرقد الصحابي أبي أيوب الأنصاري رضي الله عنه، الذي استضاف النبي صلى الله عليه وسلم في المدينة. الساحة هادئة، والحمام وأول شاي في اليوم.',
      tr: 'Peygamber Efendimizi (s.a.v.) Medine’de misafir eden sahabe Ebu Eyyub el-Ensari’nin (r.a.) kabrinin yanında sabah namazını kılın. Meydan huzurludur; güvercinler ve günün ilk çayı.',
    },
    tip: {
      en: 'After the prayer, take the cable car up to Pierre Loti for breakfast over the Golden Horn.',
      ar: 'بعد الصلاة اركب التلفريك إلى بيير لوتي لتفطر فوق القرن الذهبي.',
      tr: 'Namazdan sonra teleferikle Piyer Loti’ye çıkıp Haliç manzarasında kahvaltı yapın.',
    },
  },
  {
    id: 'act-jumuah', kind: 'activity', districtId: 'activities', category: 'spiritual', price: 0,
    lat: 41.0162, lng: 28.9640, minutes: 90,
    name: { en: 'Jumu’ah prayer at Süleymaniye', ar: 'صلاة الجمعة في جامع السليمانية', tr: 'Süleymaniye’de cuma namazı' },
    area: { en: 'Süleymaniye Mosque', ar: 'جامع السليمانية', tr: 'Süleymaniye Camii' },
    description: {
      en: 'Thousands fill Mimar Sinan’s masterpiece and its courtyard every Friday. Hearing the adhan and the recitation under that dome is something you won’t forget.',
      ar: 'يملأ الآلاف تحفة المعمار سنان وفناءها كل جمعة. سماع الأذان والتلاوة تحت تلك القبة شيء لا يُنسى.',
      tr: 'Her cuma binlerce kişi Mimar Sinan’ın şaheserini ve avlusunu doldurur. O kubbenin altında ezanı ve kıraati dinlemek unutulmaz.',
    },
    tip: {
      en: 'Arrive 45 minutes early to get inside. Afterwards, eat kuru fasulye (beans and rice) on the street beside the mosque.',
      ar: 'تعال قبل 45 دقيقة لتجد مكانًا في الداخل. بعدها كُل الفاصولياء مع الأرز في الشارع المجاور للجامع.',
      tr: 'İçeride yer bulmak için 45 dakika erken gelin. Sonra caminin yanındaki sokakta kuru fasulye-pilav yiyin.',
    },
  },
  {
    id: 'act-iftar', kind: 'activity', districtId: 'activities', category: 'spiritual', must: true, family: true, price: 1,
    lat: 41.0060, lng: 28.9770, minutes: 180,
    name: { en: 'Ramadan iftar & tarawih in Sultanahmet', ar: 'إفطار رمضان والتراويح في السلطان أحمد', tr: 'Sultanahmet’te Ramazan iftarı ve teravih' },
    area: { en: 'Sultanahmet Square & Blue Mosque', ar: 'ميدان السلطان أحمد والجامع الأزرق', tr: 'Sultanahmet Meydanı ve Sultanahmet Camii' },
    season: { en: 'During Ramadan', ar: 'في شهر رمضان', tr: 'Ramazan boyunca' },
    description: {
      en: 'Families spread picnic blankets on the square and wait for the cannon and the adhan, minarets lit with mahya messages strung between them. Then tarawih in the Blue Mosque.',
      ar: 'تفرش العائلات بُسُط النزهة في الميدان بانتظار المدفع والأذان، والمآذن مضاءة برسائل “المحيا” المعلّقة بينها. ثم التراويح في الجامع الأزرق.',
      tr: 'Aileler meydana örtülerini serip top atışını ve ezanı bekler; minareler arasında mahyalar yanar. Ardından Sultanahmet Camii’nde teravih.',
    },
    tip: {
      en: 'Buy fresh Ramadan pide from a bakery an hour before iftar; queues are part of the fun. Also visit the Hırka-i Şerif Mosque, open in Ramadan.',
      ar: 'اشترِ خبز “بيدا رمضان” الطازج من فرن قبل الإفطار بساعة؛ الطابور جزء من المتعة. وزُر جامع الخرقة الشريفة المفتوح في رمضان.',
      tr: 'İftardan bir saat önce fırından taze Ramazan pidesi alın; kuyruk da işin keyfi. Ramazan’da açık olan Hırka-i Şerif Camii’ni de ziyaret edin.',
    },
  },
];
