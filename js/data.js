/* The Mystery Jar – content.
   Places are long-established public landmarks and areas. No opening hours, prices or event dates
   are stated anywhere: the app always tells people to check official sources. */

const CATS = {
  adv:     { en: "Adventure & outdoors", ar: "مغامرات وهواء طلق", short: { en: "Adventure", ar: "مغامرة" }, col: "#ff8a5c" },
  relax:   { en: "Relaxation & self-care", ar: "استرخاء وعناية بالنفس", short: { en: "Relax", ar: "استرخاء" }, col: "#7fd3ff" },
  food:    { en: "Restaurants, cafés & desserts", ar: "مطاعم ومقاهٍ وحلويات", short: { en: "Food", ar: "أكل" }, col: "#ffc76b" },
  play:    { en: "Gaming & entertainment", ar: "ألعاب وترفيه", short: { en: "Play", ar: "ترفيه" }, col: "#b18cff" },
  fit:     { en: "Sports & fitness", ar: "رياضة ولياقة", short: { en: "Fitness", ar: "رياضة" }, col: "#5ee0a0" },
  create:  { en: "Creative", ar: "إبداع", short: { en: "Creative", ar: "إبداع" }, col: "#ff7ad9" },
  couple:  { en: "Couples & dates", ar: "للأزواج ومواعيد", short: { en: "Dates", ar: "مواعيد" }, col: "#ff6f91" },
  ld:      { en: "Long distance", ar: "علاقة عن بُعد", short: { en: "Long distance", ar: "عن بُعد" }, col: "#9aa8ff" },
  friends: { en: "Friends & groups", ar: "أصدقاء ومجموعات", short: { en: "Friends", ar: "أصدقاء" }, col: "#ffe066" },
  family:  { en: "Family", ar: "العائلة", short: { en: "Family", ar: "عائلة" }, col: "#63d6c6" },
  solo:    { en: "Solo adventures", ar: "مغامرات فردية", short: { en: "Solo", ar: "فردي" }, col: "#d2c4ff" },
  free:    { en: "Free & spontaneous", ar: "مجاني وعفوي", short: { en: "Free", ar: "مجاني" }, col: "#f4efe6" }
};

const AREAS = {
  any:      { en: "All Bahrain", ar: "كل البحرين" },
  manama:   { en: "Manama", ar: "المنامة" },
  muharraq: { en: "Muharraq", ar: "المحرق" },
  seef:     { en: "Seef", ar: "السيف" },
  juffair:  { en: "Juffair", ar: "الجفير" },
  adliya:   { en: "Adliya", ar: "العدلية" },
  riffa:    { en: "Riffa", ar: "الرفاع" },
  amwaj:    { en: "Amwaj Islands", ar: "جزر أمواج" },
  hidd:     { en: "Hidd", ar: "الحد" },
  sakhir:   { en: "Sakhir", ar: "الصخير" },
  zallaq:   { en: "Zallaq", ar: "الزلاق" },
  north:    { en: "Northern (Karbabad, A'ali, Barbar)", ar: "الشمالية (كرباباد، عالي، باربار)" }
};

/* id: [English name, Arabic name, areas] */
const PLACES = {
  natmuseum:  ["Bahrain National Museum", "متحف البحرين الوطني", ["manama"]],
  theatre:    ["Bahrain National Theatre", "المسرح الوطني البحريني", ["manama"]],
  bab:        ["Bab Al Bahrain", "باب البحرين", ["manama"]],
  souq:       ["Manama Souq", "سوق المنامة", ["manama"]],
  bahrainbay: ["Bahrain Bay", "خليج البحرين", ["manama"]],
  avenues:    ["The Avenues Bahrain", "ذا أفنيوز البحرين", ["manama"]],
  andalus:    ["Andalus Garden", "حديقة الأندلس", ["manama"]],
  quran:      ["Bait Al Quran", "بيت القرآن", ["manama"]],
  fateh:      ["Al Fateh Grand Mosque", "جامع أحمد الفاتح", ["juffair"]],
  corniche:   ["Al Fateh Corniche", "كورنيش الفاتح", ["juffair", "manama"]],
  block338:   ["Block 338, Adliya", "مجمع 338، العدلية", ["adliya"]],
  citycentre: ["City Centre Bahrain", "سيتي سنتر البحرين", ["seef"]],
  seefmall:   ["Seef Mall", "سيف مول", ["seef"]],
  fort:       ["Bahrain Fort (Qal'at al-Bahrain)", "قلعة البحرين", ["north", "seef"]],
  mounds:     ["Dilmun Burial Mounds, A'ali", "مدافن دلمون، عالي", ["north"]],
  barbar:     ["Barbar Temple", "معبد باربار", ["north"]],
  pearling:   ["Pearling Path, Muharraq", "طريق اللؤلؤ، المحرق", ["muharraq"]],
  isahouse:   ["Shaikh Isa bin Ali House", "بيت الشيخ عيسى بن علي", ["muharraq"]],
  qaisariya:  ["Qaisariya Souq, Muharraq", "سوق القيصرية، المحرق", ["muharraq"]],
  arad:       ["Arad Fort", "قلعة عراد", ["muharraq"]],
  marassi:    ["Marassi Galleria", "مراسي جاليريا", ["muharraq"]],
  khalifapark:["Prince Khalifa bin Salman Park", "حديقة الأمير خليفة بن سلمان", ["hidd"]],
  lagoon:     ["The Lagoon, Amwaj Islands", "اللاغون، جزر أمواج", ["amwaj"]],
  riffafort:  ["Shaikh Salman bin Ahmed Al Fateh Fort (Riffa Fort)", "قلعة الشيخ سلمان بن أحمد الفاتح (قلعة الرفاع)", ["riffa"]],
  tree:       ["Tree of Life, Bahrain", "شجرة الحياة، البحرين", ["sakhir"]],
  bic:        ["Bahrain International Circuit", "حلبة البحرين الدولية", ["sakhir"]],
  areen:      ["Al Areen Wildlife Park", "محمية العرين", ["sakhir", "zallaq"]],
  lostparadise:["Lost Paradise of Dilmun Water Park", "حديقة الفردوس المفقود المائية", ["sakhir"]],
  jazayer:    ["Al Jazayer Beach", "ساحل الجزائر", ["zallaq"]]
};

/* Row: [category, moods, budget, minutes, company, io+where, flags, place, enTitle, enText, arTitle, arText]
   moods: h happy, b bored, e energetic, r relaxed, s stressed, a adventurous
   budget (rough guide only): 0 free, 1 under 5 BD, 2 5–10, 3 10–25, 4 more
   company: a alone, p partner, f friends, m family, l long-distance partner
   io: i indoor, o outdoor, b either · where: h home, o out, b either
   flags: ~ fine at cool times of day (early morning / after sunset) in summer,
          w water activity, S cooler months only (Nov–Mar), D December only */
const ACTS = [
// Adventure & outdoors
["adv","ae",1,240,"apfm","oo","~S","tree","Find the Tree of Life","Drive into the Sakhir desert to see the famous lone tree that survives in the sand. Go near sunset.","زيارة شجرة الحياة","انطلق إلى صحراء الصخير لرؤية الشجرة الشهيرة الصامدة وسط الرمال، والأجمل قبيل الغروب."],
["adv","rah",1,60,"apfm","oo","~","fort","Sunset at Bahrain Fort","Walk around the UNESCO-listed fort beside the sea and watch the sun go down.","غروب في قلعة البحرين","تجوّل حول القلعة المدرجة في قائمة اليونسكو بجانب البحر وشاهد غروب الشمس."],
["adv","ahb",2,240,"pfm","oo","S","areen","Visit Al Areen Wildlife Park","See Arabian oryx and other desert animals. Check opening times on the official site first.","زيارة محمية العرين","شاهد المها العربي وحيوانات الصحراء. تحقّق من مواعيد الزيارة في الموقع الرسمي أولاً."],
["adv","hre",0,240,"apfm","oo","w","jazayer","Beach day at Al Jazayer","Pack shade, snacks and plenty of water for a day on the west-coast beach.","يوم على ساحل الجزائر","جهّز مظلة ووجبات خفيفة وكمية كافية من الماء ليوم على شاطئ الساحل الغربي."],
["adv","ahe",3,480,"pfm","oo","S","@sakhir","Winter desert camp night","During camping season, spend an evening at a Sakhir desert camp. Check the official season dates first.","ليلة في مخيم شتوي","في موسم التخييم، اقضِ أمسية في مخيم بصحراء الصخير. تحقّق من مواعيد الموسم الرسمية أولاً."],
["adv","ea",3,240,"apf","oo","","bic","Go-karting at the circuit","Book a karting session at Bahrain International Circuit. Check sessions and prices on the official site.","سباق كارتينغ في الحلبة","احجز جلسة كارتينغ في حلبة البحرين الدولية. تحقّق من الجلسات والأسعار في الموقع الرسمي."],
["adv","ear",3,240,"apf","oo","w~","","Paddle at sunrise","Find a kayak or paddleboard rental at a beach or marina and paddle in the calm morning water.","تجديف مع الشروق","ابحث عن تأجير قوارب كاياك أو ألواح تجديف في شاطئ أو مرسى وجدّف في هدوء الصباح."],
["adv","rha",0,60,"apfm","oo","~","","Catch the sunrise over the sea","Set an early alarm and watch the sun rise from the east coast. Bring a flask of karak.","شاهد الشروق على البحر","اضبط المنبّه مبكراً وشاهد شروق الشمس من الساحل الشرقي، وخذ معك كرك ساخن."],
["adv","hr",0,60,"apfm","oo","~","bahrainbay","Evening walk around Bahrain Bay","Stroll the waterfront after sunset and enjoy the city lights on the water.","مشي مسائي حول خليج البحرين","تمشَّ على الواجهة البحرية بعد الغروب واستمتع بانعكاس أضواء المدينة على الماء."],
["adv","abr",0,240,"apfm","oo","~","pearling","Walk the Pearling Path","Follow the UNESCO-listed trail through old Muharraq's houses and alleys.","امشِ في طريق اللؤلؤ","اتبع المسار المدرج في اليونسكو عبر بيوت المحرق القديمة وأزقّتها."],
["adv","ahe",4,480,"pfm","oo","w","","Boat trip to a sandbank","Book a licensed boat trip to one of Bahrain's islands or sandbanks. Confirm life jackets first.","رحلة بحرية إلى جزيرة رملية","احجز رحلة بحرية مرخّصة إلى إحدى جزر البحرين أو حيودها الرملية، وتأكّد من سترات النجاة."],
["adv","ba",0,60,"apf","oo","~","","Coin-flip exploring","At each junction flip a coin: heads left, tails right. Explore a neighbourhood you don't know.","استكشاف بقطعة نقود","عند كل تقاطع ارمِ قطعة نقود: وجه يعني يساراً وكتابة يعني يميناً. استكشف حيّاً لا تعرفه."],
["adv","hr",1,240,"pfm","oo","~","khalifapark","Picnic at Prince Khalifa bin Salman Park","Bring a blanket and snacks to the seaside park in Hidd.","نزهة في حديقة الأمير خليفة بن سلمان","خذ بساطاً ووجبات خفيفة إلى الحديقة البحرية في الحد."],
["adv","ab",0,60,"apfm","oo","S","mounds","See the Dilmun Burial Mounds","Visit the ancient burial mounds at A'ali, part of a UNESCO World Heritage site.","مدافن دلمون","زر مدافن عالي القديمة، وهي جزء من موقع مدرج في قائمة التراث العالمي لليونسكو."],

// Relaxation & self-care
["relax","sr",1,60,"ap","ih","","","Home spa evening","Candles, calm music and a face mask. Your phone stays in another room.","أمسية سبا في البيت","شموع وموسيقى هادئة وماسك للوجه، والهاتف في غرفة أخرى."],
["relax","rs",0,60,"a","ih","","","Karak tea and a good book","Brew a strong karak, find a comfy corner and read for one uninterrupted hour.","كرك وكتاب جميل","حضّر كوب كرك، واجلس في ركن مريح واقرأ ساعة كاملة دون مقاطعة."],
["relax","sr",0,15,"apfm","bb","","","Ten minutes of slow breathing","Breathe in for four, hold for four, out for six. Repeat for ten minutes.","عشر دقائق من التنفّس الهادئ","شهيق لأربع ثوانٍ، احبس أربعاً، زفير لست. كرّر لعشر دقائق."],
["relax","rs",0,60,"ap","oo","~","corniche","Quiet sunset on the corniche","Sit by the water on Al Fateh Corniche and watch the light change.","غروب هادئ على الكورنيش","اجلس قرب الماء على كورنيش الفاتح وشاهد تغيّر الضوء."],
["relax","sr",0,240,"a","ih","","","Digital detox afternoon","Switch off every screen for four hours. Notice how the time feels.","استراحة من الشاشات","أطفئ كل الشاشات لأربع ساعات ولاحظ كيف يمرّ الوقت."],
["relax","sr",0,15,"a","ih","","","Gentle stretch","Follow a slow 15-minute stretching routine before bed.","تمدّد لطيف","تابع روتين تمدّد هادئاً لمدة 15 دقيقة قبل النوم."],
["relax","sb",0,30,"a","ih","","","Journal three pages","Write whatever comes to mind until you fill three pages.","اكتب ثلاث صفحات","اكتب أي شيء يخطر ببالك حتى تملأ ثلاث صفحات."],
["relax","rs",0,30,"a","ih","","","Power nap with ocean sounds","Play waves or rain sounds and nap for 25 minutes.","قيلولة مع صوت البحر","شغّل صوت الأمواج أو المطر وخذ قيلولة 25 دقيقة."],
["relax","sr",3,60,"ap","io","","","Book a massage","Treat yourself at a spa you trust. Confirm the price when you book.","احجز جلسة مساج","دلّل نفسك في سبا تثق به، وتأكّد من السعر عند الحجز."],
["relax","bs",0,30,"a","ih","","","Reset one corner","Tidy one shelf or drawer, then enjoy how calm it looks.","رتّب ركناً واحداً","رتّب رفاً أو درجاً واحداً واستمتع بالهدوء الذي يضيفه."],
["relax","rh",0,30,"am","ih","","","Plant care half hour","Water, wipe and repot your plants. Give a sad one some love.","نصف ساعة للنباتات","اسقِ نباتاتك ونظّف أوراقها وغيّر أصصها، واعتنِ بالنبتة الذابلة."],
["relax","sh",0,15,"a","bb","","","Gratitude list","Write down fifteen small things that made this week better.","قائمة امتنان","اكتب خمسة عشر شيئاً صغيراً جعل أسبوعك أجمل."],
["relax","rb",1,240,"a","io","","natmuseum","Slow afternoon at the National Museum","Wander the galleries of Bahrain National Museum at your own pace. Check opening times first.","عصر هادئ في المتحف الوطني","تجوّل في قاعات متحف البحرين الوطني على مهلك، وتحقّق من مواعيد الزيارة أولاً."],
["relax","rs",1,30,"a","ih","","","Bath and a playlist","Make a long bath or shower feel special with your calmest playlist.","حمام دافئ وقائمة أغانٍ","اجعل حمامك الطويل مميزاً مع أهدأ قائمة أغانٍ لديك."],

// Restaurants, cafés & desserts
["food","hb",2,240,"apf","io","","block338","Café hop in Block 338","Pick two cafés you've never tried in Adliya's Block 338 and order something new in each.","جولة مقاهٍ في مجمع 338","اختر مقهيين لم تجرّبهما في مجمع 338 بالعدلية واطلب شيئاً جديداً في كل منهما."],
["food","hr",1,60,"apfm","bb","","","Bahraini breakfast","Have balaleet, eggs and fresh bread, at a local spot or made at home.","فطور بحريني","تناول البلاليط والبيض والخبز الطازج في مطعم شعبي أو في البيت."],
["food","hr",2,240,"pfm","ih","","","Cook machboos together","Make chicken machboos from scratch and share it at the table.","اطبخوا المچبوس معاً","حضّروا مچبوس الدجاج من البداية وتشاركوه على السفرة."],
["food","ha",1,60,"apfm","oo","~","qaisariya","Halwa tasting in Muharraq","Visit a traditional halwa shop in Muharraq and taste a few flavours.","تذوّق الحلوى في المحرق","زر محلاً تقليدياً للحلوى البحرينية في المحرق وتذوّق عدة نكهات."],
["food","ab",1,60,"apf","oo","~","souq","Street snacks in Manama Souq","Wander the souq and try two snacks you've never had.","وجبات خفيفة في سوق المنامة","تجوّل في السوق وجرّب صنفين لم تتذوقهما من قبل."],
["food","hb",1,60,"apf","bo","","","Karak taste test","Try karak from three different spots and score them out of ten.","تحدّي الكرك","جرّب الكرك من ثلاثة أماكن مختلفة وقيّمها من عشرة."],
["food","hr",1,60,"pfm","ih","","","Make luqaimat","Fry golden luqaimat at home and drizzle with date syrup.","حضّر اللقيمات","اقلِ اللقيمات الذهبية في البيت وزيّنها بدبس التمر."],
["food","hb",2,60,"fm","io","","citycentre","Food-court world tour","Share small plates from three different cuisines at City Centre Bahrain.","جولة عالمية في المطاعم","تشاركوا أطباقاً صغيرة من ثلاثة مطابخ مختلفة في سيتي سنتر البحرين."],
["food","ab",3,60,"apf","io","","","Try a new cuisine","Choose a cuisine that's new to you and find a well-reviewed restaurant serving it.","جرّب مطبخاً جديداً","اختر مطبخاً لم تجرّبه وابحث عن مطعم ذي تقييمات جيدة يقدّمه."],
["food","h",4,240,"pf","io","","","Dress-up dinner","Book a restaurant with a view and dress up for no special reason.","عشاء أنيق","احجز مطعماً بإطلالة جميلة والبس أجمل ما لديك بلا مناسبة."],
["food","rh",1,240,"apfm","oo","~","","Seaside sandwich picnic","Make sandwiches and eat them by the water after sunset.","نزهة سندويشات على البحر","حضّر السندويشات وتناولها قرب البحر بعد الغروب."],
["food","hb",1,240,"fm","ih","","","Home baking challenge","Everyone bakes the same recipe. Blind taste test decides the winner.","تحدّي الخَبز","يخبز الجميع الوصفة نفسها، وتذوّق أعمى يحدّد الفائز."],
["food","rh",1,60,"apfm","oo","~","marassi","Dessert stroll at Marassi","Grab a dessert and walk along the Marassi waterfront.","حلويات ونزهة في مراسي","خذ حلوى وتمشَّ على الواجهة البحرية في مراسي."],
["food","hr",1,30,"apfm","ih","","","Fresh juice bar at home","Blend three juice combinations and vote for the best.","ركن عصائر في البيت","اخلط ثلاث تركيبات عصير وصوّتوا على الأفضل."],

// Gaming & entertainment
["play","hb",2,240,"apfm","io","","","Catch a new film","Check what's showing at a cinema near you and book seats.","فيلم جديد في السينما","تحقّق من الأفلام المعروضة في سينما قريبة واحجز مقاعدك."],
["play","hb",0,240,"fm","ih","","","Board game tournament","Best of three across three different games. The loser makes tea.","بطولة ألعاب لوحية","أفضل نتيجة من ثلاث ألعاب مختلفة، والخاسر يحضّر الشاي."],
["play","hb",0,240,"af","ih","","","Retro game night","Dig out old consoles or play classic games online.","ليلة ألعاب قديمة","أخرج أجهزة الألعاب القديمة أو العب الألعاب الكلاسيكية على الإنترنت."],
["play","he",3,240,"pfm","io","","","Go bowling","Find a bowling alley in a mall near you and play three games.","لعبة البولينغ","ابحث عن صالة بولينغ في مجمع قريب والعب ثلاث جولات."],
["play","ae",3,60,"pf","io","","","Escape room challenge","Book an escape room and try to beat the clock together.","تحدّي غرفة الهروب","احجز غرفة هروب وحاولوا التغلب على الوقت معاً."],
["play","he",0,60,"pfm","ih","","","Living-room karaoke","Pick songs for each other and perform with full drama.","كاريوكي في الصالة","اختاروا الأغاني لبعضكم وغنّوا بكل حماس."],
["play","hb",0,60,"pfm","ih","","","Make-your-own quiz night","Each person writes ten questions. Keep score on paper.","ليلة مسابقات","يكتب كل شخص عشرة أسئلة، وسجّلوا النقاط على ورقة."],
["play","hb",0,60,"fpl","ih","","","Co-op mobile game hour","Pick a co-op game you can all play on your phones.","ساعة ألعاب جماعية","اختاروا لعبة تعاونية يمكنكم لعبها جميعاً على هواتفكم."],
["play","he",2,60,"fm","io","","seefmall","Arcade hour","Spend an hour at a mall arcade and compete for the high score.","ساعة في صالة الألعاب","اقضوا ساعة في صالة ألعاب بمجمع وتنافسوا على أعلى نتيجة."],
["play","rb",0,480,"apfm","ih","","","Film trilogy marathon","Snacks, blankets and a whole trilogy in one day.","ماراثون ثلاثية أفلام","وجبات خفيفة وأغطية وثلاثية كاملة في يوم واحد."],
["play","rh",3,240,"apfm","io","","theatre","See a show at the National Theatre","Check the official programme for Bahrain National Theatre and book a performance.","عرض في المسرح الوطني","تحقّق من البرنامج الرسمي للمسرح الوطني البحريني واحجز عرضاً."],
["play","hb",0,60,"pfm","ih","","","Jigsaw race","Two teams, two small puzzles. First to finish picks dinner.","سباق تركيب الصور","فريقان ولغزان صغيران، والفائز يختار العشاء."],
["play","hb",0,60,"fm","ih","","","Learn baloot","Ask someone to teach you baloot, the much-loved Gulf card game.","تعلّم البلوت","اطلب من أحدهم أن يعلّمك البلوت، لعبة الورق المحبوبة في الخليج."],
["play","sh",0,60,"apfm","ih","","","Comedy night in","Watch a stand-up special or funny films and just laugh.","ليلة ضحك","شاهد عرضاً كوميدياً أو أفلاماً مضحكة واضحك من قلبك."],

// Sports & fitness
["fit","es",0,30,"af","oo","~","corniche","Sunrise jog on the corniche","Run or walk-run along the water before the heat arrives.","جري مع الشروق على الكورنيش","اجرِ أو امشِ بسرعة بجانب البحر قبل أن تشتدّ الحرارة."],
["fit","eh",3,60,"pf","bo","~","","Try padel","Book a padel court with friends. It's easy to pick up for beginners.","جرّب البادل","احجز ملعب بادل مع الأصدقاء، فهي سهلة للمبتدئين."],
["fit","es",0,15,"a","ih","","","15-minute home workout","Jumping jacks, squats, push-ups and planks. Three rounds.","تمرين منزلي 15 دقيقة","قفز وقرفصاء وضغط وبلانك، ثلاث جولات."],
["fit","er",2,60,"a","bo","w","","Swim laps","Find a pool and swim steady laps for half an hour.","سباحة أشواط","ابحث عن مسبح واسبح أشواطاً منتظمة لنصف ساعة."],
["fit","ea",1,240,"apf","oo","~","","Early bike ride","Hire or borrow a bike and ride before 8am while it's cool.","جولة دراجة مبكرة","استأجر دراجة أو استعرها وانطلق قبل الثامنة صباحاً والجو لطيف."],
["fit","rs",0,30,"ap","ih","","","Beginner yoga","Follow a free beginner yoga video on your living-room floor.","يوغا للمبتدئين","تابع فيديو يوغا مجانياً للمبتدئين في صالة البيت."],
["fit","eb",0,240,"afm","io","","avenues","Mall walking challenge","Walk 10,000 steps in an air-conditioned mall. Perfect for summer.","تحدّي المشي في المجمع","امشِ 10,000 خطوة في مجمع مكيّف، مثالي للصيف."],
["fit","he",0,60,"fm","oo","~","","Football kickabout","Grab a ball and play in a park after sunset.","مباراة كرة قدم ودية","خذ كرة والعبوا في حديقة بعد الغروب."],
["fit","ea",2,60,"af","io","","","Try a new fitness class","Pick a class you've never tried: boxing, spin or dance.","جرّب حصة رياضية جديدة","اختر حصة لم تجرّبها: ملاكمة أو دراجات ثابتة أو رقص."],
["fit","eh",0,15,"pfm","ih","","","Plank-off","Who can hold a plank longest? Three rounds.","تحدّي البلانك","من يصمد أطول في وضعية البلانك؟ ثلاث جولات."],
["fit","es",0,60,"af","oo","~","khalifapark","Evening walk-run","Alternate two minutes walking and one minute running for 40 minutes.","مشي وجري مسائي","تناوب بين دقيقتين مشياً ودقيقة جرياً لمدة 40 دقيقة."],
["fit","eh",0,30,"apf","ih","","","Dance workout","Put on a dance workout video and keep going for 30 minutes.","تمرين رقص","شغّل فيديو تمارين رقص واستمر 30 دقيقة."],
["fit","ae",4,240,"pf","oo","w","lagoon","Try a water sport","Look for a licensed water-sports provider and book a beginner session.","جرّب رياضة مائية","ابحث عن مزوّد مرخّص للرياضات المائية واحجز جلسة للمبتدئين."],
["fit","es",0,15,"a","ih","","","Stair sprints","Walk or run up and down your stairs for ten minutes.","تحدّي الدرج","اصعد الدرج وانزله مشياً أو جرياً لعشر دقائق."],

// Creative
["create","ab",0,60,"af","oo","~","souq","Photo walk in Manama Souq","Take 30 photos of colours, doors and details. Keep the best five.","جولة تصوير في سوق المنامة","التقط 30 صورة للألوان والأبواب والتفاصيل واحتفظ بأفضل خمس."],
["create","rb",0,60,"ap","oo","~","bab","Sketch Bab Al Bahrain","Sit nearby after sunset and draw the gateway, however rough.","ارسم باب البحرين","اجلس بالقرب بعد الغروب وارسم البوابة حتى لو كان الرسم بسيطاً."],
["create","rs",1,240,"ap","ih","","","Paint a canvas","Choose three colours only and paint whatever you feel.","ارسم على قماش","اختر ثلاثة ألوان فقط وارسم ما تشعر به."],
["create","rb",0,30,"a","bb","","","Write a bilingual poem","Write a short poem in Arabic and its version in English.","اكتب قصيدة بلغتين","اكتب قصيدة قصيرة بالعربية ونسختها بالإنجليزية."],
["create","ar",3,240,"apf","io","","","Pottery class","Book a beginner pottery or ceramics workshop.","حصة فخار","احجز ورشة فخار أو خزف للمبتدئين."],
["create","hb",0,60,"pf","bb","","","One-minute film","Shoot a one-minute film on your phone with a beginning, middle and end.","فيلم من دقيقة","صوّر فيلماً مدته دقيقة على هاتفك له بداية ووسط ونهاية."],
["create","rs",1,60,"a","ih","","","Arabic calligraphy practice","Follow a beginner tutorial and write your name in Ruq'ah or Naskh.","تدرّب على الخط العربي","تابع درساً للمبتدئين واكتب اسمك بخط الرقعة أو النسخ."],
["create","rh",1,60,"apm","ih","","","Make a scrapbook page","Print photos from this month and make a scrapbook page.","صفحة ذكريات","اطبع صور هذا الشهر واصنع منها صفحة ذكريات."],
["create","rb",0,60,"a","ih","","","Learn a song","Learn the chords or melody of one song on any instrument.","تعلّم أغنية","تعلّم أوتار أو لحن أغنية واحدة على أي آلة."],
["create","rb",1,240,"apf","io","","quran","Admire calligraphy at Bait Al Quran","See historic Quran manuscripts and calligraphy. Check visiting times first.","الخط العربي في بيت القرآن","شاهد المخطوطات القرآنية التاريخية وفنون الخط، وتحقّق من مواعيد الزيارة أولاً."],
["create","bh",0,60,"apf","ih","","","Magazine collage","Cut out images and words to make a collage about your year.","كولاج من المجلات","قصّ صوراً وكلمات واصنع كولاجاً عن سنتك."],
["create","hb",1,60,"pfm","ih","","","Decorate cupcakes","Bake simple cupcakes and decorate each one differently.","زيّن الكب كيك","اخبز كب كيك بسيطاً وزيّن كل واحدة بطريقة مختلفة."],
["create","rb",0,30,"a","ih","","","Design your dream room","Draw the floor plan and colours of your dream room.","صمّم غرفة أحلامك","ارسم مخطط غرفة أحلامك وألوانها."],
["create","rs",2,240,"apf","ih","","","Make candles","Use a beginner kit to make two scented candles.","اصنع شموعاً","استخدم عدة للمبتدئين لصنع شمعتين معطّرتين."],

// Couples & dates
["couple","rh",1,240,"p","oo","~","bahrainbay","Sunset date at Bahrain Bay","Walk the waterfront and end with a warm drink.","موعد عند الغروب في خليج البحرين","تمشّيا على الواجهة البحرية واختما بمشروب دافئ."],
["couple","hr",2,240,"p","ih","","","Two-person feast","Each picks one dish. Cook side by side and eat by candlelight.","وليمة لشخصين","يختار كل منكما طبقاً، اطبخا معاً وتناولا الطعام على ضوء الشموع."],
["couple","rh",0,240,"p","ih","","","Blanket-fort cinema","Build a fort, dim the lights and screen a film inside it.","سينما في خيمة البطانيات","ابنيا خيمة من البطانيات، أطفئا الأضواء وشاهدا فيلماً بداخلها."],
["couple","rs",0,60,"p","bb","","","Deep-question night","Use the conversation cards in the Couples tab. Phones face down.","ليلة الأسئلة العميقة","استخدما بطاقات الحوار في قسم الأزواج، والهواتف مقلوبة."],
["couple","ha",2,240,"p","bo","","","Recreate your first date","Go back to where it started, or recreate it at home.","أعيدا موعدكما الأول","عودا إلى حيث بدأت القصة، أو أعيدا تمثيلها في البيت."],
["couple","r",0,30,"p","ih","","","Letters for next year","Write each other a letter to open on this day next year.","رسائل للعام القادم","اكتبا رسالتين تُفتحان في مثل هذا اليوم من العام القادم."],
["couple","hb",1,60,"p","ih","","","Paint each other","Ten minutes each to paint a portrait. Swap and reveal.","ارسما بعضكما","عشر دقائق لكل منكما لرسم الآخر، ثم تبادلا الكشف."],
["couple","he",0,60,"p","ih","","","Learn a dance","Follow a video and learn one short routine together.","تعلّما رقصة","تابعا فيديو وتعلّما رقصة قصيرة معاً."],
["couple","ra",0,30,"p","bb","","","Bucket-list swap","Each writes five dreams. Plan one from the other's list.","تبادل قائمة الأحلام","يكتب كل منكما خمسة أحلام، ثم خطّطا لواحد من قائمة الآخر."],
["couple","hr",2,60,"p","io","","block338","Dessert date in Adliya","Share two desserts at a café in Block 338.","موعد حلويات في العدلية","تقاسما حلويين في أحد مقاهي مجمع 338."],
["couple","ar",1,240,"p","oo","~S","@sakhir","Stargazing drive","Drive away from city lights towards Sakhir and find constellations with a free app.","رحلة لمراقبة النجوم","ابتعدا عن أضواء المدينة نحو الصخير وابحثا عن الأبراج بتطبيق مجاني."],
["couple","rh",1,60,"p","ih","","","Breakfast in bed","One cooks, one is served. Swap next weekend.","فطور في السرير","أحدكما يطبخ والآخر يُخدم، وتبادلا الأدوار في العطلة القادمة."],
["couple","ar",1,240,"p","oo","~","pearling","Heritage date in Muharraq","Walk part of the Pearling Path, then share halwa.","موعد تراثي في المحرق","امشيا جزءاً من طريق اللؤلؤ ثم تقاسما الحلوى البحرينية."],
["couple","ra",0,60,"p","ih","","","Plan a dream trip","Plan an imaginary holiday: route, budget and one activity a day.","خطّطا لرحلة الأحلام","خطّطا لعطلة خيالية: المسار والميزانية ونشاط لكل يوم."],

// Long distance
["ld","rh",0,240,"l","ih","","","Synced movie night","Start the same film at the same moment and stay on a call.","ليلة فيلم متزامنة","شغّلا الفيلم نفسه في اللحظة نفسها وابقيا على اتصال."],
["ld","hb",2,240,"l","ih","","","Same recipe, two kitchens","Cook the same dish on a video call and eat together.","وصفة واحدة ومطبخان","اطبخا الطبق نفسه في مكالمة فيديو وتناولاه معاً."],
["ld","hb",0,60,"l","ih","","","Online game night","Play a free browser game together, like chess or a word game.","ليلة ألعاب أونلاين","العبا لعبة مجانية على المتصفح، مثل الشطرنج أو ألعاب الكلمات."],
["ld","r",0,15,"l","bb","","","Voice-note letter","Record a five-minute voice note about your day and what you miss.","رسالة صوتية","سجّل رسالة صوتية لخمس دقائق عن يومك وعمّا تشتاق إليه."],
["ld","rb",0,60,"l","ih","","","Virtual museum tour","Explore a museum's free online tour together on a call.","جولة افتراضية في متحف","استكشفا جولة مجانية عبر الإنترنت لمتحف معاً خلال مكالمة."],
["ld","r",1,60,"l","ih","","","Open-when letters","Write letters for 'open when you miss me', 'when you're sad' and more, then post them.","رسائل افتحها عندما","اكتب رسائل بعنوان «افتحها عندما تشتاق» و«عندما تحزن» وأرسلها."],
["ld","re",0,60,"l","oo","~","","Walk-and-talk call","Both go for a walk at the same time and describe what you see.","مكالمة أثناء المشي","اخرجا للمشي في الوقت نفسه وصِف كل منكما ما يراه."],
["ld","rs",0,60,"l","ih","","","Big-questions call","Take turns with the conversation cards in the Couples tab.","مكالمة الأسئلة الكبيرة","تبادلا الأسئلة من بطاقات الحوار في قسم الأزواج."],
["ld","hb",0,30,"l","ih","","","Draw each other from memory","Five minutes each, then reveal on camera.","ارسما بعضكما من الذاكرة","خمس دقائق لكل منكما، ثم اكشفا الرسم أمام الكاميرا."],
["ld","ha",0,30,"l","ih","","","Plan the next visit","Make a countdown and list three things you'll do together.","خطّطا للزيارة القادمة","اصنعا عداً تنازلياً واكتبا ثلاثة أشياء ستفعلانها معاً."],
["ld","r",0,30,"l","ih","","","Two-person book club","Read the same chapter, then talk about it.","نادي كتاب لشخصين","اقرآ الفصل نفسه ثم تحدّثا عنه."],
["ld","h",2,30,"l","ih","","","Send a surprise","Order a small gift or dessert to arrive at their door.","أرسل مفاجأة","اطلب هدية صغيرة أو حلوى تصل إلى باب منزله."],
["ld","hr",0,30,"l","ih","","","Playlist swap","Make each other a ten-song playlist with a note for each song.","تبادل قوائم الأغاني","اصنع للآخر قائمة من عشر أغانٍ مع ملاحظة لكل أغنية."],
["ld","rs",0,30,"l","ih","","","Bedtime story call","Read a short story aloud until one of you falls asleep.","قصة قبل النوم","اقرأ قصة قصيرة بصوت عالٍ حتى ينام أحدكما."],

// Friends & groups
["friends","hr",1,240,"f","ih","","","Potluck night","Everyone brings one dish from their family's kitchen.","عشاء مشترك","يحضر كل شخص طبقاً من مطبخ عائلته."],
["friends","hb",0,240,"f","io","","citycentre","Mall scavenger hunt","Make a list of 15 things to find or photograph. Fastest team wins.","مطاردة كنز في المجمع","اكتبوا قائمة بـ15 شيئاً للبحث عنها أو تصويرها، والفريق الأسرع يفوز."],
["friends","ea",3,240,"f","oo","","bic","Karting showdown","Race friends at Bahrain International Circuit. Check sessions on the official site.","سباق كارتينغ مع الأصدقاء","تسابقوا في حلبة البحرين الدولية، وتحقّقوا من الجلسات في الموقع الرسمي."],
["friends","eh",3,240,"f","bo","~","","Padel mini-tournament","Book two hours, rotate partners and keep a scoreboard.","بطولة بادل مصغّرة","احجزوا ساعتين، وبدّلوا الشركاء وسجّلوا النتائج."],
["friends","ah",3,480,"f","oo","S","@sakhir","Desert camp gathering","In camping season, spend an evening together at a Sakhir camp. Check official season dates.","سهرة في مخيم البر","في موسم التخييم، اقضوا أمسية معاً في مخيم بالصخير، وتحقّقوا من مواعيد الموسم."],
["friends","hb",0,60,"f","oo","~","bab","Group photoshoot at Bab Al Bahrain","Plan three poses and take a group photo at the gateway.","جلسة تصوير عند باب البحرين","خطّطوا لثلاث وضعيات والتقطوا صورة جماعية عند البوابة."],
["friends","hb",0,240,"f","ih","","","Baloot tournament","Set up a bracket and play until there's a champion.","بطولة بلوت","نظّموا جدول مباريات والعبوا حتى يظهر البطل."],
["friends","hr",1,60,"f","oo","~","souq","Morning souq breakfast","Meet early in Manama Souq for breakfast and a wander.","فطور في السوق","التقوا باكراً في سوق المنامة لتناول الفطور والتجوّل."],
["friends","he",4,480,"fm","oo","w","lostparadise","Water-park day","Spend a day at Lost Paradise of Dilmun. Check it's open and prices on the official site.","يوم في الحديقة المائية","اقضوا يوماً في حديقة الفردوس المفقود المائية. تحقّقوا من أوقات العمل والأسعار في الموقع الرسمي."],
["friends","hb",0,240,"f","ih","","","Talent show night","Everyone performs a two-minute act. Anything counts.","ليلة المواهب","يقدّم كل شخص فقرة لمدة دقيقتين، وكل شيء مسموح."],
["friends","he",2,240,"f","ih","","","Cook-off competition","Two teams, one surprise ingredient, sixty minutes.","تحدّي الطبخ","فريقان ومكوّن مفاجئ وستون دقيقة."],
["friends","h",0,240,"f","oo","~S","","Beach clean-up","Bring gloves and bags and clean a stretch of beach together.","تنظيف الشاطئ","أحضروا قفازات وأكياساً ونظّفوا جزءاً من الشاطئ معاً."],
["friends","rb",0,240,"f","ih","","","Movie and debate","Watch a film, then argue about the ending.","فيلم ونقاش","شاهدوا فيلماً ثم تناقشوا حول نهايته."],
["friends","ab",1,240,"f","bo","~","","Island road trip","Drive a loop around the island and stop at three places you've never visited.","جولة حول الجزيرة","قودوا حول الجزيرة وتوقّفوا في ثلاثة أماكن لم تزوروها من قبل."],

// Family
["family","rh",0,60,"m","oo","~","andalus","Evening at Andalus Garden","Take a slow family walk in the garden after sunset.","أمسية في حديقة الأندلس","تمشّوا كعائلة في الحديقة بعد الغروب."],
["family","hb",1,240,"m","io","","natmuseum","Family museum quest","At Bahrain National Museum, each child finds three favourite objects to explain.","مهمة في المتحف","في متحف البحرين الوطني، يختار كل طفل ثلاث قطع مفضّلة ويشرحها."],
["family","r",0,60,"m","ih","","","Grandparents' story night","Ask the elders about Bahrain when they were young. Record it.","ليلة حكايات الأجداد","اسألوا الكبار عن البحرين في صغرهم وسجّلوا الحكايات."],
["family","rh",0,60,"m","ih","","","Old photo night","Look through old albums and pick a photo to recreate.","ليلة الصور القديمة","تصفّحوا الألبومات القديمة واختاروا صورة لإعادة تمثيلها."],
["family","hb",0,60,"m","ih","","","Build a pillow fort","Use every cushion in the house. Snacks inside only.","خيمة الوسائد","استخدموا كل وسائد البيت، والأكل داخل الخيمة فقط."],
["family","ab",0,60,"m","oo","~","arad","Evening at Arad Fort","See the fort lit up and walk around it together.","أمسية عند قلعة عراد","شاهدوا القلعة مضاءة وتمشّوا حولها معاً."],
["family","hb",0,60,"m","ih","","","Family game hour","Cards, ludo or carrom. Rotate who picks the game.","ساعة ألعاب عائلية","ورق أو لودو أو كيرم، ويتناوب الجميع على اختيار اللعبة."],
["family","he",1,60,"m","oo","~S","","Fly a kite","On a breezy cool day, fly a kite in an open park or beach.","طيّروا طائرة ورقية","في يوم معتدل فيه نسيم، طيّروا طائرة ورقية في حديقة أو شاطئ."],
["family","rh",1,60,"m","oh","~","","Plant something together","Pot a herb or a small tree and give it a family name.","ازرعوا شيئاً معاً","ازرعوا عشبة أو شجرة صغيرة وأعطوها اسماً عائلياً."],
["family","rb",1,60,"m","io","","isahouse","Visit Shaikh Isa bin Ali House","Explore the traditional house and its wind towers. Check visiting times.","زيارة بيت الشيخ عيسى بن علي","استكشفوا البيت التقليدي وبراجيله، وتحقّقوا من مواعيد الزيارة."],
["family","ab",1,60,"m","oo","~","riffafort","Visit Riffa Fort","See the historic fort and its views. Check visiting times.","زيارة قلعة الرفاع","شاهدوا القلعة التاريخية وإطلالتها، وتحقّقوا من مواعيد الزيارة."],
["family","rh",0,240,"m","ih","","","Family movie and popcorn","Make popcorn three ways and vote on the film.","فيلم عائلي وفشار","حضّروا الفشار بثلاث نكهات وصوّتوا على الفيلم."],
["family","hb",0,60,"m","ih","","","Treasure hunt at home","Hide clues around the house leading to a small prize.","البحث عن الكنز","خبّئوا أدلة في أنحاء البيت تقود إلى جائزة صغيرة."],
["family","hb",1,60,"m","ih","","","Kitchen science night","Try a safe experiment like a baking-soda volcano.","ليلة العلوم في المطبخ","جرّبوا تجربة آمنة مثل بركان صودا الخبز."],
["family","h",0,240,"apfm","oo","~D","","National Day celebrations","Around 16 December, enjoy the lights and public celebrations. Check official announcements for events.","احتفالات العيد الوطني","حول 16 ديسمبر، استمتعوا بالزينة والاحتفالات العامة، وتابعوا الإعلانات الرسمية للفعاليات."],

// Solo adventures
["solo","ab",1,60,"a","oo","~","souq","Solo souq wander","Get a little lost in Manama Souq and buy one small thing.","جولة فردية في السوق","تُه قليلاً في سوق المنامة واشترِ شيئاً صغيراً."],
["solo","rs",1,60,"a","io","","block338","Café journaling","Take a notebook to a café in Adliya and write for an hour.","الكتابة في مقهى","خذ دفتراً إلى مقهى في العدلية واكتب لمدة ساعة."],
["solo","b",0,60,"a","ih","","","Learn something new online","Spend an hour on a free online course about anything curious.","تعلّم شيئاً جديداً","اقضِ ساعة في دورة مجانية عبر الإنترنت عن أي موضوع يثير فضولك."],
["solo","rb",2,240,"a","io","","","Solo cinema","Watch a film alone. Pick the best seat.","سينما وحدك","شاهد فيلماً وحدك واختر أفضل مقعد."],
["solo","rs",0,60,"a","oo","~","","Sunrise walk and podcast","Walk at first light with a podcast you've saved.","مشي مع الشروق وبودكاست","امشِ مع أول ضوء واستمع إلى بودكاست حفظته."],
["solo","ab",0,60,"a","oo","~S","barbar","Visit Barbar Temple","See the remains of the ancient Dilmun temple complex.","زيارة معبد باربار","شاهد آثار مجمع معابد دلمون القديم."],
["solo","ae",2,60,"a","io","","","Join a class alone","Sign up for one class where you know nobody.","انضم إلى حصة وحدك","سجّل في حصة لا تعرف فيها أحداً."],
["solo","rb",1,60,"a","io","","","Bookshop browse","Spend an hour in a bookshop and leave with one book.","جولة في مكتبة","اقضِ ساعة في مكتبة واخرج بكتاب واحد."],
["solo","r",0,30,"a","ih","","","Letter to future you","Write to yourself one year from now. Seal it.","رسالة إلى نفسك","اكتب رسالة لنفسك بعد عام وأغلقها."],
["solo","hr",2,60,"a","ih","","","Fancy dinner for one","Cook something special and set the table properly.","عشاء فاخر لشخص واحد","اطبخ شيئاً مميزاً ورتّب السفرة كما يجب."],
["solo","rs",0,60,"apfm","oo","~","fateh","Visit Al Fateh Grand Mosque","Check visiting times and dress modestly. Take in the architecture quietly.","زيارة جامع أحمد الفاتح","تحقّق من مواعيد الزيارة والبس لباساً محتشماً، وتأمّل العمارة بهدوء."],
["solo","sr",0,240,"a","bb","","","Phone-free afternoon","Leave your phone at home for four hours.","عصر بلا هاتف","اترك هاتفك في البيت لأربع ساعات."],
["solo","b",0,15,"a","bb","","","Learn 20 new words","Learn 20 words in English, Arabic or a new language.","تعلّم 20 كلمة","تعلّم 20 كلمة بالإنجليزية أو العربية أو لغة جديدة."],
["solo","hb",1,240,"a","io","","avenues","Solo day at The Avenues","Walk, eat and browse at your own pace.","يوم فردي في ذا أفنيوز","تمشَّ وتناول الطعام وتسوّق على راحتك."],

// Free & spontaneous
["free","hb",0,60,"apfm","bb","","","Speak in rhymes","For the next hour, try to make everything you say rhyme.","تكلّم بالقوافي","حاول خلال الساعة القادمة أن يكون كل كلامك مقفّى."],
["free","h",0,30,"apfm","bo","","","Compliment spree","Give five genuine compliments to five different people.","موجة مجاملات","قدّم خمس مجاملات صادقة لخمسة أشخاص مختلفين."],
["free","hb",0,15,"apfm","ih","","","Paper plane contest","Fold three designs and see which flies furthest.","مسابقة الطائرات الورقية","اطوِ ثلاثة تصاميم وشاهد أيّها يطير أبعد."],
["free","hb",0,15,"apfm","ih","","","Alphabet snack hunt","Find a snack in your kitchen for as many letters as you can.","صيد الوجبات بالحروف","ابحث في مطبخك عن وجبة خفيفة لأكبر عدد ممكن من الحروف."],
["free","hb",0,240,"apfm","bb","","","Backwards day","Dessert first, a shirt inside out, and one walk backwards.","يوم بالعكس","الحلوى أولاً، وقميص مقلوب، ومشية واحدة إلى الخلف."],
["free","hb",0,60,"apfm","bb","","","Invent a holiday","Make up a holiday for today, give it rules and celebrate it.","اخترع عيداً","اخترع مناسبة لليوم، وضع لها قواعد واحتفل بها."],
["free","b",0,15,"a","ih","","","Draw with your other hand","Draw a self-portrait with your non-dominant hand.","ارسم باليد الأخرى","ارسم صورتك الشخصية باليد التي لا تكتب بها."],
["free","r",0,15,"a","bb","","","Message an old friend","Send a kind message to someone you haven't spoken to in a year.","راسل صديقاً قديماً","أرسل رسالة لطيفة لشخص لم تكلّمه منذ عام."],
["free","hb",0,30,"apfm","ih","","","Tiny home museum","Display five ordinary objects with handwritten museum labels.","متحف صغير في البيت","اعرض خمسة أشياء عادية مع بطاقات متحف مكتوبة بخط اليد."],
["free","hb",0,30,"pfm","ih","","","Shadow puppet show","Turn off the lights, use a torch and put on a show.","مسرح الظل","أطفئوا الأضواء واستخدموا مصباحاً وقدّموا عرضاً."],
["free","hb",0,60,"apf","io","","seefmall","Weirdest-item hunt","Window-shop to find the strangest thing for sale. Photo proof only.","البحث عن أغرب شيء","تجوّل بين المحلات وابحث عن أغرب شيء معروض للبيع، والصورة دليل."],
["free","h",1,30,"apfm","oo","~","","Share cold water","On a hot day, hand out cold water to delivery riders or workers nearby.","وزّع الماء البارد","في يوم حار، وزّع الماء البارد على عمّال التوصيل أو العمّال القريبين."],
["free","ha",0,60,"pf","bb","","","Yes hour","For one hour, say yes to every safe suggestion from your friend.","ساعة «نعم»","لساعة واحدة، قل نعم لكل اقتراح آمن من صديقك."],
["free","hb",0,30,"apfm","ih","","","Learn a magic trick","Master one card trick and perform it today.","تعلّم خدعة سحرية","أتقن خدعة ورق واحدة واعرضها اليوم."]
// Added to fill gaps (appended at the end so saved favourites and history keep their ids)
,["food","bhr",0,60,"apfm","ih","","","Fridge-raid picnic","Make a picnic from whatever is already in your kitchen and eat it somewhere new in the house.","نزهة من الثلاجة","حضّر نزهة مما هو موجود في مطبخك وتناولها في ركن جديد من البيت."]
,["food","beh",0,30,"apfm","ih","","","Copy a café drink at home","Recreate your favourite café drink with what you have and rate it out of ten.","مشروب المقهى في البيت","أعد تحضير مشروبك المفضّل من المقهى بما لديك وقيّمه من عشرة."]
,["food","sr",0,30,"a","ih","","","Mindful snack","Eat one snack slowly with no screen, noticing every taste.","وجبة خفيفة بتأنٍّ","تناول وجبة خفيفة ببطء ودون شاشة، وتأمّل كل نكهة."]
,["food","hba",0,60,"apfm","ih","","","Family recipe hunt","Call an elder in the family and write down one recipe they still make.","البحث عن وصفة العائلة","اتصل بأحد كبار العائلة واكتب وصفة ما زال يحضّرها."]
,["food","eh",1,60,"fm","ih","","","Speed-cooking race","Two teams, thirty minutes, one simple dish. The judge tastes blind.","سباق الطبخ السريع","فريقان وثلاثون دقيقة وطبق بسيط، والحكم يتذوّق دون أن يعرف صاحب الطبق."]
,["adv","srh",0,60,"apfm","oo","~","","Barefoot beach walk","Walk slowly along the shore at sunrise or sunset and leave your phone in your bag.","مشي حافياً على الشاطئ","امشِ ببطء على الشاطئ عند الشروق أو الغروب واترك هاتفك في الحقيبة."]
,["adv","sh",1,60,"apfm","bo","","","Sea-breeze drive","Drive along the coast at sunset with the windows down and your favourite songs on.","جولة مع نسيم البحر","قد السيارة على الساحل وقت الغروب مع فتح النوافذ وأغانيك المفضّلة."]
,["adv","rbh",0,60,"apfm","oo","~","marassi","Seaside walk at Marassi","Walk along the beachfront promenade at Marassi after sunset.","نزهة بحرية في مراسي","تمشَّ على الممشى البحري في مراسي بعد الغروب."]
,["relax","ers",0,15,"a","ih","","","Dance it out","Put on three upbeat songs and dance like nobody's watching.","ارقص وتخلّص من التوتر","شغّل ثلاث أغانٍ حماسية وارقص كأن لا أحد يراك."]
,["relax","ar",0,30,"a","bb","","","New tea ritual","Brew a tea you've never tried and drink it slowly somewhere quiet.","طقس شاي جديد","حضّر نوع شاي لم تجرّبه واشربه ببطء في مكان هادئ."]
,["create","eh",0,30,"apfm","ih","","","Music-video challenge","Film a 30-second music video to any song using only household props.","تحدّي الفيديو الموسيقي","صوّر فيديو موسيقياً من 30 ثانية لأي أغنية باستخدام أغراض البيت فقط."]
,["create","abr",0,60,"a","oo","~","pearling","Sketch old Muharraq","Sit in the shade of an old alley on the Pearling Path and sketch a doorway.","ارسم المحرق القديمة","اجلس في ظل زقاق قديم على طريق اللؤلؤ وارسم أحد الأبواب."]
,["create","se",0,15,"a","ih","","","Scribble release","Fill a page with fast scribbles, then turn them into a drawing.","خربشة للتنفيس","املأ صفحة بخربشات سريعة ثم حوّلها إلى رسمة."]
,["friends","sr",0,60,"f","bo","~","","Vent and walk","Meet a friend for a walk where you each get ten minutes to vent.","فضفضة ومشي","التقِ بصديق في نزهة مشي، ولكل منكما عشر دقائق للفضفضة."]
,["friends","sbh",0,60,"f","ih","","","Guess-who playlist","Everyone adds five songs to a shared playlist. Play it and guess who picked each one.","خمّن صاحب الأغنية","يضيف كل شخص خمس أغانٍ إلى قائمة مشتركة، ثم خمّنوا من اختار كل أغنية."]
,["family","sr",0,15,"m","ih","","","Family calm-down circle","Sit together, take five slow breaths, then each share one good thing about today.","حلقة هدوء عائلية","اجلسوا معاً وخذوا خمسة أنفاس هادئة، ثم يشارك كل شخص شيئاً جميلاً من يومه."]
,["family","ehb",0,30,"m","ih","","","Living-room obstacle course","Build a safe course with cushions and chairs and time each person.","مسار عقبات في الصالة","اصنعوا مساراً آمناً بالوسائد والكراسي واحسبوا وقت كل شخص."]
,["free","es",0,15,"apfm","bb","","","Ten-minute power burst","Set a timer and do as many star jumps, squats and dance moves as you can.","انطلاقة عشر دقائق","اضبط مؤقتاً وأدِّ أكبر عدد من القفزات والقرفصاء وحركات الرقص."]
,["free","srb",0,15,"apfm","oo","~","","Cloud or star gazing","Lie down, look up and name the shapes you see for fifteen minutes.","تأمّل الغيوم أو النجوم","استلقِ وانظر إلى الأعلى وسمِّ الأشكال التي تراها لمدة ربع ساعة."]
,["free","aeb",0,60,"apf","oo","~","","Walk a street you always drive past","Pick a nearby street you only ever see from the car and walk it end to end.","اكتشف شارعاً جديداً","اختر شارعاً قريباً لا تراه إلا من السيارة وامشِ فيه من أوله لآخره."]
,["free","rab",0,30,"apfm","ih","","","Learn one constellation","Use a free sky-map app to learn one constellation, then find it tonight.","تعلّم برجاً نجمياً","استخدم تطبيق خريطة سماء مجانياً لتتعلّم برجاً واحداً ثم ابحث عنه الليلة."]
,["play","sr",0,30,"a","ih","","","Cosy puzzle game","Play a calm puzzle game on your phone for half an hour.","لعبة ألغاز هادئة","العب لعبة ألغاز هادئة على هاتفك لنصف ساعة."]
,["play","aeh",0,60,"pfm","ih","","","Torch hide-and-seek","Lights off, torches on. Play a few safe rounds at home.","الغميضة بالمصابيح","أطفئوا الأضواء وأشعلوا المصابيح، والعبوا جولات آمنة في البيت."]
,["fit","bhe",0,30,"apfm","bb","","","Learn a trick shot","Practise one skill for 30 minutes: juggling, a keepy-uppy record or a basketball shot.","تعلّم حركة مهارية","تدرّب 30 دقيقة على مهارة: التلاعب بالكرات أو رقم قياسي في تنطيط الكرة أو رمية سلة."]
,["couple","beh",0,60,"p","ih","","","Silly challenge night","Take turns setting each other funny two-minute challenges.","ليلة التحديات الطريفة","تبادلا وضع تحديات طريفة مدة كل منها دقيقتان."]
,["couple","sr",0,15,"p","bb","","","Ten-minute check-in","Phones away. Each answers: what was hard, what was good, what do you need?","حديث العشر دقائق","الهواتف جانباً، ويجيب كل منكما: ما الصعب، وما الجميل، وماذا تحتاج؟"]
,["couple","eah",0,60,"p","oo","~","","Sunset race walk","Pick a landmark you can both see and race-walk to it.","سباق مشي عند الغروب","اختارا معلماً تريانه وتسابقا مشياً حتى تصلا إليه."]
,["ld","es",0,30,"l","ih","","","Remote workout together","Do the same 20-minute workout on a video call.","تمرين مشترك عن بُعد","أدّيا التمرين نفسه لمدة 20 دقيقة في مكالمة فيديو."]
,["ld","ab",0,60,"l","ih","","","Virtual city walk","Explore a city neither of you has visited with street-view maps, together on a call.","جولة افتراضية في مدينة","استكشفا مدينة لم يزرها أيّ منكما عبر خرائط الشوارع معاً في مكالمة."]
,["solo","es",0,30,"a","oo","~","","Solo power walk","Walk fast for 30 minutes with your most upbeat playlist.","مشي سريع وحدك","امشِ بسرعة لمدة 30 دقيقة مع أكثر قائمة أغانٍ حماسية لديك."]
,["solo","bar",0,60,"a","oo","~","qaisariya","Wander Qaisariya Souq","Stroll the old souq in Muharraq and notice the smells, sounds and old shopfronts.","جولة في سوق القيصرية","تجوّل في السوق القديم بالمحرق ولاحظ الروائح والأصوات وواجهات المحلات القديمة."]
];

/* Conversation cards for couples (together or apart) */
const QUESTIONS = [
["What's a small moment with me you still think about?","ما اللحظة الصغيرة معي التي ما زلت تفكّر فيها؟"],
["What did you want to be when you were ten?","ماذا كنت تريد أن تصبح وأنت في العاشرة؟"],
["What makes you feel most loved?","ما الذي يجعلك تشعر بالحب أكثر من أي شيء؟"],
["Which trip should we take in the next five years?","أي رحلة يجب أن نقوم بها خلال السنوات الخمس القادمة؟"],
["What's a habit of mine you secretly like?","ما العادة لديّ التي تحبها سراً؟"],
["What's something you've never told anyone?","ما الشيء الذي لم تخبر به أحداً من قبل؟"],
["Describe your perfect lazy Friday.","صف لي يوم الجمعة المثالي للراحة."],
["What's a fear you'd like to beat this year?","ما الخوف الذي تريد التغلب عليه هذا العام؟"],
["Which song reminds you of us?","أي أغنية تذكّرك بنا؟"],
["What's the best advice you've ever received?","ما أفضل نصيحة تلقّيتها في حياتك؟"],
["If we opened a small business, what would it be?","لو فتحنا مشروعاً صغيراً، ماذا سيكون؟"],
["What do you want more of in our relationship?","ماذا تريد أن يزيد في علاقتنا؟"],
["What's a childhood smell you still love?","ما الرائحة من طفولتك التي ما زلت تحبها؟"],
["When did you last feel truly proud of yourself?","متى شعرت آخر مرة بالفخر الحقيقي بنفسك؟"],
["What tradition should we start together?","ما التقليد الذي يجب أن نبدأه معاً؟"],
["What's something you're grateful for today?","ما الشيء الذي تشعر بالامتنان له اليوم؟"],
["What would your perfect day in Bahrain look like?","كيف سيكون يومك المثالي في البحرين؟"],
["What's a skill you'd love us to learn together?","ما المهارة التي تحب أن نتعلمها معاً؟"],
["What did you think of me the first time we met?","ماذا كان انطباعك عني في أول لقاء؟"],
["Which memory of us would you replay?","أي ذكرى بيننا تحب أن تعيشها مرة أخرى؟"],
["What's a dream you've put on hold?","ما الحلم الذي أجّلته؟"],
["How can I support you better this month?","كيف يمكنني دعمك بشكل أفضل هذا الشهر؟"],
["What makes a home feel like home to you?","ما الذي يجعل البيت بيتاً في نظرك؟"],
["What's the funniest thing that's happened to us?","ما أطرف شيء حدث لنا؟"],
["Where do you see us in ten years?","أين ترانا بعد عشر سنوات؟"],
["What's one thing you'd change about your week?","ما الشيء الذي تودّ تغييره في أسبوعك؟"],
["Which family recipe should we learn?","أي وصفة عائلية يجب أن نتعلّمها؟"],
["What does a perfect apology look like to you?","كيف يبدو الاعتذار المثالي بالنسبة لك؟"],
["What's a compliment you'll never forget?","ما المجاملة التي لن تنساها أبداً؟"],
["What are you most looking forward to?","ما أكثر شيء تتطلّع إليه؟"]
];

/* Surprise challenges to send to a partner */
const CHALLENGES = [
["Send me a photo of the sky right now.","أرسل لي صورة للسماء الآن."],
["Write three things you love about me in one minute.","اكتب ثلاثة أشياء تحبها فيّ خلال دقيقة."],
["Hum a song and I'll guess it on a voice note.","دندن أغنية وسأخمّنها من رسالة صوتية."],
["Draw our next date as a stick-figure comic.","ارسم موعدنا القادم كقصة مصوّرة بسيطة."],
["Plan a surprise for me under 5 BD.","خطّط لمفاجأة لي بأقل من 5 دنانير."],
["Send a selfie copying your favourite emoji's face.","أرسل صورة سيلفي تقلّد فيها وجهك التعبيري المفضّل."],
["Recommend a film I must watch this week.","انصحني بفيلم يجب أن أشاهده هذا الأسبوع."],
["Tell me a memory of us in exactly ten words.","احكِ لي ذكرى بيننا في عشر كلمات بالضبط."],
["Make me a three-song playlist for tonight.","اصنع لي قائمة من ثلاث أغانٍ لهذه الليلة."],
["Cook or order my favourite snack and send proof.","حضّر أو اطلب وجبتي الخفيفة المفضّلة وأرسل الدليل."],
["Write me a four-line poem, rhymes optional.","اكتب لي قصيدة من أربعة أسطر، والقافية اختيارية."],
["Name the date idea you've been saving and pick a day.","اذكر فكرة الموعد التي تحتفظ بها واختر يوماً."],
["Send a voice note saying good morning in a funny accent.","أرسل رسالة صوتية تقول صباح الخير بلهجة مضحكة."],
["Find the oldest photo of us and send it.","ابحث عن أقدم صورة لنا وأرسلها."],
["Give me a one-minute pep talk for tomorrow.","امنحني دقيقة من التشجيع للغد."]
];
