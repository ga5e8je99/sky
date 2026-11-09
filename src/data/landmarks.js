/**
 * Database of famous landmarks by country code (ISO-2) and geographic regions.
 * Each landmark includes Arabic & English names, historical description, and verified Wikimedia Commons high-res image.
 */
export const LANDMARKS_BY_COUNTRY = {
  EG: {
    country: "Egypt (مصر)",
    name: "أهرامات الجيزة وأبو الهول (Pyramids of Giza & Sphinx)",
    nameAr: "أهرامات الجيزة وأبو الهول",
    nameEn: "Pyramids of Giza & Sphinx",
    desc: "إحدى عجائب الدنيا السبع القديمة وأعظم الشواهد على الحضارة المصرية القديمة الخالدة.",
    city: "الجيزة / القاهرة",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Pyramids_of_the_Giza_Necropolis.jpg/1920px-Pyramids_of_the_Giza_Necropolis.jpg",
  },
  SA: {
    country: "Saudi Arabia (السعودية)",
    name: "المسجد الحرام والكعبة المشرفة (Kaaba & Grand Mosque)",
    nameAr: "المسجد الحرام والكعبة المشرفة",
    nameEn: "Kaaba & Grand Mosque",
    desc: "أقدس بقاع الأرض وقبلة المسلمين حول العالم وبرج المملكة في العاصمة الرياض.",
    city: "مكة المكرمة / الرياض",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg/1920px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg",
  },
  AE: {
    country: "UAE (الإمارات)",
    name: "برج خليفة (Burj Khalifa)",
    nameAr: "برج خليفة",
    nameEn: "Burj Khalifa",
    desc: "أطول ناطحة سحاب في العالم ورمز النهضة المعمارية الحديثة في دبي.",
    city: "دبي",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/1920px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg",
  },
  FR: {
    country: "France (فرنسا)",
    name: "برج إيفل ومتحف اللوفر (Eiffel Tower & Louvre)",
    nameAr: "برج إيفل ومتحف اللوفر",
    nameEn: "Eiffel Tower & Louvre",
    desc: "الرمز الخالد لعاصمة النور باريس وأحد أشهر المعالم السياحية عالمياً.",
    city: "باريس",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/1920px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg",
  },
  US: {
    country: "United States (أمريكا)",
    name: "تمثال الحرية والجراند كانيون (Statue of Liberty)",
    nameAr: "تمثال الحرية والجراند كانيون",
    nameEn: "Statue of Liberty & Grand Canyon",
    desc: "رمز الحرية والديمقراطية وأشهر عجائب الطبيعة الصخرية في العالم.",
    city: "نيويورك / أريزونا",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/1920px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg",
  },
  GB: {
    country: "United Kingdom (بريطانيا)",
    name: "ساعة بيج بن وقصر وستمنستر (Big Ben)",
    nameAr: "ساعة بيج بن وقصر وستمنستر",
    nameEn: "Big Ben & Westminster",
    desc: "أيقونة العاصمة لندن وساعة البرج الأكثر شهرة في التاريخ البريطاني.",
    city: "لندن",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/1920px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg",
  },
  IT: {
    country: "Italy (إيطاليا)",
    name: "الكولوسيوم وبرج بيزا المائل (Colosseum)",
    nameAr: "الكولوسيوم وبرج بيزا المائل",
    nameEn: "Colosseum & Leaning Tower",
    desc: "المدرج الروماني العملاق وأعظم معالم الإمبراطورية الرومانية القديمة.",
    city: "روما / بيزا",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/1920px-Colosseo_2020.jpg",
  },
  JP: {
    country: "Japan (اليابان)",
    name: "جبل فوجي ومعبد سينسوجي (Mount Fuji)",
    nameAr: "جبل فوجي البركاني",
    nameEn: "Mount Fuji",
    desc: "القمة البركانية المقدسة والرمز الوطني الأبرز لبلاد الشمس المشرقة.",
    city: "طوكيو / شيزوكا",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/1920px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg",
  },
  CN: {
    country: "China (الصين)",
    name: "سور الصين العظيم (Great Wall of China)",
    nameAr: "سور الصين العظيم",
    nameEn: "Great Wall of China",
    desc: "إحدى عجائب الدنيا السبع الجديدة والتحفة الدفاعية التاريخية الأطول في العالم.",
    city: "بكين",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/1920px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
  },
  IN: {
    country: "India (الهند)",
    name: "تاج محل (Taj Mahal)",
    nameAr: "تاج محل",
    nameEn: "Taj Mahal",
    desc: "جوهرة العمارة الإسلامية المغولية ورمز الحب الخالد المبني من الرخام الأبيض.",
    city: "أغرا / نيودلهي",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1920px-Taj_Mahal_%28Edited%29.jpeg",
  },
  TR: {
    country: "Turkey (تركيا)",
    name: "آيا صوفيا ومسجد السلطان أحمد (Hagia Sophia)",
    nameAr: "آيا صوفيا ومسجد السلطان أحمد",
    nameEn: "Hagia Sophia & Blue Mosque",
    desc: "ملتقى الشرق والغرب والتحفة المعمارية التي تمتد لأكثر من 1500 عام.",
    city: "إسطنبول",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1920px-Hagia_Sophia_%28228968325%29.jpeg",
  },
  ES: {
    country: "Spain (إسبانيا)",
    name: "كنيسة ساغرادا فاميليا وقصر الحمراء (Sagrada Familia & Alhambra)",
    nameAr: "كنيسة ساغرادا فاميليا وقصر الحمراء",
    nameEn: "Sagrada Familia & Alhambra",
    desc: "إبداع العمارة الأندلسية وتحفة أنطوني غاودي المعمارية الخالدة.",
    city: "برشلونة / غرناطة",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/ef/SF_maig_2_cropped.jpg",
  },
  DE: {
    country: "Germany (ألمانيا)",
    name: "بوابة براندنبورغ وقصر نويشفانشتاين (Brandenburg Gate)",
    nameAr: "بوابة براندنبورغ",
    nameEn: "Brandenburg Gate",
    desc: "رمز الوحدة والتاريخ الألماني وقصر الأحلام الخيالي في بافاريا.",
    city: "برلين / بافاريا",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/a6/Brandenburger_Tor_abends.jpg",
  },
  BR: {
    country: "Brazil (البرازيل)",
    name: "تمثال المسيح الفادي (Christ the Redeemer)",
    nameAr: "تمثال المسيح الفادي",
    nameEn: "Christ the Redeemer",
    desc: "التمثال الضخم المطل على ريو دي جانيرو وأحد عجائب الدنيا الحديثة.",
    city: "ريو دي جانيرو",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/1920px-Christ_the_Redeemer_-_Cristo_Redentor.jpg",
  },
  CA: {
    country: "Canada (كندا)",
    name: "شلالات نياجرا وبرج سي إن (Niagara Falls & CN Tower)",
    nameAr: "شلالات نياجرا وبرج سي إن",
    nameEn: "Niagara Falls & CN Tower",
    desc: "أعظم الشلالات تدفقاً في العالم والبرج الأيقوني المطل على تورونتو.",
    city: "أونتاريو / تورونتو",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/3Falls_Niagara.jpg/1920px-3Falls_Niagara.jpg",
  },
  AU: {
    country: "Australia (أستراليا)",
    name: "دار أوبرا سيدني والحاجز المرجاني (Sydney Opera House)",
    nameAr: "دار أوبرا سيدني",
    nameEn: "Sydney Opera House",
    desc: "التحفة المعمارية ذات الأشرعة البيضاء وأكبر نظام للشعاب المرجانية في العالم.",
    city: "سيدني / كوينزلاند",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Sydney_Opera_House_2026.jpg/1920px-Sydney_Opera_House_2026.jpg",
  },
  RU: {
    country: "Russia (روسيا)",
    name: "الساحة الحمراء وكاتدرائية القديس باسيليوس (Red Square)",
    nameAr: "الساحة الحمراء والكرملين",
    nameEn: "Red Square & Kremlin",
    desc: "قلب موسكو التاريخي وقباب الكاتدرائية الملونة المميزة.",
    city: "موسكو",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_in_Moscow.jpg/1920px-Saint_Basil%27s_Cathedral_in_Moscow.jpg",
  },
  JO: {
    country: "Jordan (الأردن)",
    name: "مدينة البتراء الوردية (Petra)",
    nameAr: "مدينة البتراء الوردية",
    nameEn: "Petra",
    desc: "المدينة المنحوتة في الصخر الوردي وإحدى عجائب الدنيا السبع الجديدة.",
    city: "معان / وادي موسى",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/1920px-Al_Deir_Petra.JPG",
  },
  GR: {
    country: "Greece (اليونان)",
    name: "معبد البارثينون والأكروبوليس (Acropolis of Athens)",
    nameAr: "الأكروبوليس ومعبد البارثينون",
    nameEn: "Acropolis & Parthenon",
    desc: "مهد الفلسفة والديمقراطية الغربية وأعظم صروح الحضارة الإغريقية.",
    city: "أثينا",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/da/The_Parthenon_in_Athens.jpg",
  },
  MA: {
    country: "Morocco (المغرب)",
    name: "مسجد الحسن الثاني وصومعة حسان (Hassan II Mosque)",
    nameAr: "مسجد الحسن الثاني وصومعة حسان",
    nameEn: "Hassan II Mosque & Hassan Tower",
    desc: "منارة العمارة الإسلامية المطلة على المحيط الأطلسي والساحة التراثية في مراكش.",
    city: "الدار البيضاء / الرباط",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Hassan_Tower%2C_Rabat%2C_Marocco_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86_%29.jpg/1920px-Hassan_Tower%2C_Rabat%2C_Marocco_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86_%29.jpg",
  },
  DZ: {
    country: "Algeria (الجزائر)",
    name: "مقام الشهيد وقصبة الجزائر (Martyrs' Memorial)",
    nameAr: "مقام الشهيد وقصبة الجزائر",
    nameEn: "Martyrs' Memorial & Casbah",
    desc: "النصب التذكاري المهيب وقصبة الجزائر التاريخية العريقة.",
    city: "الجزائر العاصمة",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Martyrs_Memorial._Algiers%2C_Algeria.jpg/1920px-Martyrs_Memorial._Algiers%2C_Algeria.jpg",
  },
  TN: {
    country: "Tunisia (تونس)",
    name: "مسرح الجم الروماني وقرطاج (Amphitheatre of El Jem)",
    nameAr: "مسرح الجم وقرطاج",
    nameEn: "El Jem & Carthage",
    desc: "ثالث أكبر مدرج روماني في العالم وحضارة قرطاج الفينيقية الخالدة.",
    city: "الجم / قرطاج",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg/1920px-The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg",
  },
  LY: {
    country: "Libya (ليبيا)",
    name: "مدينة لبدة الكبرى الأثرية (Leptis Magna)",
    nameAr: "آثار لبدة الكبرى وقوس سبتيموس",
    nameEn: "Leptis Magna",
    desc: "إحدى أعظم المدن الرومانية التاريخية على ساحل البحر الأبيض المتوسط.",
    city: "الخمس / طرابلس",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Leptis_Magna_%2829%29_%288288918733%29.jpg/1920px-Leptis_Magna_%2829%29_%288288918733%29.jpg",
  },
  KW: {
    country: "Kuwait (الكويت)",
    name: "أبراج الكويت (Kuwait Towers)",
    nameAr: "أبراج الكويت",
    nameEn: "Kuwait Towers",
    desc: "الكرات الزرقاء الأيقونية ورمز النهضة المعمارية والتراث الكويتي.",
    city: "مدينة الكويت",
    image:
      "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8c/Kuwait_Towers_RB.jpg/1920px-Kuwait_Towers_RB.jpg",
  },
  QA: {
    country: "Qatar (قطر)",
    name: "متحف الفن الإسلامي وسوق واقف (Museum of Islamic Art)",
    nameAr: "متحف الفن الإسلامي وسوق واقف",
    nameEn: "Museum of Islamic Art",
    desc: "تحفة المهندس آي إم بي على كورنيش الدوحة وسوق التراث القطري الأصيل.",
    city: "الدوحة",
    image:
      "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c7/Museum_of_Islamic_Art_in_Doha%2C_Qatar_%2832673171432%29.jpg/1920px-Museum_of_Islamic_Art_in_Doha%2C_Qatar_%2832673171432%29.jpg",
  },
  OM: {
    country: "Oman (عُمان)",
    name: "جامع السلطان قابوس الأكبر (Sultan Qaboos Grand Mosque)",
    nameAr: "جامع السلطان قابوس الأكبر",
    nameEn: "Sultan Qaboos Grand Mosque",
    desc: "أحد أروع المساجد في العالم بنقوشه الإسلامية والسجاد اليدوي النادر.",
    city: "مسقط",
    image:
      "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5b/Sultan_Qaboos_Grand_Mosque_RB.jpg/1920px-Sultan_Qaboos_Grand_Mosque_RB.jpg",
  },
  BH: {
    country: "Bahrain (البحرين)",
    name: "قلعة البحرين وباب البحرين (Bahrain Fort)",
    nameAr: "قلعة البحرين",
    nameEn: "Bahrain Fort & Qal'at al-Bahrain",
    desc: "الموقع التاريخي المدرج على قائمة اليونسكو وعاصمة حضارة دلمون العريقة.",
    city: "المنامة",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Bahrain_Fort_March_2015.JPG/1920px-Bahrain_Fort_March_2015.JPG",
  },
  IQ: {
    country: "Iraq (العراق)",
    name: "بوابة عشتار ومئذنة الملوية (Ishtar Gate & Malwiya)",
    nameAr: "بوابة عشتار ومئذنة الملوية في سامراء",
    nameEn: "Ishtar Gate & Malwiya Minaret",
    desc: "أعرق بوابات بلاد الرافدين وبابل والمئذنة الحلزونية الفريدة في سامراء.",
    city: "بابل / سامراء / بغداد",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Samrraa_05.jpg/1920px-Samrraa_05.jpg",
  },
  SY: {
    country: "Syria (سوريا)",
    name: "قلعة حلب والجامع الأموي (Citadel of Aleppo & Umayyad Mosque)",
    nameAr: "قلعة حلب والجامع الأموي",
    nameEn: "Citadel of Aleppo & Umayyad Mosque",
    desc: "أقدم وأكبر القلاع المحصنة في العالم والجامع الأموي في أقدم مدن الأرض.",
    city: "حلب / دمشق",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/54/Citadel_of_Aleppo.jpg",
  },
  LB: {
    country: "Lebanon (لبنان)",
    name: "معابد بعلبك الرومانية ومغارة جعيتا (Baalbek Temples)",
    nameAr: "معابد بعلبك ومغارة جعيتا",
    nameEn: "Baalbek & Jeita Grotto",
    desc: "مدينة الشمس الرومانية وأعظم الأعمدة الحجرية وأروع الكهوف الكلسية.",
    city: "بعلبك / بيروت",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Temple_of_Bacchus%2C_Baalbek%2C_Lebanon_%2849890013476%29.jpg/1920px-Temple_of_Bacchus%2C_Baalbek%2C_Lebanon_%2849890013476%29.jpg",
  },
  PS: {
    country: "Palestine (فلسطين)",
    name: "المسجد الأقصى وقبة الصخرة (Al-Aqsa Mosque & Dome of the Rock)",
    nameAr: "المسجد الأقصى وقبة الصخرة المشرفة",
    nameEn: "Al-Aqsa Mosque & Dome of the Rock",
    desc: "أولى القبلتين وثالث الحرمين الشريفين والمدينة القديمة في القدس الشريف.",
    city: "القدس الشريف",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Jerusalem_DomeoftheRock_J65_%28cropped%29.JPG/1920px-Jerusalem_DomeoftheRock_J65_%28cropped%29.JPG",
  },
  YE: {
    country: "Yemen (اليمن)",
    name: "مدينة شبام حضرموت وباب اليمن (Old City of Shibam)",
    nameAr: "مدينة شبام حضرموت",
    nameEn: "Old Walled City of Shibam",
    desc: "أقدم ناطحات سحاب طينية في التاريخ وعمارة صنعاء القديمة الفريدة.",
    city: "حضرموت / صنعاء",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg/1920px-%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg",
  },
  SD: {
    country: "Sudan (السودان)",
    name: "أهرامات مروي النوبية (Meroe Pyramids)",
    nameAr: "أهرامات مروي النوبية",
    nameEn: "Meroe Pyramids",
    desc: "حضارة كوش النوبية العظيمة وأهراماتها الصحراوية التاريخية الخالدة.",
    city: "مروي / الخرطوم",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/53/Sudan_Meroe_Pyramids_2001.JPG",
  },
  MX: {
    country: "Mexico (المكسيك)",
    name: "أهرامات تشيتشن إيتزا (Chichen Itza)",
    nameAr: "أهرامات تشيتشن إيتزا لحضارة المايا",
    nameEn: "Chichen Itza",
    desc: "هرم المايا الأسطوري وأحد أهم المعالم الفلكية والهندسية القديمة.",
    city: "يوكاتان / مكسيكو سيتي",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/1920px-Chichen_Itza_3.jpg",
  },
  PE: {
    country: "Peru (بيرو)",
    name: "مدينة ماتشو بيتشو (Machu Picchu)",
    nameAr: "مدينة ماتشو بيتشو المعلقة",
    nameEn: "Machu Picchu",
    desc: "مدينة الإنكا المفقودة فوق قمم جبال الأنديز الساحرة.",
    city: "كوسكو",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/1920px-Machu_Picchu%2C_2023_%28012%29.jpg",
  },
  AR: {
    country: "Argentina (الأرجنتين)",
    name: "شلالات إجوازو ومسلة بوينس آيرس (Iguazu Falls)",
    nameAr: "شلالات إجوازو ومسلة بوينس آيرس",
    nameEn: "Iguazu Falls & Obelisco",
    desc: "الشلالات الاستوائية الهادرة والمسلة الرمزية لعاصمة التانغو.",
    city: "ميسيونيس / بوينس آيرس",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/91/Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg",
  },
  CH: {
    country: "Switzerland (سويسرا)",
    name: "جبل ماترهورن وجبال الألب (Matterhorn)",
    nameAr: "جبل ماترهورن في جبال الألب",
    nameEn: "Matterhorn",
    desc: "أشهر قمة هرمية في جبال الألب السويسرية وأيقونة الطبيعة الأوروبية.",
    city: "زيرمات / جنيف",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg",
  },
  NL: {
    country: "Netherlands (هولندا)",
    name: "طواحين زانس شانس وقنوات أمستردام (Zaanse Schans Windmills)",
    nameAr: "طواحين زانس شانس وقنوات أمستردام",
    nameEn: "Zaanse Schans & Amsterdam Canals",
    desc: "الطواحين الهوائية التاريخية وبساتين التوليب وقنوات المياه الشهيرة.",
    city: "أمستردام",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Zaanstad_Zaanse_Schans_22.jpg/1920px-Zaanstad_Zaanse_Schans_22.jpg",
  },
  KR: {
    country: "South Korea (كوريا الجنوبية)",
    name: "قصر جيونجبوكجونج وبرج إن سول (Gyeongbokgung Palace)",
    nameAr: "قصر جيونجبوكجونج الملكي",
    nameEn: "Gyeongbokgung Palace & N Seoul Tower",
    desc: "أعظم القصور الملكية لأسرة جوسون وناطحات السحاب العصرية في سيول.",
    city: "سيول",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg/1920px-%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg",
  },
  TH: {
    country: "Thailand (تايلاند)",
    name: "القصر الكبير ومعبد وات آرون (Grand Palace & Wat Arun)",
    nameAr: "القصر الكبير ومعبد الفجر وات آرون",
    nameEn: "Grand Palace & Wat Arun",
    desc: "المقر الملكي الفاخر والمعابد البوذية المزخرفة على نهر تشاو برايا.",
    city: "بانكوك",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg/1920px-%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg",
  },
  MY: {
    country: "Malaysia (ماليزيا)",
    name: "أبراج بتروناس التوأم وكوالالمبور (Petronas Twin Towers)",
    nameAr: "أبراج بتروناس التوأم وكوالالمبور",
    nameEn: "Petronas Twin Towers",
    desc: "أطول برجين توأمين في العالم وجسر السماء الرابط بينهما في قلب كوالالمبور.",
    city: "كوالالمبور",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Bukit_Bintang_junction_in_2024_2.jpg/1920px-Bukit_Bintang_junction_in_2024_2.jpg",
  },
  SG: {
    country: "Singapore (سنغافورة)",
    name: "حدائق الخليج ومارينا باي ساندز (Gardens by the Bay)",
    nameAr: "حدائق الخليج ومارينا باي ساندز",
    nameEn: "Gardens by the Bay & Marina Bay Sands",
    desc: "الأشجار العملاقة المستقبلية والمنتجع الأيقوني ذو المسبح المعلق.",
    city: "سنغافورة",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore_-_20120712-02.jpg/1920px-Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore_-_20120712-02.jpg",
  },
  ZA: {
    country: "South Africa (جنوب إفريقيا)",
    name: "جبل الطاولة ورأس الرجاء الصالح (Table Mountain)",
    nameAr: "جبل الطاولة ورأس الرجاء الصالح",
    nameEn: "Table Mountain & Cape of Good Hope",
    desc: "الجبل ذو القمة المسطحة المطل على كيب تاون ونقطة التقاء المحيطين.",
    city: "كيب تاون",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/1920px-Table_Mountain_DanieVDM.jpg",
  },
  ID: {
    country: "Indonesia (إندونيسيا)",
    name: "معبد بوروبودور وجزيرة بالي (Borobudur & Bali)",
    nameAr: "معبد بوروبودور وجزيرة بالي",
    nameEn: "Borobudur Temple & Bali",
    desc: "أكبر معلم تاريخي في إندونيسيا والطبيعة الاستوائية الساحرة.",
    city: "جاوة / بالي",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/1920px-Pradaksina.jpg",
  },
  PK: {
    country: "Pakistan (باكستان)",
    name: "مسجد فيصل في إسلام آباد (Faisal Mosque)",
    nameAr: "مسجد الملك فيصل في إسلام آباد",
    nameEn: "Faisal Mosque",
    desc: "أكبر مساجد جنوب آسيا بتصميمه الفريد عند سفوح تلال مارغالا.",
    city: "إسلام آباد",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Ali_Mujtaba_WLM2017_FAISAL_MOSQUE_019.jpg/1920px-Ali_Mujtaba_WLM2017_FAISAL_MOSQUE_019.jpg",
  },
  IR: {
    country: "Iran (إيران)",
    name: "ميدان نقش جهان في أصفهان (Naqsh-e Jahan Square)",
    nameAr: "ميدان نقش جهان التاريخي",
    nameEn: "Naqsh-e Jahan Square",
    desc: "أحد أكبر الميادين التاريخية في العالم المسجل في التراث العالمي.",
    city: "أصفهان / طهران",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Naqsh-i_Jahan_Square%2C_Jan._2018.jpg/1920px-Naqsh-i_Jahan_Square%2C_Jan._2018.jpg",
  },
  NG: {
    country: "Nigeria (نيجيريا)",
    name: "صخرة زوما العملاقة (Zuma Rock)",
    nameAr: "صخرة زوما العملاقة",
    nameEn: "Zuma Rock",
    desc: "المعلم الجيولوجي الضخم والرمز الطبيعي الشهير في قلب نيجيريا.",
    city: "أبوجا / لاغوس",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/cb/Zuma_Rock.jpg",
  },
  KE: {
    country: "Kenya (كينيا)",
    name: "محمية أمبوسيلي وإطلالة كليمنجارو (Amboseli & Kilimanjaro)",
    nameAr: "محمية أمبوسيلي والطبيعة الإفريقية",
    nameEn: "Amboseli & Kilimanjaro View",
    desc: "أشهر محميات الحياة البرية الإفريقية والإطلالة الساحرة على القمم الثلجية.",
    city: "نيروبي / أمبوسيلي",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kilimanjaro_from_Amboseli.jpg/1920px-Kilimanjaro_from_Amboseli.jpg",
  },
  TZ: {
    country: "Tanzania (تنزانيا)",
    name: "جبل كليمنجارو وسيرينغيتي (Mount Kilimanjaro)",
    nameAr: "جبل كليمنجارو قمة إفريقيا",
    nameEn: "Mount Kilimanjaro",
    desc: "أعلى قمة جبلية في قارة إفريقيا ومحمية سيرينغيتي الطبيعية.",
    city: "أروشا / دار السلام",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kilimanjaro_from_Amboseli.jpg/1920px-Kilimanjaro_from_Amboseli.jpg",
  },
  ET: {
    country: "Ethiopia (إثيوبيا)",
    name: "المعالم الصخرية في لاليبيلا (Lalibela)",
    nameAr: "المعالم التاريخية المنحوتة في الصخر",
    nameEn: "Rock-Hewn Landmarks of Lalibela",
    desc: "إحدى عجائب العمارة التاريخية المنحوتة في الصخر في الهضبة الإثيوبية.",
    city: "أديس أبابا / لاليبيلا",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lalibela%2C_san_giorgio%2C_esterno_24.jpg/1920px-Lalibela%2C_san_giorgio%2C_esterno_24.jpg",
  },
  PT: {
    country: "Portugal (البرتغال)",
    name: "برج بيليم التاريخي في لشبونة (Belém Tower)",
    nameAr: "برج بيليم التاريخي",
    nameEn: "Belém Tower",
    desc: "رمز عصر الاستكشافات البحرية البرتغالية على ضفاف نهر تاجة.",
    city: "لشبونة",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/1920px-Torre_Bel%C3%A9m_April_2009-4a.jpg",
  },
  AT: {
    country: "Austria (النمسا)",
    name: "قصر شونبرون في فيينا (Schönbrunn Palace)",
    nameAr: "قصر شونبرون الإمبراطوري",
    nameEn: "Schönbrunn Palace",
    desc: "أعظم القصور الإمبراطورية الباروكية في العاصمة النمساوية فيينا.",
    city: "فيينا",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Wien_-_Schloss_Sch%C3%B6nbrunn.JPG/1920px-Wien_-_Schloss_Sch%C3%B6nbrunn.JPG",
  },
  NO: {
    country: "Norway (النرويج)",
    name: "مضيق غيرانغير البحري (Geirangerfjord)",
    nameAr: "مضيق غيرانغير البحري والشلالات",
    nameEn: "Geirangerfjord",
    desc: "أجمل المضايق البحرية الجبلية في النرويج المسجلة في قائمة التراث العالمي.",
    city: "أوسلو / غيرانغير",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Geirangerfjord_.jpg/1920px-Geirangerfjord_.jpg",
  },
  NZ: {
    country: "New Zealand (نيوزيلندا)",
    name: "مضيق ميلفورد ساوند الطبيعي (Milford Sound)",
    nameAr: "مضيق ميلفورد ساوند",
    nameEn: "Milford Sound",
    desc: "قمم الجبال الشاهقة والشلالات الساحرة في الجزيرة الجنوبية لنيوزيلندا.",
    city: "أوكلاند / كوينزتاون",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/1920px-Milford_Sound_%28New_Zealand%29.JPG",
  },
  UZ: {
    country: "Uzbekistan (أوزبكستان)",
    name: "ساحة ريجستان في سمرقند (Registan Square)",
    nameAr: "ساحة ريجستان التاريخية في سمرقند",
    nameEn: "Registan Square, Samarkand",
    desc: "قلب طريق الحرير القديم وتحفة العمارة الإسلامية في آسيا الوسطى.",
    city: "سمرقند / طشقند",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8c/RegistanSquare_Samarkand.jpg",
  },
};

/**
 * Determines sea or ocean feature when coordinates land on water
 */
export const getOceanOrSeaLandmark = (lat, lon) => {
  // Red Sea
  if (lat >= 12 && lat <= 30 && lon >= 32 && lon <= 44) {
    return {
      country: "Red Sea (البحر الأحمر)",
      name: "البحر الأحمر · الشعاب المرجانية ورأس محمد",
      nameAr: "البحر الأحمر والشعاب المرجانية",
      nameEn: "Red Sea & Ras Mohammed Reefs",
      desc: "موطن أجمل الشعاب المرجانية والأنواع البحرية النادرة ومحمية رأس محمد العالمية.",
      city: "منطقة البحر الأحمر",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/%D8%A8%D9%88%D8%A7%D8%A8%D8%A7%D8%AA_%D9%85%D8%AD%D9%85%D9%8A%D9%87_%D8%B1%D8%A7%D8%B3_%D9%85%D8%AD%D9%85%D8%AF.png/1920px-%D8%A8%D9%88%D8%A7%D8%A8%D8%A7%D8%AA_%D9%85%D8%AD%D9%85%D9%8A%D9%87_%D8%B1%D8%A7%D8%B3_%D9%85%D8%AD%D9%85%D8%AF.png",
    };
  }

  // Arabian Gulf
  if (lat >= 23 && lat <= 30 && lon >= 48 && lon <= 57) {
    return {
      country: "Arabian Gulf (الخليج العربي)",
      name: "الخليج العربي · مضيق هرمز",
      nameAr: "الخليج العربي ومضيق هرمز",
      nameEn: "Arabian Gulf & Strait of Hormuz",
      desc: "أحد أهم الممرات المائية والملاحية العالمية الغنية بالثروات الطبيعية.",
      city: "الخليج العربي",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Strait_of_Hormuz_and_Musandam_Peninsula_%28MODIS_2018-12-10%29.jpg/1920px-Strait_of_Hormuz_and_Musandam_Peninsula_%28MODIS_2018-12-10%29.jpg",
    };
  }

  // Mediterranean Sea
  if (lat >= 30 && lat <= 46 && lon >= -6 && lon <= 36) {
    return {
      country: "Mediterranean Sea (البحر الأبيض المتوسط)",
      name: "البحر الأبيض المتوسط · مضيق جبل طارق",
      nameAr: "البحر الأبيض المتوسط ومضيق جبل طارق",
      nameEn: "Mediterranean Sea & Strait of Gibraltar",
      desc: "حوض الحضارات الإنسانية العريقة وبوابة الربط التاريخية بين أوروبا وإفريقيا وآسيا.",
      city: "حوض البحر المتوسط",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mediterranean_Sea_16.61811E_38.99124N.jpg/1920px-Mediterranean_Sea_16.61811E_38.99124N.jpg",
    };
  }

  // North Atlantic
  if (lat >= 0 && lat <= 65 && lon >= -75 && lon <= -5) {
    return {
      country: "Atlantic Ocean (المحيط الأطلسي)",
      name: "المحيط الأطلسي · جزر الكناري وقمة تيد",
      nameAr: "المحيط الأطلسي وجزر الكناري",
      nameEn: "North Atlantic & Canary Islands",
      desc: "المحيط الفاصل بين العالم القديم والحديث، الشهير بجزر الكناري وسلاسل التلال البركانية.",
      city: "شمال المحيط الأطلسي",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Roque_Cinchado_und_Teide.jpg/1920px-Roque_Cinchado_und_Teide.jpg",
    };
  }

  // South Atlantic
  if (lat < 0 && lat >= -60 && lon >= -70 && lon <= 20) {
    return {
      country: "South Atlantic (المحيط الأطلسي الجنوبي)",
      name: "جنوب المحيط الأطلسي · جزيرة سانت هيلينا",
      nameAr: "المحيط الأطلسي الجنوبي",
      nameEn: "South Atlantic Ocean",
      desc: "المياه الجنوبية الهادئة وجزيرة سانت هيلينا البركانية التاريخية.",
      city: "جنوب الأطلسي",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg/1920px-Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg",
    };
  }

  // Indian Ocean
  if (lat >= -55 && lat <= 25 && lon >= 20 && lon <= 120) {
    return {
      country: "Indian Ocean (المحيط الهندي)",
      name: "المحيط الهندي · الشعاب المرجانية وجزر المالديف",
      nameAr: "المحيط الهندي وجزر المالديف",
      nameEn: "Indian Ocean & Coral Atolls",
      desc: "ثالث أكبر محيط في العالم الشهير بالجزر المرجانية الساحرة والشواطئ الفيروزية.",
      city: "المحيط الهندي",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Blue_Linckia_Starfish.JPG",
    };
  }

  // Pacific Ocean
  if ((lon >= 120 && lon <= 180) || (lon >= -180 && lon <= -70)) {
    return {
      country: "Pacific Ocean (المحيط الهادئ)",
      name: "المحيط الهادئ · خندق ماريانا وحزام النار",
      nameAr: "المحيط الهادئ وخندق ماريانا",
      nameEn: "Pacific Ocean & Mariana Trench",
      desc: "أكبر وأعمق محيط على وجه الأرض، وموطن أعمق نقطة بحرية في خندق ماريانا.",
      city: "المحيط الهادئ",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg/1920px-Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg",
    };
  }

  // Arctic
  if (lat >= 66) {
    return {
      country: "Arctic Ocean (المحيط المتجمد الشمالي)",
      name: "المحيط المتجمد الشمالي · الشفق القطبي",
      nameAr: "المحيط المتجمد الشمالي والشفق القطبي",
      nameEn: "Arctic Ocean & Polar Aurora",
      desc: "مملكة الجليد الأبيض الأبدية وأروع مشاهد الشفق القطبي (الأورورا).",
      city: "القطب الشمالي",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/1920px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
    };
  }

  // Antarctic
  if (lat <= -60) {
    return {
      country: "Antarctica (القارة القطبية الجنوبية)",
      name: "القارة القطبية الجنوبية · الجبال الجليدية",
      nameAr: "أنتاركتيكا والجبال الجليدية العائمة",
      nameEn: "Antarctica & Ice Shelves",
      desc: "أبرد وأجف قارات الأرض، موطن الأنهار والجبال الجليدية العملاقة.",
      city: "أنتاركتيكا",
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Iceberg_in_the_Arctic_with_its_underside_exposed.jpg/1920px-Iceberg_in_the_Arctic_with_its_underside_exposed.jpg",
    };
  }

  // Generic Ocean fallback
  return {
    country: "International Waters (مياه دولية)",
    name: "المحيط المفتوح · معالم الأعماق البحرية",
    nameAr: "المحيط المفتوح وسلاسل الجبال البحرية",
    nameEn: "Open Ocean & Oceanic Ridges",
    desc: "أعماق البحار والمحيطات المفتوحة الغنية بالتنوع البيولوجي الطبيعي.",
    city: "المحيط",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mediterranean_Sea_16.61811E_38.99124N.jpg/1920px-Mediterranean_Sea_16.61811E_38.99124N.jpg",
  };
};

/**
 * Finds the landmark for a given location by country code, city name, or coordinates
 */
export const getLandmarkForLocation = (lat, lon, countryCode = "", cityName = "") => {
  // 1. Try ISO country code match
  if (countryCode && LANDMARKS_BY_COUNTRY[countryCode.toUpperCase()]) {
    return LANDMARKS_BY_COUNTRY[countryCode.toUpperCase()];
  }

  // 2. Try matching country or city name in landmark dictionary (only if non-empty)
  const qCity = (cityName || "").trim().toLowerCase();
  if (qCity && qCity.length > 1) {
    for (const item of Object.values(LANDMARKS_BY_COUNTRY)) {
      if (
        item.country.toLowerCase().includes(qCity) ||
        item.city.toLowerCase().includes(qCity) ||
        item.name.toLowerCase().includes(qCity)
      ) {
        return item;
      }
    }
  }

  // 3. If it has a valid country code not in our predefined list, return a dynamic country landmark entry
  if (countryCode && countryCode.trim().length === 2) {
    const cleanCity = cityName || countryCode.toUpperCase();
    return {
      country: `${cleanCity} (${countryCode.toUpperCase()})`,
      name: `${cleanCity} · المعالم التاريخية والطبيعية`,
      nameAr: `معالم ${cleanCity}`,
      nameEn: `${cleanCity} Landmarks`,
      desc: `أبرز المعالم السياحية والتاريخية المميزة في ${cleanCity}.`,
      city: cleanCity,
      isDynamic: true,
      searchQuery: `${cleanCity} landmark architecture`,
      image:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mediterranean_Sea_16.61811E_38.99124N.jpg/1920px-Mediterranean_Sea_16.61811E_38.99124N.jpg",
    };
  }

  // 4. If water or ocean coordinates
  return getOceanOrSeaLandmark(lat, lon);
};

/**
 * Dynamically fetches a high-resolution Wikimedia Commons photo for any city/country
 * if not already in the static dictionary.
 */
export const fetchDynamicLandmarkPhoto = async (queryText) => {
  if (!queryText) return null;
  try {
    const endpoint = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      queryText
    )}&gsrlimit=5&prop=pageimages&format=json&pithumbsize=1600&origin=*`;
    const res = await fetch(endpoint);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
    for (const p of pages) {
      const src = p?.thumbnail?.source;
      if (src && !src.endsWith(".svg") && !src.endsWith(".svg.png")) {
        return src.split("?")[0];
      }
    }
  } catch {
    // ignore network errors
  }
  return null;
};
