import type { Activity } from '../../types';

/**
 * Things to do in and around Istanbul, part 1: action, water, nature.
 *
 * Halal-friendly by design: no bars, nightlife, gambling, music shows or
 * mixed-bathing spots. Where a venue changes often, the entry describes the
 * kind of place and how to find a good one instead of naming one company.
 */
export const activitiesAction: Activity[] = [
  // ───────────────────────── ⚡ Action ─────────────────────────
  {
    id: 'act-skydive', kind: 'activity', districtId: 'activities', category: 'adrenaline', book: true, price: 3, dayTrip: true,
    lat: 41.1036, lng: 28.5480, minutes: 240, search: 'Hezarfen Havaalanı',
    name: { en: 'Tandem skydive', ar: 'القفز المظلي الترادفي', tr: 'Tandem paraşüt atlayışı' },
    area: { en: 'Hezarfen Airfield, Çatalca (≈50 km west)', ar: 'مطار هزارفن، تشاتالجا (≈50 كم غربًا)', tr: 'Hezarfen Havaalanı, Çatalca (≈50 km batı)' },
    season: { en: 'Spring to autumn, in good weather', ar: 'من الربيع إلى الخريف في الطقس الجيد', tr: 'İlkbahardan sonbahara, iyi havada' },
    description: {
      en: 'Jump from about 4,000 metres strapped to an instructor: nearly a minute of free fall, then a quiet glide under the canopy with the Marmara Sea on the horizon.',
      ar: 'اقفز من ارتفاع 4000 متر تقريبًا مربوطًا بمدرّب: قرابة دقيقة من السقوط الحر، ثم انزلاق هادئ تحت المظلة وبحر مرمرة في الأفق.',
      tr: 'Yaklaşık 4.000 metreden bir eğitmene bağlı atlayın: neredeyse bir dakika serbest düşüş, ardından ufukta Marmara Denizi ile kubbenin altında sessiz bir süzülüş.',
    },
    tip: {
      en: 'Book a weekday morning; jumps are often postponed for wind, so keep the day flexible. Weight limit is usually around 95 kg.',
      ar: 'احجز صباح يوم عمل؛ كثيرًا ما تُؤجَّل القفزات بسبب الرياح، فاترك اليوم مرنًا. حدّ الوزن عادةً حوالي 95 كغ.',
      tr: 'Hafta içi sabah için rezervasyon yapın; atlayışlar rüzgâr yüzünden sık ertelenir, günü esnek tutun. Kilo sınırı genelde 95 kg civarıdır.',
    },
  },
  {
    id: 'act-flight', kind: 'activity', districtId: 'activities', category: 'adrenaline', gem: true, book: true, price: 3, dayTrip: true,
    lat: 41.1050, lng: 28.5530, minutes: 120, search: 'Hezarfen Havaalanı',
    name: { en: 'Fly a small plane (discovery flight)', ar: 'قُد طائرة صغيرة (رحلة تجريبية)', tr: 'Küçük uçak uçurun (tanışma uçuşu)' },
    area: { en: 'Hezarfen Airfield, Çatalca', ar: 'مطار هزارفن، تشاتالجا', tr: 'Hezarfen Havaalanı, Çatalca' },
    description: {
      en: 'Flight schools offer a short intro flight where you take the controls of a light aircraft or gyrocopter, with an instructor beside you, over lakes and forests west of the city.',
      ar: 'تقدّم مدارس الطيران رحلة تعريفية قصيرة تمسك فيها بمقود طائرة خفيفة أو جيروكوبتر بجانب مدرّب، فوق البحيرات والغابات غرب المدينة.',
      tr: 'Uçuş okulları, yanınızda bir eğitmenle hafif uçağın ya da cayrokopterin kumandasını aldığınız kısa tanışma uçuşları sunar; şehrin batısındaki göl ve ormanların üzerinde.',
    },
    tip: {
      en: 'Ask for a route over Büyükçekmece Lake. Bring your passport; it is needed for the flight log.',
      ar: 'اطلب مسارًا فوق بحيرة بويوك تشكمجة. أحضر جواز سفرك، فهو مطلوب لسجل الرحلة.',
      tr: 'Büyükçekmece Gölü üzerinden bir rota isteyin. Pasaportunuzu getirin; uçuş kaydı için gerekir.',
    },
  },
  {
    id: 'act-paragliding', kind: 'activity', districtId: 'activities', category: 'adrenaline', must: true, book: true, price: 2, dayTrip: true,
    lat: 40.7105, lng: 30.2700, minutes: 180, search: 'Sapanca yamaç paraşütü',
    name: { en: 'Tandem paragliding over Lake Sapanca', ar: 'الطيران الشراعي الترادفي فوق بحيرة صبنجة', tr: 'Sapanca Gölü üzerinde tamdem yamaç paraşütü' },
    area: { en: 'Sapanca & Kartepe hills (≈140 km east)', ar: 'تلال صبنجة وكارتبه (≈140 كم شرقًا)', tr: 'Sapanca ve Kartepe tepeleri (≈140 km doğu)' },
    season: { en: 'All year, best April to October', ar: 'طوال العام، والأفضل من أبريل إلى أكتوبر', tr: 'Tüm yıl, en iyisi nisan–ekim' },
    description: {
      en: 'The closest classic paragliding to Istanbul: run off a green hillside and float for 15 to 25 minutes above the lake, forests and villages. No experience needed.',
      ar: 'أقرب طيران شراعي كلاسيكي إلى إسطنبول: اركض من تلّة خضراء وحلّق 15 إلى 25 دقيقة فوق البحيرة والغابات والقرى. لا تحتاج أي خبرة.',
      tr: 'İstanbul’a en yakın klasik yamaç paraşütü: yeşil bir yamaçtan koşup göl, orman ve köylerin üzerinde 15–25 dakika süzülün. Deneyim gerekmez.',
    },
    tip: {
      en: 'Combine it with Maşukiye’s waterfalls and a trout lunch. Pay for the GoPro video; you will want it.',
      ar: 'اجمعه مع شلالات ماشوكية وغداء سمك السلمون المرقّط. ادفع ثمن فيديو الكاميرا، ستريده.',
      tr: 'Maşukiye şelaleleri ve alabalık öğle yemeğiyle birleştirin. GoPro videosunu alın; isteyeceksiniz.',
    },
  },
  {
    id: 'act-zipline', kind: 'activity', districtId: 'activities', category: 'adrenaline', family: true, price: 2,
    lat: 41.1150, lng: 29.2160, minutes: 150, search: 'Polonezköy macera parkı',
    name: { en: 'Treetop ropes course & zip lines', ar: 'مسار الحبال بين الأشجار والزيب لاين', tr: 'Ağaç tepesi parkuru ve zipline' },
    area: { en: 'Polonezköy forest, Beykoz (≈35 km)', ar: 'غابة بولونيزكوي، بيكوز (≈35 كم)', tr: 'Polonezköy ormanı, Beykoz (≈35 km)' },
    description: {
      en: 'Adventure parks in the Polonezköy forest have rope bridges, climbing walls and zip lines strung between tall oaks, with easier tracks for children.',
      ar: 'في غابة بولونيزكوي حدائق مغامرات فيها جسور حبال وجدران تسلّق وخطوط انزلاق بين أشجار البلوط العالية، مع مسارات أسهل للأطفال.',
      tr: 'Polonezköy ormanındaki macera parklarında uzun meşeler arasına kurulmuş halat köprüler, tırmanma duvarları ve zipline’lar var; çocuklar için daha kolay parkurlar da bulunur.',
    },
    tip: {
      en: 'Wear closed shoes and come on a weekday. Add horse riding in the same village for a full day.',
      ar: 'البس حذاءً مغلقًا وتعال في يوم عمل. أضف ركوب الخيل في القرية نفسها ليوم كامل.',
      tr: 'Kapalı ayakkabı giyin ve hafta içi gelin. Tam gün için aynı köyde ata binmeyi ekleyin.',
    },
  },
  {
    id: 'act-shooting', kind: 'activity', districtId: 'activities', category: 'adrenaline', book: true, price: 2,
    lat: 41.0860, lng: 28.9700, minutes: 90, search: 'atış poligonu İstanbul',
    name: { en: 'Shooting range (pistol, rifle & shotgun)', ar: 'ميدان الرماية (مسدس وبندقية وخرطوش)', tr: 'Atış poligonu (tabanca, tüfek, av tüfeği)' },
    area: { en: 'Licensed ranges around the city (search “atış poligonu”)', ar: 'ميادين مرخّصة في أنحاء المدينة (ابحث عن “atış poligonu”)', tr: 'Şehrin çeşitli yerlerinde ruhsatlı poligonlar' },
    description: {
      en: 'Licensed indoor ranges let visitors shoot pistols and rifles with a certified instructor, and outdoor clubs offer clay (skeet and trap) shooting with shotguns.',
      ar: 'تتيح الميادين الداخلية المرخّصة للزوار الرماية بالمسدسات والبنادق مع مدرّب معتمد، وتقدّم النوادي الخارجية رماية الأطباق (سكيت وتراب) بالخرطوش.',
      tr: 'Ruhsatlı kapalı poligonlarda sertifikalı bir eğitmenle tabanca ve tüfek atışı yapılabilir; açık kulüpler ise av tüfeğiyle trap ve skeet atışı sunar.',
    },
    tip: {
      en: 'Bring your passport (it is required by law). Choose a range with a safety briefing and ear and eye protection included; skeet is the most fun for beginners.',
      ar: 'أحضر جواز سفرك (مطلوب قانونًا). اختر ميدانًا يقدّم شرح السلامة وواقيات الأذن والعين؛ رماية الأطباق أمتع شيء للمبتدئين.',
      tr: 'Pasaportunuzu getirin (yasal zorunluluk). Güvenlik brifingi, kulaklık ve gözlük dahil bir poligon seçin; yeni başlayanlar için en eğlencelisi skeet.',
    },
  },
  {
    id: 'act-paintball', kind: 'activity', districtId: 'activities', category: 'adrenaline', price: 1,
    lat: 41.1750, lng: 28.8900, minutes: 150, search: 'paintball İstanbul',
    name: { en: 'Paintball in the forest', ar: 'البينتبول في الغابة', tr: 'Ormanda paintball' },
    area: { en: 'Kemerburgaz & Göktürk forests (≈25 km north)', ar: 'غابات كمربورغاز وغوكتورك (≈25 كم شمالًا)', tr: 'Kemerburgaz ve Göktürk ormanları (≈25 km kuzey)' },
    description: {
      en: 'Team battles among the trees and bunkers on the forest edge north of the city. Perfect for a group of friends or brothers.',
      ar: 'معارك جماعية بين الأشجار والمتاريس على أطراف الغابة شمال المدينة؛ مثالية لمجموعة أصدقاء أو إخوة.',
      tr: 'Şehrin kuzeyindeki orman kenarında ağaçlar ve siperler arasında takım savaşları. Arkadaş grupları için birebir.',
    },
    tip: {
      en: 'Wear long sleeves and old clothes. Most fields need a minimum of 6 to 8 players; call ahead to join a group.',
      ar: 'البس أكمامًا طويلة وملابس قديمة. معظم الملاعب تحتاج 6 إلى 8 لاعبين على الأقل؛ اتصل مسبقًا لتنضم إلى مجموعة.',
      tr: 'Uzun kollu ve eski kıyafetler giyin. Çoğu saha en az 6–8 oyuncu ister; bir gruba katılmak için önceden arayın.',
    },
  },
  {
    id: 'act-karting', kind: 'activity', districtId: 'activities', category: 'adrenaline', price: 2,
    lat: 40.9517, lng: 29.4050, minutes: 120, search: 'Intercity İstanbul Park karting',
    name: { en: 'Karting at the Formula 1 circuit', ar: 'سباق الكارتينغ في حلبة الفورمولا 1', tr: 'Formula 1 pistinde karting' },
    area: { en: 'Istanbul Park, Tuzla (≈45 km east)', ar: 'إسطنبول بارك، توزلا (≈45 كم شرقًا)', tr: 'İstanbul Park, Tuzla (≈45 km doğu)' },
    description: {
      en: 'The former Turkish Grand Prix circuit has a proper outdoor karting track, and track days where you can drive the famous corner 8.',
      ar: 'في حلبة سباق جائزة تركيا الكبرى السابقة مضمار كارتينغ خارجي حقيقي، وأيام مفتوحة يمكنك فيها قيادة المنعطف الثامن الشهير.',
      tr: 'Eski Türkiye Grand Prix pistinde gerçek bir açık karting pisti ve ünlü 8. virajı sürebileceğiniz pist günleri var.',
    },
    tip: {
      en: 'Check the circuit’s calendar first: on race weekends the karting is closed. Rental karts and helmets are provided.',
      ar: 'تحقق من جدول الحلبة أولًا: في عطلات السباقات يُغلق الكارتينغ. السيارات والخوذ متوفّرة للإيجار.',
      tr: 'Önce pistin takvimine bakın: yarış hafta sonlarında karting kapalıdır. Kart ve kask verilir.',
    },
  },
  {
    id: 'act-atv', kind: 'activity', districtId: 'activities', category: 'adrenaline', price: 2,
    lat: 41.2170, lng: 29.2220, minutes: 120, search: 'Riva ATV safari',
    name: { en: 'Quad bike (ATV) safari', ar: 'سفاري الدراجات الرباعية', tr: 'ATV safari' },
    area: { en: 'Riva, Beykoz (≈40 km north-east)', ar: 'ريفا، بيكوز (≈40 كم)', tr: 'Riva, Beykoz (≈40 km)' },
    description: {
      en: 'Ride muddy forest tracks down to the wild Black Sea beach where the Riva river meets the sea.',
      ar: 'انطلق على مسارات الغابة الموحلة نزولًا إلى شاطئ البحر الأسود البرّي حيث يلتقي نهر ريفا بالبحر.',
      tr: 'Çamurlu orman yollarından Riva Deresi’nin denize kavuştuğu vahşi Karadeniz plajına inin.',
    },
    tip: {
      en: 'You will get muddy: bring a change of clothes. Riva also has river boats and horses, so it makes a full day out.',
      ar: 'ستتّسخ بالطين: أحضر ملابس بديلة. في ريفا أيضًا قوارب نهرية وخيول، فهي تصلح ليوم كامل.',
      tr: 'Çamur olacaksınız: yedek kıyafet getirin. Riva’da dere tekneleri ve atlar da var; tam bir gün geçirilir.',
    },
  },
  {
    id: 'act-jetski', kind: 'activity', districtId: 'activities', category: 'adrenaline', price: 2,
    lat: 41.2450, lng: 29.0250, minutes: 60,
    name: { en: 'Jet ski & water sports on the Black Sea', ar: 'الجت سكي والرياضات المائية في البحر الأسود', tr: 'Karadeniz’de jet ski ve su sporları' },
    area: { en: 'Kilyos, Sarıyer (≈35 km north)', ar: 'كيليوس، صاري ير (≈35 كم شمالًا)', tr: 'Kilyos, Sarıyer (≈35 km kuzey)' },
    season: { en: 'June to September', ar: 'من يونيو إلى سبتمبر', tr: 'Haziran–eylül' },
    description: {
      en: 'Jet skis, banana boats and ringos on the open Black Sea coast north of the city.',
      ar: 'جت سكي وقوارب الموز والحلقات المطاطية على ساحل البحر الأسود المفتوح شمال المدينة.',
      tr: 'Şehrin kuzeyindeki açık Karadeniz kıyısında jet ski, muz ve ringo.',
    },
    tip: {
      en: 'The Black Sea has strong currents: always wear the life jacket and stay inside the marked zone. Go on a weekday morning, when it is quieter.',
      ar: 'في البحر الأسود تيارات قوية: البس سترة النجاة دائمًا وابقَ داخل المنطقة المحددة. اذهب صباح يوم عمل حين يكون المكان أهدأ.',
      tr: 'Karadeniz’de akıntı güçlüdür: can yeleğini hep giyin ve işaretli alanın içinde kalın. Daha sakin olan hafta içi sabahlarını seçin.',
    },
  },
  {
    id: 'act-helicopter', kind: 'activity', districtId: 'activities', category: 'adrenaline', book: true, price: 3,
    lat: 41.0850, lng: 29.0550, minutes: 60, search: 'helikopter turu İstanbul Boğaz',
    name: { en: 'Helicopter flight over the Bosphorus', ar: 'رحلة بالهليكوبتر فوق البوسفور', tr: 'Boğaz üzerinde helikopter turu' },
    area: { en: 'Departs from city heliports (varies by operator)', ar: 'تنطلق من مهابط المدينة (حسب الشركة)', tr: 'Şehirdeki heliportlardan (firmaya göre değişir)' },
    description: {
      en: 'Fifteen to thirty minutes above the palaces, bridges and old city. It is the only way to see both continents and the Golden Horn in one view.',
      ar: 'من ربع ساعة إلى نصف ساعة فوق القصور والجسور والمدينة القديمة؛ الطريقة الوحيدة لترى القارتين والقرن الذهبي في نظرة واحدة.',
      tr: 'Sarayların, köprülerin ve tarihi yarımadanın üzerinde 15–30 dakika. İki kıtayı ve Haliç’i tek bakışta görmenin tek yolu.',
    },
    tip: {
      en: 'Ask for the late-afternoon slot for golden light, and a seat on the side facing the water.',
      ar: 'اطلب موعد آخر العصر من أجل الضوء الذهبي، ومقعدًا في الجهة المطلّة على الماء.',
      tr: 'Altın ışık için ikindi saatini ve suya bakan taraftaki koltuğu isteyin.',
    },
  },

  // ───────────────────────── 🌊 Water ─────────────────────────
  {
    id: 'act-scuba', kind: 'activity', districtId: 'activities', category: 'water', book: true, price: 3,
    lat: 41.2330, lng: 29.1120, minutes: 240, search: 'dalış merkezi İstanbul',
    name: { en: 'Try scuba diving', ar: 'جرّب الغوص بالأسطوانة', tr: 'Tüplü dalışı deneyin' },
    area: { en: 'Pool try-dives in the city; sea dives on the Black Sea coast or Saros Bay', ar: 'غطسات تجريبية في المسابح داخل المدينة؛ وغطس بحري على ساحل البحر الأسود أو خليج ساروس', tr: 'Şehirde havuzda deneme dalışı; denizde Karadeniz kıyısı ya da Saros Körfezi' },
    season: { en: 'Sea dives: May to October', ar: 'الغطس البحري: من مايو إلى أكتوبر', tr: 'Deniz dalışı: mayıs–ekim' },
    description: {
      en: 'PADI and CMAS centres run “discover scuba” sessions with no experience needed: first in a pool, then a shallow sea dive. Saros Bay, a weekend trip away, has the clearest water near Istanbul.',
      ar: 'تقدّم مراكز PADI وCMAS جلسات “اكتشف الغوص” دون أي خبرة: أولًا في المسبح ثم غطسة بحرية ضحلة. خليج ساروس، على بعد رحلة نهاية أسبوع، فيه أصفى مياه قرب إسطنبول.',
      tr: 'PADI ve CMAS merkezleri deneyim gerektirmeyen “discover scuba” seansları yapar: önce havuzda, sonra sığ bir deniz dalışı. Bir hafta sonu uzaklıktaki Saros Körfezi, İstanbul’a yakın en berrak sudur.',
    },
    tip: {
      en: 'Don’t fly within 24 hours after diving. Ask the centre for a private session if you prefer a same-gender instructor.',
      ar: 'لا تسافر بالطائرة خلال 24 ساعة بعد الغوص. اطلب جلسة خاصة من المركز إن كنت تفضّل مدرّبًا من نفس الجنس.',
      tr: 'Dalıştan sonraki 24 saat uçmayın. Aynı cinsiyetten eğitmen isterseniz merkezden özel seans isteyin.',
    },
  },
  {
    id: 'act-canoe-agva', kind: 'activity', districtId: 'activities', category: 'water', gem: true, family: true, price: 1, dayTrip: true,
    lat: 41.1360, lng: 29.8530, minutes: 120,
    name: { en: 'Canoe the river at Ağva', ar: 'التجديف بالكانو في نهر آغفا', tr: 'Ağva’da derede kano' },
    area: { en: 'Ağva, Şile (≈100 km north-east)', ar: 'آغفا، شيلة (≈100 كم)', tr: 'Ağva, Şile (≈100 km)' },
    description: {
      en: 'A sleepy village between two rivers and the Black Sea. Paddle a canoe upstream on the Göksu under overhanging trees, past riverside fish restaurants and kingfishers.',
      ar: 'قرية هادئة بين نهرين والبحر الأسود. جدّف بالكانو عكس التيار في نهر غوكسو تحت الأشجار المتدلية، مرورًا بمطاعم السمك على الضفة وطيور الرفراف.',
      tr: 'İki dere ile Karadeniz arasında uykulu bir köy. Göksu’da sarkan ağaçların altında, dere kenarı balık lokantaları ve yalıçapkınlarının yanından kano ile yukarı kürek çekin.',
    },
    tip: {
      en: 'Leave early to beat the traffic and stay for a riverside breakfast. Kilimli Bay is a short walk away.',
      ar: 'انطلق مبكرًا لتتجنّب الزحام وابقَ لفطور على ضفة النهر. خليج كيليملي على بعد مسافة قصيرة سيرًا.',
      tr: 'Trafiği atlatmak için erken çıkın ve dere kenarında kahvaltı yapın. Kilimli Koyu yürüme mesafesinde.',
    },
  },
  {
    id: 'act-sailing', kind: 'activity', districtId: 'activities', category: 'water', book: true, price: 2,
    lat: 40.9780, lng: 29.0390, minutes: 180, search: 'yelken okulu Kalamış',
    name: { en: 'Sailing taster in Kalamış Bay', ar: 'تجربة الإبحار الشراعي في خليج كالاميش', tr: 'Kalamış Koyu’nda yelken tadımı' },
    area: { en: 'Kalamış & Fenerbahçe marinas, Kadıköy', ar: 'مرسى كالاميش وفنربهتشه، قاضي كوي', tr: 'Kalamış ve Fenerbahçe marinaları, Kadıköy' },
    season: { en: 'April to October', ar: 'من أبريل إلى أكتوبر', tr: 'Nisan–ekim' },
    description: {
      en: 'Sailing schools at Kalamış run half-day taster sessions: hoist the sail, take the tiller and tack across the bay with the Princes’ Islands ahead.',
      ar: 'تقدّم مدارس الإبحار في كالاميش جلسات تجريبية لنصف يوم: ارفع الشراع وأمسك الدفة وناور عبر الخليج وجزر الأميرات أمامك.',
      tr: 'Kalamış’taki yelken okulları yarım günlük tanışma seansları yapar: yelkeni basın, dümene geçin ve karşınızda Adalar ile koyda tramola atın.',
    },
    tip: {
      en: 'Afternoons have the steadiest breeze. Finish with a walk to Fenerbahçe Park at sunset.',
      ar: 'نسيم العصر هو الأثبت. اختم بنزهة إلى حديقة فنربهتشه عند الغروب.',
      tr: 'En düzenli rüzgâr öğleden sonra eser. Gün batımında Fenerbahçe Parkı’na yürüyerek bitirin.',
    },
  },
  {
    id: 'act-fishing-bridge', kind: 'activity', districtId: 'activities', category: 'water', gem: true, price: 0,
    lat: 41.0200, lng: 28.9730, minutes: 60,
    name: { en: 'Fish off Galata Bridge with the locals', ar: 'اصطد السمك من جسر غلطة مع الأهالي', tr: 'Galata Köprüsü’nde yerlilerle balık tutun' },
    area: { en: 'Galata Bridge, Eminönü', ar: 'جسر غلطة، أمين أونو', tr: 'Galata Köprüsü, Eminönü' },
    description: {
      en: 'Dozens of anglers line the bridge rail at every hour. Buy a cheap hand line and bait from the shops at Eminönü and join them; most are happy to show you how.',
      ar: 'يصطفّ عشرات الصيّادين على حافة الجسر في كل ساعة. اشترِ خيط صيد رخيصًا وطُعمًا من محلات أمين أونو وانضمّ إليهم؛ معظمهم يسعده أن يعلّمك.',
      tr: 'Köprü korkuluğunda her saat onlarca olta balıkçısı vardır. Eminönü’ndeki dükkânlardan ucuz bir el oltası ve yem alıp onlara katılın; çoğu göstermekten mutlu olur.',
    },
    tip: {
      en: 'Autumn is the season for “istavrit” (horse mackerel). Watch your line for passers-by below: ferries pass right under the bridge.',
      ar: 'الخريف موسم سمك “الإستافريت” (الأسقمري الحصاني). انتبه لخيطك من المارّة في الأسفل؛ العبّارات تمرّ تحت الجسر مباشرة.',
      tr: 'Sonbahar istavrit mevsimidir. Oltanıza dikkat edin: vapurlar köprünün hemen altından geçer.',
    },
  },
  {
    id: 'act-fishing-boat', kind: 'activity', districtId: 'activities', category: 'water', book: true, price: 2,
    lat: 41.1670, lng: 29.0570, minutes: 240, search: 'balık turu tekne Sarıyer',
    name: { en: 'Morning fishing trip on the Bosphorus', ar: 'رحلة صيد صباحية في البوسفور', tr: 'Boğaz’da sabah balık turu' },
    area: { en: 'Sarıyer & Rumeli Kavağı harbours', ar: 'مرفأ صاري ير ورومللي كافاغي', tr: 'Sarıyer ve Rumeli Kavağı limanları' },
    description: {
      en: 'Local captains take small groups out at dawn where the Bosphorus meets the Black Sea. Bluefish and bonito in autumn; the captain cleans your catch.',
      ar: 'يأخذ القباطنة المحليون مجموعات صغيرة عند الفجر إلى حيث يلتقي البوسفور بالبحر الأسود. سمك اللوفر والبلاميدا في الخريف، والقبطان ينظّف صيدك.',
      tr: 'Yerel kaptanlar şafakta küçük grupları Boğaz’ın Karadeniz’le buluştuğu yere götürür. Sonbaharda lüfer ve palamut; avınızı kaptan temizler.',
    },
    tip: {
      en: 'Pray Fajr, then go straight to the boat. Many fish restaurants in Sarıyer will cook what you caught.',
      ar: 'صلِّ الفجر ثم اتجه مباشرة إلى القارب. كثير من مطاعم السمك في صاري ير تطبخ لك ما اصطدته.',
      tr: 'Sabah namazını kılıp doğrudan tekneye gidin. Sarıyer’deki pek çok balıkçı tuttuğunuzu pişirir.',
    },
  },
  {
    id: 'act-aquarium', kind: 'activity', districtId: 'activities', category: 'water', must: true, family: true, price: 2,
    lat: 40.9681, lng: 28.7951, minutes: 150, search: 'İstanbul Akvaryum Florya',
    name: { en: 'Istanbul Aquarium', ar: 'أكواريوم إسطنبول', tr: 'İstanbul Akvaryum' },
    area: { en: 'Florya, by the airport coast', ar: 'فلوريا، على الساحل قرب المطار القديم', tr: 'Florya, sahil' },
    description: {
      en: 'One of the largest aquariums in Europe, organised as a journey through the world’s seas, from the Black Sea to the Pacific, with a rainforest section.',
      ar: 'من أكبر أحواض الأسماك في أوروبا، مصمّم كرحلة عبر بحار العالم من البحر الأسود إلى المحيط الهادئ، مع قسم للغابات المطيرة.',
      tr: 'Avrupa’nın en büyük akvaryumlarından; Karadeniz’den Pasifik’e dünya denizleri boyunca bir yolculuk olarak kurgulanmış, yağmur ormanı bölümü de var.',
    },
    tip: {
      en: 'Check the feeding times at the entrance and plan your route around the shark tunnel.',
      ar: 'اطّلع على مواعيد الإطعام عند المدخل وخطّط مسارك حول نفق أسماك القرش.',
      tr: 'Girişte besleme saatlerine bakın ve rotanızı köpekbalığı tüneline göre planlayın.',
    },
  },
  {
    id: 'act-sealife', kind: 'activity', districtId: 'activities', category: 'water', family: true, price: 2,
    lat: 41.0470, lng: 28.8960, minutes: 90, search: 'Sea Life İstanbul Forum',
    name: { en: 'Sea Life aquarium (underwater tunnel)', ar: 'أكواريوم سي لايف (النفق المائي)', tr: 'Sea Life akvaryumu (su altı tüneli)' },
    area: { en: 'Forum Istanbul mall, Bayrampaşa', ar: 'مول فوروم إسطنبول، بايرام باشا', tr: 'Forum İstanbul AVM, Bayrampaşa' },
    description: {
      en: 'A long walk-through tunnel with sharks and rays gliding overhead. It’s easy to combine with the LEGO centre in the same mall on a rainy day.',
      ar: 'نفق طويل تمشي فيه وأسماك القرش والراي تنساب فوق رأسك؛ يسهل جمعه مع مركز ليغو في المول نفسه في يوم ممطر.',
      tr: 'Köpekbalıkları ve vatozların başınızın üstünden süzüldüğü uzun bir tünel. Yağmurlu bir günde aynı AVM’deki LEGO merkeziyle kolayca birleşir.',
    },
    tip: {
      en: 'Buy a combined ticket online; it is cheaper than at the door.',
      ar: 'اشترِ تذكرة مجمّعة عبر الإنترنت؛ أرخص من شبّاك التذاكر.',
      tr: 'Kombine bileti internetten alın; gişeden ucuzdur.',
    },
  },

  // ───────────────────────── 🥾 Nature & hiking ─────────────────────────
  {
    id: 'act-hike-bentler', kind: 'activity', districtId: 'activities', category: 'outdoors', gem: true, price: 0,
    lat: 41.1960, lng: 28.9690, minutes: 180,
    name: { en: 'Hike to the Ottoman dams in Belgrad Forest', ar: 'المشي إلى السدود العثمانية في غابة بلغراد', tr: 'Belgrad Ormanı’nda tarihi bentlere yürüyüş' },
    area: { en: 'Belgrad Forest, Sarıyer', ar: 'غابة بلغراد، صاري ير', tr: 'Belgrad Ormanı, Sarıyer' },
    description: {
      en: 'Leave the busy jogging loop and follow forest paths to the stone reservoirs (bents) Mimar Sinan built to feed the city’s fountains. Deer and woodpeckers are common.',
      ar: 'اترك مسار الركض المزدحم واتبع دروب الغابة إلى خزانات المياه الحجرية (البنتات) التي بناها المعمار سنان لتغذية سبلان المدينة. الغزلان ونقّار الخشب كثيرة.',
      tr: 'Kalabalık koşu parkurundan ayrılıp Mimar Sinan’ın şehrin çeşmelerini beslemek için yaptırdığı taş bentlere giden orman yollarını izleyin. Karaca ve ağaçkakan sık görülür.',
    },
    tip: {
      en: 'Download an offline map before you go; signal is weak. Weekday mornings are almost empty.',
      ar: 'حمّل خريطة دون إنترنت قبل الذهاب؛ الإشارة ضعيفة. صباحات أيام العمل شبه خالية.',
      tr: 'Gitmeden çevrimdışı harita indirin; çekim zayıftır. Hafta içi sabahları neredeyse boştur.',
    },
  },
  {
    id: 'act-aydos', kind: 'activity', districtId: 'activities', category: 'outdoors', gem: true, price: 0,
    lat: 40.9520, lng: 29.2550, minutes: 150,
    name: { en: 'Climb Aydos Hill', ar: 'صعود تلّ أيدوس', tr: 'Aydos Tepesi’ne tırmanış' },
    area: { en: 'Aydos Forest, Sancaktepe (Asian side)', ar: 'غابة أيدوس، سنجق تبه (الجانب الآسيوي)', tr: 'Aydos Ormanı, Sancaktepe (Anadolu yakası)' },
    description: {
      en: 'The highest point of the Asian side, with a forest trail to the top and a view across the whole Sea of Marmara to the islands. Few tourists ever come.',
      ar: 'أعلى نقطة في الجانب الآسيوي، مع درب في الغابة حتى القمة وإطلالة على بحر مرمرة كله حتى الجزر. نادرًا ما يأتيه سائح.',
      tr: 'Anadolu yakasının en yüksek noktası; zirveye orman patikası ve Adalar’a kadar tüm Marmara manzarası. Turist neredeyse hiç gelmez.',
    },
    tip: {
      en: 'Go on a clear day after rain for the longest view. There is a picnic area by the pond.',
      ar: 'اذهب في يوم صافٍ بعد المطر لأبعد رؤية. يوجد مكان للنزهة بجانب البركة.',
      tr: 'En uzak manzara için yağmurdan sonraki açık bir günde gidin. Göletin yanında piknik alanı var.',
    },
  },
  {
    id: 'act-horse', kind: 'activity', districtId: 'activities', category: 'outdoors', must: true, sunnah: true, family: true, price: 2,
    lat: 41.1180, lng: 29.2100, minutes: 90, search: 'Polonezköy binicilik',
    name: { en: 'Horse riding in the forest', ar: 'ركوب الخيل في الغابة', tr: 'Ormanda ata binmek' },
    area: { en: 'Polonezköy & Riva stables, Beykoz', ar: 'إسطبلات بولونيزكوي وريفا، بيكوز', tr: 'Polonezköy ve Riva binicilik tesisleri, Beykoz' },
    description: {
      en: 'Riding is a sunnah sport. Stables in Polonezköy offer guided rides on forest trails and lessons for beginners and children.',
      ar: 'ركوب الخيل من رياضات السنّة. تقدّم إسطبلات بولونيزكوي جولات مع مرشد في دروب الغابة ودروسًا للمبتدئين والأطفال.',
      tr: 'Binicilik sünnet bir spordur. Polonezköy’deki tesisler orman patikalarında rehberli turlar ve yeni başlayanlarla çocuklar için ders sunar.',
    },
    tip: {
      en: 'Wear long trousers and boots with a heel. Tell them honestly if you’ve never ridden; they will match you to a calm horse.',
      ar: 'البس بنطالًا طويلًا وحذاءً بكعب. أخبرهم بصراحة إن لم تركب من قبل، فسيختارون لك حصانًا هادئًا.',
      tr: 'Uzun pantolon ve topuklu bot giyin. Hiç binmediyseniz açıkça söyleyin; size sakin bir at verirler.',
    },
  },
  {
    id: 'act-cycle-coast', kind: 'activity', districtId: 'activities', category: 'outdoors', family: true, price: 0,
    lat: 40.9650, lng: 29.0600, minutes: 120,
    name: { en: 'Cycle the Asian seaside path', ar: 'ركوب الدراجة على ممشى الساحل الآسيوي', tr: 'Anadolu yakası sahil yolunda bisiklet' },
    area: { en: 'Kadıköy to Bostancı coast (≈10 km)', ar: 'ساحل قاضي كوي حتى بوستانجي (≈10 كم)', tr: 'Kadıköy–Bostancı sahili (≈10 km)' },
    description: {
      en: 'A flat bike path along the Marmara shore past Moda, Fenerbahçe and Caddebostan, with parks, tea gardens and the Princes’ Islands floating offshore.',
      ar: 'مسار دراجات مستوٍ على شاطئ مرمرة مرورًا بمودا وفنربهتشه وجادة بوستان، مع حدائق ومقاهي شاي وجزر الأميرات تطفو أمامك.',
      tr: 'Moda, Fenerbahçe ve Caddebostan boyunca Marmara kıyısında düz bir bisiklet yolu; parklar, çay bahçeleri ve açıkta yüzen Adalar.',
    },
    tip: {
      en: 'Rent a city bike (İsbike) with an Istanbulkart or the app. Go at sunset, then cycle back under the lights.',
      ar: 'استأجر دراجة البلدية (İsbike) ببطاقة إسطنبول كارت أو التطبيق. انطلق عند الغروب وعُد تحت الأضواء.',
      tr: 'İstanbulkart ya da uygulamayla İsbike kiralayın. Gün batımında gidin, ışıklar altında geri dönün.',
    },
  },
  {
    id: 'act-cycle-island', kind: 'activity', districtId: 'activities', category: 'outdoors', family: true, price: 1,
    lat: 40.8580, lng: 29.1200, minutes: 180,
    name: { en: 'Bike the Büyükada island loop', ar: 'جولة الدراجة حول جزيرة بيوك أدا', tr: 'Büyükada turunu bisikletle yapın' },
    area: { en: 'Büyükada, Princes’ Islands', ar: 'بيوك أدا، جزر الأميرات', tr: 'Büyükada, Adalar' },
    description: {
      en: 'No cars, pine-scented hills and sea views at every bend. Rent a bike by the pier and ride the big loop around the island.',
      ar: 'لا سيارات، وتلال تفوح بالصنوبر وإطلالات بحرية عند كل منعطف. استأجر دراجة قرب الرصيف وقم بالجولة الكبيرة حول الجزيرة.',
      tr: 'Araba yok, çam kokulu tepeler ve her virajda deniz manzarası. İskelenin yanından bisiklet kiralayıp adanın büyük turunu yapın.',
    },
    tip: {
      en: 'The south side has a long climb; e-bikes are worth it. Stop at Dil Burnu for a picnic with a view.',
      ar: 'في الجهة الجنوبية صعود طويل؛ الدراجات الكهربائية تستحق. توقّف عند ديل بورنو لإطلالة هادئة ونزهة.',
      tr: 'Güney tarafında uzun bir yokuş var; elektrikli bisiklet değer. Sakin bir manzara ve piknik için Dil Burnu’nda mola verin.',
    },
  },
  {
    id: 'act-sile', kind: 'activity', districtId: 'activities', category: 'outdoors', price: 0, dayTrip: true,
    lat: 41.1780, lng: 29.6130, minutes: 240,
    name: { en: 'Şile lighthouse & cliff walk', ar: 'منارة شيلة والمشي على المنحدرات', tr: 'Şile feneri ve yalı yürüyüşü' },
    area: { en: 'Şile, Black Sea coast (≈70 km)', ar: 'شيلة، ساحل البحر الأسود (≈70 كم)', tr: 'Şile, Karadeniz kıyısı (≈70 km)' },
    description: {
      en: 'A whitewashed fishing town with a black-and-white lighthouse, a Genoese castle on an islet and coastal paths above wild beaches.',
      ar: 'بلدة صيد بيضاء فيها منارة بالأبيض والأسود وقلعة جنوية على جزيرة صغيرة ودروب ساحلية فوق شواطئ برّية.',
      tr: 'Siyah beyaz feneri, adacık üzerindeki Ceneviz kalesi ve vahşi plajların üstündeki sahil patikalarıyla beyaz badanalı bir balıkçı kasabası.',
    },
    tip: {
      en: 'Buy a piece of “Şile bezi”, the local hand-woven cotton cloth. Combine with Ağva for a full day.',
      ar: 'اشترِ قطعة من “قماش شيلة” القطني المنسوج يدويًا. اجمعها مع آغفا ليوم كامل.',
      tr: 'Bir parça Şile bezi alın. Tam bir gün için Ağva ile birleştirin.',
    },
  },
  {
    id: 'act-kemerburgaz', kind: 'activity', districtId: 'activities', category: 'outdoors', family: true, price: 0,
    lat: 41.1600, lng: 28.9250, minutes: 150,
    name: { en: 'Kemerburgaz City Forest', ar: 'غابة مدينة كمربورغاز', tr: 'Kemerburgaz Kent Ormanı' },
    area: { en: 'Eyüpsultan, north of the city', ar: 'أيوب سلطان، شمال المدينة', tr: 'Eyüpsultan, şehrin kuzeyi' },
    description: {
      en: 'A huge landscaped forest park around a lake, with bike lanes, walking loops, playgrounds and family picnic lawns.',
      ar: 'حديقة غابة ضخمة منسّقة حول بحيرة، فيها مسارات دراجات وحلقات مشي وملاعب أطفال ومروج للنزهات العائلية.',
      tr: 'Bir göl etrafında düzenlenmiş dev bir orman parkı; bisiklet yolları, yürüyüş parkurları, oyun alanları ve aile piknik çimleri.',
    },
    tip: {
      en: 'Bikes can be rented inside. The Ottoman-era Uzunkemer aqueduct is a short drive away.',
      ar: 'يمكن استئجار الدراجات في الداخل. قناطر أوزون كمر العثمانية على بعد مسافة قصيرة بالسيارة.',
      tr: 'İçeride bisiklet kiralanabilir. Osmanlı dönemi Uzunkemer su kemeri kısa bir araç mesafesinde.',
    },
  },
  {
    id: 'act-arboretum', kind: 'activity', districtId: 'activities', category: 'outdoors', gem: true, price: 1,
    lat: 41.1760, lng: 28.9870, minutes: 120, search: 'Atatürk Arboretumu',
    name: { en: 'Atatürk Arboretum', ar: 'حديقة الأشجار أتاتورك (أربوريتوم)', tr: 'Atatürk Arboretumu' },
    area: { en: 'Bahçeköy, Sarıyer', ar: 'باهتشه كوي، صاري ير', tr: 'Bahçeköy, Sarıyer' },
    season: { en: 'Best in October–November for autumn colours', ar: 'أجمل في أكتوبر ونوفمبر لألوان الخريف', tr: 'Sonbahar renkleri için en iyisi ekim–kasım' },
    description: {
      en: 'A botanical forest of trees from all over the world around quiet ponds. In autumn the maples turn it into one of the most beautiful walks in Istanbul.',
      ar: 'غابة نباتية فيها أشجار من أنحاء العالم حول برك هادئة. في الخريف يحوّلها شجر القيقب إلى أجمل نزهة في إسطنبول.',
      tr: 'Sakin göletlerin etrafında dünyanın dört bir yanından ağaçların bulunduğu bir botanik ormanı. Sonbaharda akçaağaçlar onu İstanbul’un en güzel yürüyüşlerinden birine çevirir.',
    },
    tip: {
      en: 'Picnics and drones are not allowed; it is a quiet place for walking and photography.',
      ar: 'النزهات بالطعام والطائرات المسيّرة غير مسموحة؛ إنه مكان هادئ للمشي والتصوير.',
      tr: 'Piknik ve drone yasak; yürüyüş ve fotoğraf için sakin bir yer.',
    },
  },
  {
    id: 'act-masukiye', kind: 'activity', districtId: 'activities', category: 'outdoors', family: true, price: 1, dayTrip: true,
    lat: 40.6880, lng: 30.1260, minutes: 480, search: 'Maşukiye',
    name: { en: 'Day trip to Sapanca & Maşukiye', ar: 'رحلة يوم إلى صبنجة وماشوكية', tr: 'Sapanca ve Maşukiye’ye günübirlik' },
    area: { en: 'Kocaeli & Sakarya (≈130 km east)', ar: 'قوجه إيلي وسكاريا (≈130 كم شرقًا)', tr: 'Kocaeli ve Sakarya (≈130 km doğu)' },
    description: {
      en: 'A favourite escape for families from Istanbul and the Gulf: a forest lake, waterfalls and streams at Maşukiye, and riverside tables serving fresh trout.',
      ar: 'ملاذ مفضّل للعائلات من إسطنبول والخليج: بحيرة بين الغابات وشلالات وجداول في ماشوكية وطاولات على ضفاف الماء تقدّم السلمون المرقّط الطازج.',
      tr: 'İstanbul’dan ve Körfez’den gelen ailelerin gözde kaçamağı: orman gölü, Maşukiye’de şelaleler ve dereler, dere kenarında taze alabalık.',
    },
    tip: {
      en: 'Leave before 8 am to avoid traffic. In winter, add the Kartepe ski slopes, just above Maşukiye.',
      ar: 'انطلق قبل الثامنة صباحًا لتتجنّب الزحام. في الشتاء أضف منحدرات التزلّج في كارتبه فوق ماشوكية مباشرة.',
      tr: 'Trafikten kaçmak için 8’den önce çıkın. Kışın Maşukiye’nin hemen üstündeki Kartepe kayak pistlerini ekleyin.',
    },
  },
  {
    id: 'act-run-bosphorus', kind: 'activity', districtId: 'activities', category: 'outdoors', price: 0,
    lat: 41.0770, lng: 29.0435, minutes: 60,
    name: { en: 'Sunrise run or walk along the Bosphorus', ar: 'ركض أو مشي على البوسفور عند الشروق', tr: 'Gün doğarken Boğaz kıyısında koşu ya da yürüyüş' },
    area: { en: 'Bebek to Rumeli Hisarı (≈5 km return)', ar: 'من بيبك إلى قلعة روملي (≈5 كم ذهابًا وإيابًا)', tr: 'Bebek–Rumeli Hisarı (gidiş-dönüş ≈5 km)' },
    description: {
      en: 'The water is calm, the fishermen are out and the fortress glows pink in the first light. It is the most beautiful running route in the city.',
      ar: 'الماء هادئ والصيّادون خرجوا والقلعة تتورّد مع أول ضوء؛ أجمل مسار ركض في المدينة.',
      tr: 'Su sakin, balıkçılar çıkmış, hisar ilk ışıkta pembeleşiyor. Şehrin en güzel koşu rotası.',
    },
    tip: {
      en: 'After Fajr, start in Bebek and end with simit and tea by the water.',
      ar: 'بعد الفجر ابدأ من بيبك واختم بسميت وشاي على الماء.',
      tr: 'Sabah namazından sonra Bebek’ten başlayın, su kenarında simit ve çayla bitirin.',
    },
  },
];
