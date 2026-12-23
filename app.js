// Luqma: everything the page does. Kept apart from index.html so that it is downloaded only when it changes.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>Math.max(0,Math.round(+v||0));
const fmt=n=>Math.round(n).toLocaleString('en');
const MEALS=['Suhoor','Breakfast','Lunch','Iftar','Dinner','Snack'];
const TINTS=['#D2364F','#E3A72F','#2F7D5B','#3B82C4','#8B5CF6','#1E7FA0','#C8703A'];

/* ---------- i18n ---------- */
// Arabic counts change the noun: one, two, 3 to 10, and 11 or more
function mealAr(n,obj){return n===1?'وجبة واحدة':n===2?(obj?'وجبتين':'وجبتان'):n>2&&n<11?`${n} وجبات`:`${n} وجبة`}
const I18N={
en:{brand:'Luqma',eaten:'Eaten',goal:'Goal',calLeft:'Calories left',calOver:'Calories over',water:'Water',recent:'Recently logged',progress:'Progress',weight:'Weight',logW:'Log weight',current:'Current',start:'Start',target:'Goal',all:'All',bmi:'Your BMI',under:'Under',healthy:'Healthy',overw:'Over',obese:'Obese',weekCal:'This week',streak:'Day streak',saved:'Saved',favs:'Favourites',products:'Products',recentT:'Recent',profile:'Profile',dailyGoals:'Daily goals',calories:'Calories',protein:'Protein (g)',carbs:'Carbs (g)',fat:'Fat (g)',glasses:'Water (glasses)',goalW:'Goal weight (kg)',saveGoals:'Save goals',replan:'Recalculate my plan',language:'Language',csv:'Export data (CSV)',install:'Install app',disclaimer:'AI and barcode values are estimates. Check labels when accuracy matters.',home:'Home',logFood:'Write a meal',scanFood:'Scan food',scanFoodS:'Snap your meal',barcode:'Barcode',barcodeS:'Packaged food',label:'Food label',labelS:'Read the nutrition panel',describe:'Describe',describeS:'Type or speak it',manual:'Enter manually',fromLib:'Choose from photos instead',describeT:'What did you eat?',descPh:'e.g. 2 eggs, toast with butter and a latte',speak:'Speak',stop:'Stop',analyze:'Analyze',bcPh:'Barcode number',find:'Find',rescan:'Scan again',save:'Save',servings:'Servings',proteinS:'Protein',carbsS:'Carbs',fatS:'Fat',health:'Health score',ingredients:'Ingredients',fixPh:"What's wrong? e.g. it was grilled, not fried, and a small portion",fixGo:'Update estimate',fix:'Fix results',done:'Done',product:'Product',addLog:'Add to log',analyzing:'Analyzing your meal',cancel:'Cancel',skip:'Skip',continue:'Continue',undo:'Undo',
left:'left',over:'over',today:'Today',nothingT:'No meals yet',nothingS:'Tap + to snap, scan or describe your first meal.',noSaved:'Nothing here yet. Star a meal or scan a product to save it.',added:'Added',removed:'Removed',saveFail:"Couldn't save. Try again.",synced:'Synced',local:'This device',per100:'per 100 g',amount:'How much did you eat?',unitG:'Grams',unitS:'Servings',unitP:'Packs',serving:'1 serving',half:'½ pack',pack:'1 pack',g100:'100 g',source:'Source',kcal:'kcal',
steps:['Finding foods','Estimating portions','Calculating nutrition'],stepsBc:['Reading barcode','Finding product','Getting nutrition'],stepsLbl:['Reading label','Converting to per 100 g'],
noAI:'AI is not available in this view. Use Enter manually.',noFood:'No food found in the photo.',errRate:'Too many requests. Wait a minute.',errSlow:'The AI is busy right now. Try again, or use Search for an instant result.',errGrant:'AI access was not allowed. Manual entry still works.',errGen:"That didn't work. Try again.",noCode:'No barcode found. Try a closer, sharper photo, or type the number.',notFound:'Product not found. Scan its food label instead.',noSearch:'Product search is not available here. Scan the food label instead.',lblFail:"Couldn't read the label. Try a straight, well-lit photo.",needDesc:'Describe what you ate first.',question:'Quick question',
conf:{low:'Low confidence',medium:'Medium confidence',high:'High confidence'},wNone:'Log your weight to see progress.',toGo:n=>`${n} kg to go`,reached:'Goal reached',avg:n=>`avg ${n} kcal`,bmiNone:'Add height in your plan to see BMI.',
obWelcome:'Calorie tracking made effortless',obWelcomeS:'Snap a meal, scan a barcode or just say what you ate.',obStart:'Get started',obGoal:'What is your goal?',lose:'Lose weight',maintain:'Maintain',gain:'Gain weight',obSex:'Your sex',obSexS:'Used to calculate your calorie needs.',male:'Male',female:'Female',obBody:'Your body',age:'Age',height:'Height (cm)',weightKg:'Weight (kg)',obAct:'How active are you?',act1:'Mostly sitting',act1s:'Desk job, little exercise',act2:'Lightly active',act2s:'Exercise 1–3 days a week',act3:'Active',act3s:'Exercise 3–5 days a week',act4:'Very active',act4s:'Hard training most days',obPace:'How fast?',pace1:'Steady',pace2:'Recommended',pace3:'Faster',perWeek:'kg per week',obGoalW:'Goal weight',obPlan:'Your daily plan',obPlanS:'You can change these any time in Profile.',letsGo:"Let's go",
signInT:'This notebook belongs to',signInS:'Sign in with your email to open it on any device.',haveAcc:'Sign in',newAcc:'Create account',password:'Password',create:'Create account',checkMail:'Account created. Open the confirmation email, tap the link, then come back and sign in.',badLogin:'Wrong email or password, or the email is not confirmed yet.',shortPass:'Use at least 6 characters.',email:'Email',code:'Code from your email',changeEmail:'Use another email',sendCode:'Send code',verify:'Sign in',codeSent:'Code sent. Check your inbox (and spam).',badCode:"That code didn't work. Check it or send a new one.",badEmail:'Enter a valid email.',aimBc:'Point the camera at the barcode',mFood:'Food',burnedS:'Burned',activity:'Activity',stepsL:'Steps',burnedL:'kcal burned',exMin:'Exercise min',connectHealth:'Connect Apple Health',healthRow:'Apple Health & band',addBurn:'Add calories burned to my daily budget',synced2:t=>`Synced ${t}`,notSynced:'Not connected',hsIntro:'Apple only lets its Shortcuts app share Health data with web apps, so a small shortcut sends today\'s steps, calories burned and exercise minutes to Luqma a few times a day.',hsKeyBtn:'Create my sync key',hsKeyNew:'Create a new key (old one stops working)',hsKeyShown:'Copy these now. The key is shown only once.',copy:'Copy',copied:'Copied',hsStepsT:'Set up the shortcut',hsLast:t=>`Last sync: ${t}`,hsNever:'No data received yet.',searchPh:'Search foods, e.g. shawarma',srYours:'Your foods',srCommon:'Common foods',srPacked:'Packaged products',srAsk:q=>`Ask AI about “${q}”`,srNone:'Type a food or dish to search.',srNoRes:'No matches yet.',analyzingT:'Analyzing',useNative:'Use iPhone camera',tryAgain:'Try again',camOffT:'Camera access is off',camOffP:'On iPhone open Settings → Safari → Camera and choose Ask or Allow, then reopen Luqma. You can still scan with the iPhone camera below.',camFailT:"The live camera didn't start",camFailP:'You can still scan with the iPhone camera below.',hFood:'Point at your meal',hHold:'Hold still…',hBc:'Line up the barcode',hLbl:'Fit the nutrition label in the frame',hLoading:'Starting camera…',hFound:'Barcode found',usePhoto:'Use a photo',typeNum:'Type number',camDenied:"The camera didn't start. Allow camera access, or use a photo.",signOut:'Sign out',iosInstall:'In Safari, tap Share, then Add to Home Screen.',offline:'Offline',notAllowed:'This account is not allowed to use AI.',offlineBc:"Couldn't reach the product database. Check your connection.",noConfig:'Server not configured yet. Add the environment variables in Vercel.',
meals:{Breakfast:'Breakfast',Lunch:'Lunch',Dinner:'Dinner',Snack:'Snack',Suhoor:'Suhoor',Iftar:'Iftar'}},
ar:{brand:'Luqma',eaten:'المتناول',goal:'الهدف',calLeft:'سعرات متبقية',calOver:'سعرات زائدة',water:'الماء',recent:'آخر ما سجّلته',progress:'التقدّم',weight:'الوزن',logW:'سجّل وزنك',current:'الحالي',start:'البداية',target:'الهدف',all:'الكل',bmi:'مؤشر كتلة الجسم',under:'نحافة',healthy:'صحي',overw:'زيادة',obese:'سمنة',weekCal:'هذا الأسبوع',streak:'أيام متتالية',saved:'المحفوظ',favs:'المفضلة',products:'المنتجات',recentT:'الأخيرة',profile:'الملف',dailyGoals:'الأهداف اليومية',calories:'السعرات',protein:'بروتين (غ)',carbs:'كربوهيدرات (غ)',fat:'دهون (غ)',glasses:'الماء (أكواب)',goalW:'الوزن المستهدف (كغ)',saveGoals:'حفظ الأهداف',replan:'أعد حساب خطتي',language:'اللغة',csv:'تصدير البيانات (CSV)',install:'ثبّت التطبيق',disclaimer:'قيم الذكاء الاصطناعي والباركود تقديرية. راجع الملصق عند الحاجة للدقة.',home:'الرئيسية',logFood:'اكتب وجبة',scanFood:'صوّر وجبتك',scanFoodS:'التقط صورة للوجبة',barcode:'باركود',barcodeS:'المنتجات المعلّبة',label:'ملصق غذائي',labelS:'اقرأ جدول القيم',describe:'صِف',describeS:'اكتب أو تحدّث',manual:'إدخال يدوي',fromLib:'اختر من الصور بدلاً من ذلك',describeT:'ماذا أكلت؟',descPh:'مثلاً بيضتان وتوست بالزبدة ولاتيه',speak:'تحدّث',stop:'إيقاف',analyze:'حلّل',bcPh:'رقم الباركود',find:'بحث',rescan:'امسح مجدداً',save:'حفظ',servings:'الحصص',proteinS:'بروتين',carbsS:'كربوهيدرات',fatS:'دهون',health:'التقييم الصحي',ingredients:'المكونات',fixPh:'ما الخطأ؟ مثلاً كان مشوياً لا مقلياً، وحصة صغيرة',fixGo:'حدّث التقدير',fix:'صحّح النتيجة',done:'تم',product:'المنتج',addLog:'أضف إلى السجل',analyzing:'جارٍ تحليل وجبتك',cancel:'إلغاء',skip:'تخطَّ',continue:'متابعة',undo:'تراجع',
left:'متبقٍ',over:'زيادة',today:'اليوم',nothingT:'لا وجبات بعد',nothingS:'اضغط + لتصوير أو مسح أو وصف وجبتك الأولى.',noSaved:'لا شيء هنا بعد. ميّز وجبة بنجمة أو امسح منتجاً لحفظه.',added:'تمت الإضافة',removed:'تم الحذف',saveFail:'تعذّر الحفظ. حاول مجدداً.',synced:'متزامن',local:'هذا الجهاز',per100:'لكل 100 غ',amount:'كم أكلت؟',unitG:'غرام',unitS:'حصص',unitP:'عبوات',serving:'حصة',half:'نصف عبوة',pack:'عبوة',g100:'100 غ',source:'المصدر',kcal:'سعرة',
steps:['التعرّف على الأطعمة','تقدير الحصص','حساب القيم الغذائية'],stepsBc:['قراءة الباركود','البحث عن المنتج','جلب القيم الغذائية'],stepsLbl:['قراءة الملصق','التحويل إلى كل 100 غ'],
noAI:'الذكاء الاصطناعي غير متاح هنا. استخدم الإدخال اليدوي.',noFood:'لا يوجد طعام في الصورة.',errRate:'طلبات كثيرة. انتظر دقيقة.',errSlow:'الذكاء الاصطناعي مشغول الآن. حاول مجدداً أو استخدم البحث لنتيجة فورية.',errGrant:'لم يُسمح بالوصول للذكاء الاصطناعي. الإدخال اليدوي يعمل.',errGen:'لم ينجح ذلك. حاول مجدداً.',noCode:'لم يُعثر على باركود. جرّب صورة أقرب وأوضح أو اكتب الرقم.',notFound:'لم يُعثر على المنتج. امسح الملصق الغذائي بدلاً من ذلك.',noSearch:'البحث عن المنتجات غير متاح هنا. امسح الملصق الغذائي.',lblFail:'تعذّرت قراءة الملصق. جرّب صورة مستقيمة وواضحة.',needDesc:'صِف ما أكلته أولاً.',question:'سؤال سريع',
conf:{low:'ثقة منخفضة',medium:'ثقة متوسطة',high:'ثقة عالية'},wNone:'سجّل وزنك لترى تقدّمك.',toGo:n=>`باقٍ ${n} كغ`,reached:'وصلت إلى هدفك',avg:n=>`المتوسط ${n} سعرة`,bmiNone:'أضف طولك في خطتك لرؤية المؤشر.',
obWelcome:'تتبّع السعرات بلا عناء',obWelcomeS:'صوّر وجبتك أو امسح الباركود أو قل ما أكلت.',obStart:'ابدأ',obGoal:'ما هدفك؟',lose:'خسارة الوزن',maintain:'الحفاظ على الوزن',gain:'زيادة الوزن',obSex:'الجنس',obSexS:'يُستخدم لحساب احتياجك من السعرات.',male:'ذكر',female:'أنثى',obBody:'جسمك',age:'العمر',height:'الطول (سم)',weightKg:'الوزن (كغ)',obAct:'ما مستوى نشاطك؟',act1:'جلوس معظم الوقت',act1s:'عمل مكتبي وتمارين قليلة',act2:'نشاط خفيف',act2s:'تمارين 1–3 أيام أسبوعياً',act3:'نشيط',act3s:'تمارين 3–5 أيام أسبوعياً',act4:'نشيط جداً',act4s:'تدريب قوي معظم الأيام',obPace:'بأي سرعة؟',pace1:'ثابت',pace2:'موصى به',pace3:'أسرع',perWeek:'كغ أسبوعياً',obGoalW:'الوزن المستهدف',obPlan:'خطتك اليومية',obPlanS:'يمكنك تغييرها في أي وقت من الملف.',letsGo:'هيا بنا',
signInT:'هذا الدفتر ملك',signInS:'سجّل الدخول ببريدك لتفتحه من أي جهاز.',haveAcc:'تسجيل الدخول',newAcc:'إنشاء حساب',password:'كلمة المرور',create:'إنشاء حساب',checkMail:'تم إنشاء الحساب. افتح رسالة التأكيد واضغط الرابط، ثم ارجع وسجّل الدخول.',badLogin:'البريد أو كلمة المرور غير صحيحة، أو لم يتم تأكيد البريد بعد.',shortPass:'استخدم 6 أحرف على الأقل.',email:'البريد الإلكتروني',code:'الرمز من بريدك',changeEmail:'استخدم بريداً آخر',sendCode:'أرسل الرمز',verify:'دخول',codeSent:'تم إرسال الرمز. افحص بريدك (والرسائل غير المرغوبة).',badCode:'الرمز غير صحيح. تحقق منه أو اطلب رمزاً جديداً.',badEmail:'أدخل بريداً صحيحاً.',aimBc:'وجّه الكاميرا نحو الباركود',mFood:'طعام',burnedS:'المحروق',activity:'النشاط',stepsL:'خطوات',burnedL:'سعرة محروقة',exMin:'دقائق تمرين',connectHealth:'اربط Apple Health',healthRow:'Apple Health والسوار',addBurn:'أضف السعرات المحروقة إلى ميزانيتي اليومية',synced2:t=>`آخر مزامنة ${t}`,notSynced:'غير مرتبط',hsIntro:'تسمح Apple لتطبيق الاختصارات فقط بمشاركة بيانات الصحة مع تطبيقات الويب، لذلك يرسل اختصار صغير خطواتك وسعراتك المحروقة ودقائق تمرينك إلى لقمة عدة مرات يومياً.',hsKeyBtn:'أنشئ مفتاح المزامنة',hsKeyNew:'أنشئ مفتاحاً جديداً (القديم يتوقف)',hsKeyShown:'انسخها الآن. يظهر المفتاح مرة واحدة فقط.',copy:'نسخ',copied:'تم النسخ',hsStepsT:'إعداد الاختصار',hsLast:t=>`آخر مزامنة: ${t}`,hsNever:'لم تصل بيانات بعد.',searchPh:'ابحث عن طعام، مثلاً شاورما',srYours:'أطعمتك',srCommon:'أطعمة شائعة',srPacked:'منتجات معلّبة',srAsk:q=>`اسأل الذكاء الاصطناعي عن «${q}»`,srNone:'اكتب اسم طعام أو طبق للبحث.',srNoRes:'لا نتائج بعد.',analyzingT:'جارٍ التحليل',useNative:'استخدم كاميرا الآيفون',tryAgain:'حاول مجدداً',camOffT:'الوصول إلى الكاميرا مغلق',camOffP:'في الآيفون افتح الإعدادات ← Safari ← الكاميرا واختر اسأل أو سماح، ثم أعد فتح لقمة. ما زال بإمكانك المسح بكاميرا الآيفون بالأسفل.',camFailT:'لم تعمل الكاميرا المباشرة',camFailP:'ما زال بإمكانك المسح بكاميرا الآيفون بالأسفل.',hFood:'وجّه الكاميرا نحو وجبتك',hHold:'ثبّت الهاتف…',hBc:'ضع الباركود داخل الإطار',hLbl:'ضع جدول القيم الغذائية داخل الإطار',hLoading:'جارٍ تشغيل الكاميرا…',hFound:'تم العثور على الباركود',usePhoto:'استخدم صورة',typeNum:'اكتب الرقم',camDenied:'لم تعمل الكاميرا. اسمح بالوصول إلى الكاميرا أو استخدم صورة.',signOut:'تسجيل الخروج',iosInstall:'في Safari اضغط مشاركة ثم أضف إلى الشاشة الرئيسية.',offline:'غير متصل',notAllowed:'هذا الحساب غير مسموح له باستخدام الذكاء الاصطناعي.',offlineBc:'تعذّر الوصول إلى قاعدة المنتجات. تحقق من اتصالك.',noConfig:'الخادم غير مهيأ بعد. أضف متغيرات البيئة في Vercel.',
meals:{Breakfast:'فطور',Lunch:'غداء',Dinner:'عشاء',Snack:'وجبة خفيفة',Suhoor:'سحور',Iftar:'إفطار'}}
};
let lang=(navigator.language||'').toLowerCase().startsWith('ar')?'ar':'en';try{lang=localStorage.getItem('luqma.lang')||lang}catch{}
function setLang(l){const h=document.documentElement,y=window.scrollY;h.classList.add('lswap');lang=l;try{localStorage.setItem('luqma.lang',l)}catch{}applyLang();moveTul(false);
  window.scrollTo(0,y);void h.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>{h.classList.remove('lswap');if(!RM()){h.classList.remove('lfade');void h.offsetWidth;h.classList.add('lfade')}}))}
Object.assign(I18N.en,{syncNow:'Sync now',obBad:'Check these numbers again: age, height in cm and weight in kg.',obAge13:'Luqma is for people aged 13 and over.',obLow:w=>`The lowest healthy weight for your height is ${w}, so I set that.`,obBadGoal:x=>`Your goal weight should be ${x} than your weight now.`,obLess:'less',obMoreW:'more',obYoung:'Under 18, I plan to keep your weight, not to lose it. Losing weight at your age needs a doctor.',obLight:'Your weight is already low for your height, so I planned to keep it. Talk to a doctor before losing more.',brand:'Luqma',nameT:'What should I call you?',nameS:'I’ll greet you with it.',nameL:'Your name',bcAskS:'From your smart scale. You can leave one empty.',bcBad:'These numbers don’t look right. Check them again.',stmSee:'See all',stmNext:'Still to win',stg_protein:'Reach your protein goal in a day',stg_water:'Drink your water goal in a day',stg_pr:'Set a personal record at the gym',stg_streak:n=>`Log ${n} days in a row`,gMore:n=>`Show more (${n})`,omad:'One meal',kFloorT:n=>`Below ${n} kcal needs a doctor or dietitian, so I stop there.`,ltNone:'I write to you every Sunday, once you have logged three days of the week.',gdKarak:'Karak tea',addTo:m=>`Add ${m.toLowerCase()}`,lessL:'Less',moreL:'More',asIs:'As it was',ingAdd:'Add an ingredient',ingSwap:'Change the food',ingFindPh:'Search, e.g. 100 g rice',ingAsk:q=>`Ask Rumanah about “${q}”`,ingChk:'Checked against Luqma’s food table. The rest are estimates. Tap one to change its amount.',failT:'No answer yet',failAgain:'Try again',failKeep:'Keep the photo, work it out later',failType:'Type it instead',LU:'L',upL:'Move up',prevW:'Previous week',nextW:'Next week',r30:'1M',r90:'3M',r365:'1Y',barL:n=>`${n} kg bar`,wgL:n=>`${n} L`,bmiS:'BMI',greetM:'Good morning',greetA:'Good afternoon',greetE:'Good evening',todayW:'Today',kcalLeftS:'kcal left',kcalOverS:'kcal over',qScan:'Scan',qSearch:'Search',qType:'Type',qRecent:'Recent',emptyT:'Your plate is empty',emptyS:'Scan your first meal or search for it. It takes a few seconds.',appearance:'Appearance',thAuto:'Auto',thLight:'Light',thDark:'Dark',acc_pom:'Pomegranate',acc_indigo:'Indigo',acc_zaatar:"Za'atar",acc_saffron:'Saffron',acc_gulf:'Gulf',acc_qahwa:'Qahwa',copyY:"Copy yesterday's meals",copiedN:n=>`Copied ${n} ${n===1?'meal':'meals'}`,noYday:'Nothing logged yesterday',frequent:'Your usual meals',noRecent:'Meals you log show up here, ready to add in one tap.',swipeDel:'Delete',swipeEdit:'Edit',deletedT:'Meal deleted',homeIcon:'Home Screen icon',gTools:'Tools',sndDrop:'Water',sndSnap:'Camera',sndBell:'Bell',sndHint:'Sounds are on. Can\'t hear them? Your iPhone is on silent.',sndAny:'Play anyway',sndSilOn:'Done. A sound will pause your music; you can change that in Appearance.',sndW:'An iPhone stays silent until your first touch, so the welcome has sound when you play it from here, not when the app opens.',wlRip:'Paper rip',nxT:m=>`${m} next`,nxAbout:(k,p)=>`About ${k} kcal${p?`, ${p} g protein`:''}`,nxLight:'Something light is enough',nxSnack:'Room for a snack',nxUpTo:k=>`Up to ${k} kcal`,nxIdeas:m=>`Ideas for ${m==='Snack'?'a snack':m.toLowerCase()}`,nxFrom:k=>`Your own meals near ${k} kcal`,nxNone:'Nothing you logged before fits yet. Rumanah can suggest something.',nxAsk:'Ask Rumanah for ideas',nxAskQ:(m,k,p)=>`Give me 3 ideas for ${m==='Snack'?'a snack':m.toLowerCase()} with about ${k} kcal${p?` and ${p} g of protein`:''}.`,sq_poor:'Poor',sq_fair:'Fair',sq_good:'Good',sq_great:'Great',swHours:'too few hours',swAwake:x=>`${x} awake`,swWakes:n=>`${n} wake-ups`,swDeep:'little deep sleep',swRem:'little REM',swLate:'a late bedtime',swGood:'A solid night of sleep.',swBut:x=>`Enough hours, but ${x}.`,swBad:x=>`What hurt it: ${x}.`,rcvSq:'You didn’t sleep well. Keep today’s training light.',alT:'Connect Apple Health first',alS:'Your steps, calories burned and sleep will show here.',alT2:'Almost done',alS2:'Run your Luqma Sync shortcut once and your activity will show here.',alB2:'Show me how',mlU:'ml',qSay:'Type or say it',gdNx:'Next',cardStamps:'See my stamps',cl_l:'What’s for lunch?',cl_s:'Ask me!',bl_b1:'Breakfast together?',bl_b2:'I’m hungry. You?',bl_l2:'I smell lunch!',bl_d1:'A light dinner?',bl_d2:'What’s for dinner?',bl_su:'Don’t skip suhoor',bl_if:'Dates are ready!',bl_p:n=>`${n} g protein to go`,bl_w:'A glass of water?',bl_g:'Shall we train?',bl_ok:'What a day!',bl_n:'Sleep well!',bl_u:()=>'Up late?',bt_laugh:'Haha! That tickles',bt_wow:'Oh! You startled me',bt_wink:'I’m with you!',bt_dizzy:'I’m so dizzy!',bt_yawn:'So sleepy…',bt_yum:'Yum! Enjoy',bt_wat:'Refreshing!',budPL:'Play with Rumanah',bl_ans:'I’ve got it!',chThink:'Rumanah is thinking',buddyL:'Chat with Rumanah',errKey:'I can’t reach my AI right now: its Google key was rejected. The app’s owner needs to add a new one.',errDown:'The AI service is having trouble. Try again in a minute.',errEmpty:'I didn’t manage an answer that time. Try again.',errGen:'That didn’t work. Try again.',retry:'Try again',sndPen:'Pen',sndPage:'Page turn',sndStamp:'Stamp',sndSilT:'Play in silent mode',sndSilS:'Your iPhone mutes these sounds when it is on silent. Turning this on plays them anyway, but it pauses music.',sndNo:'This browser is blocking sound',gdT:'Quick guide',gdDone:'Start',g1T:'Hi, I’m Rumanah',g1S:'Your pomegranate for food, training and everything between. Here’s the app in four quick pages.',g2T:'Add a meal in seconds',g2S:'Press + to scan a plate or barcode, search, or just say what you ate.',g3T:'Ask me anything',g3S:'Tap my cloud on Home. I can see your day, so my answers fit what you have left.',g4T:'Everything else is in the menu',g4S:'The button at the top opens it: meal plans, scans, reports and Ramadan mode. Pull any page down to refresh.',g5T:'Train with me',g5S:'Log workouts in Gym. Water, sleep and steps live on Home.',dwRamT:'Ramadan mode',dwRamS:'Lanterns and decorations, suhoor and iftar meals.',dwEat:'Eat',dwScan:'Scan',dwTrack:'Track',dwMore:'More',dwMenu:'Restaurant menu',dwRep:'Monthly report',dwWelcome:'Play the welcome',wlcT:'Welcome animation',wlcS:'Changes by itself: morning, your gym time, daytime, bedtime and Ramadan each have their own scenes, and they take turns.',wlMorning:'Morning',wlDay:'Daytime',wlBed:'Bedtime',wlRam:'Ramadan',wlcPlay:'Play it now',dwHi:'What would you like to open?',dwRamHi:'Ramadan Kareem',plateEmpty:'Nothing on the plate yet',plateLeft:pct=>`${pct}% of the plate still free`,plateOver:n=>`Plate overflowing by ${n} kcal`,sleepNoTimes:'These times are a guess. Tap to set up exact sleep.',slGuess:x=>`Your Shortcut sent ${x}, which is too long for one night, so this is a guess. Tap to fix it.`,slAwake:'Awake',slRem:'REM',slCore:'Core',slDeep:'Deep',slAsleep:'No stage',slFell:'Fell asleep',slWoke:'Woke up',slRerun:'Run Luqma Sync once more to see each stage on the chart.',stepsTo:(l,g)=>`${l} steps to ${g}`,stepsDone:'Step goal reached',cafNow:mg=>`${mg} mg of caffeine in your system now`,cafBed:mg=>`About ${mg} mg left at 11 PM`,cafLate:'may keep you up',cafToday:mg=>`${mg} mg drunk today`,lcT:'Luqma · member card',lcFlip:'Tap the card to see your stamps',lcBack:'Stamps collected',homeT:'Home dishes',homeS:'Egyptian, Saudi and Malaysian home cooking',fridgeT:'What can I cook?',fridgeS:'Photo your fridge, get meals that fit your day',rcptT:'Scan a grocery receipt',rcptS:'Adds the food to My foods and tracks spending',fridgeR:'From your fridge',rcptR:'Grocery receipt',dishT:'My plates & bowls',suppT:'Supplements',siriT:'Log with Siri',letterT:'Sunday letter',fridgeBusy:'Looking in your fridge…',fridgeNone:'I couldn\'t see any food in that photo.',fridgeSeen:'I can see:',fridgeLeft:(k,p)=>`Meals that fit your ${k} kcal left, with ${p} g protein still to go.`,fridgeLog:'Log this',rcptBusy:'Reading the receipt…',rcptNone:'That doesn\'t look like a receipt.',rcptStore:'Receipt',rcptTotal:'Total',rcptFood:'Food and drinks',rcptPick:'Ticked items go into My foods with their nutrition.',rcptNotFood:'Not food',rcptSave:'Save',rcptSaved:n=>`Receipt saved · ${n} foods added`,spendT:'Food spending this week',spendS:n=>`From ${n} scanned receipt${n>1?'s':''}. Last 4 weeks.`,dishS:'Add the plates, bowls and cups you eat from most. Photo scans use their size to judge portions better.',dishAdd:'Add a dish',dishName:'Name, e.g. White dinner plate',dishSize:'Size, e.g. 27 cm or 500 ml',dishPhoto:'Add a photo (optional)',dishPhotoOk:'Photo added ✓',dishNeed:'Add a name and a size.',dishSaved:'Saved. Scans will use it.',dk_plate:'Plate',dk_bowl:'Bowl',dk_cup:'Cup',dk_box:'Lunch box',hd_eg:'Egyptian',hd_sa:'Saudi',hd_my:'Malaysian',hdS:'Typical home portions. The plate shows how full a 27 cm dinner plate one serving is.',bcT:'Body composition',bcAdd:'Add',bcFat:'Body fat',bcMus:'Muscle',bcNone:'Add body fat and muscle from your smart scale to see them change over time.',bcAskFat:'Body fat %',bcAskMus:'Muscle mass in kg (optional)',suppToday:'Supplements',suppS:'Tick them off on Home each day. Set a time to get a reminder. Whey counts toward your protein.',suppTime:'Reminder time',suppAdd:'Add',suppOwn:'Your own, e.g. Iron',suppDose:'Dose, e.g. 1 tablet',suppAddBtn:'Add',heatT:'Adjust for heat and training',heatS:'Adds water on hot days and on days you train.',heatCity:'Your city, e.g. Kuala Lumpur',heatNoCity:'Couldn\'t find that city.',heatHot:t=>`Hot day (${t}°)`,heatTrain:'Training day',platT:'Your weight has stalled',platWhy:'Three weeks with no real change while you log most days. That usually means your body has adapted to this target. Pick one change:',platLow:n=>`Your weight hasn't moved in three weeks, and you logged ${n} of 21 days. Unlogged days often hide the extra calories, so try logging every day for a week first. Or pick a change:`,platBreak:'Diet break',platBreakS:'2 weeks at maintenance, then back',platCut:'Cut 150 kcal',platCutS:'A small, sustainable step',platSteps:'Walk more',platStepsS:g=>`Step goal to ${g}`,platHide:'Not now',breakOn:'Diet break',breakS:(d,k)=>`Eating at maintenance until ${d}. Your target goes back to ${k} kcal after.`,breakEnd:'End the break now',breakOver:'Diet break over. Your old target is back.',breakStarted:k=>`Diet break: ${k} kcal a day for 2 weeks`,platCutDone:k=>`New target: ${k} kcal`,platStepsDone:'Step goal raised',siriS:'Say what you ate to Siri, and Luqma logs it and tells you what\'s left. It uses the same sync key as Apple Health.',siriKey:'Use the same Authorization key you set up for Apple Health.',siriNoKey:'You need a sync key first. Set one up in Apple Health & band.',siriOpen:'Open Apple Health & band',ltRow:'A letter from your coach',ltFocus:'This week\'s focus',ltOld:'Earlier letters',prN:n=>`Your best set on ${n} exercise${n>1?'s':''}`,prReps:r=>`${r} reps, bodyweight`,waterL:'Water a day (litres)',wGlass:'+ Glass',wBottle:'+ Bottle',wLeft:n=>`${n} ml to go`,wDone:'Goal reached',wOver:n=>`Goal reached · ${n} ml extra`,wGoalT:'Daily water goal',wGoalS:'Most adults need 2.5 to 3.5 litres a day, more in the heat or when you train.',wGoalSet:l=>`Water goal: ${l} L a day`,coachH:'Rumanah',mg_chest:'Chest',mg_lats:'Lats',mg_upper_back:'Upper back',mg_shoulders:'Shoulders',mg_biceps:'Biceps',mg_triceps:'Triceps',mg_forearms:'Forearms',mg_abs:'Abs',mg_obliques:'Obliques',mg_lower_back:'Lower back',mg_quads:'Quads',mg_hamstrings:'Hamstrings',mg_glutes:'Glutes',mg_calves:'Calves',thTime:'By time',thTimeS:'Warm paper in the morning, carbon after 8 PM.',sndT:'Sounds',sndS:'A pen when you add a meal, a drop for water, a click for the camera, a bell when your rest is over, a stamp when you hit a goal, and the sound of the welcome scenes.',qVoice:'Speak',voiceT:'Say what you ate',voiceS:'Any Arabic dialect or English',vSpeak:'Speak',vStop:'Stop',vThinking:'Listening back…',vHint:'up to 30s',vNoMic:'Allow the microphone for Luqma in Settings → Safari → Microphone.',vShort:'That was too short. Hold on and say what you ate.',vOffline:'Voice needs a connection. Type it instead.',vNoFood:'I couldn\'t hear any food in that. Try again.',prepT:'Meal prep',prepS:'Cook once, log portions all week',prepNewT:'New batch',prepPh:'e.g. 1 kg chicken breast, 800 g cooked rice, 2 tbsp olive oil, 500 g broccoli',prepServ:'Portions',prepLife:'Keeps in the fridge',prepGo:'Work out each portion',prepNeed:'Write what went into the batch.',prepNone:'No batches yet. Write what you cooked and how many boxes it fills.',prepEat:'Eat one',prepLeft:(l,n)=>`${l} of ${n} left`,prepBy:d=>`Eat by ${d}`,prepToday:'Eat today',prepPast:'Past fridge life',prepAte:l=>l?`Logged · ${l} left`:'Logged · batch finished',prepSaved:(n,k)=>`${n} portions · ${k} kcal each`,prepGone:'Batch removed',conf_low:'Early estimate',conf_med:'Good estimate',conf_high:'Solid estimate',ciHow:d=>`From ${d} logged days and your weight trend.`,ciEarly:'Keep logging. Suggestions start once the estimate is good.',autoT:'Adjust my target weekly',autoTS:'Luqma updates your calories each week, like a dietitian would.',tAuto:'auto',tYou:'you',tAutoDone:k=>`Weekly check-in: target is now ${k} kcal`,ledOn:'on target',ledOver:'over',ledNone:'not logged',prevM:'Previous month',nextM:'Next month',tomorrow:'Tomorrow',pageN:n=>`page ${n}`,refreshed:'Up to date',hkOutT:'Send meals to Apple Health',hkOutS:'A second Shortcut copies your meals into Health as Dietary Energy, Protein, Carbs and Fat. It uses the same key.',macrosH:'Macros',addH:'Add a meal',mealsH:'Meals',mealsMeta:(n,k)=>`${n} ${n===1?'meal':'meals'} · ${k} kcal`,todayT:'Today',notTrained:'Not trained yet this week',nothingYet:'nothing written yet',freshPage:'A fresh page',qScanMeal:'Scan a meal',share:'Share',keepGoing:'Keep going',clProtein:'Protein goal hit',clProteinS:(v,g)=>`${v} of ${g} g. Your muscles thank you.`,clWater:'Water goal hit',clWaterS:'All your glasses for today. Nicely done.',clStreak:'Streak milestone',clStreakS:n=>`${n} days in a row. That's ${n} pages in your notebook.`,clPR:'New personal record',clPRs:(n,w)=>`${n} new PR${n>1?'s':''} in ${w}.`,stkProtein:'PROTEIN GOAL',stkWater:'WATER GOAL',stkStreak:'DAYS IN A ROW',stkPR:'NEW PR',stmT:'Stamps',stmAll:n=>`see all ${n}`,stmNone:'Hit a goal, keep a streak or set a PR to earn your first stamp.',ofW:'of',stTrack:'on track',stClose:'nearly there',stOver:'over',stFresh:'a fresh page',rcvT:'Recovery',rcvL_high:'Ready to push',rcvL_good:'Good to train',rcvL_low:'Go lighter',rcvL_rest:'Rest day',rcvS_high:'Sleep and load look great. A hard session will pay off today.',rcvS_good:'Train as planned. Keep protein high.',rcvS_low:'Your body is still recovering. Try lighter weights or a walk.',rcvS_rest:'Take a rest day: walk, stretch, sleep early.',rcvG_high:'Great day for PRs',rcvG_good:'Train normally',rcvG_low:'Keep it light today',rcvG_rest:'Rest or mobility only',rcvLoad:n=>`${n} sets / 3 days`,rcvP_sleep:'Sleep',rcvP_train:'Training load',rcvP_move:'Yesterday’s movement',rcvP_food:'Yesterday’s food',rcvH_sleep:r=>r.sleepMin==null?'No sleep data yet. Add sleep to your Health shortcut.':`${Math.floor(r.sleepMin/60)}h ${r.sleepMin%60}m last night. 8 hours gives full points.`,rcvH_train:r=>`${r.load} weighted sets over the last 3 days. More recent sets count more.`,rcvH_move:r=>r.steps==null?'No step data for yesterday.':`${fmt(r.steps)} steps. 4,000 to 12,000 is the sweet spot.`,rcvH_food:r=>`${fmt(r.prot)} g of ${fmt(r.pg)} g protein, and how close you were to your calories.`,rcvNote:'A guide from your sleep, training, steps and food. It is not medical advice.',rcvFreshRest:'Everything else is fresh',rcvAllFresh:'All muscles fresh',hShort:'h',netOff:'Offline',netWait:n=>`${n} saved on this phone`,netBack:'Back online · syncing',pendPhoto:'Meal photo',pendWait:'Waiting for internet to analyze',pendNow:'Analyzing…',pendSaved:'Saved. It will be analyzed and logged when you are back online.',pendDone:n=>`${n} meal${n>1?'s':''} analyzed and logged`,gAlso:m=>`Also works ${m}`,sleepL:'Sleep',sleepTip:(h,m)=>`You slept ${h}h ${m}m. Short sleep raises hunger, so lean on protein, fibre and water today.`,wgT:'Lock Screen widgets',wgIntro:'iPhone only lets App Store apps add widgets, so Luqma uses the free Scriptable app to show your numbers on the Lock Screen and Home Screen.',wgGet:'Get Scriptable (free)',wgCopy:'Copy script',wgCopied:'Script copied. Paste it in Scriptable.',wgKeyBtn:'Create widget key',wgKeyNew:'Create a new widget key (old one stops)',wgKeyL:'Widget key',wgSteps:'How to add it',mMenu:'Menu',mMenuT:'Scan a restaurant menu',mMenuS:'Calories for every dish, best picks first',hMenu:'Fit the menu in the frame, then tap the shutter',stepsMenu:['Reading the menu','Estimating every dish','Finding your best picks'],menuFail:"Couldn't read a menu in that photo. Try a clearer, closer shot.",mnBest:'Best for you',mnTag_best:'Best pick',mnTag_heavy:'Heavy',mnNote:'Estimates for typical restaurant portions. Tap a dish to adjust and log it.',cafL:'caffeine',yourUsual:'your usual',addL:'Add',etaHere:"You're at your goal weight. Nice work!",etaAway:'Your trend is moving away from your goal right now.',etaOn:(d,r)=>`At this pace (${r} kg/week) you'll reach your goal around ${d}`,coachT:'Ask Rumanah',coachS:'What should I eat next? Am I on track?',coachPh:'Ask anything about food or training',coachHi:n=>`Hi ${n}, I’m Rumanah! I can see your meals, goals, weight trend and workouts. Ask me what to eat next, how your week is going, or anything about training.`,cq_next:'What should I eat next?',cq_track:'Am I on track this week?',cq_protein:'Easy high-protein snacks',cq_gym:'What should I train today?',cq_iftar:'Plan a healthy iftar',cq_suhoor:'Best suhoor to stay full',planT:'Meal plan & groceries',pfDays:'Days',pfMeals:'Meals per day',pfCuisine:'Cuisine',pfNotes:'Notes',pfNotesPh:'e.g. no fish, cheap, quick to cook',pf_days_1:'1 day',pf_days_3:'3 days',pf_days_5:'5 days',pf_days_7:'7 days',pf_meals_3:'3 meals',pf_meals_4:'3 + snack',pf_cuisine_gulf:'Gulf',pf_cuisine_egypt:'Egyptian',pf_cuisine_levant:'Levantine',pf_cuisine_asian:'Asian',pf_cuisine_western:'Western',pfFits:(k,p)=>`The plan will fit your ${k} kcal and ${p} g protein target.`,pfGo:'Create my meal plan',pfBusy:'Creating your plan… (about 20 seconds)',pfDayN:n=>`Day ${n}`,pfLog:'Log this',pfDayTot:k=>`Day total: ${k} kcal`,pfGrocery:'Grocery list',pfShare:'Share',repT:'Monthly report',repAvgK:'avg kcal',repAvgP:'avg protein',repWeight:'weight change',repStreak:'best streak (days)',repDaily:'Calories per day',repTop:'Most eaten',repFoot:n=>`Luqma report for ${n}. Tap ⤓ to save as PDF.`,myFoods:'My foods',myFoodsS:'Favourites, recipes, products',recipes:'Recipes',recipe:'Recipe',rcpNamePh:"Recipe name, e.g. Mum's kabsa",rcpServ:'Servings',rcpIngs:'Ingredients',rcpAddPh:'Add an ingredient, e.g. rice',rcpCustom:'Custom ingredient',rcpLog1:'Log 1 serving',perServing:'per serving',rcpEmpty:'Add at least one ingredient.',rcpNoRes:'No match. Use Custom ingredient.',rcpAdd:'Add ingredient',gym:'Gym',gStart:'Start empty workout',gRoutines:'Routines',gNew:'+ New',gAI:'Build a routine with AI',gLib:'Exercises',gPRs:'Records',gPlates:'Plates',gHist:'History',gFinish:'Finish',gRest:'Rest',gSkip:'Skip',gSearch:'Search exercises',gRoutine:'Routine',gRtName:'Routine name, e.g. Push day',gAddEx:'Add exercises',gStartShort:'Start',gTarget:'Target weight (kg)',gBuild:'Build my routines',gMorning:'Morning workout',gAfternoon:'Afternoon workout',gEvening:'Evening workout',gDone:'Done',gReps:'reps',remove:'Remove',gSet:'Set',gPrev:'Previous',gAddSet:'Add set',gEmptyWo:'Add exercises to start logging sets.',gCancel:'Cancel workout',gCancelled:'Workout cancelled',gNeedMin:'Enter the minutes first',gNeedReps:'Enter reps first',gNewPR:n=>`New record on ${n}!`,gNoSets:'Tick at least one set as done, or cancel the workout.',gGreat:'Workout saved',gMin:'min',gVolKg:'kg volume',gSets:'sets',gPRCount:n=>`${n} new ${n===1?'record':'records'} this workout`,gInProg:'In progress',gResume:'Resume',gThisWeek:'This week',gSetsPerMuscle:'sets per muscle',gWorkouts:'workouts',gFront:'Front',gBack:'Back',gNoRt:'No routines yet. Create one or let AI build a program for you.',gNoHist:'No workouts yet.',all:'All',gAddN:n=>n?`Add ${n} ${n===1?'exercise':'exercises'}`:'Select exercises',gNewEx:'New exercise',gName:'Name',gMuscle:'Main muscle',gEquip:'Equipment',gTrack:'Track',gTrackW:'Weight × reps',gTrackBW:'Bodyweight reps',gTrackT:'Time / distance',eq_barbell:'Barbell',eq_dumbbell:'Dumbbell',eq_machine:'Machine',eq_cable:'Cable',eq_bodyweight:'Bodyweight',eq_kettlebell:'Kettlebell',eq_band:'Band',eq_cardio:'Cardio',gE1rm:'Estimated 1-rep max',gBestE1:'best 1RM (kg)',gBestSet:'best set',gSessions:'sessions',gNoPR:'Finish a workout to see your records here.',gRtEmpty:'Add at least one exercise.',gSaveAsRt:'Save as routine',gPerSide:'Per side',gBarOnly:'Just the bar',gClosest:k=>`Closest you can load: ${k} kg`,aw_goal:'Goal',aw_goal_muscle:'Build muscle',aw_goal_strength:'Get stronger',aw_goal_fat:'Lose fat',aw_goal_general:'Stay fit',aw_days:'Days per week',aw_days_2:'2',aw_days_3:'3',aw_days_4:'4',aw_days_5:'5',aw_days_6:'6',aw_equip:'Equipment',aw_equip_gym:'Full gym',aw_equip_dumbbells:'Dumbbells only',aw_equip_home:'No equipment',aw_min:'Minutes per session',aw_min_45:'45',aw_min_60:'60',aw_min_90:'90',aw_level:'Experience',aw_level_beginner:'Beginner',aw_level_intermediate:'Intermediate',aw_level_advanced:'Advanced',gBuilding:'Building your program…',gAIDone:n=>`Added ${n} routines`,fibre:'Fibre',sugar:'Sugar',salt:'Salt',dayT:'Your day',dayS:'We split your message into meals. Tap a meal to leave it out.',dayAdd:(n,k)=>`Add ${n} meals · ${k} kcal`,ramOn:'Ramadan',fastingNow:'Fasting now',ramT:'Ramadan mode',ramS:'Suhoor and Iftar meals, countdown to Iftar',ramNoTimes:'Set your prayer times to see the countdown.',ramSet:'Set times',ramUntilIftar:'Iftar in',ramUntilSuhoor:'Suhoor ends in',hShort:'h',mShort:'m',fajr:'Fajr',maghrib:'Maghrib',ramFrom:l=>`Prayer times for ${l}`,ramUseLoc:'Use my location for prayer times',ramManual:'Or type Fajr and Maghrib times yourself.',ramManualL:'your times',ramYourLoc:'your location',ramLocFail:"Couldn't get your location. Type the times instead.",ifT:'Intermittent fasting',ifS:'Pick a plan and start the timer when you finish eating.',ifH:h=>`${h} h fast`,fastStart:'Start fast',fastEnd:'End fast',fastDone:'Fast complete',fastDoneS:'You can end your fast now.',fastLeft:(h,m)=>`${h}h ${m}m to go`,fastSaved:'Fast ended',ciT:'Weekly check-in',ciNew:'New',ciBurn:'You burn ~',perWk:'kg / week',ciAvg:'Avg eaten',ciSug:'Suggested daily target:',ciApply:'Apply',ciKeep:'Keep current',ciOk:'Your current target fits your progress. Keep going.',ciDone:'Plan updated',ciLock:'Log food on 4 days and your weight twice to see your real daily burn. It gets sharper every week.',ciLockN:(d,w)=>`${Math.min(d,4)}/4 days logged · ${Math.min(w,2)}/2 weigh-ins`,scT:'Luqma Score',scWeek:'Last 7 days',scVs:d=>d?`${sgn(d,0)} vs last week`:'Same as last week',scLog:'Days logged',scCal:'Calories on target',scPro:'Protein goal hit',scWat:'Water goal hit',bodyT:'Body measurements',bodyAdd:'Add',m_waist:'Waist',m_chest:'Chest',m_arm:'Arm',m_hips:'Hips',m_bf:'Body fat',photosT:'Progress photos',photoPriv:'Private to you',addPhoto:'Add photo',first:'First',nHomeT:'Add Luqma to your Home Screen first',nHomeP:'On iPhone, notifications only work from the Home Screen app.',nHomeSteps:['Open luqma-nine.vercel.app in Safari','Tap Share, then Add to Home Screen','Open Luqma from the new icon and come back here'],nBlockedT:'Notifications are blocked',nBlockedP:'Turn them on in iPhone Settings → Notifications → Luqma.',nOffT:'Stay on track with reminders',nOffP:'Meal reminders, a daily summary and streak alerts. You choose what and when.',nEnable:'Turn on notifications',nOnT:'Notifications are on',nFail:"Couldn't turn on notifications. Try again.",nDenied:'Notifications were not allowed',nAll:'Notifications',nAllS:'Turn all Luqma notifications on or off',nMeals:'Meal reminders',nMealsS:"Only if you haven't logged that meal yet",nSum:'Daily summary',nSumS:'Calories and protein at the end of the day',nAt:'Time',nStreak:'Streak alert',nStreakS:'At 9 pm if nothing is logged and your streak is at risk',nWeekly:'Weekly report',nWeeklyS:'Your Luqma Score every Sunday at 8 pm',nWeigh:'Weigh-in reminder',nWeighS:'At 8 am on your weigh-in day',nDay:'Day',nQuiet:'Quiet hours',nQuietS:'No notifications during this time',nFrom:'From',nTo:'To',nTest:'Send a test notification',nTestSent:'Test sent. It should arrive in a few seconds.',you:'You',lostL:'Lost',gainedL:'Gained',dayStreak:'day streak',daysLogged:'days logged',yourPlan:'Your daily plan',edit:'Edit',sPlan:'Plan',sApp:'App',sData:'Data & account',goalsPlan:'Goals & plan',fastRow:'Fasting & Ramadan',notifs:'Notifications',kcalDay:'kcal per day',macroSplit:'Macro split',pre_bal:'Balanced',pre_hp:'High protein',pre_lc:'Low carb',pre_keto:'Keto',pre_custom:'Custom',memberSince:d=>`Member since ${d}`,onL:'On',offL:'Off',fatRem:'Fat (the rest)',savedT:'Saved',homeIconS:'To use this icon, remove Luqma from your Home Screen and add it again from Safari.',swipeTip:'Swipe a meal left to delete it, right to edit it. Swipe the mountain to change the day.',gotIt:'Got it',timesN:n=>`${n}×`});
Object.assign(I18N.ar,{syncNow:'زامن الآن',obBad:'راجع هذه الأرقام: العمر، والطول بالسنتيمتر، والوزن بالكيلوغرام.',obAge13:'لقمة لمن هم في 13 سنة فأكثر.',obLow:w=>`أقل وزن صحي لطولك هو ${w}، لذلك وضعته لك.`,obBadGoal:x=>`يجب أن يكون وزنك المستهدف ${x} من وزنك الآن.`,obLess:'أقل',obMoreW:'أكثر',obYoung:'لمن هم دون 18 سنة أضع خطة للحفاظ على الوزن لا لخسارته. خسارة الوزن في عمرك تحتاج إلى طبيب.',obLight:'وزنك منخفض أصلاً بالنسبة إلى طولك، لذلك وضعت خطة للحفاظ عليه. استشر طبيباً قبل أن تخسر المزيد.',brand:'لقمة',nameT:'ماذا أناديك؟',nameS:'سأرحّب بك به.',nameL:'اسمك',bcAskS:'من ميزانك الذكي. يمكنك ترك أحدهما فارغاً.',bcBad:'هذه الأرقام لا تبدو صحيحة. راجعها مرة أخرى.',stmSee:'عرض الكل',stmNext:'ما يمكنك كسبه بعد',stg_protein:'حقّق هدف البروتين في يوم',stg_water:'اشرب هدف الماء في يوم',stg_pr:'سجّل رقماً قياسياً في الجيم',stg_streak:n=>`سجّل ${daysN(n)} متتالية`,gMore:n=>`عرض المزيد (${n})`,omad:'وجبة واحدة',kFloorT:n=>`أقل من ${n} سعرة يحتاج إلى طبيب أو أخصائي تغذية، لذلك أتوقف هنا.`,ltNone:'أكتب لك كل أحد، بعد أن تسجّل ثلاثة أيام من الأسبوع.',gdKarak:'شاي كرك',addTo:m=>`أضف ال${m}`,lessL:'أقل',moreL:'أكثر',asIs:'كما كان',ingAdd:'أضف مكوّناً',ingSwap:'بدّل الصنف',ingFindPh:'ابحث، مثلاً 100 غ أرز',ingAsk:q=>`اسأل رمّانة عن «${q}»`,ingChk:'أرقام من جدول لقمة، والباقي تقدير. اضغط أي صنف لتغيير كميته.',failT:'لم يصل الجواب بعد',failAgain:'حاول مجدداً',failKeep:'احفظ الصورة وحلّلها لاحقاً',failType:'اكتبها بدلاً من ذلك',LU:'لتر',upL:'إلى أعلى',prevW:'الأسبوع السابق',nextW:'الأسبوع التالي',r30:'شهر',r90:'3 أشهر',r365:'سنة',barL:n=>`بار ${n} كغ`,wgL:n=>`${n} لتر`,bmiS:'كتلة الجسم',greetM:'صباح الخير',greetA:'مساء الخير',greetE:'مساء الخير',todayW:'اليوم',kcalLeftS:'سعرة متبقية',kcalOverS:'سعرة زائدة',qScan:'تصوير',qSearch:'بحث',qType:'كتابة',qRecent:'الأخيرة',emptyT:'طبقك فارغ',emptyS:'صوّر وجبتك الأولى أو ابحث عنها، الأمر يستغرق ثوانٍ.',appearance:'المظهر',thAuto:'تلقائي',thLight:'فاتح',thDark:'داكن',acc_pom:'رمّان',acc_indigo:'نيلي',acc_zaatar:'زعتر',acc_saffron:'زعفران',acc_gulf:'خليج',acc_qahwa:'قهوة',copyY:'انسخ وجبات الأمس',copiedN:n=>`تم نسخ ${mealAr(n,1)}`,noYday:'لا شيء مسجّل بالأمس',frequent:'وجباتك المعتادة',noRecent:'ستظهر هنا الوجبات التي تسجّلها لتضيفها بلمسة واحدة.',swipeDel:'حذف',swipeEdit:'تعديل',deletedT:'تم حذف الوجبة',homeIcon:'أيقونة الشاشة الرئيسية',gTools:'أدوات',sndDrop:'الماء',sndSnap:'الكاميرا',sndBell:'الجرس',sndHint:'الأصوات تعمل الآن. لا تسمعها؟ هاتفك على الصامت.',sndAny:'شغّلها',sndSilOn:'تم. الصوت يوقف الموسيقى، ويمكنك تغيير ذلك من المظهر.',sndW:'يبقى الآيفون صامتاً حتى أول لمسة، لذلك تسمع صوت الترحيب عندما تشغّله من هنا، وليس عند فتح التطبيق.',wlRip:'تمزيق الورقة',nxT:m=>`الوجبة التالية: ال${m}`,nxAbout:(k,p)=>`نحو ${k} سعرة${p?` و${p} غ بروتين`:''}`,nxLight:'يكفي شيء خفيف',nxSnack:'لديك مجال لوجبة خفيفة',nxUpTo:k=>`حتى ${k} سعرة`,nxIdeas:m=>m==='وجبة خفيفة'?'أفكار لوجبة خفيفة':`أفكار لل${m}`,nxFrom:k=>`من وجباتك، قريبة من ${k} سعرة`,nxNone:'لا توجد وجبة سابقة مناسبة بعد. يمكن لرمّانة أن تقترح عليك.',nxAsk:'اطلب أفكارًا من رمّانة',nxAskQ:(m,k,p)=>`أعطني 3 أفكار ${m==='وجبة خفيفة'?'لوجبة خفيفة':`لل${m}`} بنحو ${k} سعرة${p?` و${p} غ بروتين`:''}.`,sq_poor:'ضعيف',sq_fair:'متوسط',sq_good:'جيد',sq_great:'ممتاز',swHours:'ساعات قليلة',swAwake:x=>`استيقاظ لمدة ${x}`,swWakes:n=>`عدد مرات الاستيقاظ ${n}`,swDeep:'نوم عميق قليل',swRem:'نوم أحلام قليل',swLate:'وقت نوم متأخر',swGood:'ليلة نوم جيدة.',swBut:x=>`عدد الساعات كافٍ، لكن: ${x}.`,swBad:x=>`ما أثّر على نومك: ${x}.`,rcvSq:'لم يكن نومك جيداً. اجعل تمرين اليوم خفيفاً.',alT:'اربط Apple Health أولاً',alS:'ستظهر هنا خطواتك والسعرات المحروقة ونومك.',alT2:'بقيت خطوة واحدة',alS2:'شغّل اختصار Luqma Sync مرة واحدة وسيظهر نشاطك هنا.',alB2:'أرني الطريقة',mlU:'مل',qSay:'اكتبها أو قلها',gdNx:'التالي',cardStamps:'شاهد أختامي',cl_l:'ماذا على الغداء؟',cl_s:'اسألني!',bl_b1:'نفطر سوا؟',bl_b2:'جوعانة! وأنت؟',bl_l2:'أشمّ رائحة غداء!',bl_d1:'عشاء خفيف؟',bl_d2:'ماذا على العشاء؟',bl_su:'لا تنسَ السحور',bl_if:'التمر جاهز!',bl_p:n=>`باقي ${n} غ بروتين`,bl_w:'كوب ماء؟',bl_g:'نتمرّن اليوم؟',bl_ok:'يوم ممتاز!',bl_n:'ليلة سعيدة!',bl_u:f=>f?'سهرانة؟':'سهران؟',bt_laugh:'ههههه! دغدغتني',bt_wow:'أوه! فاجأتني',bt_wink:'أنا معك!',bt_dizzy:'دوّختني!',bt_yawn:'نعسانة…',bt_yum:'بالعافية!',bt_wat:'منعش!',budPL:'العب مع رمّانة',bl_ans:'عندي الجواب!',chThink:'رمّانة تفكّر',buddyL:'تحدّث مع رمّانة',errKey:'لا أستطيع الوصول إلى الذكاء الاصطناعي الآن: رفضت Google مفتاح التطبيق. على صاحب التطبيق إضافة مفتاح جديد.',errDown:'خدمة الذكاء الاصطناعي متعثّرة. حاول بعد دقيقة.',errEmpty:'لم أستطع الإجابة هذه المرة. حاول مجدداً.',retry:'حاول مجدداً',sndPen:'القلم',sndPage:'قلب الصفحة',sndStamp:'الختم',sndSilT:'تشغيل في الوضع الصامت',sndSilS:'يكتم الآيفون هذه الأصوات في الوضع الصامت. تفعيل هذا يشغّلها دائماً لكنه يوقف الموسيقى.',sndNo:'هذا المتصفح يمنع الصوت',gdT:'جولة سريعة',gdDone:'ابدأ',g1T:'أهلاً، أنا رمّانة',g1S:'رفيقتك في الأكل والتمرين وما بينهما. هذا التطبيق في أربع صفحات سريعة.',g2T:'أضف وجبة في ثوانٍ',g2S:'اضغط + لتصوّر طبقاً أو باركوداً، أو تبحث، أو تقول ما أكلت.',g3T:'اسألني أي شيء',g3S:'اضغط على سحابتي في الرئيسية. أرى يومك، فتأتي إجاباتي على قدر ما تبقّى لك.',g4T:'وكل الباقي في القائمة',g4S:'الزر في أعلى الصفحة يفتحها: خطط الوجبات والتصوير والتقارير ووضع رمضان. واسحب أي صفحة للأسفل لتحديثها.',g5T:'تمرّن معي',g5S:'سجّل تمارينك في النادي. الماء والنوم والخطوات في الرئيسية.',dwRamT:'وضع رمضان',dwRamS:'فوانيس وزينة، ووجبات السحور والإفطار.',dwEat:'الأكل',dwScan:'التصوير',dwTrack:'المتابعة',dwMore:'المزيد',dwMenu:'قائمة مطعم',dwRep:'التقرير الشهري',dwWelcome:'شغّل الترحيب',wlcT:'رسوم الترحيب',wlcS:'تتغيّر وحدها: للصباح ووقت النادي والنهار والنوم ورمضان مشاهد خاصة بكل وقت، وتظهر بالتناوب.',wlMorning:'الصباح',wlDay:'النهار',wlBed:'النوم',wlRam:'رمضان',wlcPlay:'شغّلها الآن',dwHi:'ماذا تريد أن تفتح؟',dwRamHi:'رمضان كريم',plateEmpty:'الصحن فارغ حتى الآن',plateLeft:pct=>`${pct}% من الصحن ما زال فارغاً`,plateOver:n=>`الصحن فاض بـ ${n} سعرة`,sleepNoTimes:'هذه الأوقات تقديرية. اضغط لضبط النوم بدقة.',slGuess:x=>`أرسل الاختصار ${x}، وهذا أطول من ليلة واحدة، لذا الرقم تقديري. اضغط لإصلاحه.`,slAwake:'مستيقظ',slRem:'أحلام',slCore:'أساسي',slDeep:'عميق',slAsleep:'بلا مرحلة',slFell:'نمت',slWoke:'استيقظت',slRerun:'شغّل Luqma Sync مرة أخرى لترى كل مرحلة على الرسم.',stepsTo:(l,g)=>`باقي ${l} خطوة للوصول إلى ${g}`,stepsDone:'وصلت لهدف الخطوات',cafNow:mg=>`${mg} ملغ كافيين في جسمك الآن`,cafBed:mg=>`حوالي ${mg} ملغ عند 11 مساءً`,cafLate:'قد يؤخر نومك',cafToday:mg=>`شربت ${mg} ملغ اليوم`,lcT:'لقمة · بطاقة عضوية',lcFlip:'اضغط على البطاقة لترى أختامك',lcBack:'الأختام التي جمعتها',homeT:'أكلات البيت',homeS:'طبخ بيتي مصري وسعودي وماليزي',fridgeT:'ماذا أطبخ؟',fridgeS:'صوّر ثلاجتك واحصل على وجبات تناسب يومك',rcptT:'صوّر فاتورة البقالة',rcptS:'تضيف الأكل إلى أطعمتي وتتابع مصروفك',fridgeR:'من ثلاجتك',rcptR:'فاتورة البقالة',dishT:'صحوني وأوعيتي',suppT:'المكملات',siriT:'سجّل مع سيري',letterT:'رسالة الأحد',fridgeBusy:'أبحث في ثلاجتك…',fridgeNone:'لم أرَ أي أكل في الصورة.',fridgeSeen:'أرى:',fridgeLeft:(k,p)=>`وجبات تناسب ${k} سعرة متبقية، وباقي ${p} غ بروتين.`,fridgeLog:'سجّل هذه',rcptBusy:'أقرأ الفاتورة…',rcptNone:'لا تبدو هذه فاتورة.',rcptStore:'فاتورة',rcptTotal:'المجموع',rcptFood:'الأكل والمشروبات',rcptPick:'العناصر المؤشرة تُضاف إلى أطعمتي مع قيمها الغذائية.',rcptNotFood:'ليس أكلاً',rcptSave:'حفظ',rcptSaved:n=>`حُفظت الفاتورة · أُضيف ${n} صنف`,spendT:'مصروف الأكل هذا الأسبوع',spendS:n=>`من ${n} فاتورة. آخر 4 أسابيع.`,dishS:'أضف الصحون والأوعية والأكواب التي تأكل منها غالباً. التصوير يستخدم مقاساتها لتقدير الكميات بدقة أكبر.',dishAdd:'أضف وعاء',dishName:'الاسم، مثلاً: صحن العشاء الأبيض',dishSize:'المقاس، مثلاً: 27 سم أو 500 مل',dishPhoto:'أضف صورة (اختياري)',dishPhotoOk:'أُضيفت الصورة ✓',dishNeed:'أضف اسماً ومقاساً.',dishSaved:'حُفظ. سيستخدمه التصوير.',dk_plate:'صحن',dk_bowl:'زبدية',dk_cup:'كوب',dk_box:'علبة غداء',hd_eg:'مصري',hd_sa:'سعودي',hd_my:'ماليزي',hdS:'حصص بيتية معتادة. الصحن يوضح كم تملأ الحصة من صحن عشاء 27 سم.',bcT:'تكوين الجسم',bcAdd:'إضافة',bcFat:'نسبة الدهون',bcMus:'العضلات',bcNone:'أضف نسبة الدهون والعضلات من ميزانك الذكي لترى كيف تتغيّر مع الوقت.',bcAskFat:'نسبة الدهون %',bcAskMus:'كتلة العضلات بالكيلو (اختياري)',suppToday:'المكملات',suppS:'أشّر عليها في الرئيسية كل يوم. حدد وقتاً لتصلك تذكرة. الواي بروتين يُحسب ضمن بروتينك.',suppTime:'وقت التذكير',suppAdd:'إضافة',suppOwn:'مكمل آخر، مثلاً: حديد',suppDose:'الجرعة، مثلاً: حبة',suppAddBtn:'إضافة',heatT:'عدّل حسب الحر والتمرين',heatS:'يزيد الماء في الأيام الحارة وأيام التمرين.',heatCity:'مدينتك، مثلاً: كوالالمبور',heatNoCity:'لم أجد هذه المدينة.',heatHot:t=>`يوم حار (${t}°)`,heatTrain:'يوم تمرين',platT:'وزنك ثابت',platWhy:'ثلاثة أسابيع بلا تغيير حقيقي مع أنك تسجّل أغلب الأيام. هذا يعني غالباً أن جسمك تأقلم مع هذا الهدف. اختر تغييراً واحداً:',platLow:n=>`وزنك لم يتحرك منذ ثلاثة أسابيع، وسجّلت ${n} من 21 يوماً. الأيام غير المسجلة كثيراً ما تخفي السعرات الزائدة، فجرّب التسجيل كل يوم لأسبوع أولاً. أو اختر تغييراً:`,platBreak:'استراحة من الحمية',platBreakS:'أسبوعان على سعرات الثبات ثم نعود',platCut:'نقص 150 سعرة',platCutS:'خطوة صغيرة يسهل الالتزام بها',platSteps:'امشِ أكثر',platStepsS:g=>`هدف الخطوات إلى ${g}`,platHide:'ليس الآن',breakOn:'استراحة من الحمية',breakS:(d,k)=>`تأكل على سعرات الثبات حتى ${d}. يعود هدفك إلى ${k} سعرة بعدها.`,breakEnd:'أنهِ الاستراحة الآن',breakOver:'انتهت الاستراحة. عاد هدفك القديم.',breakStarted:k=>`استراحة من الحمية: ${k} سعرة يومياً لأسبوعين`,platCutDone:k=>`هدفك الجديد: ${k} سعرة`,platStepsDone:'رُفع هدف الخطوات',siriS:'قل لسيري ماذا أكلت، ولقمة تسجّله وتخبرك بالمتبقي. يستخدم نفس مفتاح المزامنة الخاص بـ Apple Health.',siriKey:'استخدم نفس مفتاح Authorization الذي أعددته لـ Apple Health.',siriNoKey:'تحتاج مفتاح مزامنة أولاً. أعدّه من Apple Health والسوار.',siriOpen:'افتح Apple Health والسوار',ltRow:'رسالة من مدرّبك',ltFocus:'تركيز هذا الأسبوع',ltOld:'رسائل سابقة',prN:n=>`أفضل مجموعة لك في ${n} تمرين`,prReps:r=>`${r} تكرار، بوزن الجسم`,waterL:'الماء يومياً (لتر)',wGlass:'+ كوب',wBottle:'+ قارورة',wLeft:n=>`باقي ${n} مل`,wDone:'وصلت لهدفك',wOver:n=>`وصلت لهدفك · ${n} مل زيادة`,wGoalT:'هدف الماء اليومي',wGoalS:'يحتاج معظم البالغين من 2.5 إلى 3.5 لتر يومياً، وأكثر في الحر أو مع التمرين.',wGoalSet:l=>`هدف الماء: ${l} لتر يومياً`,coachH:'رمّانة',mg_chest:'الصدر',mg_lats:'المجنص',mg_upper_back:'أعلى الظهر',mg_shoulders:'الأكتاف',mg_biceps:'البايسبس',mg_triceps:'الترايسبس',mg_forearms:'الساعد',mg_abs:'البطن',mg_obliques:'الخواصر',mg_lower_back:'أسفل الظهر',mg_quads:'الفخذ الأمامي',mg_hamstrings:'الفخذ الخلفي',mg_glutes:'المؤخرة',mg_calves:'السمانة',thTime:'بالوقت',thTimeS:'ورق دافئ في الصباح، وداكن بعد 8 مساءً.',sndT:'الأصوات',sndS:'قلم عند إضافة وجبة، وقطرة عند شرب الماء، ونقرة للكاميرا، وجرس عند انتهاء الراحة، وختم عند تحقيق هدف، وصوت مشاهد الترحيب.',qVoice:'تكلّم',voiceT:'قل ماذا أكلت',voiceS:'بأي لهجة عربية أو بالإنجليزية',vSpeak:'تكلّم',vStop:'إيقاف',vThinking:'أسمعك…',vHint:'حتى 30 ثانية',vNoMic:'اسمح للميكروفون في الإعدادات ← Safari ← الميكروفون.',vShort:'التسجيل قصير جداً. قل ماذا أكلت.',vOffline:'التسجيل الصوتي يحتاج اتصالاً. اكتبها بدلاً من ذلك.',vNoFood:'لم أسمع أي أكل. حاول مرة أخرى.',prepT:'تحضير الوجبات',prepS:'اطبخ مرة وسجّل الحصص طوال الأسبوع',prepNewT:'طبخة جديدة',prepPh:'مثلاً: 1 كغ صدر دجاج، 800 غ رز مطبوخ، ملعقتان زيت زيتون، 500 غ بروكلي',prepServ:'عدد الحصص',prepLife:'تبقى في الثلاجة',prepGo:'احسب كل حصة',prepNeed:'اكتب مكونات الطبخة.',prepNone:'لا توجد طبخات بعد. اكتب ما طبخته وكم علبة تملأ.',prepEat:'كُل حصة',prepLeft:(l,n)=>`باقي ${l} من ${n}`,prepBy:d=>`تُؤكل قبل ${d}`,prepToday:'تُؤكل اليوم',prepPast:'انتهت مدة الثلاجة',prepAte:l=>l?`سُجّلت · باقي ${l}`:'سُجّلت · انتهت الطبخة',prepSaved:(n,k)=>`${n} حصص · ${k} سعرة لكل حصة`,prepGone:'حُذفت الطبخة',conf_low:'تقدير مبدئي',conf_med:'تقدير جيد',conf_high:'تقدير ثابت',ciHow:d=>`من ${d} يوم مسجّل واتجاه وزنك.`,ciEarly:'استمر بالتسجيل. تبدأ الاقتراحات عندما يصبح التقدير جيداً.',autoT:'عدّل هدفي أسبوعياً',autoTS:'لقمة تحدّث سعراتك كل أسبوع كما يفعل أخصائي التغذية.',tAuto:'تلقائي',tYou:'أنت',tAutoDone:k=>`المراجعة الأسبوعية: هدفك الآن ${k} سعرة`,ledOn:'ضمن الهدف',ledOver:'تجاوز',ledNone:'بدون تسجيل',prevM:'الشهر السابق',nextM:'الشهر التالي',tomorrow:'غداً',pageN:n=>`صفحة ${n}`,refreshed:'محدّث',hkOutT:'أرسل الوجبات إلى Apple Health',hkOutS:'اختصار ثانٍ ينسخ وجباتك إلى الصحة كطاقة غذائية وبروتين وكربوهيدرات ودهون. يستخدم نفس المفتاح.',macrosH:'العناصر الغذائية',addH:'أضف وجبة',mealsH:'الوجبات',mealsMeta:(n,k)=>`${mealAr(n)} · ${k} سعرة`,todayT:'اليوم',notTrained:'لم تتمرن بعد هذا الأسبوع',nothingYet:'لم يُكتب شيء بعد',freshPage:'صفحة جديدة',qScanMeal:'صوّر وجبة',share:'مشاركة',keepGoing:'استمر',clProtein:'حققت هدف البروتين',clProteinS:(v,g)=>`${v} من ${g} غ. عضلاتك تشكرك.`,clWater:'حققت هدف الماء',clWaterS:'كل أكواب اليوم. أحسنت.',clStreak:'إنجاز في السلسلة',clStreakS:n=>`${n} يوم متتالي. هذه ${n} صفحة في دفترك.`,clPR:'رقم قياسي جديد',clPRs:(n,w)=>`${n} رقم قياسي جديد في ${w}.`,stkProtein:'هدف البروتين',stkWater:'هدف الماء',stkStreak:'يوم متتالي',stkPR:'رقم جديد',stmT:'الأختام',stmAll:n=>`عرض الكل ${n}`,stmNone:'حقق هدفاً أو حافظ على سلسلتك أو سجّل رقماً قياسياً لتحصل على أول ختم.',ofW:'من',stTrack:'على المسار',stClose:'اقتربت',stOver:'تجاوزت',stFresh:'صفحة جديدة',rcvT:'الاستشفاء',rcvL_high:'جاهز بالكامل',rcvL_good:'جاهز للتمرين',rcvL_low:'خفّف اليوم',rcvL_rest:'يوم راحة',rcvS_high:'نومك وحِملك ممتازان. التمرين القوي اليوم سيؤتي ثماره.',rcvS_good:'تمرّن كما خططت وحافظ على البروتين.',rcvS_low:'جسمك ما زال يتعافى. جرّب أوزاناً أخف أو مشياً.',rcvS_rest:'خذ يوم راحة: امشِ وتمدّد ونم مبكراً.',rcvG_high:'يوم مثالي للأرقام القياسية',rcvG_good:'تمرّن بشكل طبيعي',rcvG_low:'خلّها خفيفة اليوم',rcvG_rest:'راحة أو مرونة فقط',rcvLoad:n=>`${setsN(n)} / 3 أيام`,rcvP_sleep:'النوم',rcvP_train:'حِمل التمرين',rcvP_move:'حركة الأمس',rcvP_food:'أكل الأمس',rcvH_sleep:r=>r.sleepMin==null?'لا بيانات نوم بعد. أضف النوم إلى اختصار الصحة.':`${Math.floor(r.sleepMin/60)}س ${r.sleepMin%60}د الليلة الماضية. 8 ساعات تعطي العلامة الكاملة.`,rcvH_train:r=>`${r.load} جولة موزونة خلال آخر 3 أيام. الأحدث يُحسب أكثر.`,rcvH_move:r=>r.steps==null?'لا بيانات خطوات للأمس.':`${fmt(r.steps)} خطوة. من 4,000 إلى 12,000 هو الأفضل.`,rcvH_food:r=>`${fmt(r.prot)} غ من ${fmt(r.pg)} غ بروتين، ومدى قربك من سعراتك.`,rcvNote:'دليل مبني على نومك وتمرينك وخطواتك وأكلك، وليس نصيحة طبية.',rcvFreshRest:'باقي العضلات جاهزة',rcvAllFresh:'كل العضلات جاهزة',hShort:'س',netOff:'غير متصل',netWait:n=>`${n} محفوظة على الهاتف`,netBack:'عاد الاتصال · جارٍ المزامنة',pendPhoto:'صورة وجبة',pendWait:'بانتظار الإنترنت للتحليل',pendNow:'جارٍ التحليل…',pendSaved:'تم الحفظ. سيتم تحليلها وتسجيلها عند عودة الاتصال.',pendDone:n=>`تم تحليل وتسجيل ${mealAr(n,1)}`,gAlso:m=>`يشغّل أيضاً ${m}`,sleepL:'النوم',sleepTip:(h,m)=>`نمت ${h}س ${m}د. قلة النوم تزيد الجوع، فركّز اليوم على البروتين والألياف والماء.`,wgT:'ودجت شاشة القفل',wgIntro:'يسمح الآيفون بالودجت لتطبيقات App Store فقط، لذلك تستخدم لقمة تطبيق Scriptable المجاني لعرض أرقامك على شاشة القفل والشاشة الرئيسية.',wgGet:'حمّل Scriptable (مجاني)',wgCopy:'انسخ السكربت',wgCopied:'تم نسخ السكربت. الصقه في Scriptable.',wgKeyBtn:'أنشئ مفتاح الودجت',wgKeyNew:'أنشئ مفتاح ودجت جديداً (القديم يتوقف)',wgKeyL:'مفتاح الودجت',wgSteps:'طريقة الإضافة',mMenu:'قائمة طعام',mMenuT:'صوّر قائمة مطعم',mMenuS:'سعرات كل طبق وأفضل خيار لك',hMenu:'ضع القائمة داخل الإطار ثم اضغط زر التصوير',stepsMenu:['قراءة القائمة','تقدير كل طبق','اختيار الأنسب لك'],menuFail:'تعذّر قراءة قائمة في الصورة. جرّب صورة أوضح وأقرب.',mnBest:'الأنسب لك',mnTag_best:'خيار ممتاز',mnTag_heavy:'ثقيل',mnNote:'تقديرات لحصص المطاعم المعتادة. اضغط على طبق لتعديله وتسجيله.',cafL:'كافيين',yourUsual:'وجبتك المعتادة',addL:'إضافة',etaHere:'وصلت إلى وزنك المستهدف. عمل رائع!',etaAway:'اتجاه وزنك يبتعد عن هدفك حالياً.',etaOn:(d,r)=>`بهذا المعدل (${r} كغ/أسبوع) ستصل إلى هدفك تقريباً في ${d}`,coachT:'اسأل رمّانة',coachS:'ماذا آكل الآن؟ هل أنا على المسار؟',coachPh:'اسأل أي شيء عن الأكل أو التمرين',coachHi:n=>`أهلاً ${n}، أنا رمّانة! أرى وجباتك وأهدافك واتجاه وزنك وتمارينك. اسألني ماذا تأكل الآن، أو كيف يسير أسبوعك، أو أي شيء عن التمرين.`,cq_next:'ماذا آكل الآن؟',cq_track:'هل أنا على المسار هذا الأسبوع؟',cq_protein:'سناكات سهلة غنية بالبروتين',cq_gym:'ماذا أتمرن اليوم؟',cq_iftar:'اقترح إفطاراً صحياً',cq_suhoor:'أفضل سحور يشبعني',planT:'خطة الوجبات والمشتريات',pfDays:'الأيام',pfMeals:'الوجبات في اليوم',pfCuisine:'المطبخ',pfNotes:'ملاحظات',pfNotesPh:'مثلاً بدون سمك، رخيص، سريع التحضير',pf_days_1:'يوم',pf_days_3:'3 أيام',pf_days_5:'5 أيام',pf_days_7:'7 أيام',pf_meals_3:'3 وجبات',pf_meals_4:'3 + سناك',pf_cuisine_gulf:'خليجي',pf_cuisine_egypt:'مصري',pf_cuisine_levant:'شامي',pf_cuisine_asian:'آسيوي',pf_cuisine_western:'غربي',pfFits:(k,p)=>`ستناسب الخطة هدفك ${k} سعرة و${p} غ بروتين.`,pfGo:'اصنع خطة وجباتي',pfBusy:'جارٍ إعداد خطتك… (حوالي 20 ثانية)',pfDayN:n=>`يوم ${n}`,pfLog:'سجّلها',pfDayTot:k=>`مجموع اليوم: ${k} سعرة`,pfGrocery:'قائمة المشتريات',pfShare:'مشاركة',repT:'التقرير الشهري',repAvgK:'متوسط السعرات',repAvgP:'متوسط البروتين',repWeight:'تغيّر الوزن',repStreak:'أطول سلسلة (أيام)',repDaily:'السعرات يومياً',repTop:'الأكثر أكلاً',repFoot:n=>`تقرير لقمة لـ ${n}. اضغط ⤓ للحفظ كملف PDF.`,myFoods:'أطعمتي',myFoodsS:'المفضلة والوصفات والمنتجات',recipes:'وصفات',recipe:'وصفة',rcpNamePh:'اسم الوصفة، مثلاً كبسة الوالدة',rcpServ:'عدد الحصص',rcpIngs:'المكونات',rcpAddPh:'أضف مكوّناً، مثلاً رز',rcpCustom:'مكوّن مخصص',rcpLog1:'سجّل حصة واحدة',perServing:'للحصة',rcpEmpty:'أضف مكوّناً واحداً على الأقل.',rcpNoRes:'لا نتائج. استخدم مكوّناً مخصصاً.',rcpAdd:'أضف المكوّن',gym:'الجيم',gStart:'ابدأ تمريناً فارغاً',gRoutines:'البرامج',gNew:'+ جديد',gAI:'اصنع برنامجاً بالذكاء الاصطناعي',gLib:'التمارين',gPRs:'الأرقام القياسية',gPlates:'الأوزان',gHist:'السجل',gFinish:'إنهاء',gRest:'راحة',gSkip:'تخطي',gSearch:'ابحث عن تمرين',gRoutine:'برنامج',gRtName:'اسم البرنامج، مثلاً يوم الدفع',gAddEx:'أضف تمارين',gStartShort:'ابدأ',gTarget:'الوزن المطلوب (كغ)',gBuild:'اصنع برامجي',gMorning:'تمرين الصباح',gAfternoon:'تمرين الظهر',gEvening:'تمرين المساء',gDone:'تم',gReps:'تكرار',remove:'إزالة',gSet:'جولة',gPrev:'السابق',gAddSet:'أضف جولة',gEmptyWo:'أضف تمارين لتبدأ تسجيل الجولات.',gCancel:'إلغاء التمرين',gCancelled:'تم إلغاء التمرين',gNeedMin:'أدخل الدقائق أولاً',gNeedReps:'أدخل التكرارات أولاً',gNewPR:n=>`رقم قياسي جديد في ${n}!`,gNoSets:'علّم جولة واحدة على الأقل كمنتهية، أو ألغِ التمرين.',gGreat:'تم حفظ التمرين',gMin:'دقيقة',gVolKg:'كغ حجم',gSets:'جولات',gPRCount:n=>`${n} أرقام قياسية جديدة في هذا التمرين`,gInProg:'جارٍ الآن',gResume:'متابعة',gThisWeek:'هذا الأسبوع',gSetsPerMuscle:'جولات لكل عضلة',gWorkouts:'تمارين',gFront:'أمام',gBack:'خلف',gNoRt:'لا برامج بعد. أنشئ برنامجاً أو دع الذكاء الاصطناعي يصنعه لك.',gNoHist:'لا تمارين بعد.',all:'الكل',gAddN:n=>n?`أضف ${n} تمارين`:'اختر التمارين',gNewEx:'تمرين جديد',gName:'الاسم',gMuscle:'العضلة الأساسية',gEquip:'الأداة',gTrack:'طريقة التسجيل',gTrackW:'وزن × تكرار',gTrackBW:'تكرار بوزن الجسم',gTrackT:'وقت / مسافة',eq_barbell:'بار',eq_dumbbell:'دمبل',eq_machine:'جهاز',eq_cable:'كيبل',eq_bodyweight:'وزن الجسم',eq_kettlebell:'كيتل بل',eq_band:'حبل مطاطي',eq_cardio:'كارديو',gE1rm:'أقصى وزن لتكرار واحد (تقديري)',gBestE1:'أفضل 1RM (كغ)',gBestSet:'أفضل جولة',gSessions:'جلسات',gNoPR:'أنهِ تمريناً لترى أرقامك القياسية هنا.',gRtEmpty:'أضف تمريناً واحداً على الأقل.',gSaveAsRt:'احفظه كبرنامج',gPerSide:'لكل جهة',gBarOnly:'البار فقط',gClosest:k=>`أقرب وزن ممكن: ${k} كغ`,aw_goal:'الهدف',aw_goal_muscle:'بناء العضل',aw_goal_strength:'زيادة القوة',aw_goal_fat:'خسارة الدهون',aw_goal_general:'لياقة عامة',aw_days:'أيام في الأسبوع',aw_days_2:'2',aw_days_3:'3',aw_days_4:'4',aw_days_5:'5',aw_days_6:'6',aw_equip:'الأدوات',aw_equip_gym:'جيم كامل',aw_equip_dumbbells:'دمبل فقط',aw_equip_home:'بدون أدوات',aw_min:'دقائق لكل جلسة',aw_min_45:'45',aw_min_60:'60',aw_min_90:'90',aw_level:'الخبرة',aw_level_beginner:'مبتدئ',aw_level_intermediate:'متوسط',aw_level_advanced:'متقدم',gBuilding:'جارٍ تصميم برنامجك…',gAIDone:n=>`تمت إضافة ${n} برامج`,fibre:'ألياف',sugar:'سكر',salt:'ملح',dayT:'يومك',dayS:'قسّمنا رسالتك إلى وجبات. اضغط على وجبة لاستبعادها.',dayAdd:(n,k)=>`أضف ${mealAr(n,1)} · ${k} سعرة`,ramOn:'رمضان',fastingNow:'صائم الآن',ramT:'وضع رمضان',ramS:'وجبتا السحور والإفطار وعدّاد حتى الإفطار',ramNoTimes:'حدّد أوقات الصلاة لترى العدّاد.',ramSet:'حدّد الأوقات',ramUntilIftar:'الإفطار بعد',ramUntilSuhoor:'ينتهي السحور بعد',hShort:'س',mShort:'د',fajr:'الفجر',maghrib:'المغرب',ramFrom:l=>`أوقات الصلاة حسب ${l}`,ramUseLoc:'استخدم موقعي لأوقات الصلاة',ramManual:'أو اكتب وقتي الفجر والمغرب بنفسك.',ramManualL:'أوقاتك',ramYourLoc:'موقعك',ramLocFail:'تعذّر تحديد موقعك. اكتب الأوقات بدلاً من ذلك.',ifT:'الصيام المتقطع',ifS:'اختر خطة وابدأ المؤقت عندما تنتهي من الأكل.',ifH:h=>`صيام ${h} ساعة`,fastStart:'ابدأ الصيام',fastEnd:'أنهِ الصيام',fastDone:'اكتمل الصيام',fastDoneS:'يمكنك إنهاء الصيام الآن.',fastLeft:(h,m)=>`باقي ${h}س ${m}د`,fastSaved:'انتهى الصيام',ciT:'المراجعة الأسبوعية',ciNew:'جديد',ciBurn:'تحرق تقريباً',perWk:'كغ / أسبوع',ciAvg:'متوسط الأكل',ciSug:'الهدف اليومي المقترح:',ciApply:'تطبيق',ciKeep:'إبقاء الحالي',ciOk:'هدفك الحالي مناسب لتقدمك. استمر.',ciDone:'تم تحديث الخطة',ciLock:'سجّل أكلك 4 أيام ووزنك مرتين لترى حرقك اليومي الحقيقي. يصبح أدق كل أسبوع.',ciLockN:(d,w)=>`${Math.min(d,4)}/4 أيام مسجّلة · ${Math.min(w,2)}/2 أوزان`,scT:'نقاط لقمة',scWeek:'آخر 7 أيام',scVs:d=>d?`${sgn(d,0)} عن الأسبوع الماضي`:'مثل الأسبوع الماضي',scLog:'أيام مسجّلة',scCal:'السعرات ضمن الهدف',scPro:'تحقيق هدف البروتين',scWat:'تحقيق هدف الماء',bodyT:'قياسات الجسم',bodyAdd:'إضافة',m_waist:'الخصر',m_chest:'الصدر',m_arm:'الذراع',m_hips:'الورك',m_bf:'نسبة الدهون',photosT:'صور التقدم',photoPriv:'خاصة بك',addPhoto:'أضف صورة',first:'الأولى',nHomeT:'أضف لقمة إلى الشاشة الرئيسية أولاً',nHomeP:'في الآيفون تعمل الإشعارات فقط من تطبيق الشاشة الرئيسية.',nHomeSteps:['افتح luqma-nine.vercel.app في Safari','اضغط مشاركة ثم أضف إلى الشاشة الرئيسية','افتح لقمة من الأيقونة الجديدة وارجع إلى هنا'],nBlockedT:'الإشعارات محظورة',nBlockedP:'فعّلها من إعدادات الآيفون ← الإشعارات ← لقمة.',nOffT:'ابقَ على المسار مع التذكيرات',nOffP:'تذكير بالوجبات وملخص يومي وتنبيه للسلسلة. أنت تختار ماذا ومتى.',nEnable:'فعّل الإشعارات',nOnT:'تم تفعيل الإشعارات',nFail:'تعذّر تفعيل الإشعارات. حاول مجدداً.',nDenied:'لم يتم السماح بالإشعارات',nAll:'الإشعارات',nAllS:'تشغيل أو إيقاف كل إشعارات لقمة',nMeals:'تذكير بالوجبات',nMealsS:'فقط إذا لم تسجّل الوجبة بعد',nSum:'الملخص اليومي',nSumS:'السعرات والبروتين في نهاية اليوم',nAt:'الوقت',nStreak:'تنبيه السلسلة',nStreakS:'الساعة 9 مساءً إذا لم تسجّل شيئاً وسلسلتك مهددة',nWeekly:'التقرير الأسبوعي',nWeeklyS:'نقاط لقمة كل أحد الساعة 8 مساءً',nWeigh:'تذكير الوزن',nWeighS:'الساعة 8 صباحاً في يوم الوزن',nDay:'اليوم',nQuiet:'ساعات الهدوء',nQuietS:'لا إشعارات خلال هذا الوقت',nFrom:'من',nTo:'إلى',nTest:'أرسل إشعاراً تجريبياً',nTestSent:'تم الإرسال. سيصل خلال ثوانٍ.',you:'أنت',lostL:'نزلت',gainedL:'زدت',dayStreak:'يوم متتالي',daysLogged:'يوم مسجّل',yourPlan:'خطتك اليومية',edit:'تعديل',sPlan:'الخطة',sApp:'التطبيق',sData:'البيانات والحساب',goalsPlan:'الأهداف والخطة',fastRow:'الصيام ورمضان',notifs:'الإشعارات',kcalDay:'سعرة في اليوم',macroSplit:'توزيع المغذيات',pre_bal:'متوازن',pre_hp:'بروتين عالٍ',pre_lc:'كربوهيدرات قليلة',pre_keto:'كيتو',pre_custom:'مخصص',memberSince:d=>`عضو منذ ${d}`,onL:'مفعّل',offL:'متوقف',fatRem:'الدهون (الباقي)',savedT:'تم الحفظ',homeIconS:'لاستخدام هذه الأيقونة، احذف لقمة من الشاشة الرئيسية ثم أضفه مجدداً من Safari.',swipeTip:'اسحب الوجبة لليسار لحذفها ولليمين لتعديلها، واسحب صورة الجبل لتغيير اليوم.',gotIt:'حسناً',timesN:n=>`${n}×`});
const T=k=>I18N[lang][k]??I18N.en[k]??k;
// a number with its unit, in the language of the page: 15g / 15 غ, 80 kg / 80 كغ
const UNIT={g:['g',' غ'],gw:[' g',' غ'],kg:[' kg',' كغ'],km:[' km',' كم'],cm:[' cm',' سم'],ml:[' ml',' مل'],L:[' L',' لتر'],mg:[' mg',' ملغ'],min:[' min',' د'],kcal:[' kcal',' سعرة'],s:['s',' ث']};
const un=k=>UNIT[k][lang==='ar'?1:0].trim(),wu=(v,k)=>v+UNIT[k][lang==='ar'?1:0];
// protein, carbs and fat on one line
const mac3=(p,c,f)=>lang==='ar'?`${fmt(p)} غ بروتين · ${fmt(c)} غ كارب · ${fmt(f)} غ دهون`:`P ${fmt(p)}g · C ${fmt(c)}g · F ${fmt(f)}g`;
// one set in the gym: 74 kg × 8, 12 reps, 20 min · 3 km. Short for lists: 74×8
const setTx=(st,k,short)=>k==='t'?wu(+st.reps||0,'min')+(+st.kg?' · '+wu(st.kg,'km'):''):+st.kg?(short?st.kg:wu(st.kg,'kg')+' ')+'×'+(short?'':' ')+(+st.reps||0):String(+st.reps||0);
// 11 and more take the singular in Arabic: 13 جولة, 5 جولات
const minN=n=>lang==='ar'?plAr(+n||0,'دقيقة واحدة','دقيقتان','دقائق','دقيقة'):wu(n,'min'),setsN=n=>lang==='ar'?plAr(+n||0,'جولة واحدة','جولتان','جولات','جولة'):`${n} ${n===1?'set':'sets'}`;
// + or a real minus, always in front of the number, also in Arabic
const sgn=(v,d=1)=>`\u2066${v>0?'+':v<0?'−':''}${Math.abs(v).toFixed(d).replace(/\B(?=(\d{3})+$)/,',')}\u2069`;
const daysN=n=>lang==='ar'?plAr(n,'يوم','يومان','أيام','يوماً'):`${n} day${n===1?'':'s'}`,lst=L=>L.join(lang==='ar'?'، ':', ');
const plAr=(n,one,two,few,many)=>n===1?one:n===2?two:n>2&&n<11?`${fmt(n)} ${few}`:`${fmt(n)} ${many}`;
const AR_WD=['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const wdN=d=>lang==='ar'?AR_WD[d.getDay()]:d.toLocaleDateString('en',{weekday:'short'});
const loc=()=>lang==='ar'?'ar-EG-u-nu-latn':'en';
// what a screen reader says for the buttons that only have a picture
const ARIA={'+15':'+15','-15':'-15','Calories':'السعرات','Target weight':'الوزن المطلوب','AI workout builder':'صانع البرامج','Appearance':'المظهر','Back':'رجوع','Barcode':'باركود','Body measurements':'قياسات الجسم','Choose a photo':'اختر صورة','Clear':'مسح','Close':'إغلاق','Coach':'رمّانة','Delete':'حذف','Describe food':'اكتب وجبة','Edit name':'تعديل الاسم','Exercise':'تمرين','Exercises':'التمارين','Fasting':'الصيام','Goals':'الأهداف','Less':'أقل','Log food':'سجّل وجبة','Log weight':'سجّل وزنك','Meal details':'تفاصيل الوجبة','Meal name':'اسم الوجبة','Meal plan':'خطة الوجبات','Meal prep':'تحضير الوجبات','Menu':'القائمة','Minimise':'تصغير','Monthly report':'التقرير الشهري','More':'أكثر','My foods':'أطعمتي','New exercise':'تمرين جديد','New plan':'خطة جديدة','New recipe':'وصفة جديدة','Notifications':'الإشعارات','Plate calculator':'حاسبة الأوزان','Product':'منتج','Progress photo':'صورة تقدّم','Recent':'الأخيرة','Recipe':'وصفة','Records':'الأرقام القياسية','Recovery':'الاستشفاء','Remove a glass':'احذف كوباً','Rename':'تغيير الاسم','Routine':'برنامج','Save as PDF':'حفظ PDF','Save to favourites':'أضف إلى المفضلة','Search foods':'ابحث عن طعام','Send':'إرسال','Stamps':'الأختام','Take photo':'التقط صورة','Type barcode':'اكتب رقم الباركود','Water goal':'هدف الماء','Widgets':'الودجت','Workout':'تمرين','Workout summary':'ملخص التمرين','Your day':'يومك'};
$$('[role=dialog]:not([aria-label])').forEach(e=>{const t=e.querySelector('h2,h3');if(t){t.id||=e.id+'H';e.setAttribute('aria-labelledby',t.id)}});
function applyLang(){
  const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i]').forEach(e=>{const v=T(e.dataset.i);if(typeof v==='string')e.textContent=v});
  $$('[data-ip]').forEach(e=>e.placeholder=T(e.dataset.ip));
  $('#langV').textContent=lang==='ar'?'العربية':'English';
  $$('[aria-label]').forEach(e=>{const k=e.dataset.al??(ARIA[e.getAttribute('aria-label')]?e.dataset.al=e.getAttribute('aria-label'):'');if(k)e.setAttribute('aria-label',lang==='ar'?ARIA[k]:k)});
  $$('#wgPre button').forEach(b=>b.textContent=T('wgL')(b.dataset.wgs));$$('#plBar button').forEach(b=>b.textContent=b.dataset.bar==='20'?T('barL')(20):wu(b.dataset.bar,'kg'));
  render();
}

/* ---------- storage: the phone's own database first, Supabase behind it ---------- */
const COLS=['meals','favs','products','weights','days','body','photos','workouts','routines','exercises','recipes','plans','stamps','preps','receipts','letters'];
const D={};COLS.forEach(c=>D[c]=new Map());
let goals={kcal:2000,p:120,c:220,f:65,water:8},profile=null;
let mode=null,sb=null,uid=null;
let day=new Date();day.setHours(12,0,0,0);
const nowISO=()=>new Date().toISOString();
// IndexedDB holds one record per row, so saving a meal writes that meal and nothing else, and there is no 5 MB limit to hit.
// "rows" is what is on screen, "out" is what the server still has to hear about.
const DB={p:null,
  open(){return this.p??=new Promise((ok,no)=>{const r=indexedDB.open('luqma',1),t=setTimeout(()=>no(new Error('slow')),5000);
    r.onupgradeneeded=()=>{for(const n of ['rows','out'])r.result.createObjectStore(n,{keyPath:['u','c','i']})};
    r.onsuccess=()=>{clearTimeout(t);const d=r.result;d.onversionchange=()=>{d.close();this.p=null};d.onclose=()=>{this.p=null};ok(d)};
    r.onerror=()=>{clearTimeout(t);no(r.error)}}).catch(e=>{this.p=null;throw e})},
  // iOS can drop the connection while the app is in the background: open it again and try once more
  async run(st,rw,fn,again){const d=await this.open();try{return await new Promise((ok,no)=>{const t=d.transaction(st,rw?'readwrite':'readonly'),r=fn(t);t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error||new Error('idb'))})}catch(e){if(again)throw e;this.p=null;return this.run(st,rw,fn,true)}},
  all(st,u){return this.run([st],false,t=>t.objectStore(st).getAll(IDBKeyRange.bound([u],[u,[]])))},
  write(L){return this.run(['rows','out'],true,t=>{for(const [st,op,v] of L)t.objectStore(st)[op](v)})},
  wipe(u){return this.run(['rows','out'],true,t=>{for(const st of ['rows','out'])t.objectStore(st).delete(IDBKeyRange.bound([u],[u,[]]))})}};
const LS='luqma.cache.',OUTBOX='luqma.outbox.';                 // where both used to live; the outbox still goes there if the database fails
const OUT=new Map(),SEEN=new Map(),K=(c,i)=>c+'|'+i;             // changes still to send · the server's time stamp of every row held here
const clone=o=>JSON.parse(JSON.stringify(o));
const rowRec=(c,i,d)=>({u:uid,c,i,d,s:SEEN.get(K(c,i))||0});
const setNow=()=>profile?{goals,profile}:{goals};
let setWas=null;                                                  // the settings as they were last saved or received
const local=(c,i)=>{if(c==='settings')return setNow();const v=D[c]?.get(i);if(!v)return null;const {id:_x,...r}=v;return r};
function keep(L){return DB.write(L).catch(e=>{console.warn('phone storage',e?.message||e);try{localStorage.setItem(OUTBOX+uid,JSON.stringify([...OUT.values()]))}catch{}})}
// Days and settings are shared with the Shortcut and other phones: only the fields that changed are sent, and they are laid
// over whatever the server has by then, so a glass of water never wipes the steps that arrived in between.
const flat=(c,o)=>{if(c!=='settings')return o||{};const r={};for(const a of ['goals','profile'])for(const k in o?.[a]||{})r[a+'.'+k]=o[a][k];return r};
function changes(c,a,b){const x=flat(c,a),y=flat(c,b),set={},gone=[];for(const k in y)if(y[k]!==undefined&&JSON.stringify(x[k])!==JSON.stringify(y[k]))set[k]=y[k];for(const k in x)if(x[k]!==undefined&&y[k]===undefined)gone.push(k);return Object.keys(set).length||gone.length?{set,gone}:null}
function lay(c,base,op){const r=clone(base||{}),at=k=>{if(c!=='settings')return [r,k];const j=k.indexOf('.');return [r[k.slice(0,j)]??={},k.slice(j+1)]};
  for(const k in op.set){const [o,f]=at(k);o[f]=op.set[k]}for(const k of op.gone||[]){const [o,f]=at(k);delete o[f]}return r}
function queueOp(c,i,op){const k=K(c,i),old=OUT.get(k);let o={u:uid,c,i,at:nowISO(),...op};
  if(op.t==='patch'&&old?.t==='patch'){const set={...old.set,...op.set},gone=new Set([...old.gone,...op.gone]);for(const f in op.set)gone.delete(f);for(const f of op.gone)delete set[f];o={...o,set,gone:[...gone]}}
  OUT.delete(k);OUT.set(k,o);return o}
// put and del answer at once: what is on the phone is already saved, the server hears about it in the background
async function put(col,id,val){if(col==='meals')slotFor=null;const {id:_x,...v}=val,old=local(col,id);D[col].set(id,{...v,id});touch(col);let op={t:'put',v};
  if(col==='days'){const p=changes(col,old||{},v);op=p&&{t:'patch',...p}}
  const L=[['rows','put',rowRec(col,id,v)]];if(op)L.push(['out','put',queueOp(col,id,op)]);keep(L);render();flush()}
async function del(col,id){D[col].delete(id);touch(col);keep([['rows','delete',[uid,col,id]],['out','put',queueOp(col,id,{t:'del'})]]);render();flush()}
async function saveSettings(){const v=clone(setNow()),p=changes('settings',setWas||{},v);setWas=v;if(p)keep([['rows','put',rowRec('settings','main',v)],['out','put',queueOp('settings','main',{t:'patch',...p})]]);render();flush()}
// ---- sending ----
let sbReady,flushing=null,retryT=0,tries=0;const sbOk=new Promise(r=>{sbReady=r});
const got=({data,error,status})=>{if(error)throw Object.assign(new Error(error.message||'db'),{code:error.code||'',status:status||0});return data};
const refused=e=>e.status>=400&&e.status<500&&![401,408,429].includes(e.status);   // the server said no to this row; anything else is the connection
function flush(){if(!uid||!OUT.size)return flushing||Promise.resolve();
  return flushing??=(async()=>{const me=uid,no=new Set();
    try{await sbOk;for(;;){if(uid!==me)return;const op=[...OUT.values()].find(o=>!no.has(o));if(!op)break;
        try{await sendOp(op)}catch(e){if(!refused(e))throw e;no.add(op);console.warn('not accepted',op.c,op.i,e.message)}}tries=0}
    catch(e){clearTimeout(retryT);if(navigator.onLine)retryT=setTimeout(flush,[2e3,6e3,2e4,6e4][Math.min(3,tries++)])}
    finally{flushing=null;pill()}})()}
async function sendOp(op){const k=K(op.c,op.i),T=()=>sb.from('items');let ts=op.at;
  if(op.t==='del'){got(await T().delete().match({col:op.c,id:op.i}));ts=0}
  else if(op.t==='put')ts=got(await T().upsert({user_id:op.u,col:op.c,id:op.i,data:op.v,updated_at:op.at},{onConflict:'user_id,col,id'}).select('updated_at'))?.[0]?.updated_at||ts;
  else ts=await sendPatch(op,T);
  if(uid!==op.u)return;ts?SEEN.set(k,Date.parse(ts)):SEEN.delete(k);
  const L=[],now=local(op.c,op.i);if(OUT.get(k)===op){OUT.delete(k);L.push(['out','delete',[op.u,op.c,op.i]])}   // unless something newer is waiting
  if(ts&&now)L.push(['rows','put',rowRec(op.c,op.i,now)]);if(L.length)await keep(L)}
async function sendPatch(op,T){const k=K(op.c,op.i),seen=()=>JSON.stringify(flat(op.c,local(op.c,op.i)));
  for(let n=0;n<5;n++){
    const cur=got(await T().select('data,updated_at').eq('col',op.c).eq('id',op.i).limit(1))?.[0],v=lay(op.c,cur?.data,op),at=nowISO();let r;
    try{r=got(cur?await T().update({data:v,updated_at:at}).eq('col',op.c).eq('id',op.i).eq('updated_at',cur.updated_at).select('updated_at')
      :await T().insert({user_id:op.u,col:op.c,id:op.i,data:v,updated_at:at}).select('updated_at'))}catch(e){if(e.code==='23505')continue;throw e}
    if(!r?.length)continue;                                       // someone else wrote in between: read it again
    if(uid===op.u){const was=seen();adopt(op.c,op.i,v);if(seen()!==was)render()}
    return r[0].updated_at}
  throw new Error('row is busy')}
// keys for the Shortcut and the widget: straight to the server, because a key that is not there yet does not work
const direct=async(t,c,i,v)=>{await sbOk;const T=sb.from('items');got(t==='del'?await T.delete().match({col:c,id:i}):await T.upsert({user_id:uid,col:c,id:i,data:v,updated_at:nowISO()},{onConflict:'user_id,col,id'}))};
// ---- receiving ----
// a row from the server goes on the page, with whatever is still waiting to be sent on top of it
function adopt(c,i,v){const op=OUT.get(K(c,i));if(op){if(op.t==='del')return;v=op.t==='put'?op.v:lay(c,v,op)}
  if(c==='settings'){if(v.goals)goals={...goals,...v.goals};profile=v.profile||null;setWas=clone(setNow())}
  else if(D[c]){D[c].set(i,{...v,id:i});touch(c)}}
let pulling=null,lastPull=0;
function pull(force){if(!uid)return Promise.resolve();return pulling??=(force||Date.now()-lastPull>15e3?doPull():Promise.resolve()).finally(()=>{pulling=null})}
async function doPull(){const me=uid,T=()=>sb.from('items'),here=()=>{if(uid!==me)throw new Error('signed out')},ask=async q=>{const d=got(await q);here();return d||[]};
  await sbOk;if((await sb.auth.getSession()).data?.session?.user?.id!==me)throw new Error('signed out');
  await flush();here();
  // first only the names and times of the rows, a few KB; then the ones that are new or different
  const have=new Map();for(let a=0;;a+=1000){const L=await ask(T().select('col,id,updated_at').in('col',[...COLS,'settings']).order('col').order('id').range(a,a+999));for(const r of L)have.set(K(r.col,r.id),r);if(L.length<1000)break}
  const want={},was=new Map();for(const [k,r] of have){const op=OUT.get(k);if(op&&op.t!=='patch'||SEEN.get(k)===Date.parse(r.updated_at)&&(r.col==='settings'||D[r.col].has(r.id)))continue;(want[r.col]??=[]).push(r.id);was.set(k,SEEN.get(k))}
  const jobs=[];for(const c of ['settings',...COLS]){const ids=(want[c]||[]).sort().reverse(),n=c==='photos'?6:c==='meals'?40:100;for(let i=0;i<ids.length;i+=n)jobs.push([c,ids.slice(i,i+n)])}
  const rows=[],work=async()=>{for(let j;j=jobs.shift();)rows.push(...await ask(T().select('col,id,data,updated_at').eq('col',j[0]).in('id',j[1])))};
  await Promise.all([1,2,3,4].map(work));
  // rows the server no longer lists were deleted somewhere else; ask once more before believing it
  const lost={};for(const c of COLS)for(const i of D[c].keys())if(!have.has(K(c,i))&&!OUT.has(K(c,i)))(lost[c]??=[]).push(i);
  const gone=[];for(const c in lost)for(let i=0;i<lost[c].length;i+=100){const ids=lost[c].slice(i,i+100),still=new Set((await ask(T().select('id').eq('col',c).in('id',ids))).map(r=>r.id));for(const x of ids)if(!still.has(x))gone.push([c,x])}
  const L=[];for(const r of rows){const k=K(r.col,r.id),op=OUT.get(k);if(op&&op.t!=='patch'||SEEN.get(k)!==was.get(k))continue;SEEN.set(k,Date.parse(r.updated_at));adopt(r.col,r.id,r.data||{});L.push(['rows','put',rowRec(r.col,r.id,local(r.col,r.id))])}
  for(const [c,i] of gone)if(!OUT.has(K(c,i))){D[c].delete(i);touch(c);SEEN.delete(K(c,i));L.push(['rows','delete',[uid,c,i]])}
  if(!have.has('settings|main')&&!OUT.has('settings|main'))setWas=null;
  if(L.length)await keep(L);
  lastPull=Date.now();const first=mode!=='db';mode='db';if(first)for(const p of [LS,OUTBOX])try{localStorage.removeItem(p+uid)}catch{}
  if(L.length||first)render();else pill()}
// what this phone already knows, in one go. The first time after the update it comes from the old place (localStorage)
async function loadLocal(){const me=uid;let rows=[],out=[],moved=false;
  try{[rows,out]=await Promise.all([DB.all('rows',me),DB.all('out',me)])}catch(e){console.warn('phone storage',e?.message||e)}
  if(uid!==me)return false;
  try{for(const o of JSON.parse(localStorage.getItem(OUTBOX+me)||'[]')){const c=o.c||o.col,i=o.i||o.id;if(!c||!i||out.some(x=>x.c===c&&x.i===i))continue;moved=true;
      out.push(o.c?o:{u:me,c,i,at:o.at||nowISO(),...(o.t==='del'?{t:'del'}:c==='days'||c==='settings'?{t:'patch',set:flat(c,o.v),gone:[]}:{t:'put',v:o.v})})}
    if(!rows.length){const o=JSON.parse(localStorage.getItem(LS+me)||'null');if(o){moved=true;rows=[{c:'settings',i:'main',d:{goals:o.goals,profile:o.profile||null}}];for(const c of COLS)for(const {id,...d} of o.cols?.[c]||[])rows.push({c,i:id,d});rows.forEach(r=>{r.u=me;r.s=0})}}}catch{}
  COLS.forEach(c=>D[c]=new Map());OUT.clear();SEEN.clear();dayIx=nameIx=setWas=null;
  for(const r of rows){if(r.s)SEEN.set(K(r.c,r.i),r.s);if(r.c==='settings'){if(r.d.goals)goals={...goals,...r.d.goals};profile=r.d.profile||null;setWas=clone(setNow())}else D[r.c]?.set(r.i,{...r.d,id:r.i})}
  for(const o of out.sort((a,b)=>a.at<b.at?-1:1)){const had=local(o.c,o.i);OUT.set(K(o.c,o.i),o);if(o.t==='del')D[o.c]?.delete(o.i);else if(o.t==='put'||had||o.c==='days')adopt(o.c,o.i,o.c==='settings'?setNow():had||{})}
  if(moved)await keep([...rows.map(r=>['rows','put',r]),...out.map(o=>['out','put',o])]);
  return rows.length>0}
const pill=()=>{const n=OUT.size;$('#syncPill').textContent=n&&mode?T('netWait')(n):mode==='db'?T('synced'):mode==='local'?T('offline'):'…'};
const mealsArr=()=>[...D.meals.values()];
// the meals of a day are looked up dozens of times per page (streak, month, score), so they are sorted into days once
let dayIx=null,nameIx=null;const touch=c=>{if(c==='meals')dayIx=nameIx=null};
const dayMeals=k=>{if(!dayIx){dayIx=new Map();for(const m of D.meals.values()){const L=dayIx.get(m.date);L?L.push(m):dayIx.set(m.date,[m])}}return dayIx.get(k)?.slice()||[]};
const total=l=>l.reduce((a,m)=>({kcal:a.kcal+num(m.kcal),p:a.p+num(m.p),c:a.c+num(m.c),f:a.f+num(m.f)}),{kcal:0,p:0,c:0,f:0});
const todayNoon=()=>{const t=new Date();t.setHours(12,0,0,0);return t};
const newId=()=>'m'+Date.now()+Math.random().toString(36).slice(2,6);
// the meal chosen on an empty page counts for the next thing that is logged
let slotFor=null;
try{if(!localStorage.getItem('luqma.estv')){for(const k of Object.keys(localStorage))if(/^luqma\.est\./.test(k))localStorage.removeItem(k);localStorage.setItem('luqma.estv','2')}}catch{}
function defMeal(){if(slotFor)return slotFor;const n=new Date(),h=n.getHours();if(goals.fast?.ramadan){const pt=prayerToday(),m=h*60+n.getMinutes();if(pt){if(m<pt.fajr+60)return 'Suhoor';if(m>=pt.maghrib-10)return 'Iftar';return 'Snack'}return h<5?'Suhoor':h>=18?'Iftar':'Snack'}return h<11?'Breakfast':h<16?'Lunch':h<21?'Dinner':'Snack'}
function stampFor(){const now=new Date();return dkey(day)===dkey(now)?now.getTime():new Date(day).setHours(now.getHours(),now.getMinutes())}
const tint=s=>TINTS[[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)%TINTS.length];

/* ---------- toast ---------- */
let tT=null,tU=null;
function toast(t,undo,label,ms){$('#toastT').textContent=t;tU=undo||null;$('#toastB').hidden=!undo;$('#toastB').textContent=label||T('undo');$('#toast').hidden=false;clearTimeout(tT);tT=setTimeout(()=>$('#toast').hidden=true,ms||4500)}
$('#toastB').onclick=()=>{$('#toast').hidden=true;tU?.()};

/* ---------- render ---------- */
const ring=(r,w,pct,col,bg)=>{const C=2*Math.PI*r;return `<svg viewBox="0 0 ${2*r+w} ${2*r+w}"><circle cx="${r+w/2}" cy="${r+w/2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${w}"/><circle cx="${r+w/2}" cy="${r+w/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${Math.min(1,pct)*C} ${C}" ${pct>0?'':'opacity="0"'}/></svg>`};
function streak(){dayMeals('');const has=dayIx;let d=todayNoon(),n=0;if(!has.has(dkey(d)))d.setDate(d.getDate()-1);while(has.has(dkey(d))){n++;d.setDate(d.getDate()-1)}return n}
let view='home';
function render(){
  try{appDeco()}catch{}
  const k=dkey(day),list=dayMeals(k),t=total(list),dd=D.days.get(k)||{},burned=num(dd.activeKcal)+(goals.gymBurn!==false?num(dd.gymKcal):0),addB=goals.eatBurn===true,g=(num(goals.kcal)||1)+(addB?burned:0);
  {const sk=streak();$('#streakN').textContent=sk;$('#streakPill').style.visibility=sk?'':'hidden'}
  pill();
  // strip
  const ws=new Date(day);ws.setDate(ws.getDate()-((ws.getDay()+6)%7));
  let s=`<button class="arr" data-wk="-1" aria-label="${esc(T('prevW'))}"><svg class="i"><use href="#i-back"/></svg></button>`;
  for(let i=0;i<7;i++){const d=new Date(ws);d.setDate(d.getDate()+i);const dk=dkey(d),kc=total(dayMeals(dk)).kcal,fut=d>todayNoon();
    s+=`<button data-day="${dk}" class="${dk===k?'sel':''} ${fut?'fut':''}" ${fut?'disabled':''}><span>${esc(wdN(d))}</span><span class="dr">${ring(14,3,kc/g,kc>g?'var(--over)':'var(--acc)','var(--line)')}${d.getDate()}</span></button>`}
  s+=`<button class="arr" data-wk="1" aria-label="${esc(T('nextW'))}" ${ws.getTime()+7*864e5>todayNoon()?'disabled style="opacity:.2"':''}><svg class="i"><use href="#i-next"/></svg></button>`;
  $('#strip').innerHTML=s;
  // greeting
  const hr=new Date().getHours();const gn=profile?.name||uEmail?userName():'';$('#greet').innerHTML=`<i>${esc(T(hr>=5&&hr<12?'greetM':hr>=12&&hr<17?'greetA':'greetE')+(gn?lang==='ar'?'،':',':''))} </i>${gn?`<i dir="auto"${profile?.name?'':' class="ask"'}>${esc(gn)}</i>`:''}`;fitGreet();
  $('#greetD').textContent=(k===dkey(new Date())?T('todayW')+' · ':'')+day.toLocaleDateString(loc(),{weekday:k===dkey(new Date())?undefined:'long',day:'numeric',month:lang==='ar'?'long':'short'});
  // hero
  drawPeak(k,list,t,g,burned,addB);renderActivity(k,dd);
  drawWater(k);
  // feed
  renderFeed(list);renderFastCard();renderUsual(k,list);renderCaf(list);renderSleepTip(k,dd);renderRecovery(k);if(typeof checkAch==='function')setTimeout(checkAch,0);if(typeof drawPending==='function'&&uid)drawPending();
  if(view==='prog')renderProg();if(view==='gym')renderGym();if($('#savedScr').classList.contains('on'))renderSaved();if(view==='prof')renderProf();
}
let seenM=null;
function renderFeed(list){
  const first=seenM===null;if(first)seenM=new Set();
  if(!list.length){const ml=goals.fast?.ramadan?['Suhoor','Iftar','Snack']:['Breakfast','Lunch','Dinner'];$('#mealsMeta').textContent=T('nothingYet');$('#feed').innerHTML=`<div class="emp3"><div class="eh">${pose('sit')}<div><b>${esc(T('freshPage'))}</b><p>${esc(T('emptyS'))}</p></div></div>${ml.map(m=>`<button class="gl" data-slot="${m}"><b>${esc(T('meals')[m])}</b><span>${esc(T('addL'))}<svg class="i"><use href="#i-plus"/></svg></span></button>`).join('')}</div>`;$('#tip').innerHTML='';return}
  let h='',i=0;const G=sittings(list);
  for(const g of G){h+=`<div class="mg"><div class="mg-h"><b>${esc(T('meals')[g.s])}</b>${g.at?`<span class="num">${esc(new Date(g.at).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'}))}</span>`:''}${g.L.length>1?`<span class="ks num">${fmt(total(g.L).kcal)} ${esc(T('kcal'))}</span>`:''}</div>`;
    for(const m of g.L){const isNew=!seenM.has(m.id);seenM.add(m.id);h+=`<div class="sw${isNew?' new':''}" data-sw="${esc(m.id)}" style="${isNew&&first?`animation-delay:${i++*45}ms`:''}"><div class="act"><span class="ed"><svg class="i"><use href="#i-pen"/></svg>${esc(T('swipeEdit'))}</span><span class="dl">${esc(T('swipeDel'))}<svg class="i"><use href="#i-trash"/></svg></span></div>${feedItem(m)}</div>`}
    h+='</div>'}
  $('#mealsMeta').textContent=T('mealsMeta')(G.length,fmt(total(list).kcal));
  $('#feed').innerHTML=h;
  let tipSeen=false;try{tipSeen=localStorage.getItem('luqma.tip1')==='1'}catch{}
  $('#tip').innerHTML=tipSeen?'':`<div class="tipb"><span>${esc(T('swipeTip'))}</span><button data-tipok>${esc(T('gotIt'))}</button></div>`;
}
const feedItem=m=>`<button class="fi" data-open="${esc(m.id)}">${mealCard(m)}</button>`;
// Breakfast, lunch and dinner each stay together; snacks split when they are over an hour apart.
// The mountain trail has one dot for each of these, in the same order.
function sittings(list){const at=m=>+m.at||0,G=[];
  for(const m of [...list].sort((a,b)=>at(a)-at(b))){const s=MEALS.includes(m.meal)?m.meal:'Snack',z=G.at(-1),g=s==='Snack'?(z?.s===s&&at(m)-z.end<36e5?z:null):G.find(x=>x.s===s);
    if(g){g.L.push(m);g.end=at(m)}else G.push({s,at:at(m),end:at(m),L:[m]})}
  // logged late and out of order: the clock says little, so go by breakfast, lunch, dinner
  const o=G.filter(g=>g.s!=='Snack').map(g=>MEALS.indexOf(g.s));if(o.some((x,i)=>i&&x<o[i-1]))G.sort((a,b)=>MEALS.indexOf(a.s)-MEALS.indexOf(b.s));
  return G}
// greeting and name take one line each between the menu button and Rumanah: the letters get smaller before anything is cut
let fitK='';
function fitGreet(){const b=$('#greet'),w=b.clientWidth,k=b.textContent+w+lang+(document.fonts?.status||'')+document.body.classList.contains('ram');if(!w||k===fitK)return;fitK=k;let z=25;const over=()=>[...b.children].some(i=>i.scrollWidth>i.clientWidth+1);b.classList.remove('tight');
  do b.style.setProperty('font-size',z+'px','important');while(over()&&--z>16);
  // a very narrow phone: without the crescent, and if need be the greeting may take two lines
  if(over())b.classList.add('tight')}
$('#greet').addEventListener('click',async()=>{if(profile?.name)return;const [n]=await ask({t:T('nameT'),s:T('nameS'),f:[{l:T('nameL'),v:userName()}]});if(!n)return;profile={...(profile||{}),name:n.slice(0,40)};saveSettings().catch(()=>{});render()});
addEventListener('resize',()=>fitGreet());document.fonts?.ready?.then(()=>setTimeout(fitGreet,60));
/* ---------- one meal card ---------- */
// A meal shows its own photo, or a small drawing picked from its name. The kind of dish wins over what is in it
// ("chicken salad" is a salad), and only the part before "with" or "and" counts when that is enough.
const FW=w=>new RegExp('(?:^|[^\\p{L}])و?(?:ال|لل|بال)?(?:'+w+')','iu'),
  DISH=[['f-shake',FW('whey|protein (?:shake|powder|drink)|(?:milk)?shake(?!r)|واي|ميلك ?شيك|شيك(?!و)|مخفوق (?:ال)?(?:بروتين|حليب|موز|فراولة)|حليب مخفوق')],['f-pizza',FW('pizza|بيتزا')],
   ['f-jar',FW('peanut butter|زبدة (?:ال)?(?:فول|لوز|كاجو)')],['f-nut',FW('peanuts?(?!\\p{L})|mixed nuts|trail mix|فول سوداني|مكسرات')],['f-fries',FW('french fries|fries|chips(?!\\p{L})|crisps|hash ?brown|popcorn|onion rings|بطاط[سا] مقلي|شيبس|فرايز|هاش ?براون|فشار|حلقات البصل')],
   ['f-soup',FW('soup|broth|harira|lentils?(?!\\p{L})|شوربة|حساء|حريرة|عدس(?!\\p{L})|مرق(?!\\p{L})')],
   ['f-bowl',FW('kabsa|mandi|biryani|machboos|rice|risotto|pasta|spaghetti|macaroni|noodle|kosh?ar|kushar|oat|granola|cereal|corn ?flakes|porridge|foul(?!\\p{L})|ful(?!\\p{L})|stew|curry|hummus|mahshi|كبسة|مندي|برياني|مجبوس|مكبوس|مضغوط|[أا]?رز(?!\\p{L})|مكرونة|معكرونة|باستا|سباغيتي|نودلز|كشري|شوفان|جرانولا|كورن ?فليكس|فول(?!\\p{L})|ملوخية|حمص|محشي|جريش|هريس|مرقوق|ثريد|فتة|طاجن|[إا]يدام')],
   ['f-cup',FW('coffee|cappuccino|latte|espresso|americano|mocha|macchiato|nescafe|tea(?!s)|karak|matcha|hot chocolate|teh tarik|frapp|hibiscus|قهوة|شاي|كرك|لاتيه|كاب[وت]|[إا]سبريسو|[إا]سبرسو|نسكافيه|موكا|ماتشا|سحلب|أمريكانو|فراب|هوت شوكليت|تيه تاريك|كركديه')],
   ['f-cake',FW('cake|cheesecake|cupcake|kunafa|knafeh|konafa|basbousa|baklava|brownie|chocolate|cookie|biscuit|ice cream|gelato|donut|doughnut|dessert|pudding|muffin|pancake|waffle|candy|sweets|halawa|luqaimat|crepe|tiramisu|cinnamon roll|cinnabon|kit ?kat|snickers|twix|jelly|om ali|maamoul|kleicha|sugar(?!\\p{L}| free)|bar(?!\\p{L})|كيك|تشيز ?كيك|كعك|كنافة|بسبوسة|بقلاوة|براونيز|شوكولا|شيكولا|بسكو|كوكيز|[آا]يس ?كريم|بوظة|دونات|حلوى|حلويات|حلا(?!\\p{L})|بان ?كيك|وافل|لقيمات|قطايف|معمول|حلاوة|كليجا|سينابون|مافن|تيراميسو|براوني|مهلبية|جيلي(?!\\p{L})|[أا]م علي|كيت ?كات|سنيكرز|تويكس|كريب|سكر(?!\\p{L})|بار(?!\\p{L})')],
   ['f-glass',FW('juice|smoothie|milk|laban|ayran|yogh?urt|cola|coke|pepsi|sprite|soda|lemonade|drink|vimto|jallab|sobia|tamarind|malt(?!\\p{L})|7 ?up|water(?!m)|عصير|سموذي|حليب|لبن(?!\\p{L})|عيران|زبادي|روب(?!\\p{L})|كولا|بيبسي|سفن|مشروب|ليموناضة|فيمتو|جلاب|سوبيا|شراب|تمر هندي|ماء')],
   ['f-bun',FW('sandwich|burger|cheeseburger|hamburger|shawarma|wrap(?!\\p{L})|falafel|taamiya|hot ?dog|taco|burrito|samosa|sambosa|ساند|سندو|برجر|برغر|همبرجر|شاورما|فلافل|طعمية|فطيرة|فطائر|مناقيش|منقوشة|تاكو|سمبوس|مطبق|هوت ?دو[غج]|بوريتو|حواوشي|راب(?!\\p{L})|سبرينج رول|spring roll|puff(?!\\p{L})|كاري باف')],
   ['f-bread',FW('toast|bread|bagel|croissant|pita|tortilla|baguette|naan|rusk|chapati|roti(?!\\p{L})|paratha|samoli|tamees|shrak|خبز|توست|تميس|رغيف|صامولي|كرواسون|تورتيلا|باجيت|نان(?!\\p{L})|بقسماط|شابورة|شباتي|روتي|براتا|عيش|بيغل|فطير(?!\\p{L})')],
   ['f-leaf',FW('salad|vegetable|veggie|tabbouleh|tabouli|fattoush|coleslaw|(?:vine|grape) leaves|ورق عنب|كول ?سلو|سلطة|سلطات|خضار|خضروات|تبولة|فتوش')]],
  STUFF=[['f-jar',FW('زيت (?:ال)?زيتون')],['f-fish',FW('fish|salmon|tuna|shrimp|prawn|sardine|seafood|sushi|سمك|سالمون|سلمون|تونة|جمبري|روبيان|قريدس|سردين|هامور|سوشي')],['f-egg',FW('egg(?!p)|omelet|shakshuka|بيض(?!اء)|[أا]ومليت|شكشوكة')],['f-date',FW('dates?(?!\\p{L})|تمر|رطب|عجوة')],['f-cheese',FW('cheese|halloumi|feta|mozzarella|cheddar|labneh|parmesan|جبن|حلوم|فيتا|موزاريلا|شيدر|لبنة|بارميزان|قريش')],
   ['f-jar',FW('honey|jam(?!\\p{L})|tahin|nutella|spread|mayo|ketchup|sauce|oil(?!\\p{L})|butter(?!\\p{L})|ghee|عسل|مربى|زبدة|طحين[ةي]|نوتيلا|مايونيز|كاتشب|كتشب|صلصة|صوص|زيت(?!و)|دبس|سمن(?!\\p{L})|سمنة|قشطة')],['f-nut',FW('almond|cashew|pistachio|walnut|hazelnut|nuts?(?!\\p{L})|(?:chia|sunflower|pumpkin|flax) seed|لوز|كاجو|فستق|جوز(?! ?(?:ال)?هند)|عين الجمل|بندق|بزر|بذور')],
   ['f-meat',FW('chicken|meat|beef|steak|kebab|kabab|kofta|lamb|turkey|wings|nugget|mortadella|ham(?!\\p{L})|rendang|satay|tikka|shish|liver|sausage|دجاج|فراخ|فروج|لحم|ستيك|كباب|كفتة|مشاوي|مشوي|شيش|[أا]جنحة|كبدة|نقانق|سجق|تكا|بروستد|ناجتس|مرتديلا|ديك رومي|صدور|حاشي|ضأن|غنم')],
   ['f-fruit',FW('fruit|banana|apple|orange|\\p{L}*berr|grape|mango|melon|watermelon|pineapple|peach|pear|kiwi|avocado|pomegranate|papaya|mandarin|plum|figs?(?!\\p{L})|raisin|apricot|guava|cherr|rambutan|durian|فاكهة|فواكه|موز(?!ا)|تفاح|برتقال|عنب|مانج|بطيخ|شمام|توت|فراولة|[أا]ناناس|خوخ|كمثرى|كيوي|[أا]فوكادو|رمان|جوافة|كرز|بابايا|يوسفي|برقوق|تين(?!\\p{L})|زبيب|مشمش|رامبوتان|دوريان')],['f-leaf',FW('cucumber|lettuce|broccoli|spinach|tomato|carrot|mushroom|peas(?!\\p{L})|corn(?!\\p{L})|pickle|olives?(?!\\p{L}| oil)|cabbage|eggplant|zucchini|طماطم|بندورة|جزر(?!\\p{L})|فطر|بازلاء|ذرة|مخلل|زيتون|ملفوف|كرنب|خيار|خس(?!\\p{L})|بروكلي|سبانخ|كوسا|باذنجان')]];
const fiC=new Map();function foodIcon(name){let k=fiC.get(name);if(!k){if(fiC.size>900)fiC.clear();fiC.set(name,k=foodIcon1(name))}return k}
function foodIcon1(name){const n=String(name||'').replace(/[\u064b-\u0652\u0640]/g,'').replace(/بالماء|in water/gi,' '),first=n.split(/\s(?:with|and|مع)\s|[+&,،]|\sو/i)[0];
  for(const t of [first,n])for(const set of [DISH,STUFF]){let b=null,at=1e9;for(const [k,x] of set){const m=x.exec(t);if(m&&m.index<at){b=k;at=m.index}}if(b)return b}return 'f-bowl'}
const mealPic=m=>isImg(m.photo)?`<img class="th" src="${esc(m.photo)}" alt="" loading="lazy" decoding="async">`:`<span class="th ft"><svg class="i"><use href="#${foodIcon(m.name)}"/></svg></span>`;
const macs=m=>`<span class="mm num">${(lang==='ar'?[[m.p,' غ بروتين'],[m.c,' غ كارب'],[m.f,' غ دهون']]:[[m.p,'g protein'],[m.c,'g carbs'],[m.f,'g fat']]).map(([v,w])=>`<span><b>${num(v)}</b>${w}</span>`).join('')}</span>`;
function mealCard(m,sub,mac=true){return `${mealPic(m)}<span class="bd"><span class="tp"><span class="nm nmx" dir="auto">${esc(m.name||(lang==='ar'?'وجبة':'Meal'))}${m.queued?`<span class="q">AI</span>`:''}</span><span class="k2 num">${fmt(num(m.kcal))}</span></span>${sub?`<small class="sb">${esc(sub)}</small>`:''}${mac?macs(m):''}</span>`}

/* progress */
let wRange=30;
function renderProg(){
  const ws=[...D.weights.values()].filter(w=>+w.kg>0).sort((a,b)=>a.date<b.date?-1:1);
  const cur=ws.at(-1)?.kg,st=profile?.weight||ws[0]?.kg,gw=+goals.goalW||profile?.goalW||0;
  const kg=v=>v?`${esc(v)}<small> ${un('kg')}</small>`:'–';$('#pCur').innerHTML=kg(cur);$('#pStart').innerHTML=kg(st);$('#pGoal').innerHTML=kg(gw);
  if(cur&&st&&gw&&st!==gw){const pr=Math.max(0,Math.min(1,(st-cur)/(st-gw)));$('#pBar').style.width=pr*100+'%';$('#pTxt').textContent=Math.abs(cur-gw)<.05||pr>=1?T('reached'):T('toGo')(Math.abs(cur-gw).toFixed(1))}
  else{$('#pBar').style.width='0';$('#pTxt').textContent=ws.length?'':T('wNone')}
  drawChart(ws);
  const h=+profile?.height;
  if(h&&cur){const b=cur/((h/100)**2);$('#bmiV').textContent=b.toFixed(1);const pos=Math.max(0,Math.min(100,(b-15)/(40-15)*100));const pin=$('#bmiPin');pin.hidden=false;pin.style.left=(lang==='ar'?100-pos:pos)+'%'}
  else{$('#bmiV').textContent='–';$('#bmiPin').hidden=true}
  const g=num(goals.kcal)||1,days=[];for(let i=6;i>=0;i--){const d=todayNoon();d.setDate(d.getDate()-i);days.push(d)}
  const vals=days.map(d=>total(dayMeals(dkey(d))).kcal),max=Math.max(g*1.3,...vals,1);
  $('#wbars').innerHTML=days.map((d,i)=>`<div><i class="${vals[i]>g?'ov':''}" style="height:${Math.max(3,vals[i]/max*120)}px"></i><span>${esc(wdN(d))}</span></div>`).join('')+`<s style="bottom:${g/max*120+24}px"></s>`;
  renderEta(ws,cur,gw);
  const lg=vals.filter(v=>v>0);$('#wkAvg').textContent=lg.length?T('avg')(fmt(lg.reduce((a,b)=>a+b,0)/lg.length)):'';
  const n=streak();$('#pStreak').textContent=n;
  const has=new Set(mealsArr().map(m=>m.date));
  renderCI();renderScore();renderBody();
  $('#dots').innerHTML=days.map(d=>`<i class="${has.has(dkey(d))?'on':''}">${esc(wdN(d))}</i>`).join('');
}
const chartEl=$('#wChart');
// steps of 1, 2, 2.5 or 5 that enclose all values
function niceTicks(lo,hi,n=4){const r=Math.max(hi-lo,1),s0=r/(n-1),p=10**Math.floor(Math.log10(s0)),s=[1,2,2.5,5,10].map(x=>x*p).find(x=>x>=s0*.999),L=[];for(let v=Math.floor(lo/s+1e-6)*s;L.length<2||v<hi+s*.999;v+=s)L.push(+v.toFixed(4));return L}
let drawChart;
const cro=new ResizeObserver(()=>{if(view==='prog')drawChart()});cro.observe(chartEl);

/* saved */
let sTab='fav';
function renderSaved(){
  let items=[];
  if(sTab==='fav')items=[...D.favs.values()].map(f=>({...f,_k:'fav'}));
  else if(sTab==='rcp')items=[...D.recipes.values()].map(r=>({id:r.id,name:r.name,brand:T('perServing'),kcal:r.per?.kcal,p:r.per?.p,c:r.per?.c,f:r.per?.f,_k:'rcp'}));
  else if(sTab==='prod')items=[...D.products.values()].map(p=>({id:p.id,name:p.name,brand:p.brand,kcal:p.per100?.kcal,_k:'prod'}));
  else{const seen=new Set();for(const m of mealsArr().sort((a,b)=>(b.at||0)-(a.at||0))){const key=(m.name||'').toLowerCase();if(seen.has(key))continue;seen.add(key);items.push({...m,_k:'rec'});if(items.length>=20)break}}
  $('#sList').innerHTML=items.length?items.map(it=>`<button class="fi" data-saved="${esc(it._k)}:${esc(it.id)}">${mealCard(it,[it.brand,it._k==='prod'?T('kcal')+' '+T('per100'):''].filter(Boolean).join(' · '),it._k!=='prod')}</button>`).join(''):`<div class="empty"><span class="mut">${esc(T('noSaved'))}</span></div>`;
}
function userName(){return (profile?.name||'').trim()||((uEmail||'').split('@')[0].replace(/[._\d]+/g,' ').trim().replace(/^\w/,c=>c.toUpperCase()))||T('you')}
function renderProf(){
  drawAppearance();
  const nm=userName();if(document.activeElement!==$('#pName'))$('#pName').textContent=nm;$('#pAv').textContent=(nm.trim()[0]||'L').toUpperCase();
  $('#pEmail').textContent=uEmail||'';
  const first=[...mealsArr().map(m=>m.date)].sort()[0];const since=uCreated?new Date(uCreated):first?new Date(first):null;
  $('#pSince').textContent=since?T('memberSince')(since.toLocaleDateString(loc(),{month:'long',year:'numeric'})):'';
  const ws=[...D.weights.values()].filter(w=>+w.kg>0).sort((a,b)=>a.date<b.date?-1:1);const cur=+(ws.at(-1)?.kg||profile?.weight||0),st=+(profile?.weight||ws[0]?.kg||0),gw=+(goals.goalW||profile?.goalW||0),h=+profile?.height;
  $('#psW').textContent=cur?cur.toFixed(1):'–';$('#psG').textContent=gw?(+gw).toFixed(1):'–';$('#psB').textContent=h&&cur?(cur/((h/100)**2)).toFixed(1):'–';
  const d=st&&cur?st-cur:0;$('#psL').textContent=d?Math.abs(d).toFixed(1):'–';$('#psLl').textContent=d<0?T('gainedL'):T('lostL');
  $('#pStk').textContent=streak();$('#pDays').textContent=new Set(mealsArr().map(m=>m.date)).size;
  const k=num(goals.kcal)||2000,P=num(goals.p),Cb=num(goals.c),F=num(goals.f),tot=P*4+Cb*4+F*9||1;
  const segs=[[P*4/tot,'--pro'],[Cb*4/tot,'--carb'],[F*9/tot,'--fat']];let off=0;const R0=46,CC=2*Math.PI*R0;
  $('#p2ring').innerHTML=`<svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="${R0}" fill="none" stroke="var(--card2)" stroke-width="12"/>${segs.map(([f,c])=>{const L=Math.max(0,f*CC-3);const el=`<circle cx="55" cy="55" r="${R0}" fill="none" stroke="var(${c})" stroke-width="12" stroke-dasharray="${L} ${CC}" stroke-dashoffset="${-off}"/>`;off+=f*CC;return el}).join('')}</svg><div><b class="num">${fmt(k)}</b><span>${esc(T('kcal'))}</span></div>`;
  $('#p2m').innerHTML=[['protein',P,'--pro',P*4],['carbs',Cb,'--carb',Cb*4],['fat',F,'--fat',F*9]].map(([n,g,c,kc])=>`<div class="mr2"><i style="background:var(${c})"></i><span>${esc(String(T(n)).replace(/\s*\(.*\)/,''))}</span><span class="num"><b>${wu(fmt(g),'g')}</b><small>${Math.round(kc/tot*100)}%</small></span></div>`).join('');
  $('#notifV').textContent=notifOn()?T('onL'):T('offL');
  $('#apprV').textContent=T(ui.theme==='auto'?'thAuto':ui.theme==='dark'?'thDark':'thLight')+' · '+T('acc_'+(ui.acc||'pom'));
  if(typeof fastLabel==='function')$('#fastV').textContent=fastLabel();
}

/* ---------- navigation ---------- */
const VIEWS=['home','prog','gym','prof'];
function go(v){const ch=view!==v,from=view;view=v;
  if(ch&&!RM()&&from&&!document.hidden){$$('.vclone').forEach(e=>e.remove());const app=$('.app'),old=$('#v-'+from),r=old.getBoundingClientRect(),ar=app.getBoundingClientRect(),cs=getComputedStyle(app),cl=old.cloneNode(true);cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    const back=VIEWS.indexOf(v)<VIEWS.indexOf(from),wr=document.createElement('div');wr.className='vclone '+(back?'back':'');
    Object.assign(wr.style,{position:'fixed',left:ar.left+'px',top:r.top+'px',width:ar.width+'px',paddingLeft:cs.paddingLeft,paddingRight:cs.paddingRight,zIndex:1,pointerEvents:'none'});wr.append(cl);document.body.append(wr);setTimeout(()=>wr.remove(),640);
    const nw=$('#v-'+v);nw.classList.remove('vin','back');void nw.offsetWidth;nw.classList.add('vin');if(back)nw.classList.add('back');setTimeout(()=>nw.classList.remove('vin','back'),640)}
  VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==v});$$('.tabbar [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));moveTul(ch);scrollTo(0,0);render()}
function moveTul(anim){const b=$(`.tabbar [data-v="${view}"]`),u=$('#tul');if(!b||!u)return;const x=b.offsetLeft+b.offsetWidth/2-22;u.style.transform=`translateX(${x}px)`;if(anim&&!RM()){u.classList.remove('draw');void u.getBoundingClientRect();u.classList.add('draw')}}
addEventListener('resize',()=>moveTul(false));
addEventListener('luqma:ready',()=>setTimeout(()=>moveTul(false),60));setTimeout(()=>moveTul(false),400);document.fonts?.ready?.then(()=>moveTul(false));
$$('.tabbar [data-v]').forEach(b=>b.onclick=()=>{if(b.dataset.v===view&&!openSheet&&!$('.scr.on')){if(window.scrollY>2)window.scrollTo({top:0,behavior:RM()?'auto':'smooth'});return}go(b.dataset.v)});
$('#strip').addEventListener('click',e=>{
  const w=e.target.closest('[data-wk]');if(w){day.setDate(day.getDate()+7*+w.dataset.wk);if(day>todayNoon())day=todayNoon();render();return}
  const b=e.target.closest('[data-day]');if(b){const [y,m,d]=b.dataset.day.split('-').map(Number);day=new Date(y,m-1,d,12);render()}
});
function waterMl(dd){return dd?.waterMl!=null?num(dd.waterMl):num(dd?.water)*250}
function waterGoal(){return num(goals.waterMl)||(num(goals.water)||8)*250}
const fL=ml=>(ml/1000).toLocaleString(loc(),{maximumFractionDigits:2});
function drawWater(k){const ml=waterMl(D.days.get(k)),g=waterGoal(),f=Math.min(1,ml/g);
  {const e=$('#wTxt'),ar=lang==='ar';e.dir=ar?'rtl':'ltr';e.textContent=ar?`${fL(ml)} من ${fL(g)} لتر`:`${fL(ml)} / ${fL(g)} L`}$('#wMl').textContent=fmt(ml);
  $('#wSub').textContent=ml>=g?(ml>g?T('wOver')(fmt(ml-g)):T('wDone')):T('wLeft')(fmt(g-ml));
  $('#wCard').classList.toggle('done',ml>=g);
  // bottle body runs from y=30 (top) to y=194 (bottom)
  $('#wLvl').style.transform=`translateY(${(194-164*f-(f>0?4:20)).toFixed(1)}px)`;
  let t='';const st=g/250>12?500:250;for(let v=st;v<g;v+=st){const y=194-164*v/g;t+=`M28 ${y.toFixed(1)}h${v%1000?5:9}`}$('#wTicks').setAttribute('d',t);
  $('.wminus').disabled=ml<=0}
$('#wCard').addEventListener('click',async e=>{const b=e.target.closest('[data-wadd]');if(!b)return;const k=dkey(day),dd=D.days.get(k)||{},ml=Math.max(0,waterMl(dd)+ +b.dataset.wadd);
  try{await put('days',k,{...dd,waterMl:ml,water:Math.round(ml/250)});navigator.vibrate?.(6);if(+b.dataset.wadd>0){snd('drop');sndHint();budDo('wink','bt_wat')}}catch{toast(T('saveFail'))}});
let wgV=2.5;
function wgDraw(){$('#wgV').textContent=fL(wgV*1000);$$('#wgPre button').forEach(b=>b.classList.toggle('on',+b.dataset.wgs===wgV))}
$('#wTxt').onclick=()=>{wgV=waterGoal()/1000;wgDraw();sheet('#wgSheet')};
$('#wgSheet').addEventListener('click',e=>{const d=e.target.closest('[data-wg]');if(d){wgV=Math.max(.5,Math.min(8,Math.round((wgV+ +d.dataset.wg)*4)/4));wgDraw()}const p=e.target.closest('[data-wgs]');if(p){wgV=+p.dataset.wgs;wgDraw()}});
$('#wgSave').onclick=async()=>{const ml=Math.round(wgV*1000);goals={...goals,waterMl:ml,water:Math.round(ml/250)};closeSheet();render();try{await saveSettings();toast(T('wGoalSet')(fL(ml)))}catch{toast(T('saveFail'))}};
$('#sSeg').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;sTab=b.dataset.s;$$('#sSeg button').forEach(x=>x.classList.toggle('on',x===b));renderSaved()});
$('#wRange').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;wRange=+b.dataset.r;$$('#wRange button').forEach(x=>x.classList.toggle('on',x===b));drawChart()});

/* sheets */
let openSheet=null;
let lockY=0;
function lockScroll(){const on=!!(openSheet||$$('.scr.on').length||!$('#cam').hidden),b=document.body,was=b.classList.contains('lock');if(on===was)return;
  // iOS ignores overflow:hidden for touch scrolling, so pin the page in place while a screen or sheet is open
  if(on){lockY=window.scrollY;b.style.top=-lockY+'px';b.classList.add('lock')}else{b.classList.remove('lock');b.style.top='';window.scrollTo(0,lockY)}}
function sheet(id){closeSheet();openSheet=$(id);openSheet.classList.add('on');$('#scrim').classList.add('on');lockScroll();if(id==='#addSheet')$('#fab').classList.add('open')}
function closeSheet(){if(openSheet)openSheet.classList.remove('on');openSheet=null;$('#scrim').classList.remove('on');$('#fab').classList.remove('open');lockScroll()}
// put away without choosing anything
function dropSheet(){slotFor=null;closeSheet()}
$('#scrim').onclick=dropSheet;
/* ---------- swipe down to close sheets ---------- */
(()=>{let s=null;
  const start=(e)=>{const b=e.target.closest('.bs.on');if(!b)return;if(e.target.closest('input,textarea,select,[data-noswipe]'))return;s={b,y:e.touches[0].clientY,t:Date.now(),dy:0,top:b.scrollTop<=0,v:0,ly:e.touches[0].clientY,lt:Date.now()}};
  const move=(e)=>{if(!s)return;const y=e.touches[0].clientY,dy=y-s.y,now=Date.now();s.v=(y-s.ly)/Math.max(1,now-s.lt);s.ly=y;s.lt=now;
    if(!s.top||s.b.scrollTop>0){if(dy<0)s.top=false;if(!s.top)return}
    if(dy<=0){if(s.dy){s.b.style.transform='';s.dy=0}return}
    e.preventDefault();s.dy=dy;s.b.classList.add('drag');s.b.style.transform=`translateY(${dy<0?0:dy*0.92}px)`;$('#scrim').style.opacity=String(Math.max(0,1-dy/420))};
  const end=()=>{if(!s)return;const {b,dy,v}=s;s=null;b.classList.remove('drag');$('#scrim').style.opacity='';
    if(dy>120||(dy>24&&v>0.55)){b.style.transform=`translateY(105%)`;setTimeout(()=>{b.style.transform='';dropSheet()},200)}else b.style.transform=''};
  document.addEventListener('touchstart',start,{passive:true});document.addEventListener('touchmove',move,{passive:false});document.addEventListener('touchend',end);document.addEventListener('touchcancel',end);
  let wAcc=0,wT=null;document.addEventListener('wheel',e=>{const b=e.target.closest?.('.bs.on');if(!b||b.scrollTop>0)return;if(e.deltaY<0){wAcc+=-e.deltaY;clearTimeout(wT);wT=setTimeout(()=>wAcc=0,250);if(wAcc>260){wAcc=0;closeSheet()}}},{passive:true});
})();

function openAdd(slot=null){slotFor=slot;$('#addSheet h3').textContent=slot?T('addTo')(T('meals')[slot]):T('logFood');renderQuick();sheet('#addSheet');setTimeout(loadZX,500)}
$('#fab').onclick=()=>{if(openSheet)dropSheet();else openAdd()};
$('#feed').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(b){openAdd(b.dataset.slot);snd('pop')}});
function renderQuick(){
  const favs=[...D.favs.values()].slice(0,8);
  $('#qrow').innerHTML=favs.map(f=>`<button data-q="${esc(f.id)}"><svg class="i" style="width:14px;height:14px;vertical-align:-2px;color:var(--carb)"><use href="#i-star"/></svg> ${esc(f.name)}<small class="num">${fmt(num(f.kcal))}</small></button>`).join('');
}
$('#qrow').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const f=D.favs.get(b.dataset.q);if(f){closeSheet();quickLog(f)}});
async function quickLog(f){const id=newId(),m={date:dkey(day),at:stampFor(),name:f.name,meal:defMeal(),kcal:num(f.kcal),p:num(f.p),c:num(f.c),f:num(f.f),src:'quick'};try{await put('meals',id,m);toast(T('added')+' · '+m.name,()=>del('meals',id))}catch{toast(T('saveFail'))}}

/* ---------- AI ---------- */
const sample=true,lim={images:true};
const isImg=s=>typeof s==='string'&&s.startsWith('data:image/');
async function api(task,payload={}){
  await sbOk;const {data:{session}}=await sb.auth.getSession();
  if(!session)throw{message:T('errGen')};
  let r;const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),33000);
  try{r=await fetch('/api/ai',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({task,lang,...payload})})}catch(e){throw e?.name==='AbortError'?{code:'slow'}:{message:T('offlineBc')}}finally{clearTimeout(tm)}
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw{code:r.status===504?'slow':j.error==='rate_limited'?'rate_limited':j.error==='forbidden'?'forbidden':j.error,message:j.error==='forbidden'?T('notAllowed'):undefined};
  return j;
}
const ERRK={rate_limited:'errRate',slow:'errSlow',ai_key:'errKey',ai_down:'errDown',ai_empty:'errEmpty'};
const errMsg=e=>ERRK[e?.code]?T(ERRK[e.code]):(e?.message||T('errGen'));
const b64=blob=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(blob)});
async function shrink(file,max=1280){try{const img=await createImageBitmap(file),s=Math.min(1,max/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=Math.round(img.width*s);cv.height=Math.round(img.height*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);return await new Promise(r=>cv.toBlob(b=>r(b||file),'image/jpeg',.85))}catch{return file}}
async function thumb(blob){const b=await shrink(blob,360);return await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)})}

/* analyzing overlay */
let anzTimer=null,anzAbort=false;
let anzT0=0;
function anz(on,steps,bg,outline){
  const a=$('#anz');clearInterval(anzTimer);
  if(!on){a.hidden=true;$('#anzImg').hidden=true;$('#anzSvg').setAttribute('hidden','');a.classList.remove('outline');return}
  anzAbort=false;a.hidden=false;a.style.backgroundImage=bg&&!outline?`url("${bg}")`:'none';anzT0=performance.now();
  $('#anzSvg').setAttribute('hidden','');$('#anzImg').hidden=true;a.classList.toggle('outline',!!(outline&&bg));
  if(outline&&bg){const img=$('#anzImg');img.hidden=false;img.onload=()=>drawOutline(img);img.src=bg;if(img.complete&&img.naturalWidth)drawOutline(img)}
  let i=0;const draw=()=>{const s=Math.floor((performance.now()-anzT0)/1000);$('#anzSteps').innerHTML=steps.map((t,j)=>`<div class="${j<i?'done on':j===i?'on':''}"><i>${j<i?'✓':''}</i>${esc(t)}${j===i?` <span style="opacity:.6;font-weight:500">${s}s</span>`:''}</div>`).join('')};draw();
  anzTimer=setInterval(()=>{const s=(performance.now()-anzT0)/1000;i=Math.min(steps.length-1,Math.floor(s/1.6));draw()},250);
}
/* trace the food's outline from the photo itself: foreground vs background colour, centre-weighted */
function foodContour(img){
  const N=96,W=img.naturalWidth,H=img.naturalHeight;if(!W||!H)return null;
  const w=W>=H?N:Math.round(N*W/H),hh=W>=H?Math.round(N*H/W):N;
  const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,hh);
  const d=x.getImageData(0,0,w,hh).data,edge=Math.max(2,Math.round(Math.min(w,hh)*.06));
  let br=0,bg=0,bb=0,n=0;
  for(let y=0;y<hh;y++)for(let xx=0;xx<w;xx++){if(xx<edge||xx>=w-edge||y<edge||y>=hh-edge){const k=(y*w+xx)*4;br+=d[k];bg+=d[k+1];bb+=d[k+2];n++}}
  br/=n;bg/=n;bb/=n;
  const score=new Float32Array(w*hh);let mx=1e-6;
  for(let y=0;y<hh;y++)for(let xx=0;xx<w;xx++){const k=(y*w+xx)*4,r=d[k],g=d[k+1],b=d[k+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b);
    const dist=Math.hypot(r-br,g-bg,b-bb)/441,sat=hi?(hi-lo)/hi:0,prior=1-Math.min(1,Math.hypot(xx/w-.5,y/hh-.46)*1.6);
    const s=dist*.6+sat*.35+prior*.25;score[y*w+xx]=s;if(s>mx)mx=s}
  const hist=new Array(64).fill(0);for(const s of score)hist[Math.min(63,Math.floor(s/mx*63))]++;
  let sum=0;for(let t=0;t<64;t++)sum+=t*hist[t];let sB=0,wB=0,best=-1,th=32;const tot=score.length;
  for(let t=0;t<64;t++){wB+=hist[t];if(!wB)continue;const wF=tot-wB;if(!wF)break;sB+=t*hist[t];const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)**2;if(v>best){best=v;th=t}}
  const m=new Uint8Array(tot);for(let i=0;i<tot;i++)m[i]=score[i]/mx*63>th?1:0;
  const lab=new Int32Array(tot),areas=[0],cent=[[0,0]];let id=0,pick=0,pickD=1e9;
  for(let s=0;s<tot;s++){if(!m[s]||lab[s])continue;id++;let area=0,sx=0,sy=0;const st=[s];lab[s]=id;
    while(st.length){const p=st.pop(),px=p%w,py=(p-px)/w;area++;sx+=px;sy+=py;
      if(px>0&&m[p-1]&&!lab[p-1]){lab[p-1]=id;st.push(p-1)}if(px<w-1&&m[p+1]&&!lab[p+1]){lab[p+1]=id;st.push(p+1)}
      if(py>0&&m[p-w]&&!lab[p-w]){lab[p-w]=id;st.push(p-w)}if(py<hh-1&&m[p+w]&&!lab[p+w]){lab[p+w]=id;st.push(p+w)}}
    areas.push(area);cent.push([sx/area,sy/area]);
    if(area>tot*.03){const dd=Math.hypot(sx/area/w-.5,sy/area/hh-.46)/Math.sqrt(area/tot);if(dd<pickD){pickD=dd;pick=id}}}
  if(!pick||areas[pick]>tot*.92)return null;
  // second pass: if the shape is a plain plate/bowl (low saturation), find the colourful food on it
  let inside=i=>lab[i]===pick,[cx,cy]=cent[pick];
  {let pr=0,pg=0,pb=0,k=0,all=0;for(let i=0;i<tot;i++)if(lab[i]===pick){all++;const q=i*4,hi=Math.max(d[q],d[q+1],d[q+2]),lo=Math.min(d[q],d[q+1],d[q+2]);if(hi>150&&(hi-lo)/hi<.14){pr+=d[q];pg+=d[q+1];pb+=d[q+2];k++}}
   if(k>all*.3){pr/=k;pg/=k;pb/=k;
     // plate pixels = close to the plate colour; food = anything inside the plate's hull that differs
     let x0=w,x1=0,y0=hh,y1=0;for(let i=0;i<tot;i++)if(lab[i]===pick){const px=i%w,py=(i-px)/w;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
     const f=new Uint8Array(tot);let fa=0,fx=0,fy=0;const ex=(x1-x0)*.06,ey=(y1-y0)*.06;
     for(let y=Math.ceil(y0+ey);y<=y1-ey;y++)for(let x2=Math.ceil(x0+ex);x2<=x1-ex;x2++){const i=y*w+x2,q=i*4,hi=Math.max(d[q],d[q+1],d[q+2]),lo=Math.min(d[q],d[q+1],d[q+2]);
       const far=Math.hypot(d[q]-pr,d[q+1]-pg,d[q+2]-pb)>70,sat=hi?(hi-lo)/hi:0;if(far&&(sat>.18||hi<150)){f[i]=1;fa++;fx+=x2;fy+=y}}
     // drop specks: keep pixels with >=3 food neighbours
     const g=new Uint8Array(tot);let ga=0,gx=0,gy=0;
     for(let i=w+1;i<tot-w-1;i++){if(!f[i])continue;const nb=f[i-1]+f[i+1]+f[i-w]+f[i+w]+f[i-w-1]+f[i-w+1]+f[i+w-1]+f[i+w+1];if(nb>=3){g[i]=1;ga++;gx+=i%w;gy+=Math.floor(i/w)}}
     if(ga>tot*.02){inside=i=>g[i]===1;cx=gx/ga;cy=gy/ga}
   }}
  const R=Math.hypot(w,hh),K=72,pts=[];
  for(let a=0;a<K;a++){const ang=a/K*Math.PI*2,dx=Math.cos(ang),dy=Math.sin(ang);let last=0;
    for(let rr=0;rr<R;rr+=.5){const px=Math.round(cx+dx*rr),py=Math.round(cy+dy*rr);if(px<0||py<0||px>=w||py>=hh)break;if(inside(py*w+px))last=rr}
    pts.push(last)}
  for(let k=0;k<6;k++){const q=pts.slice();for(let a=0;a<K;a++)pts[a]=(q[(a+K-1)%K]+q[a]*2+q[(a+1)%K])/4}
  const sc=W/w;return pts.map((rr,a)=>{const ang=a/K*Math.PI*2;return[(cx+Math.cos(ang)*(rr+1.5))*sc,(cy+Math.sin(ang)*(rr+1.5))*sc]});
}
function smoothPath(p){
  const n=p.length;let s=`M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for(let i=0;i<n;i++){const p0=p[(i-1+n)%n],p1=p[i],p2=p[(i+1)%n],p3=p[(i+2)%n];
    s+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)},${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)},${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`}
  return s+'Z';
}
function drawOutline(img){
  const W=img.naturalWidth,H=img.naturalHeight,svg=$('#anzSvg');if(!W||$('#anz').hidden)return;
  let pts=null;try{pts=foodContour(img)}catch(e){console.warn(e)}
  if(!pts){const n=72,cx=W/2,cy=H*.46,rx=Math.min(W,H)*.36;pts=Array.from({length:n},(_,a)=>{const t=a/n*Math.PI*2;return[cx+Math.cos(t)*rx,cy+Math.sin(t)*rx]})}
  const d=smoothPath(pts);
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=`<path class="fill" d="${d}"/><path class="base" d="${d}"/><path class="run" pathLength="100" d="${d}"/><path class="run run2" pathLength="100" d="${d}"/>`;
  svg.removeAttribute('hidden');
}
$('#anzCancel').onclick=()=>{anzAbort=true;anz(false)};

/* ---------- meal estimate ---------- */
const est={blob:null,url:'',desc:'',answers:[],fix:'',base:null,items:[],x:1,editId:null,manual:false,fav:false,score:0};
let descTimer=null;
function descLoading(on){
  clearInterval(descTimer);const b=$('#descGo');b.disabled=on;
  if(!on){$('#descGoT').textContent=T('analyze');return}
  const t0=performance.now();const upd=()=>{$('#descGoT').innerHTML=`<span class="spin"></span> ${esc(T('analyzingT'))} ${Math.floor((performance.now()-t0)/1000)}s`};upd();descTimer=setInterval(upd,500);
}
async function runEstimate(){
  if(!est.blob&&!est.desc){toast(T('needDesc'));return}
  const textOnly=!est.blob;
  if(!navigator.onLine&&!est.answers.length&&!est.fix){const ck=textOnly?localStorage.getItem('luqma.est2.'+lang+'.'+AR_N(est.desc)):null;if(!ck){await queueEstimate();return}}
  if(textOnly){anzAbort=false;descLoading(true)}else anz(true,T('steps'),est.url,true);
  try{
    if(textOnly&&!est.fix&&!est.answers.length&&multiMeal(est.desc)){const d=await api('day',{desc:est.desc,lang,ramadan:!!goals.fast?.ramadan});if(anzAbort)return;if(d?.error)throw{message:d.error==='no_food'?T('noFood'):String(d.error)};if(Array.isArray(d?.meals)&&d.meals.length>1){descLoading(false);closeSheet();openDay(d.meals);return}}
    const payload={desc:est.desc,answers:est.answers,fix:est.fix,prev:est.fix?{name:$('#rName').value,items:est.items.map(i=>({food:i.food,grams:Math.round(i.g),portion:i.portion,kcal:Math.round(i.kcal),protein:r1(i.p),carbs:r1(i.c),fat:r1(i.f)}))}:null};
    if(est.blob){payload.image=await b64(est.blob);payload.mime='image/jpeg'}
    const ck=textOnly&&!est.answers.length&&!est.fix?'luqma.est2.'+lang+'.'+AR_N(est.desc):'';
    let r=null;if(ck){try{r=JSON.parse(localStorage.getItem(ck)||'null')}catch{}}
    if(!r){r=await api('meal',payload);if(ck&&r&&!r.error){try{localStorage.setItem(ck,JSON.stringify(r))}catch{}}}
    if(anzAbort)return;
    if(!r||typeof r!=='object')throw{};
    if(r.error)throw{message:r.error==='no_food'?T('noFood'):String(r.error)};
    if(textOnly){descLoading(false);closeSheet()}else anz(false);openResult(r);
  }catch(e){if(textOnly){descLoading(false);$('#descMsg').textContent=errMsg(e)}else if(!anzAbort){anz(false);if(est.blob){$('#failMsg').textContent=errMsg(e);$('#failPic').src=est.url;sheet('#failSheet')}else toast(errMsg(e))}}
}
$('#failAgain').onclick=()=>{closeSheet();runEstimate()};
$('#failKeep').onclick=()=>queueEstimate().catch(()=>toast(T('saveFail')));
$('#failType').onclick=()=>{closeSheet();$('#tDesc').click()};
function openResult(r,existing){if(!existing)snd('ready');
  est.editId=existing?.id||null;est.manual=!!r._manual;est.x=1;est.fix='';est.auto=false;
  est.base={k:num(r.kcal),p:num(r.protein??r.p),c:num(r.carbs??r.c),f:num(r.fat??r.f)};est.k0=est.base.k;est.open=-1;est.find='';
  est.items=mkItems(r.items,est.base);
  est.score=+r.health_score||0;est.mic={fib:num(r.fiber??r.fib),sug:num(r.sugar??r.sug),sod:num(r.sodium_mg??r.sod),caf:r.caffeine_mg??r.caf};est.slot=existing?.meal||defMeal();drawSlot();
  const ph=$('#resPhoto');const src=isImg(existing?.photo)?existing.photo:est.url;
  ph.classList.toggle('noimg',!src);ph.classList.remove('ht');ph.style.backgroundImage=src?`url("${src}")`:'none';if(src)halftone(src).then(u=>{if(u&&($('#resPhoto').dataset.src===src)){ph.style.backgroundImage=`url("${u}")`;ph.classList.add('ht')}});ph.dataset.src=src||'';
  $('#resH').textContent=existing?T('meals')[existing.meal]||'':(r.confidence?T('conf')[r.confidence]||'':'');
  $('#resDel').hidden=!existing;
  const at=existing?.at||stampFor();$('#resTime').textContent=new Date(at).toLocaleString(loc(),{weekday:'short',hour:'numeric',minute:'2-digit'});
  $('#rName').value=r.name||'';
  const q=!existing&&!est.manual&&r.question&&!est.answers.length&&Array.isArray(r.options)&&r.options.length;
  $('#rQ').hidden=!q;if(q){$('#rQT').textContent=T('question')+': '+r.question;$('#rQO').innerHTML=r.options.slice(0,4).map((o,i)=>`<button data-o="${i}">${esc(o)}</button>`).join('');$('#rQO')._q=r.question;$('#rQO')._o=r.options}
  $('#rScore').hidden=!est.score;
  if(est.score){const s=Math.max(1,Math.min(10,est.score));$('#rScoreV').textContent=s+'/10';$('#rScoreB').style.width=s*10+'%';$('#rScoreB').style.background=s>=7?'var(--ok)':s>=4?'var(--carb)':'var(--acc)';$('#rNote').textContent=r.note||''}
  const fav=[...D.favs.values()].some(f=>(f.name||'').toLowerCase()===(r.name||'').toLowerCase()&&r.name);est.fav=fav;$('#rFav').classList.toggle('on',fav);$('#rFav').setAttribute('aria-pressed',fav);
  $('#fixBox').hidden=true;$('#fixBtn').hidden=est.manual||!!existing||!sample;$('#resMsg').textContent='';
  applyX();renderIngs();
  $('#res').classList.add('on');$('#res').scrollTop=0;lockScroll();
  if(est.manual&&!existing)setTimeout(()=>$('#resRen').click(),350);
}
// ---- ingredients: each one keeps its own numbers, so its amount can be changed without asking the AI again ----
const fl=v=>Math.max(0,+v||0),r1=v=>Math.round(v*10)/10;
const gramsIn=t=>(m=>m?+m[1]:0)(/(\d+(?:\.\d+)?)\s*(?:g|gm|gr|grams?|ml|غ|غم|جم|غرام|جرام|مل)(?![a-z\u0600-\u06ff])/i.exec(String(t||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
function mkItems(L,b){if(!Array.isArray(L))return [];const tot=L.reduce((a,i)=>a+fl(i.kcal),0)||1;
  return L.filter(i=>i&&(i.food||i.kcal)).map(i=>{const has=i.protein!=null||i.p!=null,sh=fl(i.kcal)/tot,o={g:fl(i.grams??i.g)||gramsIn(i.portion),kcal:fl(i.kcal),p:has?fl(i.protein??i.p):b.p*sh,c:has?fl(i.carbs??i.c):b.c*sh,f:has?fl(i.fat??i.f):b.f*sh};
    return {food:String(i.food||''),portion:String(i.portion||''),id:String(i.id||''),...o,o,q:1}})}
// the ingredients of an AI answer as they are stored with a meal: grams and macros included
const itemsOut=L=>(L||[]).map(i=>{const g=fl(i.grams??i.g)||gramsIn(i.portion),o={food:String(i.food||''),portion:String(i.portion||''),kcal:Math.round(fl(i.kcal))};
  for(const [k,l] of [['p','protein'],['c','carbs'],['f','fat']]){const v=i[l]??i[k];if(v!=null)o[k]=r1(fl(v))}if(g)o.g=Math.round(g);if(i.id)o.id=String(i.id);return o});
// change item j to t times its first amount; the totals move by the difference, so a total typed by hand is kept
function itemTo(j,t){const i=est.items[j];if(!i||!(t>=0))return;for(const [b,k] of [['k','kcal'],['p','p'],['c','c'],['f','f']]){const n=i.o[k]*t;est.base[b]=Math.max(0,est.base[b]+n-i[k]);i[k]=n}i.q=t;i.g=i.o.g*t;if(i.o.g)i.portion=wu(fmt(i.g),'gw')}
function itemDrop(j){const i=est.items[j];if(!i)return;itemTo(j,0);est.items.splice(j,1);if(est.open===j)est.open=-1;else if(est.open>j)est.open--}
function itemAdd(o,at){const f=o.g/100,v={g:o.g,kcal:o.per100.kcal*f,p:o.per100.p*f,c:o.per100.c*f,f:o.per100.f*f},i={food:o.name,portion:wu(fmt(o.g),'gw'),id:o.id||'',...v,o:v,q:1};
  if(at!=null){itemTo(at,0);est.items[at]=i;est.open=at}else{est.items.push(i);est.open=est.items.length-1}
  est.base.k+=v.kcal;est.base.p+=v.p;est.base.c+=v.c;est.base.f+=v.f;if(!est.k0)est.k0=est.base.k;
  if(est.manual&&!est.editId&&(!$('#rName').value.trim()||est.auto))est.auto=true,$('#rName').value=est.items.slice(0,3).map(x=>x.food).join(lang==='ar'?' و':' + ')}
const itemStep=g=>g<50?5:g<400?10:25;
function renderIngs(){const x=est.x,L=est.items,ph=i=>i.g?wu(fmt(i.g*x),'gw'):i.portion;
  $('#ingH').hidden=$('#rIngs').hidden=!L.length;$('#ingFind').hidden=!est.find;$('#ingAdd').hidden=!!est.find;
  $('#rIngs').innerHTML=L.map((i,j)=>{const on=est.open===j;return `<div class="ing${on?' on':''}"><button class="it2" data-io="${j}" aria-expanded="${on}"><b>${esc(i.food)}</b><small>${esc(ph(i))}${i.q!==1&&!i.g?` ×${fN(i.q)}`:''}</small></button><span class="num">${i.id?`<svg class="i ckd"><use href="#i-check"/></svg>`:''}${fmt(i.kcal*x)}</span><button class="rm" data-rm="${j}" aria-label="${esc(T('remove'))} ${esc(i.food)}"><svg class="i"><use href="#i-x"/></svg></button>
    ${on?`<div class="ied"><div class="ctl"><button data-is="-1" aria-label="${esc(T('lessL'))}">−</button>${i.g?`<label><input id="iG" type="number" inputmode="decimal" min="0" value="${Math.round(i.g*x)}" aria-label="${esc(T('unitG'))}"><span>${un('gw')}</span></label>`:`<label><b class="num">×${fN(i.q)}</b></label>`}<button data-is="1" aria-label="${esc(T('moreL'))}">+</button></div>
      <div class="ich">${[.5,1,1.5,2].map(v=>`<button data-iq="${v}" class="${Math.abs(i.q-v)<.01?'on':''}">${v===1?esc(T('asIs')):`<bdi dir="ltr">${v===.5?'½':v===1.5?'1½':v}×</bdi>`}</button>`).join('')}<button data-swap="${j}">${esc(T('ingSwap'))}</button></div></div>`:''}</div>`}).join('')+(L.some(i=>i.id)?`<p class="mut ichk"><svg class="i ckd"><use href="#i-check"/></svg>${esc(T('ingChk'))}</p>`:'')}
function drawFind(q){const L=q.trim()?quickFoods(q,5):[];$('#ingRes')._o=L;$('#ingRes').innerHTML=L.map((o,i)=>`<button class="rr" data-fi="${i}"><b>${esc(o.name)}</b><span class="num">${wu(fmt(o.g),'gw')} · ${wu(fmt(o.per100.kcal*o.g/100),'kcal')}</span></button>`).join('')+(q.trim().length>1?`<button class="rr ask" data-fask><b>${esc(T('ingAsk')(q.trim()))}</b></button>`:'')}
function openFind(w){est.find=w;renderIngs();$('#ingQ').value='';drawFind('');$('#ingQ').focus();$('#ingFind').scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})}
$('#ingAdd').onclick=()=>openFind('add');
$('#ingX').onclick=()=>{est.find='';renderIngs()};
$('#ingQ').addEventListener('input',e=>drawFind(e.target.value));
$('#ingQ').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#ingRes [data-fi]')?.click()}});
$('#ingRes').addEventListener('click',async e=>{const w=est.find,at=w.startsWith('swap')?+w.slice(4):null,done=o=>{const old=at!=null&&est.items[at];if(old&&old.g&&!amountOf($('#ingQ').value).g)o={...o,g:Math.round(old.g)};itemAdd(o,at);est.find='';applyX();navigator.vibrate?.(8)};
  const b=e.target.closest('[data-fi]');if(b){done($('#ingRes')._o[+b.dataset.fi]);return}
  const a=e.target.closest('[data-fask]');if(!a)return;const q=$('#ingQ').value.trim();a.disabled=true;a.innerHTML=`<span class="spin"></span> ${esc(T('analyzingT'))}…`;
  try{const r=await api('food',{query:q,lang}),o=(r.options||[]).find(x=>x&&x.per100);if(!o)throw{message:T('srNoRes')};if(est.find!==w)return;done({name:String(o.name||q),per100:{kcal:fl(o.per100.kcal),p:fl(o.per100.protein),c:fl(o.per100.carbs),f:fl(o.per100.fat)},g:amountOf(q).g||fl(o.serving_g)||100})}catch(err){toast(errMsg(err));drawFind($('#ingQ').value)}});
$('#rIngs').addEventListener('change',e=>{if(e.target.id!=='iG')return;const i=est.items[est.open];itemTo(est.open,fl(e.target.value)/est.x/(i.o.g||1));applyX()});
$('#rIngs').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='iG')e.target.blur()});
const micX=()=>est.x*(est.k0>0?Math.min(4,est.base.k/est.k0):1);   // fibre, sugar and salt follow when an ingredient changes
function applyX(){const b=est.base,x=est.x;drawMicro();$('#sVal').textContent=x%1?x.toFixed(1):x;$('#rK').value=Math.round(b.k*x);$('#rP').value=Math.round(b.p*x);$('#rC').value=Math.round(b.c*x);$('#rF').value=Math.round(b.f*x);renderIngs()}
$('#sDn').onclick=()=>{est.x=Math.max(.5,est.x-.5);applyX()};
$('#sUp').onclick=()=>{est.x=Math.min(10,est.x+.5);applyX()};
for(const [id,key] of [['#rK','k'],['#rP','p'],['#rC','c'],['#rF','f']])$(id).addEventListener('input',e=>{est.base[key]=num(e.target.value)/est.x});
$('#rIngs').addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-rm]')){itemDrop(+b.dataset.rm);est.find='';applyX();return}
  if(b=q('[data-io]')){const j=+b.dataset.io;est.open=est.open===j?-1:j;est.find='';renderIngs();return}
  const j=est.open,i=est.items[j];if(!i)return;
  if(b=q('[data-is]')){const d=+b.dataset.is;if(i.g){const g=i.g*est.x,s=itemStep(d<0?g-1:g),n=Math.max(0,(d>0?Math.floor(g/s+1e-6)+1:Math.ceil(g/s-1e-6)-1)*s);itemTo(j,n/est.x/i.o.g)}else itemTo(j,Math.max(0,i.q+d*.25));applyX();return}
  if(b=q('[data-iq]')){itemTo(j,+b.dataset.iq);applyX();return}
  if(b=q('[data-swap]'))openFind('swap'+j)});
$('#rQO').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;est.answers.push({q:$('#rQO')._q,a:$('#rQO')._o[+b.dataset.o]});closeRes();if(!est.blob)sheet('#descSheet');runEstimate()});
$('#fixBtn').onclick=()=>{$('#fixBox').hidden=!$('#fixBox').hidden;if(!$('#fixBox').hidden)$('#fixTxt').focus()};
$('#fixGo').onclick=()=>{const t=$('#fixTxt').value.trim();if(!t)return;est.fix=t;$('#fixTxt').value='';closeRes();if(!est.blob)sheet('#descSheet');runEstimate()};
$('#rFav').onclick=()=>{est.fav=!est.fav;$('#rFav').classList.toggle('on',est.fav);$('#rFav').setAttribute('aria-pressed',est.fav)};
function closeRes(){$('#res').classList.remove('on');lockScroll()}
$('#resBack').onclick=closeRes;
$('#rDone').onclick=async()=>{
  const b=$('#rDone');b.disabled=true;
  try{
    const name=$('#rName').value.trim()||'Meal';
    const vals={name,kcal:num($('#rK').value),p:num($('#rP').value),c:num($('#rC').value),f:num($('#rF').value),meal:est.slot||defMeal()};if(est.mic&&(est.mic.fib||est.mic.sug||est.mic.sod)){const mx=micX();vals.fib=Math.round(est.mic.fib*mx);vals.sug=Math.round(est.mic.sug*mx);vals.sod=Math.round(est.mic.sod*mx)}
    if(est.items.length||est.editId&&D.meals.get(est.editId)?.items)vals.items=est.items.map(i=>({food:i.food,portion:i.g?wu(fmt(i.g*est.x),'gw'):i.portion,kcal:Math.round(i.kcal*est.x),p:r1(i.p*est.x),c:r1(i.c*est.x),f:r1(i.f*est.x),...(i.g?{g:Math.round(i.g*est.x)}:{}),...(i.id?{id:i.id}:{})}));if(est.mic?.caf!=null&&est.mic.caf!=='')vals.caf=Math.round(num(est.mic.caf)*est.x);
    if(est.editId){const old=D.meals.get(est.editId);await put('meals',est.editId,{...old,...vals})}
    else{
      const m={date:dkey(day),at:stampFor(),meal:defMeal(),...vals,src:est.manual?'manual':'ai'};
      if(est.score)m.score=est.score;
      if(est.blob){try{m.photo=await thumb(est.blob)}catch{}}
      const id=newId();await put('meals',id,m);toast(T('added')+' · '+name,()=>del('meals',id));
    }
    const ex=[...D.favs.values()].find(f=>(f.name||'').toLowerCase()===name.toLowerCase());
    if(est.fav&&!ex){const {items:_i,...fv}=vals;await put('favs','f'+Date.now(),{name,...fv})}
    if(!est.fav&&ex)await del('favs',ex.id);
    closeRes();resetEst();go('home');
  }catch{toast(T('saveFail'))}
  finally{b.disabled=false}
};
$('#resRen').onclick=()=>{const t=$('#rName');t.removeAttribute('readonly');t.focus();t.select()};
$('#rName').addEventListener('blur',e=>e.target.setAttribute('readonly',''));
$('#rName').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}});
$('#resDel').onclick=async()=>{const id=est.editId,m=D.meals.get(id);if(!m)return;closeRes();try{await del('meals',id);const {id:_i,...rest}=m;toast(T('removed')+' · '+m.name,()=>put('meals',id,rest))}catch{toast(T('saveFail'))}};
function resetEst(){if(est.url)URL.revokeObjectURL(est.url);Object.assign(est,{blob:null,url:'',desc:'',answers:[],fix:'',items:[],editId:null,manual:false,fav:false,score:0})}
$('#feed').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;const m=D.meals.get(b.dataset.open);if(!m)return;resetEst();openResult({name:m.name,kcal:m.kcal,p:m.p,c:m.c,f:m.f,items:(m.items||[]).map(i=>({...i})),health_score:m.score,fiber:m.fib,sugar:m.sug,sodium_mg:m.sod,caffeine_mg:m.caf,_manual:true},m)});

/* add sheet actions */
$('#tScan').onclick=()=>openCam('food');

$('#fromLib').onclick=()=>$('#fScanUp').click();
async function onMealPhoto(f){if(!f)return;closeSheet();resetEst();est.blob=f.size&&f.type==='image/jpeg'&&f.size<400000?f:await shrink(f,1024);est.url=URL.createObjectURL(est.blob);$('#fScan').value='';$('#fScanUp').value='';runEstimate()}
$('#fScan').onchange=e=>onMealPhoto(e.target.files[0]);
$('#fScanUp').onchange=e=>onMealPhoto(e.target.files[0]);
$('#tDesc').onclick=()=>{sheet('#descSheet');$('#descMsg').textContent='';setTimeout(()=>$('#descTxt').focus(),300)};
$('#descGo').onclick=()=>{const t=$('#descTxt').value.trim();if(!t){$('#descMsg').textContent=T('needDesc');return}$('#descMsg').textContent='';resetEst();est.desc=t;runEstimate().then(()=>{if($('#res').classList.contains('on'))$('#descTxt').value=''})};
$('#tManual').onclick=()=>{closeSheet();resetEst();openResult({_manual:true,kcal:0,p:0,c:0,f:0,items:[]})};

/* ---------- barcode + label ---------- */
const bc={code:'',prod:null,unit:'g',amt:100};
let zxP=null;
function loadZX(){return zxP??=new Promise(r=>{if(self.ZXing)return r(true);const s=document.createElement('script');s.src='/zxing.min.js?v=d7cc8f69';s.onload=()=>r(true);s.onerror=()=>r(false);document.head.append(s)})}
async function decodeImg(blob){
  if('BarcodeDetector' in self){try{const r=await new BarcodeDetector().detect(await createImageBitmap(blob));if(r[0]?.rawValue)return r[0].rawValue}catch{}}
  if(await loadZX()&&self.ZXing){for(const mx of [1600,900]){try{const sm=await shrink(blob,mx),u=URL.createObjectURL(sm),img=new Image();img.src=u;await img.decode();const res=await new ZXing.BrowserMultiFormatReader().decodeFromImageElement(img);URL.revokeObjectURL(u);const t=res?.getText?.();if(t)return t}catch{}}}
  try{const r=await api('digits',{image:await b64(await shrink(blob,1600)),mime:'image/jpeg'});const c=String(r?.code||'').replace(/\D/g,'');if(c.length>=8)return c}catch{}
  return '';
}
let scanStream=null,scanReader=null,scanLoop=null,scanDone=true;
async function openScanner(){
  closeSheet();$('#scanv').hidden=false;scanDone=false;const vid=$('#scanVid');
  try{
    if('BarcodeDetector' in self&&(await BarcodeDetector.getSupportedFormats?.()||[]).includes('ean_13')){
      scanStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
      vid.srcObject=scanStream;await vid.play();
      const det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128']});
      const tick=async()=>{if(scanDone)return;try{const r=await det.detect(vid);if(r[0]?.rawValue)return gotCode(r[0].rawValue)}catch{}scanLoop=setTimeout(tick,180)};tick();
    }else{
      if(!(await loadZX())||!self.ZXing)throw new Error('zxing');
      scanReader=new ZXing.BrowserMultiFormatReader();
      await scanReader.decodeFromConstraints({video:{facingMode:{ideal:'environment'}}},vid,res=>{if(res&&!scanDone)gotCode(res.getText())});
    }
  }catch(e){closeScanner();barMsg(T('camDenied'),true,true)}
}
function closeScanner(){scanDone=true;clearTimeout(scanLoop);try{scanReader?.reset()}catch{}scanReader=null;scanStream?.getTracks().forEach(t=>t.stop());scanStream=null;$('#scanVid').srcObject=null;$('#scanv').hidden=true}
function gotCode(c){if(scanDone)return;navigator.vibrate?.(40);snd('found');closeScanner();$('#bcCode').value=c;lookup(c)}
$('#scanClose').onclick=closeScanner;
$('#scanPhoto').onclick=()=>{closeScanner();$('#fBar').click()};
$('#scanType').onclick=()=>{closeScanner();barMsg('');setTimeout(()=>$('#bcCode').focus(),300)};
$('#tBar').onclick=()=>openCam('barcode');
$('#tLbl').onclick=()=>openCam('label');
$('#bcRetry').onclick=()=>openCam('barcode');
$('#bcLblBtn').onclick=()=>openCam('label');
function barMsg(t,err,lbl){sheet('#barSheet');$('#bcMsg').textContent=t||'';$('#bcMsg').classList.toggle('err',!!err);$('#bcLblBtn').hidden=!lbl}
$('#fBar').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;closeSheet();
  const u=URL.createObjectURL(f);anz(true,T('stepsBc'),u);
  const code=await decodeImg(f);URL.revokeObjectURL(u);
  if(anzAbort)return;anz(false);
  if(!code){$('#bcCode').value='';barMsg(T('noCode'),true,true);return}
  $('#bcCode').value=code;lookup(code);
};
$('#bcForm').addEventListener('submit',e=>{e.preventDefault();const c=$('#bcCode').value.replace(/\D/g,'');if(c.length>=6){closeSheet();lookup(c)}});
function normProd(r,code){const p=r.per100||{};return {code,name:String(r.name||'Product'),brand:String(r.brand||''),serving:+r.serving_g>0?+r.serving_g:0,pack:+r.package_g>0?+r.package_g:0,per100:{kcal:+p.kcal||0,p:+p.protein||0,c:+p.carbs||0,f:+p.fat||0},source:''}}
async function off(code){
  const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_ar,product_name_en,brands,nutriments,serving_quantity,product_quantity,image_front_small_url`);
  if(!r.ok)return null;const j=await r.json();if(j.status!==1||!j.product)return null;
  const p=j.product,n=p.nutriments||{};
  const kcal=+n['energy-kcal_100g']||(+n.energy_100g?+n.energy_100g/4.184:0);
  if(!kcal&&!+n.proteins_100g)return null;
  const name=(lang==='ar'&&p.product_name_ar)||p.product_name||p.product_name_en||'Product';
  const img=typeof p.image_front_small_url==='string'&&p.image_front_small_url.startsWith('https://')?p.image_front_small_url:'';
  return {code,name:String(name),brand:String(p.brands||'').split(',')[0].trim(),serving:+p.serving_quantity>0?+p.serving_quantity:0,pack:parseFloat(p.product_quantity)>0?parseFloat(p.product_quantity):0,per100:{kcal:Math.round(kcal),p:+n.proteins_100g||0,c:+n.carbohydrates_100g||0,f:+n.fat_100g||0},source:'https://world.openfoodfacts.org/product/'+encodeURIComponent(code),img};
}
async function lookup(code){
  bc.code=code;const cached=D.products.get(code);
  if(cached){openProduct(cached);return}
  anz(true,T('stepsBc').slice(1));
  try{const p=await off(code);if(anzAbort)return;anz(false);
    if(!p){barMsg(T('notFound'),true,true);return}
    await put('products',code,p).catch(()=>{});openProduct(p);
  }catch(e){if(!anzAbort){anz(false);barMsg(T('offlineBc'),true,true)}}
}
async function onLabelPhoto(f){
  if(!f)return;closeSheet();
  const u=URL.createObjectURL(f);anz(true,T('stepsLbl'),u);
  try{
    const r=await api('label',{image:await b64(await shrink(f,1400)),mime:'image/jpeg',code:bc.code});
    URL.revokeObjectURL(u);if(anzAbort)return;anz(false);
    if(!r||r.error||!r.per100)throw{message:T('lblFail')};
    const code=bc.code||('lbl'+Date.now()),p=normProd(r,code);await put('products',code,p).catch(()=>{});bc.code='';openProduct(p);
  }catch(err){if(!anzAbort){anz(false);toast(errMsg(err))}}
}
$('#fLbl').onchange=e=>{const f=e.target.files[0];e.target.value='';onLabelPhoto(f)};
function openProduct(p,g){
  bc.prod=p;bc.slot=defMeal();bc.unit=g||!p.serving?'g':'s';bc.amt=g||(p.serving?1:100);drawProduct();$('#prodScr').classList.add('on');$('#prodScr').scrollTop=0;lockScroll();
}
function grams(){const p=bc.prod;return bc.amt*(bc.unit==='s'?p.serving:bc.unit==='p'?p.pack:1)}
function drawProduct(){
  const p=bc.prod,g=grams(),f=g/100,n=p.per100;
  $('#prodBody').innerHTML=`<div class="hd">${p.img?`<img class="ic" src="${esc(p.img)}" alt="" style="object-fit:contain;background:#fff">`:/^(food:|ai:)/.test(p.code)?mealPic({name:p.name}).replace('class="','class="ic '):'<span class="ic"><svg class="i" style="width:30px;height:30px"><use href="#i-bar"/></svg></span>'}<div><b>${esc(p.name)}</b><span class="mut">${esc(p.brand)}${p.brand&&!/^(lbl|food:|ai:)/.test(p.code)?' · ':''}${/^(lbl|food:|ai:)/.test(p.code)?'':esc(p.code)}</span></div></div>
  <div class="calcard"><span class="ic"><svg class="i"><use href="#i-flame"/></svg></span><div><div class="mut" style="font-size:13px;font-weight:600">${esc(T('calories'))} · ${wu(fmt(g),'gw')}</div><b class="num" style="font-size:32px;letter-spacing:-.02em">${fmt(n.kcal*f)}</b></div></div>
  <div class="mgrid">${[['proteinS','p','--pro'],['carbsS','c','--carb'],['fatS','f','--fat']].map(([l,k,c])=>`<label><span><i style="background:var(${c})"></i><b>${esc(T(l))}</b></span><b class="num" style="font-size:22px">${wu((n[k]*f).toFixed(1),'g')}</b></label>`).join('')}</div>
  <h3 style="font-size:18px;margin:20px 4px 10px">${esc(T('amount'))}</h3>
  <div class="seg unitseg" id="uSeg"><button data-u="g" class="${bc.unit==='g'?'on':''}">${esc(T('unitG'))}</button>${p.serving?`<button data-u="s" class="${bc.unit==='s'?'on':''}">${esc(p.servingLabel||T('unitS'))}</button>`:''}${p.pack?`<button data-u="p" class="${bc.unit==='p'?'on':''}">${esc(T('unitP'))}</button>`:''}</div>
  <div class="stepper"><span class="mut">${bc.unit==='s'?wu(fmt(p.serving),'gw'):bc.unit==='p'?wu(fmt(p.pack),'gw'):''}</span><div class="ctl"><button data-st="-1">−</button><input id="pAmt" type="number" inputmode="decimal" step="any" min="0" value="${bc.amt}" style="width:84px;text-align:center;font-weight:800;font-size:20px;border:0;background:none;padding:0"><button data-st="1">+</button></div></div>
  <div class="qa">${p.serving?`<button data-qa="s:0.5">½</button><button data-qa="s:1">${esc(p.servingLabel||T('serving'))}</button><button data-qa="s:2">×2</button>`:''}${p.pack?`<button data-qa="p:0.5">${esc(T('half'))}</button><button data-qa="p:1">${esc(T('pack'))}</button>`:''}<button data-qa="g:100">${esc(T('g100'))}</button></div>
  <p class="mut" style="font-size:13px;margin:14px 4px">${wu(fmt(n.kcal),'kcal')} ${esc(T('per100'))}${p.source?` · <a href="${esc(p.source)}" target="_blank" rel="noopener" style="color:inherit">${esc(T('source'))}</a>`:''}</p>
  <div class="mslot" id="pSlot">${slotList().map(k=>`<button type="button" data-ps="${k}" class="${bc.slot===k?'on':''}">${esc(T('meals')[k]||k)}</button>`).join('')}</div>`;
  $('#prodAdd').disabled=g<=0;
}
$('#prodBody').addEventListener('click',e=>{
  const sl=e.target.closest('[data-ps]');if(sl){bc.slot=sl.dataset.ps;$$('#pSlot button').forEach(b=>b.classList.toggle('on',b===sl));return}
  const u=e.target.closest('[data-u]');if(u){bc.unit=u.dataset.u;bc.amt=bc.unit==='g'?100:1;drawProduct();return}
  const s=e.target.closest('[data-st]');if(s){const step=bc.unit==='g'?10:.5;bc.amt=Math.max(0,Math.round((bc.amt+step*+s.dataset.st)*10)/10);drawProduct();return}
  const q=e.target.closest('[data-qa]');if(q){const [un,a]=q.dataset.qa.split(':');bc.unit=un;bc.amt=+a;drawProduct()}
});
$('#prodBody').addEventListener('change',e=>{if(e.target.id==='pAmt'){bc.amt=Math.max(0,+e.target.value||0);drawProduct()}});
$('#prodBack').onclick=()=>{$('#prodScr').classList.remove('on');lockScroll()};
async function logProduct(p,g,slot){const f=g/100,id=newId(),name=p.name+' · '+wu(fmt(g),'gw');
  await put('meals',id,{date:dkey(day),at:stampFor(),name,meal:slot||defMeal(),kcal:num(p.per100.kcal*f),p:num(p.per100.p*f),c:num(p.per100.c*f),f:num(p.per100.f*f),src:'barcode',code:p.code});
  toast(T('added')+' · '+p.name,()=>del('meals',id))}
$('#prodAdd').onclick=async()=>{const p=bc.prod,g=grams();$('#prodScr').classList.remove('on');lockScroll();go('home');await logProduct(p,g,bc.slot)};
$('#sList').addEventListener('click',e=>{
  const b=e.target.closest('[data-saved]');if(!b)return;const [k,id]=b.dataset.saved.split(/:(.+)/);
  if(k==='prod'){const p=D.products.get(id);if(p)openProduct(p);return}
  if(k==='rcp'){openRcp(id);return}
  const it=k==='fav'?D.favs.get(id):D.meals.get(id);if(it)quickLog(it);
});


/* ---------- in-app camera: auto barcode + food detection ---------- */
const cam={stream:null,mode:'food',tmr:0,stopped:true,prev:null,steady:0,last:0,opened:0,tick:0,lastCode:'',codeHits:0};
const NEED={food:900,label:1100};
const FOOD=/pizza|burger|hotdog|hot dog|sandwich|burrito|taco|bagel|pretzel|loaf|bread|plate|bowl|soup|consomme|hot pot|trifle|ice cream|lolly|mashed potato|cabbage|broccoli|cauliflower|zucchini|squash|cucumber|artichoke|bell pepper|cardoon|mushroom|granny smith|strawberry|orange|lemon|fig|pineapple|banana|jackfruit|custard apple|pomegranate|carbonara|chocolate sauce|dough|meat loaf|potpie|guacamole|espresso|eggnog|cup|tray|wok|frying pan|dutch oven|corn|spaghetti|dining table|restaurant|chocolate|cake|cookie|waffle|pancake|french fries|omelet|meat|salad|rice|noodle|sushi|grocery|butcher shop|bakery|confectionery|red wine|beer|cocktail|pop bottle|water bottle|carton|packet/i;
const gcv=document.createElement('canvas'),gctx=gcv.getContext('2d',{willReadFrequently:true});gcv.width=gcv.height=32;
const bcv=document.createElement('canvas'),bctx=bcv.getContext('2d',{willReadFrequently:true});
let zxReader=null,nativeBD=null;
async function initDecoders(){
  if('BarcodeDetector' in self&&!nativeBD){try{const f=await BarcodeDetector.getSupportedFormats();if(f.includes('ean_13'))nativeBD=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128']})}catch{}}
  if(!zxReader&&await loadZX()&&self.ZXing){const Z=ZXing,hn=new Map();hn.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E,Z.BarcodeFormat.CODE_128]);hn.set(Z.DecodeHintType.TRY_HARDER,true);zxReader=new Z.MultiFormatReader();zxReader.setHints(hn)}
}
let clf=null,clfP=null,clfAt=0,clfScore=-1;
function loadClf(){return clfP??=(async()=>{try{
  const V='0.10.14',m=await import(`https://cdn.jsdelivr.net/npm/mediapipe/tasks-vision@${V}/vision_bundle.mjs`);
  const fs=await m.FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/mediapipe/tasks-vision@${V}/wasm`);
  clf=await m.ImageClassifier.createFromOptions(fs,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/image_classifier/efficientnet_lite0/int8/1/efficientnet_lite0.tflite'},runningMode:'VIDEO',maxResults:8});
}catch(e){console.warn('food detector unavailable',e);clf=null}})()}
function frameStats(v){
  gctx.drawImage(v,0,0,32,32);const d=gctx.getImageData(0,0,32,32).data,g=new Float32Array(1024);let s=0,s2=0;
  for(let i=0;i<1024;i++){const y=d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114;g[i]=y;s+=y;s2+=y*y}
  let diff=99;if(cam.prev){diff=0;for(let i=0;i<1024;i++)diff+=Math.abs(g[i]-cam.prev[i]);diff/=1024}
  cam.prev=g;const mean=s/1024;return {diff,variance:s2/1024-mean*mean,mean};
}
async function readBarcode(v){
  const vw=v.videoWidth,vh=v.videoHeight;if(!vw)return '';
  if(nativeBD){try{const r=await nativeBD.detect(v);if(r[0]?.rawValue)return r[0].rawValue}catch{}}
  if(!zxReader)return '';
  const sw=vw*.9,sh=Math.min(vh*.42,sw*.7),sx=(vw-sw)/2,sy=(vh-sh)/2*0.88,W=900,H=Math.round(W*sh/sw);
  bcv.width=W;bcv.height=H;bctx.drawImage(v,sx,sy,sw,sh,0,0,W,H);
  try{const src=new ZXing.HTMLCanvasElementLuminanceSource(bcv),bmp=new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(src));return zxReader.decode(bmp).getText()}catch{return ''}finally{try{zxReader.reset()}catch{}}
}
function foodScore(v,now){
  if(!clf)return -1;if(now-clfAt<350)return clfScore;clfAt=now;
  try{const r=clf.classifyForVideo(v,now),c=r?.classifications?.[0]?.categories||[];clfScore=c.filter(x=>FOOD.test(x.categoryName||x.displayName||'')).reduce((a,x)=>a+x.score,0)}catch{}
  return clfScore;
}
function camHint(k){$('#camHint').textContent=T(k)}
function setCamMode(m){cam.mode=m;cam.steady=0;$('#cam').dataset.m=m;$$('#camModes button').forEach(b=>b.classList.toggle('on',b.dataset.cm===m));camHint(m==='barcode'?'hBc':m==='label'?'hLbl':m==='menu'?'hMenu':'hFood');$('#holdBar').style.width='0';$('#reticle').classList.remove('ok')}
async function getStream(){
  if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error('no camera api'),{name:'NotSupportedError'});
  const tries=[{video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false},{video:{facingMode:'environment'},audio:false},{video:true,audio:false}];
  let last;for(const c of tries){try{return await navigator.mediaDevices.getUserMedia(c)}catch(e){last=e;if(e?.name==='NotAllowedError'||e?.name==='SecurityError')break}}
  throw last;
}
function camError(e){
  const denied=e?.name==='NotAllowedError'||e?.name==='SecurityError';
  $('#camErrT').textContent=T(denied?'camOffT':'camFailT');$('#camErrP').textContent=T(denied?'camOffP':'camFailP');
  $('#camErr').hidden=false;$('#camHint').textContent='';
}
async function openCam(m='food'){
  closeSheet();setCamMode(m);$('#cam').hidden=false;lockScroll();camHint('hLoading');
  cam.stopped=false;cam.prev=null;cam.steady=0;cam.tick=0;cam.lastCode='';cam.codeHits=0;
  initDecoders();loadClf();
  $('#camErr').hidden=true;
  try{
    cam.stream=await getStream();
    if(cam.stopped){cam.stream.getTracks().forEach(t=>t.stop());return}
    const v=$('#camVid');v.srcObject=cam.stream;await v.play().catch(()=>{});
  }catch(e){console.warn('camera',e?.name,e?.message);camError(e);return}
  setCamMode(cam.mode);cam.opened=cam.last=performance.now();loop();
}
function closeCam(){$('#camErr').hidden=true;cam.stopped=true;clearTimeout(cam.tmr);cam.stream?.getTracks().forEach(t=>t.stop());cam.stream=null;const v=$('#camVid');v.pause?.();v.srcObject=null;$('#cam').hidden=true;lockScroll()}
async function loop(){
  if(cam.stopped)return;const v=$('#camVid');
  if(v.readyState<2||!v.videoWidth){cam.tmr=setTimeout(loop,120);return}
  const now=performance.now(),dt=Math.min(250,now-cam.last);cam.last=now;cam.tick++;
  const st=frameStats(v),steady=st.diff<7,detailed=st.variance>180&&st.mean>25;
  if(cam.mode==='menu'){cam.tmr=setTimeout(loop,250);return}
  if(cam.mode!=='label'&&(cam.mode==='barcode'||cam.tick%2===0)){
    const code=String(await readBarcode(v)||'').replace(/\D/g,'');
    if(cam.stopped)return;
    if(code.length>=8){if(code===cam.lastCode)cam.codeHits++;else{cam.lastCode=code;cam.codeHits=1}
      if(cam.codeHits>=(nativeBD?1:2)){camHint('hFound');$('#reticle').classList.add('ok');navigator.vibrate?.(30);const c=code;closeCam();$('#bcCode').value=c;lookup(c);return}}
  }
  let ok=false;
  if(cam.mode==='food'){const s=foodScore(v,now);ok=steady&&detailed&&(s<0?now-cam.opened>1600:s>0.12)}
  else if(cam.mode==='label')ok=steady&&detailed;
  if(now-cam.opened<700)ok=false;
  if(cam.mode!=='barcode'){
    cam.steady=ok?cam.steady+dt:Math.max(0,cam.steady-dt*1.5);
    const need=NEED[cam.mode],pct=Math.min(1,cam.steady/need);
    $('#holdBar').style.width=pct*100+'%';$('#reticle').classList.toggle('ok',pct>0.05);
    camHint(pct>0.05?'hHold':cam.mode==='label'?'hLbl':'hFood');
    if(cam.steady>=need){snap();return}
  }
  cam.tmr=setTimeout(loop,110);
}
async function grab(max=1024){
  const v=$('#camVid'),vw=v.videoWidth,vh=v.videoHeight,s=Math.min(1,max/Math.max(vw,vh)),c=document.createElement('canvas');
  c.width=Math.round(vw*s);c.height=Math.round(vh*s);c.getContext('2d').drawImage(v,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(b=>r(b),'image/jpeg',.82));
}
async function snap(){
  if(cam.stopped)return;const m=cam.mode;
  const fx=$('#camFlashFx');fx.classList.add('on');setTimeout(()=>fx.classList.remove('on'),60);navigator.vibrate?.(20);snd('snap');
  const blob=await grab(m==='label'||m==='menu'?1600:1024);closeCam();
  if(!blob){toast(T('errGen'));return}
  if(m==='label')onLabelPhoto(blob);else if(m==='menu')onMenuPhoto(blob);else onMealPhoto(blob);
}
$('#camShut').onclick=()=>{if(cam.mode==='barcode')setCamMode('food');snap()};
$('#camClose').onclick=closeCam;
$('#camRetry').onclick=()=>{const m=cam.mode;closeCam();openCam(m)};
$('#camNative').onclick=()=>{const m=cam.mode;closeCam();(m==='label'?$('#fLbl'):m==='barcode'?$('#fBar'):$('#fScan')).click()};
$('#camModes').onclick=e=>{const b=e.target.closest('[data-cm]');if(b)setCamMode(b.dataset.cm)};
$('#camLib').onclick=()=>{const m=cam.mode;closeCam();(m==='label'?$('#fLbl'):m==='menu'?$('#fMenu'):$('#fScanUp')).click()};
$('#camType').onclick=()=>{closeCam();barMsg('');setTimeout(()=>$('#bcCode').focus(),300)};

/* ---------- food search ---------- */
const AR_N=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064A').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const v=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=v[0];v[0]=i;for(let j=1;j<=b.length;j++){const t=v[j];v[j]=Math.min(v[j]+1,v[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return v[b.length]}
function matchScore(q,hay,exact){
  const H=AR_N(hay),Q=AR_N(q);if(!Q)return 0;if(H.includes(Q))return 10+(H.startsWith(Q)?3:0);
  const words=H.split(' ');let sc=0;
  for(const t of Q.split(' ')){let best=0;
    for(const w of words){if(t.length>=2&&w.startsWith(t))best=Math.max(best,3);else if(!exact&&t.length>=4){const dd=Math.min(lev(t,w),lev(t,w.slice(0,t.length)));if(dd<=1)best=Math.max(best,2.5);else if(dd<=2&&t.length>=7&&w.length>=5)best=Math.max(best,1.5)}}
    if(!best)return 0;sc+=best}
  return sc;
}
// the built-in foods, with their names spelled one way once: a name that is the word itself comes before one that only contains it
let FX=null;const noAl=t=>t.replace(/(^| )ال(?=\p{L}{2})/gu,'$1');
const foodIx=()=>FX||(window.FOODS?FX=window.FOODS.map(f=>({f,a:[noAl(AR_N(f[1])),noAl(AR_N(f[2]))],w:noAl(AR_N(f[1]+' '+f[2]+' '+f[10]))})):[]);
// the plain food comes first: "chicken" is grilled chicken before chicken soup, "رز" is white rice before chicken with rice
const PLAINF=new Set('rice egg-boiled egg-fried chicken-breast beef-lean fish-white tuna pita bread-white milk yogurt white-cheese banana apple orange dates oats potato pasta salad black-coffee tea-sugar oj cola olive-oil peanut-butter almonds fries lentil-soup honey sugar butter cucumber tomato'.split(' '));
// eggs -> egg, tomatoes -> tomato, بيضات -> بيض
const sing=t=>/^[a-z]{3,}(o|sh|ch|x)es$/.test(t)?t.slice(0,-2):/^[a-z]{3,}[^s]s$/.test(t)?t.slice(0,-1):/^\p{L}{3,}ات$/u.test(t)?t.slice(0,-2):t;
function findFoods(q,n=12){const Q0=noAl(AR_N(q)),Q=Q0.split(' ').map(sing).join(' ');if(!Q)return [];let L=[];
  const score=(x,exact)=>{let b=0;for(const a of x.a)for(const w of [Q0,Q])b=Math.max(b,a===w?30:a.startsWith(w+' ')?24-a.length/200:a.startsWith(w)?20-a.length/200:(' '+a).includes(' '+w)?15-a.length/200:0);b||=matchScore(Q,x.w,exact);return b?b+(PLAINF.has(x.f[0])?12:0):0};
  for(const x of foodIx()){const k=score(x,true);if(k)L.push([k,x.f])}
  if(L.length<3){const had=new Set(L.map(x=>x[1]));for(const x of foodIx())if(!had.has(x.f)){const k=matchScore(Q,x.w);if(k)L.push([k/2,x.f])}}
  return L.sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
// "3 eggs", "200 g rice", "نص كيلو دجاج", "بيضتين": the amount is taken out of the words and the rest is searched
const W_NUM={half:.5,quarter:.25,a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,'نص':.5,'نصف':.5,'ربع':.25,'ثلث':.33,'واحد':1,'واحده':1,'وحده':1,'اثنين':2,'اثنان':2,'اتنين':2,'ثنتين':2,'ثلاث':3,'ثلاثه':3,'تلات':3,'تلاته':3,'اربع':4,'اربعه':4,'خمس':5,'خمسه':5,'ست':6,'سته':6,'سبع':7,'سبعه':7,'ثمان':8,'ثمانيه':8,'تمن':8,'تسع':9,'تسعه':9,'عشر':10,'عشره':10},
  W_G={g:1,gr:1,gm:1,gram:1,grams:1,kg:1000,kilo:1000,'غ':1,'غم':1,'جم':1,'جرام':1,'غرام':1,'جرامات':1,'غرامات':1,'كغ':1000,'كجم':1000,'كيلو':1000,ml:1,'مل':1,l:1000,liter:1000,litre:1000,'لتر':1000,oz:28},
  W_U={cup:'cup',cups:'cup','كوب':'cup','اكواب':'cup','كاس':'cup','كاسه':'cup',tbsp:'tbsp',tablespoon:'tbsp',tablespoons:'tbsp','ملعقه':'tbsp','ملاعق':'tbsp',tsp:'tsp',teaspoon:'tsp',teaspoons:'tsp',piece:'x',pieces:'x',slice:'x',slices:'x',plate:'x',plates:'x',bowl:'x',bowls:'x',can:'x',cans:'x',scoop:'x',scoops:'x',serving:'x',servings:'x','حبه':'x','حبات':'x','حبوب':'x','قطعه':'x','قطع':'x','شريحه':'x','شرائح':'x','صحن':'x','صحون':'x','طبق':'x','اطباق':'x','وعاء':'x','رغيف':'x','ارغفه':'x','علبه':'x','علب':'x','سيخ':'x','اسياخ':'x','سكوب':'x','حصه':'x','حصص':'x'};
function amountOf(q){let n=null,g=0,u='';const digits=String(q||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/½/g,' 0.5 ').replace(/¼/g,' 0.25 ').replace(/¾/g,' 0.75 ').replace(/(\d)\/(\d)/g,(m,a,b)=>+b?String(a/b):m).replace(/٫/g,'.').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*(kg|kilo|grams?|gm|gr|g|ml|l|oz|كيلو|كغ|كجم|غرام|جرام|غم|جم|غ|مل|لتر)(?![\p{L}\d])/giu,'$1 $2');
  const rest=[];for(const raw of digits.split(/\s+/)){const t=/^\d*\.?\d+$/.test(raw)?raw:AR_N(raw);if(!t)continue;
    if(/^\d*\.?\d+$/.test(t)){if(n==null){n=+t;continue}}
    else if(t in W_NUM&&n==null&&!(t==='a'&&rest.length)){n=W_NUM[t];continue}
    else if(t[0]==='و'&&W_NUM[t.slice(1)]<1){n=(n??1)+W_NUM[t.slice(1)];continue}
    if(t in W_G&&(n!=null||W_G[t]===1000)&&!g){g=(n??1)*W_G[t];continue}
    if(t in W_U&&!u){u=W_U[t];continue}
    if(/^(of|من|مع حبه)$/.test(t))continue;
    // the Arabic dual: بيضتين = two eggs, كوبين = two cups
    const d=t.match(/^(\p{L}{2,}?)(تين|تان|ين|ان)$/u);if(d&&n==null){const st=d[1]+(d[2][0]==='ت'?'ه':'');if(st in W_U){n=2;u=W_U[st];continue}if(foodIx().some(x=>(' '+x.w+' ').includes(' '+st+' ')||(' '+x.w).includes(' '+d[1]+' '))){n=2;rest.push(st);continue}}
    rest.push(raw)}
  return {q:rest.join(' '),n,g,u}}
// how many grams that is for one food; 0 when nothing was said
function gramsFor(a,f){if(a.g)return Math.round(a.g);if(a.n==null)return 0;const sv=f[7],lab=f[8]+' '+f[9],per=(m=>m?(m[1]==='½'?.5:m[1]==='¼'?.25:m[1]==='⅔'?.67:+m[1]):1)(/^(\d+|½|¼|⅔)/.exec(f[8]))||1,one=sv/per;
  if(a.u==='tbsp')return Math.round(a.n*(/tbsp/.test(lab)?one:15));if(a.u==='tsp')return Math.round(a.n*(/tsp/.test(lab)?one:5));
  if(a.u==='cup')return Math.round(a.n*(/cup|glass/.test(f[8])?one:/رز|ارز|مكرون|rice|pasta/i.test(lab+f[1]+f[2])?160:200));
  return Math.round(a.n*one)}
const foodName=f=>lang==='ar'?f[2]:f[1];
const foodObj=f=>({code:'food:'+f[0],name:foodName(f),brand:'',serving:f[7],servingLabel:`${lang==='ar'?f[9]:f[8]} (${wu(f[7],'gw')})`,pack:0,per100:{kcal:f[3],p:f[4],c:f[5],f:f[6]},source:''});
let srTimer=null,srSeq=0,srOFF=[];
function closeSearch(){$('#searchScr').classList.remove('on');lockScroll()}
function openSearch(){closeSheet();$('#searchScr').classList.add('on');lockScroll();$('#srQ').value='';$('#srX').hidden=true;renderSearch('');setTimeout(()=>$('#srQ').focus(),280)}
$('#tSearch').onclick=openSearch;
$('#srBack').onclick=closeSearch;
$('#srQ').addEventListener('input',e=>{clearTimeout(srTimer);const q=e.target.value;$('#srX').hidden=!q;renderSearch(q);const w=amountOf(q).q;if(AR_N(w).length>=3)srTimer=setTimeout(()=>searchOFF(w),450)});
$('#srX').onclick=()=>{$('#srQ').value='';$('#srX').hidden=true;renderSearch('');$('#srQ').focus()};
$('#srQ').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}});
// foods and your own scanned products as {name, per100, g}, with the amount from the words
function quickFoods(q0,n){const A=amountOf(q0),q=A.q||q0,mine=[...D.products.values()].map(p=>[matchScore(q,p.name,true),p]).filter(x=>x[0]&&x[1].per100).sort((a,b)=>b[0]-a[0]).slice(0,2).map(([,p])=>({name:p.name,per100:p.per100,g:A.g||p.serving||100}));
  return [...mine,...findFoods(q,n).map(f=>({id:f[0],name:foodName(f),per100:{kcal:f[3],p:f[4],c:f[5],f:f[6]},g:gramsFor(A,f)||f[7]}))].slice(0,n)}
function rowHTML(kind,key,name,sub,kcal,photo,g){const k=esc(kind)+':'+esc(key);return `<div class="itr"><button class="it" data-sr="${k}"${g?` data-g="${g}"`:''}>${mealPic({name,photo})}<span style="min-width:0"><b class="nmx" dir="auto">${esc(name)}</b><small>${esc(sub)}</small></span><span class="k num">${fmt(num(kcal))}</span></button><button class="srq" data-qadd="${k}"${g?` data-g="${g}"`:''} aria-label="${esc(T('addL')+' '+name)}"><svg class="i"><use href="#i-plus"/></svg></button></div>`}
function renderSearch(q0){
  const A=amountOf(q0),q=A.q||q0,Q=AR_N(q),el=$('#srRes');
  if(!Q){const favs=[...D.favs.values()].slice(0,8);
    el.innerHTML=(favs.length?`<h4>${esc(T('srYours'))}</h4>`+favs.map(f=>rowHTML('fav',f.id,f.name,'',f.kcal)).join(''):'')+`<p class="empty2">${esc(T('srNone'))}</p>`;return}
  const mine=[],seen=new Set();
  for(const f of D.favs.values()){const s=matchScore(q,f.name);if(s){mine.push([s+1,rowHTML('fav',f.id,f.name,'★',f.kcal)]);seen.add(AR_N(f.name))}}
  for(const [k,m] of mealNames()){if(seen.has(k))continue;seen.add(k);const s=matchScore(q,m.name);if(s)mine.push([s,rowHTML('meal',m.id,m.name,m.date===dkey(new Date())?T('todayW'):new Date(m.date+'T12:00').toLocaleDateString(loc(),{day:'numeric',month:'long'}),m.kcal,m.photo)])}
  for(const r of D.recipes.values()){const s=matchScore(q,r.name);if(s)mine.push([s+1,rowHTML('rcp',r.id,r.name,T('perServing'),r.per?.kcal)])}
  for(const p of D.products.values()){const s=matchScore(q,p.name+' '+(p.brand||''));if(s)mine.push([s,rowHTML('prod',p.id,p.name,(p.brand?p.brand+' · ':'')+T('per100'),p.per100?.kcal)])}
  mine.sort((a,b)=>b[0]-a[0]);
  const common=findFoods(q);
  const offH=srOFF.filter(x=>x.q===Q).flatMap(x=>x.items);
  el.innerHTML=(mine.length?`<h4>${esc(T('srYours'))}</h4>`+mine.slice(0,6).map(x=>x[1]).join(''):'')+
    (common.length?`<h4>${esc(T('srCommon'))}</h4>`+common.map(f=>{const o=foodObj(f),g=gramsFor(A,f);return rowHTML('food',f[0],o.name,g?(A.g?wu(fmt(g),'gw'):`${fN(A.n)} × ${(lang==='ar'?f[9]:f[8]).replace(/^(1|½|¼|⅔|\d+) /,'')} (${wu(fmt(g),'gw')})`):o.servingLabel,f[3]*(g||f[7])/100,null,g)}).join(''):'')+
    (offH.length?`<h4>${esc(T('srPacked'))}</h4>`+offH.map((p,i)=>rowHTML('off',Q+'|'+i,p.name,(p.brand?p.brand+' · ':'')+T('per100'),p.per100.kcal)).join(''):'')+
    (!mine.length&&!common.length&&!offH.length?`<p class="empty2">${esc(T('srNoRes'))}</p>`:'')+
    `<button class="ask" id="srAsk"><svg class="i"><use href="#i-spark"/></svg><span>${esc(T('srAsk')(q0.trim()))}</span></button>`;
}
const fN=n=>String(+(+n).toFixed(2));
// your meals by name, the latest of each, newest first: rebuilt only when a meal changes
function mealNames(){if(!nameIx){nameIx=new Map();for(const m of mealsArr().sort((a,b)=>(b.at||0)-(a.at||0))){const k=AR_N(m.name);if(k&&!nameIx.has(k))nameIx.set(k,m)}}return nameIx}
async function searchOFF(q){
  const Q=AR_N(q),seq=++srSeq;
  try{
    const r=await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=8&fields=code,product_name,product_name_ar,brands,nutriments,serving_quantity,product_quantity`);
    const j=await r.json();if(seq!==srSeq)return;
    const items=(j.products||[]).map(p=>{const n=p.nutriments||{},k=+n['energy-kcal_100g']||(+n.energy_100g?+n.energy_100g/4.184:0);if(!k)return null;
      return {code:String(p.code||''),name:String((lang==='ar'&&p.product_name_ar)||p.product_name||'').trim(),brand:String(p.brands||'').split(',')[0].trim(),serving:+p.serving_quantity>0?+p.serving_quantity:0,pack:parseFloat(p.product_quantity)>0?parseFloat(p.product_quantity):0,per100:{kcal:Math.round(k),p:+n.proteins_100g||0,c:+n.carbohydrates_100g||0,f:+n.fat_100g||0},source:p.code?'https://world.openfoodfacts.org/product/'+encodeURIComponent(p.code):''}}).filter(x=>x&&x.name).slice(0,6);
    srOFF=srOFF.filter(x=>x.q!==Q).concat({q:Q,items}).slice(-10);
    if(AR_N(amountOf($('#srQ').value).q)===Q)renderSearch($('#srQ').value);
  }catch{}
}
$('#srRes').addEventListener('click',async e=>{
  const ask=e.target.closest('#srAsk');
  if(ask){
    const q=$('#srQ').value.trim();if(!q)return;ask.innerHTML=`<span class="spin"></span> ${esc(T('analyzingT'))}…`;ask.disabled=true;
    try{const r=await api('food',{query:q});const o=(r.options||[]).find(x=>x&&x.per100);if(!o)throw{message:T('srNoRes')};
      const sg=+o.serving_g>0?+o.serving_g:0;
      const p={code:'ai:'+Date.now(),name:String(o.name||q),brand:'',serving:sg,servingLabel:o.serving_name&&sg?`${o.serving_name} (${wu(sg,'gw')})`:'',pack:0,per100:{kcal:+o.per100.kcal||0,p:+o.per100.protein||0,c:+o.per100.carbs||0,f:+o.per100.fat||0},source:''};
      closeSearch();openProduct(p);
    }catch(err){toast(errMsg(err))}finally{renderSearch($('#srQ').value)}
    return;
  }
  // the plus logs it at once with the amount shown; the row itself opens it to change the amount first
  const qa=e.target.closest('[data-qadd]'),it=qa||e.target.closest('[data-sr]');if(!it)return;const [kind,key]=(qa?it.dataset.qadd:it.dataset.sr).split(/:(.+)/),G=+it.dataset.g||0;
  let p=null;
  if(kind==='food'){const f=(window.FOODS||[]).find(x=>x[0]===key);if(f)p=foodObj(f)}
  else if(kind==='off'){const [Q,i]=key.split('|');p=srOFF.find(x=>x.q===Q)?.items[+i]}
  else if(kind==='prod')p=D.products.get(key);
  else if(kind==='rcp'){const r=D.recipes.get(key);if(r){closeSearch();go('home');quickLog({name:r.name,...r.per})}return}
  else{const m=kind==='fav'?D.favs.get(key):D.meals.get(key);if(m){closeSearch();go('home');quickLog(m)}return}
  if(p&&qa){const g=G||p.serving||100;qa.classList.add('done');qa.innerHTML='<svg class="i"><use href="#i-check"/></svg>';qa.disabled=true;navigator.vibrate?.(10);logProduct(p,g);return}
  if(p){closeSearch();openProduct(p,G)}
});


/* ---------- activity (Apple Health via Shortcut) ---------- */
// on the iPhone the line "last sync" is a button: it runs the Luqma Sync shortcut, and the new numbers are fetched on the way back
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent);let syncAsked=0;
$('#actSync').addEventListener('click',e=>{if(!e.target.closest('#actNow'))return;syncAsked=Date.now();snd('tap');location.href='shortcuts://run-shortcut?name='+encodeURIComponent('Luqma Sync')});
function lastHealth(){let best=null;for(const d of D.days.values())if(d.healthAt&&(!best||d.healthAt>best))best=d.healthAt;return best}
function ago(iso){const s=(Date.now()-new Date(iso).getTime())/1000;if(s<90)return lang==='ar'?'الآن':'just now';if(s<3600)return Math.round(s/60)+(lang==='ar'?' د':' min ago');if(s<86400)return Math.round(s/3600)+(lang==='ar'?' س':' h ago');return new Date(iso).toLocaleDateString(loc(),{day:'numeric',month:'short'})}
function renderActivity(k,dd){
  const any=lastHealth();
  $('#aSteps').textContent=dd.steps!=null?fmt(dd.steps):'–';$('#aKcal').textContent=dd.activeKcal!=null?fmt(dd.activeKcal):'–';{const sm=sleepMins(dd);$('#aSleep').textContent=sm?hmTxt(sm):'–'}
  const sy=dd.healthAt?T('synced2')(ago(dd.healthAt)):any?'':T('notSynced');
  if(any&&IOS&&k===dkey(new Date()))$('#actSync').innerHTML=`<button id="actNow" aria-label="${esc(T('syncNow'))}">${ico('refresh')}${esc(sy||T('syncNow'))}</button>`;else $('#actSync').textContent=sy;
  // nothing is shown until Apple Health has synced at least once
  const lock=!any,made=!!profile?.healthHash;$('.sec-act').classList.toggle('locked',lock);$('#actLock').hidden=!lock;if(lock){$('#actLockT').textContent=T(made?'alT2':'alT');$('#actLockS').textContent=T(made?'alS2':'alS');$('#actConnect').textContent=T(made?'alB2':'connectHealth')}
  $('#aWork').innerHTML=(dd.workouts||[]).map(w=>`<div class="wk2"><span>${esc(w.name||'Workout')}</span><span class="mut">${[w.minutes&&wu(fmt(w.minutes),'min'),w.kcal&&wu(fmt(w.kcal),'kcal')].filter(Boolean).join(' · ')}</span></div>`).join('');
  $('#healthV').textContent=any?ago(any):T('notSynced');
}
let shownKey='';
function openHealth(){closeSheet();drawHealth();$('#healthScr').classList.add('on');lockScroll()}
$('#healthBtn').onclick=openHealth;$('#actConnect').onclick=openHealth;
$('#hsBack').onclick=()=>{$('#healthScr').classList.remove('on');lockScroll();shownKey=''};
document.addEventListener('click',e=>{if(e.target.closest('#wgScr [data-back]'))wgKey=''},true);
function cpRow(label,val){return `<div class="mut" style="font-size:13px;font-weight:700;margin-top:10px">${esc(label)}</div><div class="cp"><code>${esc(val)}</code><button data-copy="${esc(val)}">${esc(T('copy'))}</button></div>`}
function drawHealth(){
  const url=location.origin+'/api/health',last=lastHealth(),ar=lang==='ar',has=!!profile?.healthHash;
  const steps=ar?[
    'في تطبيق <b>Mi Fitness</b> (أو Zepp Life): الملف ← حسابات الجهات الخارجية ← <b>Apple Health</b>، وفعّل الخطوات والطاقة النشطة والنوم.',
    'افتح تطبيق <b>الاختصارات</b> ← <b>+</b> ← سمّه <b>Luqma Sync</b>.',
    'أضف <b>Find Health Samples</b>: النوع <b>Steps</b>، تاريخ البدء <b>Today</b>. ثم <b>Calculate Statistics</b> ← <b>Sum</b>.',
    'كرّر نفس الخطوتين للنوع <b>Active Energy</b>.',
    '<span id="slStep"></span>للنوم: أضف <b>Find Health Samples</b> بالنوع <b>Sleep</b> وتاريخ البدء <b>in the last 1 day</b>. لا تضف فلاتر أخرى، ولا Duration ولا Sum.',
    'أضف <b>Get Contents of URL</b>: الرابط أدناه، Method: <b>POST</b>، Headers: <b>Authorization</b> = المفتاح أدناه، Request Body: <b>JSON</b> بالحقلين <b>steps</b> و <b>active_kcal</b>، واختر لكل منهما ناتج Sum المناسب.',
    'أضف ثلاثة حقول نصية (Text) للنوم: <b>sleep_from</b> و <b>sleep_to</b> و <b>sleep_kind</b>. ضع في كل منها متغيّر <b>Health Samples</b> الخاص بخطوة النوم، ثم اضغط عليه واختر <b>Start Date</b> للأول و <b>End Date</b> للثاني و <b>Value</b> للثالث. للتاريخين اختر Date Format: <b>ISO 8601</b> وفعّل <b>Include ISO 8601 Time</b>. واحذف حقل <b>sleep</b> القديم إن وُجد.',
    'في إعدادات الآيفون: <b>التطبيقات</b> ← <b>الاختصارات</b> ← <b>متقدم</b> ← فعّل <b>السماح بمشاركة كميات كبيرة من البيانات</b>. النوم يصل على شكل قطع كثيرة، ومن دون هذا الخيار يوقف الآيفون الاختصار.',
    'شغّل الاختصار مرة واسمح بالوصول إلى الصحة. سيظهر نشاطك في لقمة.',
    'لتعمل المزامنة وحدها عدة مرات في اليوم: تبويب <b>الأتمتة</b> ← <b>+</b> ← <b>التطبيق</b> ← اختر <b>Mi Fitness</b> والتطبيقات التي تفتحها كثيراً ← <b>عند الفتح</b> ← <b>تشغيل فوراً</b> ← اختر Luqma Sync. تُقرأ بيانات الصحة والآيفون مفتوح فقط، لذلك هذا أضمن من ساعة محددة.',
    'ويمكنك أيضاً إضافة أوقات: <b>+</b> ← <b>وقت من اليوم</b>، واحدة لكل وقت (مثلاً 8 ص و 1 م و 6 م و 11 م).'
  ]:[
    'In <b>Mi Fitness</b> (or Zepp Life): Profile → Third-party accounts → <b>Apple Health</b>, and turn on Steps, Active energy and Sleep.',
    'Open the <b>Shortcuts</b> app → <b>+</b> → name it <b>Luqma Sync</b>.',
    'Add <b>Find Health Samples</b>: Type <b>Steps</b>, Start Date is <b>Today</b>. Then add <b>Calculate Statistics</b> → <b>Sum</b>.',
    'Repeat those two actions for <b>Active Energy</b>.',
    '<span id="slStep"></span>For sleep: add <b>Find Health Samples</b> with Type <b>Sleep</b> and Start Date <b>in the last 1 day</b>. No other filters, and no Duration or Sum.',
    'Add <b>Get Contents of URL</b>: the URL below, Method <b>POST</b>, Headers: <b>Authorization</b> = the key below, Request Body <b>JSON</b> with fields <b>steps</b> and <b>active_kcal</b>, each set to the matching Sum.',
    'Add three Text fields for sleep: <b>sleep_from</b>, <b>sleep_to</b> and <b>sleep_kind</b>. Put the sleep step’s <b>Health Samples</b> in each one, then tap it and pick <b>Start Date</b> for the first, <b>End Date</b> for the second and <b>Value</b> for the third. For the two dates, set Date Format to <b>ISO 8601</b> and turn on <b>Include ISO 8601 Time</b>. Delete the old <b>sleep</b> field if you have one.',
    'In iPhone Settings: <b>Apps</b> → <b>Shortcuts</b> → <b>Advanced</b> → turn on <b>Allow Sharing Large Amounts of Data</b>. Sleep arrives in many small pieces, and without this iPhone stops the shortcut.',
    'Run the shortcut once and allow Health access. Your activity appears in Luqma.',
    'To sync by itself many times a day: <b>Automation</b> tab → <b>+</b> → <b>App</b> → pick <b>Mi Fitness</b> and the apps you open most → <b>Is Opened</b> → <b>Run Immediately</b> → choose Luqma Sync. Health can only be read while the iPhone is unlocked, so this is safer than a fixed time.',
    'You can add times as well: <b>+</b> → <b>Time of Day</b>, one for each time (e.g. 8 AM, 1 PM, 6 PM, 11 PM).'
  ];
  $('#hsBody').innerHTML=`<p class="mut" style="margin:4px 4px 12px">${esc(T('hsIntro'))}</p>
   <div class="card" style="font-weight:600">${last?esc(T('hsLast')(ago(last))):esc(T('hsNever'))}</div>
   ${shownKey?`<div class="note">${esc(T('hsKeyShown'))}</div>${cpRow('URL',url)}${cpRow('Authorization','Bearer '+shownKey)}`:`<button class="btn" id="hsKey" style="margin-top:12px">${esc(has?T('hsKeyNew'):T('hsKeyBtn'))}</button>`}
   <h3 style="font-size:18px;margin:22px 4px 4px">${esc(T('hsStepsT'))}</h3>
   <ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
   <h3 style="font-size:18px;margin:26px 4px 4px">${esc(T('hkOutT'))}</h3>
   <p class="mut" style="margin:4px 4px 10px">${esc(T('hkOutS'))}</p>
   ${cpRow('URL',location.origin+'/api/hkmeals')}
   <ol>${(ar?[
    'افتح <b>الاختصارات</b> ← <b>+</b> ← سمّه <b>Luqma to Health</b>.',
    'أضف <b>Get Contents of URL</b>: الرابط أعلاه، Method: <b>GET</b>، Headers: <b>Authorization</b> = نفس المفتاح.',
    'أضف <b>Get Dictionary Value</b>: المفتاح <b>meals</b>. ثم <b>Repeat with Each</b>.',
    'داخل التكرار: <b>Get Dictionary Value</b> للمفتاح <b>kcal</b> من Repeat Item، ثم <b>Log Health Sample</b>: النوع <b>Dietary Energy</b>، القيمة = الناتج، التاريخ = قيمة <b>time</b>.',
    'كرّر الخطوة للمفاتيح <b>protein</b> (Protein) و <b>carbs</b> (Carbohydrates) و <b>fat</b> (Total Fat).',
    'تبويب <b>الأتمتة</b> ← <b>وقت من اليوم</b> (مثلاً 3 م و 10 م) ← <b>تشغيل فوراً</b>. كل وجبة تُرسل مرة واحدة فقط.'
   ]:[
    'Open <b>Shortcuts</b> → <b>+</b> → name it <b>Luqma to Health</b>.',
    'Add <b>Get Contents of URL</b>: the URL above, Method <b>GET</b>, Headers: <b>Authorization</b> = the same key.',
    'Add <b>Get Dictionary Value</b> for key <b>meals</b>, then <b>Repeat with Each</b>.',
    'Inside the repeat: <b>Get Dictionary Value</b> for <b>kcal</b> from Repeat Item, then <b>Log Health Sample</b>: Type <b>Dietary Energy</b>, Value = that result, Date = the <b>time</b> value.',
    'Do the same for <b>protein</b> (Protein), <b>carbs</b> (Carbohydrates) and <b>fat</b> (Total Fat).',
    '<b>Automation</b> tab → <b>Time of Day</b> (e.g. 3 PM and 10 PM) → <b>Run Immediately</b>. Each meal is sent only once.'
   ]).map(s=>`<li>${s}</li>`).join('')}</ol>`;
}
async function newHealthKey(){
  const b=new Uint8Array(24);crypto.getRandomValues(b);
  const tok='lq_'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');
  await direct('put','healthkey',hash,{created:nowISO()});if(profile?.healthHash)await direct('del','healthkey',profile.healthHash).catch(()=>{});
  profile={...(profile||{}),healthHash:hash};await saveSettings();return tok;
}
$('#hsBody').addEventListener('click',async e=>{
  if(e.target.closest('#hsKey')){const b=e.target.closest('#hsKey');b.disabled=true;try{shownKey=await newHealthKey()}catch{toast(T('saveFail'))}drawHealth();return}
  const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent=T('copied');setTimeout(()=>c.textContent=T('copy'),1500)}catch{const rng=document.createRange();rng.selectNodeContents(c.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(rng)}}
});

/* ---------- weight ---------- */
let wv=70;
$('#logWBtn').onclick=()=>{const ws=[...D.weights.values()].sort((a,b)=>a.date<b.date?-1:1);wv=+(D.weights.get(dkey(day))?.kg||ws.at(-1)?.kg||profile?.weight||70);$('#wVal').textContent=wv.toFixed(1);$('#wDate').textContent=day.toLocaleDateString(loc(),{day:'numeric',month:'short'});sheet('#wSheet')};
let wHold=null;
const wStep=d=>{wv=Math.max(20,Math.round((wv+d)*10)/10);$('#wVal').textContent=wv.toFixed(1)};
for(const [id,d] of [['#wDn',-.1],['#wUp',.1]]){const b=$(id);b.onpointerdown=()=>{wStep(d);clearInterval(wHold);let n=0;wHold=setInterval(()=>{if(++n>4)wStep(d)},90)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearInterval(wHold)}
$('#wSave').onclick=async()=>{const k=dkey(day);try{await put('weights',k,{date:k,kg:wv});closeSheet()}catch{toast(T('saveFail'))}};

/* ---------- profile ---------- */
$('#langBtn').onclick=()=>setLang(lang==='ar'?'en':'ar');
$('#outBtn').onclick=async()=>{if(!sb)return;const me=uid,b=$('#outBtn');b.disabled=true;await Promise.race([flush(),new Promise(r=>setTimeout(r,4000))]);const all=!OUT.size;
  try{await sb.auth.signOut({scope:'local'});if(all)await DB.wipe(me)}catch{}b.disabled=false};
$('#replanBtn').onclick=()=>startOb(1);
$('#csvBtn').onclick=()=>{
  const rows=[['date','time','meal','name','kcal','protein_g','carbs_g','fat_g','source']];
  for(const m of mealsArr().sort((a,b)=>(a.at||0)-(b.at||0)))rows.push([m.date,m.at?new Date(m.at).toTimeString().slice(0,5):'',m.meal,m.name,num(m.kcal),num(m.p),num(m.c),num(m.f),m.src||'']);
  rows.push([]);rows.push(['date','weight_kg','water_glasses']);
  for(const d of [...new Set([...D.weights.keys(),...D.days.keys()])].sort())rows.push([d,D.weights.get(d)?.kg??'',D.days.get(d)?.water??'']);
  const csv=rows.map(r=>r.map(v=>{const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download=`luqma-${dkey(new Date())}.csv`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
};
let installEvt=null;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('#instBtn').hidden=false});
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!standalone)$('#instBtn').hidden=false;
$('#instBtn').onclick=async()=>{if(installEvt){installEvt.prompt();await installEvt.userChoice;installEvt=null;$('#instBtn').hidden=true}else toast(T('iosInstall'))};

/* ---------- onboarding ---------- */
const ob={i:0,d:{name:'',goal:'lose',sex:'male',age:25,height:175,weight:75,act:1.375,pace:.5,goalW:70}};
const ACTS=[[1.2,'act1'],[1.375,'act2'],[1.55,'act3'],[1.725,'act4']];
// the weight that gives a body mass index at this height
const bmiW=(h,b)=>Math.ceil(b*(h/100)**2*10)/10;
// losing weight is only planned for adults who are not already light for their height
function safeGoal(d){if(d.goal!=='lose')return {goal:d.goal};if(+d.age<18)return {goal:'maintain',why:'obYoung'};if(+d.height&&+d.weight<bmiW(+d.height,18.5))return {goal:'maintain',why:'obLight'};return {goal:'lose'}}
// what is wrong with the numbers on this page, if anything
function obCheck(cur,d){const bad=(v,lo,hi)=>!(+v>=lo&&+v<=hi);
  if(cur==='body'){if(+d.age>0&&+d.age<13)return T('obAge13');if(bad(d.age,13,100)||bad(d.height,120,230)||bad(d.weight,30,300))return T('obBad')}
  if(cur==='goalW'){const lo=bmiW(+d.height,18.5);if(d.goal==='lose'&&+d.goalW<lo){d.goalW=lo;return T('obLow')(wu(lo,'kg'))}if(bad(d.goalW,30,300)||d.goal==='lose'&&+d.goalW>=+d.weight||d.goal==='gain'&&+d.goalW<=+d.weight)return T('obBadGoal')(T(d.goal==='lose'?'obLess':'obMoreW'))}
  return ''}
function plan(d0){const d={...d0,goal:safeGoal(d0).goal};
  const bmr=10*d.weight+6.25*d.height-5*d.age+(d.sex==='male'?5:-161);
  let k=bmr*d.act;if(d.goal==='lose')k-=d.pace*7700/7;if(d.goal==='gain')k+=d.pace*7700/7*.6;
  k=Math.round(Math.max(d.sex==='male'?1500:1200,k)/10)*10;
  const p=Math.round(d.weight*(d.goal==='maintain'?1.6:1.8)),f=Math.round(k*.27/9),c=Math.max(0,Math.round((k-p*4-f*9)/4));
  return {kcal:k,p,c,f};
}
function obSteps(){const s=['welcome',...(profile?.name?[]:['name']),'goal','sex','body','act'];if(safeGoal(ob.d).goal!=='maintain')s.push('pace','goalW');s.push('plan');return s}
// overlays fade up when they leave instead of vanishing
function leave(el,then){if(el.hidden)return then?.();if(RM()||document.hidden||!el.animate){el.hidden=true;return then?.()}
  el.style.pointerEvents='none';let ended=false;const fin=()=>{if(ended)return;ended=true;el.hidden=true;el.style.pointerEvents='';a.cancel();then?.()},a=el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px)'}],{duration:380,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});a.onfinish=fin;setTimeout(fin,520)}
// Rumanah on a page. 'hello': a picture at once, and she waves as soon as her small sheet is there; the others are still pictures
const POSE={gym:['hi-gym',600,871],sit:['sit',420,341],sorry:['sorry',330,572],yay:['yay',420,408],hi:['hi',264,276]},pose=(k,c='')=>`<img class="pose ${c}" src="/w/${POSE[k][0]}-1.webp" width="${POSE[k][1]}" height="${POSE[k][2]}" alt="" decoding="async">`;
function alive(el,kind){if(!el||el.dataset.pose===kind&&el.firstChild)return;el.dataset.pose=kind;if(kind==='gym'){el.innerHTML=pose('gym');return}
  el.innerHTML=`<span class="rmh"><canvas aria-hidden="true"></canvas>${pose('hi')}</span>`;if(!window.Face||RM())return;
  const f=new Face(el.querySelector('canvas'),'hi');f.temp=true;f.idle=()=>'wave';el.firstChild.onclick=()=>{f.play('wave');snd('hi')};setTimeout(()=>f.load().then(()=>{if(f.cv.isConnected)f.play('wave')}).catch(()=>{}),kind==='ask'?0:350)}
// one page slides out, the next slides in; d: 1 forward, -1 back
function slide(el,d,draw){if(RM()||!el.animate){draw();return}if(el._sl)return;el._sl=true;const k=lang==='ar'?-1:1;
  const a=el.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-d*k*26}px)`}],{duration:170,easing:'ease-in',fill:'forwards'});let ended=false;
  const nx=()=>{if(ended)return;ended=true;a.cancel();draw();el.scrollTop=0;el._sl=false;el.animate([{opacity:0,transform:`translateX(${d*k*38}px)`},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.25,1)'})};a.onfinish=nx;setTimeout(nx,260)}
function startOb(i=0){ob.i=i;if(profile)Object.assign(ob.d,profile);$('#ob').hidden=false;drawOb()}
function drawOb(){
  const st=obSteps(),cur=st[ob.i],d=ob.d;
  $('#obBar').style.width=(ob.i/(st.length-1))*100+'%';
  $('#obBack').style.visibility=ob.i?'visible':'hidden';$('#obSkip').hidden=cur==='plan';
  $('#obNext').textContent=cur==='welcome'?T('obStart'):cur==='plan'?T('letsGo'):T('continue');
  const opt=(k,v,l,s)=>`<button class="opt ${d[k]==v?'on':''}" data-k="${k}" data-v="${v}"><span>${esc(T(l))}${s?`<small>${esc(T(s))}</small>`:''}</span></button>`;
  let h='';
  if(cur==='welcome')h=`<div class="welcome"><div class="alive" aria-hidden="true"></div><div class="lg">${lang==='ar'?'لقمة':'Luqma'}</div><h2>${esc(T('obWelcome'))}</h2><p class="mut">${esc(T('obWelcomeS'))}</p><div class="seg" style="width:100%;margin-top:14px"><button data-lang="en" class="${lang==='en'?'on':''}">English</button><button data-lang="ar" class="${lang==='ar'?'on':''}">العربية</button></div></div>`;
  if(cur==='name')h=`<h2>${esc(T('nameT'))}</h2><p class="mut">${esc(T('nameS'))}</p><div class="fields"><label>${esc(T('nameL'))}<input type="text" maxlength="40" autocomplete="given-name" enterkeyhint="next" data-t="name" value="${esc(d.name||'')}"></label></div>`;
  if(cur==='goal')h=`<h2>${esc(T('obGoal'))}</h2><div class="opts">${opt('goal','lose','lose')}${opt('goal','maintain','maintain')}${opt('goal','gain','gain')}</div>`;
  if(cur==='sex')h=`<h2>${esc(T('obSex'))}</h2><p class="mut">${esc(T('obSexS'))}</p><div class="opts">${opt('sex','male','male')}${opt('sex','female','female')}</div>`;
  if(cur==='body')h=`<h2>${esc(T('obBody'))}</h2><div class="fields"><label>${esc(T('age'))}<input type="number" inputmode="numeric" data-f="age" value="${d.age}"></label><label>${esc(T('height'))}<input type="number" inputmode="numeric" data-f="height" value="${d.height}"></label><label>${esc(T('weightKg'))}<input type="number" inputmode="decimal" step="0.1" data-f="weight" value="${d.weight}"></label></div>`;
  if(cur==='act')h=`<h2>${esc(T('obAct'))}</h2><div class="opts">${ACTS.map(([v,l])=>opt('act',v,l,l+'s')).join('')}</div>`;
  if(cur==='pace')h=`<h2>${esc(T('obPace'))}</h2><div class="opts">${[[.25,'pace1'],[.5,'pace2'],[.75,'pace3']].map(([v,l])=>`<button class="opt ${d.pace==v?'on':''}" data-k="pace" data-v="${v}"><span>${esc(T(l))}<small>${v} ${esc(T('perWeek'))}</small></span></button>`).join('')}</div>`;
  if(cur==='goalW'){if(!d.gwSet)d.goalW=d.goal==='lose'?Math.max(bmiW(+d.height,18.5),Math.round(d.weight*.93)):Math.round(+d.weight+4);h=`<h2>${esc(T('obGoalW'))}</h2><div class="fields"><label>${esc(T('weightKg'))}<input type="number" inputmode="decimal" step="0.1" data-f="goalW" value="${d.goalW}"></label></div>`}
  if(cur==='plan'){const p=plan(d),why=safeGoal(d).why;h=`<h2>${esc(T('obPlan'))}</h2><p class="mut">${esc(T('obPlanS'))}</p>${why?`<p class="obn">${esc(T(why))}</p>`:''}<div class="plan"><span>${esc(T('calories'))}</span><b class="num">${fmt(p.kcal)}</b><div class="m"><div><strong class="num">${wu(p.p,'g')}</strong>${esc(T('proteinS'))}</div><div><strong class="num">${wu(p.c,'g')}</strong>${esc(T('carbsS'))}</div><div><strong class="num">${wu(p.f,'g')}</strong>${esc(T('fatS'))}</div></div></div>`}
  $('#obStep').innerHTML=h;if(cur==='welcome')alive($('#obStep .alive'),'hello');
}
$('#obStep').addEventListener('click',e=>{const lb=e.target.closest('[data-lang]');if(lb){setLang(lb.dataset.lang);drawOb();return}const b=e.target.closest('[data-k]');if(!b)return;const v=b.dataset.v;ob.d[b.dataset.k]=isNaN(+v)?v:+v;drawOb()});
$('#obStep').addEventListener('input',e=>{const {f,t}=e.target.dataset;if(f){ob.d[f]=+e.target.value||0;if(f==='goalW')ob.d.gwSet=1}else if(t)ob.d[t]=e.target.value.trim().slice(0,40);$('#obStep .obe')?.remove()});
// a tap on a number selects it, so typing replaces it
$('#obStep').addEventListener('focusin',e=>{if(e.target.matches('input[type=number]'))setTimeout(()=>{try{e.target.select()}catch{}},0)});
$('#obStep').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();const L=$$('#obStep input'),n=L[L.indexOf(e.target)+1];if(n)n.focus();else $('#obNext').click()}});
$('#obBack').onclick=()=>{if(ob.i>0)slide($('#obStep'),-1,()=>{ob.i--;drawOb()})};
$('#obNext').onclick=async()=>{
  const st=obSteps(),bad=obCheck(st[ob.i],ob.d);
  if(bad){drawOb();$('#obStep').insertAdjacentHTML('beforeend',`<p class="obe" role="alert">${esc(bad)}</p>`);return}
  if(st[ob.i]!=='plan'){document.activeElement?.blur?.();slide($('#obStep'),1,()=>{ob.i++;drawOb()});return}
  const p=plan(ob.d),{gwSet:_g,...pd}=ob.d,sg=safeGoal(ob.d).goal;profile={...profile,...pd,goal:sg,name:pd.name||profile?.name||''};goals={...goals,...p,goalW:sg==='maintain'?ob.d.weight:ob.d.goalW};
  leave($('#ob'),()=>firstGuide());
  try{await saveSettings();const k=dkey(todayNoon());if(!D.weights.size)await put('weights',k,{date:k,kg:ob.d.weight})}catch{}
};
$('#obSkip').onclick=async()=>{const {gwSet:_g,...pd}=ob.d;profile={...profile,...pd,name:pd.name||profile?.name||'',skipped:true};leave($('#ob'),()=>firstGuide());try{await saveSettings()}catch{}};

/* ---------- quick guide: five short pages, shown once to a new user, always skippable, and in the side menu ---------- */
const scanArt=()=>`<div class="gdsc"><img class="pose" src="/w/hi-morning-1.webp" width="600" height="692" alt="" decoding="async"><svg class="gdret" viewBox="0 0 100 100" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 28V4h24M72 4h24v24M96 72v24H72M28 96H4V72"/></svg><span class="gdtag">${esc(T('gdKarak'))} · <b class="num">120</b> ${esc(T('kcal'))}</span></div>`;
const GUIDE=[['g1','<div class="alive" data-al="hello"></div>'],['g2',scanArt],['g3',()=>`<div class="alive" data-al="ask"></div><span class="bcl big">${esc(T('cl_l'))}</span>`],['g4',()=>`<div class="gdph"><i class="st"></i><span class="mnu"><svg class="i"><use href="#i-menu"/></svg></span><span class="ln"></span><div class="mn"><b></b><b></b><b></b><b></b></div><svg class="fg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="17" fill="var(--acc)" opacity=".25"/><circle cx="30" cy="30" r="10" fill="var(--acc)"/></svg></div>`],['g5','<div class="alive" data-al="gym"></div>']];
let gdI=0;
function drawGuide(){const [k,art]=GUIDE[gdI];$('#gdV').innerHTML=`<div class="gda">${typeof art==='function'?art():art}</div><h2>${esc(T(k+'T'))}</h2><p class="mut">${esc(T(k+'S'))}</p>`;$('#gdD').innerHTML=GUIDE.map((_,i)=>`<i class="${i===gdI?'on':''}"></i>`).join('');
  $('#gdNext').textContent=T(gdI===GUIDE.length-1?'gdDone':'gdNx');$('#gdSkip').style.visibility=gdI===GUIDE.length-1?'hidden':'';const al=$('#gdV [data-al]');if(al)alive(al,al.dataset.al)}
function openGuide(){gdI=0;$('#guide').hidden=false;drawGuide()}
function firstGuide(){if(goals.guide)return;openGuide()}
function closeGuide(){leave($('#guide'));if(!goals.guide){goals={...goals,guide:1};saveSettings().catch(()=>{})}}
const gdGo=d=>{const n=gdI+d;if(n<0)return;if(n>=GUIDE.length){closeGuide();return}slide($('#gdV'),d,()=>{gdI=n;drawGuide()})};
$('#gdNext').onclick=()=>gdGo(1);$('#gdSkip').onclick=closeGuide;
{let x=null;$('#gdV').addEventListener('touchstart',e=>{x=e.touches[0].clientX},{passive:true});$('#gdV').addEventListener('touchend',e=>{if(x==null)return;const d=(e.changedTouches[0].clientX-x)*(lang==='ar'?-1:1);x=null;if(Math.abs(d)>50){const n=d<0?1:-1;if(n<0||gdI<GUIDE.length-1)gdGo(n)}},{passive:true})}

/* ---------- keyboard: a full-screen page shrinks to the space above it and the field being typed in slides into view ---------- */
function fitKeyboard(h=window.visualViewport?.height,top=window.visualViewport?.offsetTop||0){if(!h)return;const up=innerHeight-h>110;
  for(const id of ['#login','#ob','#coachScr']){const el=$(id),on=up&&(id==='#coachScr'?el.classList.contains('on'):!el.hidden);el.classList.toggle('kb',on);el.style.height=on?h+'px':'';el.style.top=on?top+'px':'';el.style.bottom=on?'auto':''}
  const f=document.activeElement;if(up&&f?.matches?.('input,textarea')&&f.closest('#login,#ob'))requestAnimationFrame(()=>f.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'}));if(up&&$('#coachScr').classList.contains('on')){const L=$('#chatL');L.scrollTop=L.scrollHeight}}
if(window.visualViewport)for(const ev of ['resize','scroll'])visualViewport.addEventListener(ev,()=>fitKeyboard());
document.addEventListener('focusin',e=>{if(e.target.closest?.('#login,#ob'))setTimeout(()=>fitKeyboard(),320)});

/* ---------- voice (Web Speech API) ---------- */
const SR=self.SpeechRecognition||self.webkitSpeechRecognition;let rec=null,listening=false;
if(SR)$('#micBtn').hidden=false;
function micUI(){$('#micBtn').classList.toggle('on',listening);$('#micTxt').textContent=listening?T('stop'):T('speak');if(!listening)$('#micLive').textContent=''}
$('#micBtn').onclick=()=>{
  if(listening){rec?.stop();return}
  rec=new SR();rec.lang=lang==='ar'?'ar-SA':'en-US';rec.interimResults=true;rec.continuous=false;
  const before=$('#descTxt').value.trim();
  rec.onresult=e=>{let fin='',mid='';for(const x of e.results){if(x.isFinal)fin+=x[0].transcript;else mid+=x[0].transcript}$('#descTxt').value=(before?before+' ':'')+fin;$('#micLive').textContent=mid};
  rec.onstart=()=>{listening=true;micUI()};rec.onend=()=>{listening=false;micUI()};rec.onerror=()=>{listening=false;micUI()};
  try{rec.start()}catch{}
};

/* ---------- auth ---------- */
let lMode='in';
function showLogin(){hideSplash();closeSheet();$('#ob').hidden=true;$('#login').hidden=false;alive($('#lBud'),'hello');$('#lMsg').textContent='';$('#lPass').value='';setMode(lMode);drawLoginLang()}
function setMode(m){lMode=m;$$('#lMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#lGo').textContent=m==='up'?T('create'):T('verify');$('#lPass').autocomplete=m==='up'?'new-password':'current-password'}
function drawLoginLang(){$$('#lLang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang))}
$('#lMode').onclick=e=>{const b=e.target.closest('[data-m]');if(b){setMode(b.dataset.m);$('#lMsg').textContent=''}};
$('#lLang').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;setLang(b.dataset.l);drawLoginLang();setMode(lMode)};
$('#lGo').onclick=async()=>{
  const m=$('#lMsg');m.classList.remove('err');if(!sb)return;
  const email=$('#lEmail').value.trim(),password=$('#lPass').value;
  if(!/^\S+@\S+\.\S+$/.test(email)){m.textContent=T('badEmail');m.classList.add('err');return}
  if(password.length<6){m.textContent=T('shortPass');m.classList.add('err');return}
  $('#lGo').disabled=true;$('#lGo').classList.add('wait');document.activeElement?.blur?.();
  try{
    if(lMode==='up'){
      const {data,error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin}});
      if(error){m.textContent=error.message;m.classList.add('err');return}
      if(!data.session){m.textContent=T('checkMail');setMode('in')}
    }else{
      const {error}=await sb.auth.signInWithPassword({email,password});
      if(error){m.textContent=T('badLogin');m.classList.add('err')}
    }
  }finally{$('#lGo').disabled=false;$('#lGo').classList.remove('wait')}
};
$('#lEmail').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#lPass').focus()}});$('#lPass').addEventListener('keydown',e=>{if(e.key==='Enter')$('#lGo').click()});
let readyFor=null;
async function start(s){
  if(uid===s.user.id)return;const me=uid=s.user.id;uEmail=s.user.email||'';uCreated=s.user.created_at||null;leave($('#login'));$('#whoami').textContent=s.user.email||'';
  const ready=()=>{hideSplash();if(readyFor!==me){readyFor=me;dispatchEvent(new Event('luqma:ready'))}};
  const had=await loadLocal();if(uid!==me)return;
  if(had){mode='local';syncUI();render();ready()}
  let ok=true;try{await pull(true);syncUI()}catch(e){ok=false;if(uid!==me)return;mode='local';render()}
  ready();navigator.storage?.persist?.().catch(()=>{});
  if(ok&&!profile&&!D.meals.size)startOb(0);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&uid&&$('#cam').hidden&&$('#anz').hidden){flush();pull().catch(()=>{});if(Date.now()-syncAsked<18e4){syncAsked=0;for(const t of [2500,7000,15000])setTimeout(()=>pull(true).catch(()=>{}),t)}}});
addEventListener('online',()=>{if(uid){tries=0;pull(true).catch(()=>{})}});


/* ---------- v2: numbers, theme, swipes, recent ---------- */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// the big number on the mountain: 4 digits are drawn smaller, and the size follows the number while it counts
function showNum(el,v){if(el.id!=='hLeft'){el.textContent=fmt(v);return}el.innerHTML=fmt(v).replace(/[,٬]/,'<i class="cm">$&</i>');el.closest('#hero')?.classList.toggle('k4',Math.round(v)>999)}
function animNum(el,to,dur){to=Math.round(to);if(el._held!=null){el._held=to;return}const from=el._v??0;el._v=to;cancelAnimationFrame(el._raf);
  const put=v=>showNum(el,v);
  if(RM()||from===to||document.hidden){put(to);return}
  const t0=performance.now(),d=dur||750;const step=n=>{const k=Math.min(1,(n-t0)/d),e=1-Math.pow(1-k,3);put(from+(to-from)*e);if(k<1)el._raf=requestAnimationFrame(step)};el._raf=requestAnimationFrame(step)}
const ACCS=[['pom','#D2364F','#FF5C74'],['indigo','#4B3FD1','#8D84FF'],['zaatar','#2F7D5B','#4CC38A'],['saffron','#D98A1C','#F2B544'],['gulf','#1E7FA0','#3FC1E6'],['qahwa','#7A5230','#C8915E']];
let ui={theme:'auto',acc:'pom'};try{Object.assign(ui,JSON.parse(localStorage.getItem('luqma.ui')||'{}'))}catch{}
// sounds used to be off until you found the switch; since version 2 of this setting they start on
const sndOn=o=>{if(o&&o.sv!==2){o.sv=2;o.sound=true}return o};sndOn(ui);
function applyTheme(anim){const r=document.documentElement;if(anim){r.classList.add('thx');clearTimeout(applyTheme.t);applyTheme.t=setTimeout(()=>r.classList.remove('thx'),450)}
  if(ui.theme==='auto')delete r.dataset.theme;else if(ui.theme==='time'){const h=new Date().getHours();r.dataset.theme=h>=20||h<6?'dark':'light';r.dataset.tod=h>=6&&h<11?'am':h>=16&&h<20?'pm':'day'}else r.dataset.theme=ui.theme;if(ui.theme!=='time')delete r.dataset.tod;if(ui.acc&&ui.acc!=='pom')r.dataset.acc=ui.acc;else delete r.dataset.acc;
  try{localStorage.setItem('luqma.ui',JSON.stringify(ui))}catch{}
  const ic=iconURL();$('#appleIcon').href=ic;const pv=$('#icoPrev');if(pv)pv.src=ic;
  requestAnimationFrame(()=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.body).backgroundColor})}
function iconURL(){const dk=ui.theme==='dark'||(ui.theme==='time'&&document.documentElement.dataset.theme==='dark')||(ui.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);return `/icons/${ui.acc||'pom'}-${dk?'d':'l'}.png`}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>applyTheme());
function drawAppearance(){
  $$('#thSeg button').forEach(b=>b.classList.toggle('on',b.dataset.th===ui.theme));
  $('#accs').innerHTML=ACCS.map(([k,l,d])=>`<button data-acc="${k}" class="${ui.acc===k?'on':''}" aria-label="${esc(T('acc_'+k))}"><i style="background:light-dark(${l},${d})"><svg class="i"><use href="#i-check"/></svg></i>${esc(T('acc_'+k))}</button>`).join('')}
function setUI(patch){const before=iconURL();ui={...ui,...patch};applyTheme(true);drawAppearance();goals={...goals,ui:{...ui}};saveSettings().catch(()=>{});if(iconURL()!==before&&navigator.standalone)toast(T('homeIconS'))}
$('#thSeg').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(b)setUI({theme:b.dataset.th})});
$('#accs').addEventListener('click',e=>{const b=e.target.closest('[data-acc]');if(b)setUI({acc:b.dataset.acc})});
function syncUI(){if(goals.ui&&(goals.ui.theme!==ui.theme||goals.ui.acc!==ui.acc)){ui={...ui,...sndOn({...goals.ui})};applyTheme(true)}}
applyTheme();

/* quick actions */
document.addEventListener('click',e=>{const b=e.target.closest('[data-qa]');if(!b)return;const a=b.dataset.qa;
  if(a==='scan')$('#tScan').click();else if(a==='search')$('#tSearch').click();else if(a==='type')$('#tDesc').click();else if(a==='recent')openRecent()});
$('#tip').addEventListener('click',e=>{if(e.target.closest('[data-tipok]')){try{localStorage.setItem('luqma.tip1','1')}catch{};$('#tip').innerHTML=''}});

/* day change with animation */
function shiftDay(n){const d=new Date(day);d.setDate(d.getDate()+n);if(d>todayNoon())return false;day=d;const w=$('#dayWrap');w.classList.remove('dl','dr');void w.offsetWidth;w.classList.add((n>0)!==(lang==='ar')?'dr':'dl');render();inkHero();navigator.vibrate?.(8);return true}

/* swipe engine (pointer events; vertical scrolling stays native) */
let swiped=0;
function swipe(el,{onMove,onEnd,filter}){let sx=0,sy=0,st=0,on=false,dec=null,id=null,tgt=null;
  el.addEventListener('pointerdown',e=>{if(e.button>0)return;tgt=filter?filter(e):el;if(!tgt)return;sx=e.clientX;sy=e.clientY;st=performance.now();on=true;dec=null;id=e.pointerId});
  el.addEventListener('pointermove',e=>{if(!on||e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;
    if(dec===null){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.3){dec='h';try{el.setPointerCapture(id)}catch{}}else if(Math.abs(dy)>10){dec='v';on=false;return}else return}
    onMove?.(tgt,dx)});
  const end=e=>{if(!on||e.pointerId!==id)return;on=false;if(dec==='h'){swiped=Date.now();onEnd(tgt,e.clientX-sx,performance.now()-st,e.type==='pointercancel')}};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
document.addEventListener('click',e=>{if(Date.now()-swiped<350){e.stopPropagation();e.preventDefault()}},true);
// day swipe on ring/macros
swipe($('#hero'),{onEnd:(t,dx,dt,c)=>{if(c||Math.abs(dx)<60)return;shiftDay(((dx<0)!==(lang==='ar'))?1:-1)}});
swipe($('#strip'),{onEnd:(t,dx,dt,c)=>{if(c||Math.abs(dx)<50)return;const n=((dx<0)!==(lang==='ar'))?7:-7;const d=new Date(day);d.setDate(d.getDate()+n);if(d>todayNoon())d.setTime(todayNoon().getTime());if(dkey(d)!==dkey(day)){day=d;const w=$('#dayWrap');w.classList.remove('dl','dr');void w.offsetWidth;w.classList.add(n>0?'dr':'dl');render()}}});
// meal swipe
swipe($('#feed'),{filter:e=>e.target.closest('.sw'),
  onMove:(w,dx)=>{w.classList.add('drag');const r=Math.abs(dx)>140?Math.sign(dx)*(140+(Math.abs(dx)-140)*.3):dx;w.querySelector('.fi').style.transform=`translateX(${r}px)`;w.dataset.dir=dx<0?'l':'r';const arm=Math.abs(dx)>100;if(arm!==w.classList.contains('arm')){w.classList.toggle('arm',arm);if(arm)navigator.vibrate?.(10)}},
  onEnd:(w,dx,dt,c)=>{w.classList.remove('drag','arm');const fi=w.querySelector('.fi'),id=w.dataset.sw;
    if(!c&&dx<-100){fi.style.transform='translateX(-110%)';setTimeout(()=>removeMeal(w,id),180)}
    else if(!c&&dx>100){fi.style.transform='';setTimeout(()=>{delete w.dataset.dir;fi.click()},220);swiped=0}
    else{fi.style.transform='';setTimeout(()=>delete w.dataset.dir,300)}}});
async function removeMeal(w,id){const m=D.meals.get(id);if(!m)return;w.style.height=w.offsetHeight+'px';void w.offsetWidth;w.classList.add('gone');w.style.height='0px';
  try{localStorage.setItem('luqma.tip1','1')}catch{}
  setTimeout(async()=>{try{await del('meals',id);const {id:_i,...rest}=m;toast(T('deletedT')+' · '+m.name,()=>{seenM?.delete(id);put('meals',id,rest)})}catch{toast(T('saveFail'))}},260)}

/* recent sheet */
function freqMeals(){const by=new Map(),cut=Date.now()-90*864e5;
  for(const m of mealsArr()){if((m.at||0)<cut&&m.at)continue;const key=(m.name||'').trim().toLowerCase();if(!key)continue;const o=by.get(key);if(!o)by.set(key,{n:1,m});else{o.n++;if((m.at||0)>(o.m.at||0))o.m=m}}
  return [...by.values()].sort((a,b)=>b.n-a.n||(b.m.at||0)-(a.m.at||0)).slice(0,20)}
// your own meals from the last 90 days that fit what the next meal should be
function fitMeals(kcal,slot){const by=new Map(),cut=Date.now()-90*864e5,name=m=>(m.name||'').trim().toLowerCase(),had=new Set(dayMeals(dkey(day)).map(name));
  for(const m of mealsArr()){const c=num(m.kcal),key=name(m);if(!key||had.has(key)||c<kcal*.55||c>kcal*1.1||m.at&&m.at<cut)continue;let o=by.get(key);if(!o)by.set(key,o={n:0,s:0,m});o.n++;if(m.meal===slot)o.s=1;if((m.at||0)>(o.m.at||0))o.m=m}
  return [...by.values()].sort((a,b)=>b.s-a.s||b.n-a.n||Math.abs(num(a.m.kcal)-kcal)-Math.abs(num(b.m.kcal)-kcal)).slice(0,8)}
function openRecent(nx){closeSheet();const y=new Date(day);y.setDate(y.getDate()-1);const ym=dayMeals(dkey(y)),slot=nx?(nx.m||'Snack'):'';
  $('#recSheet h3').textContent=nx?T('nxIdeas')(T('meals')[slot]):T('qRecent');$('#copyY').hidden=!!nx;$('#recSub').textContent=nx?T('nxFrom')(fmt(nx.kcal)):T('frequent');
  $('#copyY').disabled=!ym.length;$('#copyYT').textContent=ym.length?`${T('copyY')} (${ym.length})`:T('noYday');
  const fm=nx?fitMeals(nx.kcal,slot):freqMeals();
  $('#recList').innerHTML=fm.length?fm.map(({n,m},i)=>{
    return `<div class="ri">${mealPic(m)}<div class="tx"><b class="nmx" dir="auto">${esc(m.name)}</b><span class="num">${fmt(num(m.kcal))} ${esc(T('kcal'))}${n>1?' · '+esc(T('timesN')(n)):''}</span></div><button class="add" data-radd="${esc(m.id)}" data-rslot="${slot}" aria-label="${esc(T('added'))}"><svg class="i"><use href="#i-plus"/></svg></button></div>`}).join(''):`<p class="mut" style="text-align:center;padding:20px 10px">${esc(T(nx?'nxNone':'noRecent'))}</p>`;
  if(nx)$('#recList').insertAdjacentHTML('beforeend',`<button class="btn sec recask" data-rask="${slot}" data-k="${nx.kcal}" data-p="${nx.p||0}">${esc(T('nxAsk'))}</button>`);
  sheet('#recSheet')}
$('#recList').addEventListener('click',async e=>{const q=e.target.closest('[data-rask]');if(q){openScr('coachScr');sendChat(T('nxAskQ')(T('meals')[q.dataset.rask],q.dataset.k,+q.dataset.p>=10?q.dataset.p:0));return}
  const b=e.target.closest('[data-radd]');if(!b||b.classList.contains('done'))return;const m=D.meals.get(b.dataset.radd);if(!m)return;
  b.classList.add('done');b.innerHTML='<svg class="i"><use href="#i-check"/></svg>';navigator.vibrate?.(12);
  const id=newId(),nm={date:dkey(day),at:stampFor(),name:m.name,meal:b.dataset.rslot||defMeal(),kcal:num(m.kcal),p:num(m.p),c:num(m.c),f:num(m.f),items:m.items,photo:m.photo,src:'recent'};
  try{await put('meals',id,nm)}catch{toast(T('saveFail'))}});
$('#copyY').onclick=async()=>{const y=new Date(day);y.setDate(y.getDate()-1);const ym=dayMeals(dkey(y));if(!ym.length)return;closeSheet();const ids=[];
  for(const m of ym){const id=newId()+ids.length,{id:_i,...rest}=m,t=m.at?new Date(m.at):new Date(day);const at=new Date(day);at.setHours(t.getHours(),t.getMinutes(),0,0);ids.push(id);try{await put('meals',id,{...rest,date:dkey(day),at:at.getTime(),src:'copy'})}catch{}}
  toast(T('copiedN')(ids.length),async()=>{for(const id of ids)await del('meals',id)})};

/* splash */
const spT0=performance.now();let spDone=false;
function hideSplash(){if(spDone)return;spDone=true;
  // wait until the welcome has finished (or was tapped away), then show the page and fade it out
  // the calories stay at the start of the day until she has left, then the climb and the numbers run where they can be seen
  if(window.Film?.on){heroHold(true);Film.ready(()=>{heroHold(false)})}else window.__spWait?.(()=>{try{inkHero()}catch{}})}
setTimeout(hideSplash,4500);

$$('.scr').forEach(el=>el.addEventListener('scroll',()=>el.classList.toggle('sc',el.scrollTop>30),{passive:true}));

/* ---------- profile screens ---------- */
let uEmail='',uCreated=null;
function openScr(id){closeSheet();const el=$('#'+id);if(id==='goalScr')initGoalEd();if(id==='notifScr')drawNotif?.();if(id==='fastScr')drawFast?.();if(id==='prScr')drawPRs();if(id==='wgScr')drawWg();if(id==='stmScr')drawStampsScr();if(id==='planScr')drawPlan();if(id==='repScr'){repM=0;drawRep()}if(id==='apprScr')drawWlc();el.classList.add('on');el.scrollTop=0;lockScroll();if(id==='coachScr')drawChat()}
document.addEventListener('click',e=>{const o=e.target.closest('[data-scr]');if(o){openScr(o.dataset.scr);return}const b=e.target.closest('[data-back]');if(b){if(b.closest('#coachScr'))chatLead='';b.closest('.scr').classList.remove('on');lockScroll();render()}});
$('#planCard').onclick=()=>openScr('goalScr');
$('#pNameEd').onclick=()=>{const n=$('#pName');n.contentEditable='true';n.focus();const r=document.createRange();r.selectNodeContents(n);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)};
$('#pName').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}});
$('#pName').addEventListener('blur',async e=>{if(e.target.contentEditable!=='true')return;e.target.contentEditable='false';const v=e.target.textContent.trim().slice(0,40);profile={...(profile||{}),name:v};try{await saveSettings()}catch{}render()});
const PRESETS={bal:[30,40,30],hp:[40,35,25],lc:[35,20,45],keto:[25,5,70]};
let gEd={k:2000,p:30,c:40,preset:'custom'};
function initGoalEd(){const k=num(goals.kcal)||2000,P=num(goals.p),C=num(goals.c),F=num(goals.f),tot=P*4+C*4+F*9;
  gEd={k,p:tot?Math.round(P*4/tot*100):30,c:tot?Math.round(C*4/tot*100):40,preset:goals.preset||'custom'};
  $('#gK').value=k;$('#gW').value=(typeof waterBase==='function'?waterBase():waterGoal())/1000;$('#gGW').value=goals.goalW||profile?.goalW||'';$('#gBurn').checked=goals.eatBurn===true;drawGoalEd()}
const slV=(v,mn,mx)=>`--v:calc(13px + (100% - 26px)*${((v-mn)/(mx-mn)).toFixed(3)})`,slSet=(r,v)=>{r.style.setProperty('--v',slV(v,+r.min,+r.max).slice(4))};
// below this a plan needs a doctor or a dietitian
const kFloor=()=>profile?.sex==='female'?1200:1500;
function drawGoalEd(){const f=100-gEd.p-gEd.c,k=+$('#gK').value||gEd.k;
  $('#presets').innerHTML=['bal','hp','lc','keto','custom'].map(x=>`<button type="button" data-pre="${x}" class="${gEd.preset===x?'on':''}">${esc(T('pre_'+x))}</button>`).join('');
  const g=(pc,d)=>Math.round(k*pc/100/d);
  $('#msl').innerHTML=`<div class="bar3"><i style="width:${gEd.p}%;background:var(--pro)"></i><i style="width:${gEd.c}%;background:var(--carb)"></i><i style="width:${f}%;background:var(--fat)"></i></div>`+
   [['p','protein','--pro',gEd.p,4,10,60],['c','carbs','--carb',gEd.c,4,5,65]].map(([key,n,col,v,d,mn,mx])=>`<div><div class="h"><span style="color:var(--ink)">${esc(String(T(n)).replace(/\s*\(.*\)/,''))}</span><span class="num">${wu(g(v,d),'g')} · ${v}%</span></div><input type="range" min="${mn}" max="${mx}" value="${v}" data-m="${key}" style="--c:var(${col});${slV(v,mn,mx)}" aria-label="${esc(T(n))}"></div>`).join('')+
   `<div><div class="h"><span style="color:var(--ink)">${esc(T('fatRem'))}</span><span class="num">${wu(g(f,9),'g')} · ${f}%</span></div></div>`}
$('#presets').addEventListener('click',e=>{const b=e.target.closest('[data-pre]');if(!b)return;gEd.preset=b.dataset.pre;if(PRESETS[gEd.preset])[gEd.p,gEd.c]=PRESETS[gEd.preset];drawGoalEd()});
$('#msl').addEventListener('input',e=>{const r=e.target.closest('[data-m]');if(!r)return;let v=+r.value;if(r.dataset.m==='p'){gEd.p=Math.min(v,90-gEd.c)}else{gEd.c=Math.min(v,90-gEd.p)}gEd.preset='custom';
  slSet($('#msl [data-m=p]'),gEd.p);slSet($('#msl [data-m=c]'),gEd.c);
  const f=100-gEd.p-gEd.c,k=+$('#gK').value||gEd.k;const bar=$('#msl .bar3').children;bar[0].style.width=gEd.p+'%';bar[1].style.width=gEd.c+'%';bar[2].style.width=f+'%';
  const hs=$$('#msl .h span.num');hs[0].textContent=`${wu(Math.round(k*gEd.p/400),'g')} · ${gEd.p}%`;hs[1].textContent=`${wu(Math.round(k*gEd.c/400),'g')} · ${gEd.c}%`;hs[2].textContent=`${wu(Math.round(k*f/900),'g')} · ${f}%`;
  $$('#presets button').forEach(b=>b.classList.toggle('on',b.dataset.pre==='custom'))});
$('#msl').addEventListener('change',()=>drawGoalEd());
$('#gK').addEventListener('input',()=>drawGoalEd());
$$('.kstep [data-k]').forEach(b=>b.onclick=()=>{const v=(+$('#gK').value||0)+ +b.dataset.k;if(v<kFloor()&&+b.dataset.k<0)toast(T('kFloorT')(fmt(kFloor())));$('#gK').value=Math.max(kFloor(),Math.min(6000,v));drawGoalEd()});
$('#goalSave').onclick=async()=>{const k=Math.min(6000,Math.max(kFloor(),num($('#gK').value)||2000)),low=num($('#gK').value)<k,f=100-gEd.p-gEd.c,gw0=+$('#gGW').value||0,gwLo=profile?.height&&profile?.goal==='lose'?bmiW(+profile.height,18.5):0,gw=gw0&&gw0<gwLo?gwLo:gw0;
  goals={...goals,kcal:k,p:Math.round(k*gEd.p/400),c:Math.round(k*gEd.c/400),f:Math.round(k*f/900),preset:gEd.preset,waterMl:Math.round((Math.min(8,Math.max(.5,+$('#gW').value||2.5)))*1000),water:Math.round(Math.min(8,Math.max(.5,+$('#gW').value||2.5))*4),goalW:gw,eatBurn:$('#gBurn').checked};
  try{await saveSettings();$('#goalScr').classList.remove('on');lockScroll();render();toast(low?T('kFloorT')(fmt(k)):gw!==gw0?T('obLow')(wu(gw,'kg')):T('savedT'))}catch{toast(T('saveFail'))}};
$('#replanBtn').addEventListener('click',()=>{$('#goalScr').classList.remove('on');lockScroll()},true);


/* ---------- notifications ---------- */
const NDEF={on:false,meals:true,b:'09:30',l:'14:00',d:'20:30',su:'03:30',ift:'19:00',summary:true,st:'21:30',streak:true,weekly:true,weigh:true,wday:5,qf:'23:30',qt:'07:00'};
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
function notifOn(){return !!goals.notif?.on&&pushOK()&&Notification.permission==='granted'}
async function pushApi(body){await sbOk;const {data:{session}}=await sb.auth.getSession();const r=await fetch('/api/push',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(body)});return r.json().catch(()=>({}))}
const b64ToU8=b=>{const s=atob(b.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-b.length%4)%4));return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function enablePush(){
  const btn=$('#nEnable');if(btn)btn.disabled=true;
  try{
    const perm=await Notification.requestPermission();if(perm!=='granted'){toast(T('nDenied'));return drawNotif()}
    const reg=await navigator.serviceWorker.ready;const {publicKey}=await fetch('/api/push').then(r=>r.json());
    let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(publicKey)});
    const r=await pushApi({action:'subscribe',sub:sub.toJSON(),ua:navigator.userAgent});if(!r.ok)throw 0;
    await saveNotif({on:true});toast(T('nOnT'))
  }catch(e){toast(T('nFail'))}finally{drawNotif()}}
async function saveNotif(patch){goals={...goals,notif:{...NDEF,...(goals.notif||{}),...patch},tz:Intl.DateTimeFormat().resolvedOptions().timeZone,lang};await saveSettings()}
function drawNotif(){
  const N={...NDEF,...(goals.notif||{})},b=$('#nBody');let h='';
  const ram=!!goals.fast?.ramadan;
  if(!pushOK()||(isIOS&&!isStandalone())){
    h=`<div class="nst"><div class="bell"><svg class="i"><use href="#i-bell"/></svg></div><b>${esc(T('nHomeT'))}</b><p>${esc(T('nHomeP'))}</p><ol>${T('nHomeSteps').map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`;
  }else if(Notification.permission==='denied'){
    h=`<div class="nst"><div class="bell"><svg class="i"><use href="#i-bell"/></svg></div><b>${esc(T('nBlockedT'))}</b><p>${esc(T('nBlockedP'))}</p></div>`;
  }else if(!N.on||Notification.permission!=='granted'){
    h=`<div class="nst"><div class="bell"><svg class="i"><use href="#i-bell"/></svg></div><b>${esc(T('nOffT'))}</b><p>${esc(T('nOffP'))}</p><button class="btn" id="nEnable">${esc(T('nEnable'))}</button></div>`;
  }else{
    const tg=(k,t,sub)=>`<div class="tg"><div class="tx"><b>${esc(T(t))}</b><span>${esc(T(sub))}</span></div><label class="sw2"><input type="checkbox" data-nk="${k}" ${N[k]?'checked':''} aria-label="${esc(T(t))}"><i></i></label></div>`;
    const tm=(k,l)=>`<label><span>${esc(l)}</span><input type="time" data-nt="${k}" value="${esc(N[k])}"></label>`;
    const days=[0,1,2,3,4,5,6].map(i=>{const d=new Date(2026,0,4+i);return `<option value="${i}" ${+N.wday===i?'selected':''}>${esc(d.toLocaleDateString(loc(),{weekday:'long'}))}</option>`}).join('');
    h=`<div class="card" style="padding:4px 16px">
      <div class="tg"><div class="tx"><b>${esc(T('nAll'))}</b><span>${esc(T('nAllS'))}</span></div><label class="sw2"><input type="checkbox" data-nk="on" checked aria-label="${esc(T('nAll'))}"><i></i></label></div>
      ${tg('meals','nMeals','nMealsS')}
      <div class="tms" ${N.meals?'':'hidden'}>${ram?tm('su',T('meals').Suhoor||'Suhoor')+tm('ift',T('meals').Iftar||'Iftar'):tm('b',T('meals').Breakfast)+tm('l',T('meals').Lunch)+tm('d',T('meals').Dinner)}</div>
      ${tg('summary','nSum','nSumS')}
      <div class="tms" ${N.summary?'':'hidden'}>${tm('st',T('nAt'))}</div>
      ${tg('streak','nStreak','nStreakS')}
      ${tg('weekly','nWeekly','nWeeklyS')}
      ${tg('weigh','nWeigh','nWeighS')}
      <div class="tms" ${N.weigh?'':'hidden'}><label style="grid-column:1/-1"><span>${esc(T('nDay'))}</span><select data-nt="wday">${days}</select></label></div>
      <div class="tg" style="border-bottom:0"><div class="tx"><b>${esc(T('nQuiet'))}</b><span>${esc(T('nQuietS'))}</span></div></div>
      <div class="tms" style="border-bottom:0">${tm('qf',T('nFrom'))}${tm('qt',T('nTo'))}</div>
    </div>
    <button class="btn sec" id="nTest" style="margin-top:10px"><svg class="i"><use href="#i-bell"/></svg>${esc(T('nTest'))}</button>`;
  }
  b.innerHTML=h;
}
$('#nBody').addEventListener('click',async e=>{if(e.target.closest('#nEnable'))return enablePush();
  if(e.target.closest('#nTest')){const r=await pushApi({action:'test',lang}).catch(()=>({}));toast(r.ok?T('nTestSent'):T('nFail'))}});
$('#nBody').addEventListener('change',async e=>{const k=e.target.dataset.nk,t=e.target.dataset.nt;
  if(k){if(k==='on'&&!e.target.checked){try{const reg=await navigator.serviceWorker.ready;const s=await reg.pushManager.getSubscription();if(s){await pushApi({action:'unsubscribe',endpoint:s.endpoint});await s.unsubscribe()}}catch{}}
    await saveNotif({[k]:e.target.checked}).catch(()=>{});drawNotif()}
  else if(t){await saveNotif({[t]:t==='wday'?+e.target.value:e.target.value}).catch(()=>{})}});
// deep links from notifications
(()=>{const q=new URLSearchParams(location.search);if(!q.toString())return;history.replaceState(null,'','/');
  addEventListener('luqma:ready',()=>{if(q.get('go'))go(q.get('go'));if(q.get('add'))setTimeout(()=>$('#fab').click(),300);if(q.get('weigh'))setTimeout(()=>$('#logWBtn').click(),400)},{once:true})})();


/* ---------- weekly check-in, score, body ---------- */
const addD=(k,n)=>{const [y,m,d]=k.split('-').map(Number);const x=new Date(y,m-1,d+n,12);return dkey(x)};
function dayTot(k){return total(dayMeals(k))}
function scoreFor(endK){const gk=num(goals.kcal)||2000,gp=num(goals.p),gw=num(goals.water)||8;let lg=0,cal=0,pro=0,wat=0;
  for(let i=0;i<7;i++){const k=addD(endK,-i),ms=dayMeals(k);if(!ms.length)continue;lg++;const t=total(ms);if(Math.abs(t.kcal-gk)<=gk*.1)cal++;if(!gp||t.p>=gp*.9)pro++;if(waterMl(D.days.get(k))>=waterGoal())wat++}
  return {score:Math.round(100*(.25*lg/7+.35*cal/7+.25*pro/7+.15*wat/7)),lg,cal,pro,wat}}
function formulaTDEE(kg){const p=profile||{};if(!p.height||!p.age)return 0;const w=kg||+p.weight||70;return (10*w+6.25*p.height-5*p.age+(p.sex==='male'?5:-161))*(+p.act||1.375)}
function checkin(){const today=dkey(new Date()),from=addD(today,-28);
  const ws=[...D.weights.values()].filter(w=>+w.kg>0&&w.date>=from&&w.date<=today).sort((a,b)=>a.date<b.date?-1:1);
  const logged=[];for(let i=1;i<=21;i++){const k=addD(today,-i),t=dayTot(k);if(t.kcal>0)logged.push(t.kcal)}
  const span=ws.length>1?(new Date(ws.at(-1).date)-new Date(ws[0].date))/864e5:0;
  const ready=logged.length>=4&&ws.length>=2&&span>=4;
  if(!ready)return {ready,days:logged.length,wi:ws.length};
  const xs=ws.map(w=>(new Date(w.date)-new Date(ws[0].date))/864e5),ys=ws.map(w=>+w.kg),mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;
  const slope=xs.reduce((a,x,i)=>a+(x-mx)*(ys[i]-my),0)/(xs.reduce((a,x)=>a+(x-mx)**2,0)||1);
  const conf=logged.length>=12&&span>=14&&ws.length>=4?'high':logged.length>=7&&span>=7?'med':'low';
  const avg=logged.reduce((a,b)=>a+b)/logged.length,raw=Math.min(5000,Math.max(1100,avg-slope*7700));
  // trust the data more as it builds up; early on lean on the body formula
  const fT=formulaTDEE(ys.at(-1)),wgt=conf==='high'?1:conf==='med'?.75:.4,tdee=Math.round((fT?raw*wgt+fT*(1-wgt):raw)/10)*10;
  const pace=+profile?.pace||.5,goal=profile?.goal||'lose';
  let t=goal==='lose'?tdee-pace*1100:goal==='gain'?tdee+pace*660:tdee;const cur=num(goals.kcal)||2000;
  t=Math.max(profile?.sex==='female'?1200:1500,Math.min(cur+200,Math.max(cur-200,t)));t=Math.round(t/10)*10;
  const last=goals.checkin?.date,due=!last||addD(last,7)<=today;
  return {ready,conf,tdee,rate:slope*7,avg:Math.round(avg),target:t,delta:Math.abs(t-cur)<30?0:t-cur,due,days:logged.length}}
function ciApply(c,auto){const today=dkey(new Date()),k0=num(goals.kcal)||2000,f=c.target/k0,hist=[...(goals.tHist||[]),{d:today,k:c.target,from:k0,auto:!!auto}].slice(-8);
  goals={...goals,kcal:c.target,p:Math.round(num(goals.p)*f),c:Math.round(num(goals.c)*f),f:Math.round(num(goals.f)*f),checkin:{date:today,tdee:c.tdee},tHist:hist}}
function renderCI(){const c=checkin(),el=$('#ciCard');
  if(!c.ready){const pr=Math.min(1,(Math.min(c.days,4)/4+Math.min(c.wi,2)/2)/2);
    el.innerHTML=`<div class="h"><b>${esc(T('ciT'))}</b></div><div class="lock">${esc(T('ciLock'))}<div class="mut num" style="font-size:13px;margin-top:6px">${esc(T('ciLockN')(c.days,c.wi))}</div><i><b style="width:${pr*100}%"></b></i></div>`;return}
  const r=c.rate,rs=sgn(r,2),auto=goals.autoT===true,H=(goals.tHist||[]).slice(-4).reverse();
  el.innerHTML=`<div class="h"><b>${esc(T('ciT'))}</b><span class="conf c-${c.conf}">${esc(T('conf_'+c.conf))}</span></div>
   <div class="grid"><div><b class="num">${fmt(c.tdee)}</b><span>${esc(T('ciBurn'))}</span></div><div><b class="num">${rs}</b><span>${esc(T('perWk'))}</span></div><div><b class="num">${fmt(c.avg)}</b><span>${esc(T('ciAvg'))}</span></div></div>
   <p class="ciw mut">${esc(T('ciHow')(c.days))}</p>
   ${c.delta?`<div class="sug">${esc(T('ciSug'))} <b class="num">${fmt(c.target)}</b> ${esc(T('kcal'))} <span class="mut num">(${sgn(c.delta,0)})</span></div>${c.due&&c.conf!=='low'&&!auto?`<div class="bb"><button class="btn" data-ci="apply">${esc(T('ciApply'))}</button><button class="btn sec" data-ci="keep">${esc(T('ciKeep'))}</button></div>`:c.conf==='low'?`<div class="mut ciw">${esc(T('ciEarly'))}</div>`:''}`:`<div class="sug">${esc(T('ciOk'))}</div>`}
   <label class="tgl sm"><span><b>${esc(T('autoT'))}</b><small class="mut">${esc(T('autoTS'))}</small></span><input type="checkbox" data-ci="auto" ${auto?'checked':''}><i></i></label>
   ${H.length?`<div class="thist">${H.map(h=>`<div><span class="num">${esc(new Date(h.d+'T12:00').toLocaleDateString(loc(),{day:'numeric',month:'short'}))}</span><span class="num" dir="ltr">${fmt(h.from)} → <b>${fmt(h.k)}</b></span><small>${esc(T(h.auto?'tAuto':'tYou'))}</small></div>`).join('')}</div>`:''}`}
function ciAuto(){if(goals.autoT!==true||!uid||mode!=='db')return;const c=checkin();if(!c.ready||c.conf==='low'||!c.due)return;
  const today=dkey(new Date());if(ciAuto.d===today)return;ciAuto.d=today;
  if(c.delta)ciApply(c,true);else goals={...goals,checkin:{date:today,tdee:c.tdee,kept:true}};
  saveSettings().then(()=>{if(c.delta)toast(T('tAutoDone')(fmt(c.target)))}).catch(()=>{})}
$('#ciCard').addEventListener('change',async e=>{const b=e.target.closest('[data-ci="auto"]');if(!b)return;goals={...goals,autoT:b.checked};try{await saveSettings()}catch{toast(T('saveFail'))}ciAuto();renderCI()});
$('#ciCard').addEventListener('click',async e=>{const b=e.target.closest('button[data-ci]');if(!b)return;const c=checkin();const today=dkey(new Date());
  if(b.dataset.ci==='apply'){ciApply(c,false);toast(T('ciDone'))}
  else goals={...goals,checkin:{date:today,tdee:c.tdee,kept:true}};
  try{await saveSettings()}catch{toast(T('saveFail'))}renderCI()});
function renderScoreX(){if(typeof renderStamps==='function')renderStamps()}
function renderScore(){renderScoreX();const today=dkey(new Date()),cur=scoreFor(today),prev=scoreFor(addD(today,-7)),d=cur.score-prev.score,C=2*Math.PI*44;
  const col=cur.score>=70?'var(--ok)':cur.score>=40?'var(--carb)':'var(--over)';
  const pt=(l,v)=>`<div class="pt"><div><span>${esc(T(l))}</span><span class="num">${v}/7</span></div><i><b style="width:${v/7*100}%"></b></i></div>`;
  $('#scCard').innerHTML=`<div class="h"><b>${esc(T('scT'))}</b><span class="mut num" style="font-size:13px;font-weight:600" dir="auto">${prev.lg?esc(T('scVs')(d)):esc(T('scWeek'))}</span></div>
   <div class="row2"><div class="ring"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--card2)" stroke-width="10"/><circle cx="52" cy="52" r="44" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${cur.score/100*C} ${C}" ${cur.score?'':'opacity="0"'}/></svg><div><b class="num">${cur.score}</b><span><bdi>/ 100</bdi></span></div></div>
   <div class="parts">${pt('scLog',cur.lg)}${pt('scCal',cur.cal)}${pt('scPro',cur.pro)}${pt('scWat',cur.wat)}</div></div>`}
const uB=u=>u==='%'?u:un(u),BF=[['waist','cm'],['chest','cm'],['arm','cm'],['hips','cm'],['bf','%']];
function renderBody(){const bs=[...D.body.values()].sort((a,b)=>a.date<b.date?-1:1),last={},first={};
  for(const b of bs)for(const [k] of BF)if(+b[k]){last[k]=+b[k];if(first[k]==null)first[k]=+b[k]}
  const phs=[...D.photos.values()].sort((a,b)=>a.id<b.id?1:-1);
  $('#bodyCard').innerHTML=`<div class="h"><b>${esc(T('bodyT'))}</b><button class="chip" style="background:var(--acc);color:var(--on-acc)" id="bodyAdd">${esc(T('bodyAdd'))}</button></div>
   <div class="ms">${BF.map(([k,u])=>{const v=last[k],d=v!=null&&first[k]!=null?v-first[k]:0;return `<div><span>${esc(T('m_'+k))}</span><b class="num">${v!=null?v+'<small style="color:var(--mut)"> '+uB(u)+'</small>':'–'}</b>${d?`<small class="num" style="color:${d<0===(k==='waist'||k==='bf'||k==='hips')?'var(--ok-t)':'var(--over-t)'}">${sgn(d)}</small>`:''}</div>`}).join('')}</div>
   <div class="h" style="margin-top:16px"><b style="font-size:16px">${esc(T('photosT'))}</b><span class="mut" style="font-size:12.5px">${esc(T('photoPriv'))}</span></div>
   <div class="ph"><button class="add" id="phAdd" aria-label="${esc(T('addPhoto'))}"><svg class="i"><use href="#i-plus"/></svg></button>${phs.slice(0,7).map(p=>`<button data-ph="${esc(p.id)}" style="background-image:url('${esc(p.img)}')"><span>${esc(new Date(p.date).toLocaleDateString(loc(),{day:'numeric',month:'short'}))}</span></button>`).join('')}</div>`}
$('#bodyCard').addEventListener('click',e=>{if(e.target.closest('#bodyAdd'))return openBody();if(e.target.closest('#phAdd'))return $('#fPhoto').click();const p=e.target.closest('[data-ph]');if(p)openPhoto(p.dataset.ph)});
function openBody(){const k=dkey(new Date()),cur=D.body.get(k)||{};const prev=[...D.body.values()].sort((a,b)=>a.date<b.date?1:-1)[0]||{};
  $('#bodyF').innerHTML=BF.map(([f,u])=>`<label><span>${esc(T('m_'+f))} (${uB(u)})</span><input type="number" inputmode="decimal" step="0.1" min="0" data-bf="${f}" value="${esc(cur[f]??'')}" placeholder="${esc(prev[f]??'')}"></label>`).join('');sheet('#bodySheet')}
$('#bodySave').onclick=async()=>{const k=dkey(new Date()),v={date:k};$$('#bodyF [data-bf]').forEach(i=>{if(i.value!=='')v[i.dataset.bf]=+(+i.value).toFixed(1)});try{await put('body',k,{...(D.body.get(k)||{}),...v});closeSheet()}catch{toast(T('saveFail'))}};
$('#fPhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const b=await shrink(f,720);const img=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});const k=dkey(new Date());try{await put('photos',k+'-'+Date.now().toString(36),{date:k,img})}catch{toast(T('saveFail'))}};
let phId=null;
function openPhoto(id){phId=id;const p=D.photos.get(id);if(!p)return;const first=[...D.photos.values()].sort((a,b)=>a.id<b.id?-1:1)[0];const dt=x=>new Date(x.date).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
  $('#phH').textContent=dt(p);$('#phBody').innerHTML=first&&first.id!==id?`<div class="cmp"><figure><img src="${esc(first.img)}" alt=""><figcaption>${esc(T('first'))} · ${esc(dt(first))}</figcaption></figure><figure><img src="${esc(p.img)}" alt=""><figcaption>${esc(dt(p))}</figcaption></figure></div>`:`<img src="${esc(p.img)}" alt="" style="width:100%;border-radius:18px">`;openScr('photoScr')}
$('#phDel').onclick=async()=>{const p=D.photos.get(phId);if(!p)return;$('#photoScr').classList.remove('on');lockScroll();const {id:_i,...rest}=p;try{await del('photos',phId);toast(T('removed'),()=>put('photos',phId,rest))}catch{toast(T('saveFail'))}};


/* ---------- fasting & Ramadan ---------- */
const FPLANS=[['14:10',14],['16:8',16],['18:6',18],['20:4',20],['omad',23]];
const hmM=t=>{const [h,m]=String(t||'0:0').split(':').map(Number);return (h||0)*60+(m||0)};
const mHM=m=>{m=((m%1440)+1440)%1440;return new Date(2026,0,1,Math.floor(m/60),m%60).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'})};
// times of another time zone (you travelled) do not count
const tzNow=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return ''}};
function prayerToday(){const pt=goals.fast?.pt;if(!pt)return null;const t=(!pt.tz||pt.tz===tzNow())&&pt.days?.[dkey(new Date())];if(t)return {fajr:hmM(t.f),maghrib:hmM(t.m)};if(pt.f&&pt.m)return {fajr:hmM(pt.f),maghrib:hmM(pt.m)};return null}
// without a method the service uses the authority of that country (JAKIM in Malaysia, Umm al-Qura in Saudi Arabia, the Egyptian survey in Egypt...)
async function loadPrayer(lat,lng,label){const d=new Date(),y=d.getFullYear(),mo=d.getMonth()+1;const days={};
  for(const [yy,mm] of [[y,mo],[mo===12?y+1:y,mo===12?1:mo+1]]){const r=await fetch(`https://api.aladhan.com/v1/calendar/${yy}/${mm}?latitude=${lat}&longitude=${lng}`).then(r=>r.json());
    for(const x of r.data||[]){const g=x.date.gregorian.date.split('-');days[`${g[2]}-${g[1]}-${g[0]}`]={f:x.timings.Fajr.slice(0,5),m:x.timings.Maghrib.slice(0,5)}}}
  if(!Object.keys(days).length)throw 0;return {days,label,at:dkey(new Date()),la:+lat,ln:+lng,tz:tzNow()}}
// a week before the stored days run out, the next ones are fetched by themselves
let ptAt=0;
async function keepPrayer(){const f=goals.fast||{},pt=f.pt;if(!f.ramadan||pt?.la==null||pt.tz&&pt.tz!==tzNow()||pt.days?.[addD(dkey(new Date()),7)]||!navigator.onLine||Date.now()-ptAt<36e5)return;
  ptAt=Date.now();try{const n=await loadPrayer(pt.la,pt.ln,pt.label);await saveFast({pt:{...n,f:pt.f,m:pt.m}});render()}catch{}}
async function saveFast(patch){goals={...goals,fast:{...(goals.fast||{}),...patch}};await saveSettings()}
function fastLabel(){const f=goals.fast||{};return f.ramadan?T('ramOn'):f.start?T('fastingNow'):T('offL')}
function renderFastCard(){const f=goals.fast||{},el=$('#fastCard');
  if(f.ramadan){keepPrayer();const pt=prayerToday(),n=new Date(),m=n.getHours()*60+n.getMinutes();
    if(!pt){el.innerHTML=`<div class="fc ram"><div class="tx"><b>${ico('moon')}${esc(T('ramT'))}</b><span>${esc(T('ramNoTimes'))}</span><div class="bb"><button class="btn" data-scr="fastScr">${esc(T('ramSet'))}</button></div></div></div>`;return}
    const fasting=m>=pt.fajr&&m<pt.maghrib,next=fasting?pt.maghrib-m:(m<pt.fajr?pt.fajr-m:pt.fajr+1440-m);
    el.innerHTML=`<div class="fc ram"><div class="tx"><b>${ico('moon')}${esc(fasting?T('ramUntilIftar'):T('ramUntilSuhoor'))} <span class="num" style="display:inline;color:var(--acc-t);font-size:16px">${Math.floor(next/60)}${esc(T('hShort'))} ${next%60}${esc(T('mShort'))}</span></b>
      <div class="ramrow"><div class="${fasting?'':'now'}"><span>${esc(T('meals').Suhoor)} · ${esc(T('fajr'))}</span><b class="num">${esc(mHM(pt.fajr))}</b></div><div class="${fasting?'now':''}"><span>${esc(T('meals').Iftar)} · ${esc(T('maghrib'))}</span><b class="num">${esc(mHM(pt.maghrib))}</b></div></div></div></div>`;return}
  if(f.start){const hrs=FPLANS.find(p=>p[0]===f.plan)?.[1]||16,el2=(Date.now()-new Date(f.start))/36e5,pct=Math.min(1,el2/hrs),C=2*Math.PI*36,left=Math.max(0,hrs-el2);
    el.innerHTML=`<div class="fc"><div class="ring"><svg viewBox="0 0 86 86"><circle cx="43" cy="43" r="36" fill="none" stroke="var(--card2)" stroke-width="9"/><circle cx="43" cy="43" r="36" fill="none" stroke="${pct>=1?'var(--ok)':'var(--acc)'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${pct*C} ${C}"/></svg><div><b class="num">${Math.floor(el2)}:${String(Math.floor(el2%1*60)).padStart(2,'0')}</b><span>${esc(f.plan==='omad'?T('omad'):f.plan)}</span></div></div>
      <div class="tx"><b>${esc(pct>=1?T('fastDone'):T('fastingNow'))}</b><span>${esc(pct>=1?T('fastDoneS'):T('fastLeft')(Math.floor(left),Math.round(left%1*60)))}</span><div class="bb"><button class="btn" data-fast="end">${esc(T('fastEnd'))}</button></div></div></div>`;return}
  el.innerHTML=''}
function drawFast(){const f=goals.fast||{},plan=f.plan||'16:8';
  $('#fBody').innerHTML=`<div class="card" style="padding:4px 16px"><div class="tg"><div class="tx"><b>${ico('moon')}${esc(T('ramT'))}</b><span>${esc(T('ramS'))}</span></div><label class="sw2"><input type="checkbox" id="ramTg" ${f.ramadan?'checked':''} aria-label="${esc(T('ramT'))}"><i></i></label></div>
    ${f.ramadan?`<div style="padding:4px 0 14px"><div class="mut" style="font-size:13.5px;margin-bottom:8px">${esc(f.pt?.label?T('ramFrom')(f.pt.label):T('ramNoTimes'))}</div><button class="btn sec" id="ramLoc"><svg class="i"><use href="#i-globe"/></svg>${esc(T('ramUseLoc'))}</button>
      <div class="tms" style="margin-top:10px;border-bottom:0;padding-bottom:0;grid-template-columns:1fr 1fr"><label><span>${esc(T('fajr'))}</span><input type="time" id="ramF" value="${esc(f.pt?.f||'')}"></label><label><span>${esc(T('maghrib'))}</span><input type="time" id="ramM" value="${esc(f.pt?.m||'')}"></label></div><div class="mut" style="font-size:12.5px;margin-top:6px">${esc(T('ramManual'))}</div></div>`:''}</div>
   <div class="card" style="margin-top:10px"><b style="font-size:17px">${esc(T('ifT'))}</b><div class="mut" style="font-size:13.5px;margin-top:2px">${esc(T('ifS'))}</div>
    <div class="fplans">${FPLANS.map(([k,h])=>`<button data-fp="${k}" class="${plan===k?'on':''}">${k==='omad'?esc(T('omad')):k}<small>${esc(T('ifH')(h))}</small></button>`).join('')}</div>
    <button class="btn" id="fastGo" style="margin-top:14px">${esc(f.start?T('fastEnd'):T('fastStart'))}</button></div>`}
$('#fBody').addEventListener('click',async e=>{const p=e.target.closest('[data-fp]');if(p){await saveFast({plan:p.dataset.fp});drawFast();return}
  if(e.target.closest('#fastGo')){const f=goals.fast||{};await saveFast(f.start?{start:null}:{start:nowISO(),plan:f.plan||'16:8'});drawFast();render();return}
  if(e.target.closest('#ramLoc')){if(!navigator.geolocation)return toast(T('ramLocFail'));navigator.geolocation.getCurrentPosition(async pos=>{try{const pt=await loadPrayer(pos.coords.latitude.toFixed(1),pos.coords.longitude.toFixed(1),T('ramYourLoc'));await saveFast({pt});drawFast();render();toast(T('savedT'))}catch{toast(T('ramLocFail'))}},()=>toast(T('ramLocFail')),{timeout:10000})}});
$('#fBody').addEventListener('change',async e=>{if(e.target.id==='ramTg'){await saveFast({ramadan:e.target.checked});drawFast();render()}
  if(e.target.id==='ramF'||e.target.id==='ramM'){const f=$('#ramF').value,m=$('#ramM').value;if(f&&m){await saveFast({pt:{f,m,label:T('ramManualL')}});drawFast();render()}}});
$('#fastCard').addEventListener('click',async e=>{if(e.target.closest('[data-fast=end]')){await saveFast({start:null});render();toast(T('fastSaved'))}});
setInterval(()=>{if(view==='home'&&!document.hidden&&(goals.fast?.start||goals.fast?.ramadan))renderFastCard()},30000);


/* ---------- food logging upgrades ---------- */
function slotList(){return goals.fast?.ramadan?['Suhoor','Iftar','Snack']:['Breakfast','Lunch','Dinner','Snack']}
function drawSlot(){const L=slotList();if(est.slot&&!L.includes(est.slot))L.push(est.slot);$('#rSlot').innerHTML=L.map(k=>`<button type="button" data-slot="${k}" class="${est.slot===k?'on':''}">${esc(T('meals')[k]||k)}</button>`).join('')}
$('#rSlot').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(!b)return;est.slot=b.dataset.slot;drawSlot()});
function drawMicro(){const m=est.mic||{},x=micX()||1;if(!(m.fib||m.sug||m.sod)){$('#rMicro').innerHTML='';return}
  const salt=m.sod*x*2.5/1000;
  $('#rMicro').innerHTML=`<div><span>${esc(T('fibre'))}</span><b class="num">${wu(Math.round(m.fib*x),'g')}</b></div><div class="${m.sug*x>25?'hi':''}"><span>${esc(T('sugar'))}</span><b class="num">${wu(Math.round(m.sug*x),'g')}</b></div><div class="${salt>2?'hi':''}"><span>${esc(T('salt'))}</span><b class="num">${wu(salt.toFixed(1),'g')}</b></div>`}
const MEALRX=/(breakfast|lunch|dinner|supper|snack|suhoor|sahoor|iftar|فطور|فطار|ريوق|غداء|غدا|عشاء|عشا|سحور|إفطار|افطار|سناك|وجبة خفيفة)/gi;
function multiMeal(t){const m=new Set((String(t).match(MEALRX)||[]).map(x=>x.toLowerCase().replace(/^ال/,'')));return m.size>=2}
let dayMealsTmp=[];
const SLOT_T={Breakfast:[8,0],Lunch:[13,0],Dinner:[19,30],Snack:[16,0],Suhoor:[4,0],Iftar:[19,0]};
function openDay(ms){dayMealsTmp=ms.map(m=>({...m,_on:true}));drawDay();openScr('dayScr')}
function drawDay(){const on=dayMealsTmp.filter(m=>m._on),tot=on.reduce((a,m)=>a+num(m.kcal),0);
  $('#dayBody').innerHTML=`<p class="mut" style="margin:0 4px 12px;font-size:14px">${esc(T('dayS'))}</p>`+dayMealsTmp.map((m,i)=>`<button class="dm ${m._on?'':'off'}" data-dm="${i}" style="width:100%;text-align:start"><div class="tx"><span class="tagm">${esc(T('meals')[m.meal]||m.meal||'')}</span><b>${esc(m.name||'')}</b><span>${esc((m.items||[]).map(x=>x.food).filter(Boolean).join(' · '))}</span></div><div class="k num">${fmt(num(m.kcal))}<small>${esc(T('kcal'))}</small></div></button>`).join('');
  $('#dayAdd').textContent=T('dayAdd')(on.length,fmt(tot));$('#dayAdd').disabled=!on.length}
$('#dayBody').addEventListener('click',e=>{const b=e.target.closest('[data-dm]');if(!b)return;const m=dayMealsTmp[+b.dataset.dm];m._on=!m._on;drawDay()});
$('#dayAdd').onclick=async()=>{const on=dayMealsTmp.filter(m=>m._on);const ids=[];$('#dayAdd').disabled=true;
  for(const m of on){const id=newId()+ids.length,[h,mi]=SLOT_T[m.meal]||[12,0],at=new Date(day);at.setHours(h,mi,0,0);ids.push(id);
    try{await put('meals',id,{date:dkey(day),at:at.getTime(),meal:MEALS.includes(m.meal)?m.meal:'Snack',name:String(m.name||'Meal'),kcal:num(m.kcal),p:num(m.protein??m.p),c:num(m.carbs??m.c),f:num(m.fat??m.f),fib:num(m.fiber),sug:num(m.sugar),sod:num(m.sodium_mg),items:itemsOut(m.items),src:'day'})}catch{}}
  $('#dayScr').classList.remove('on');lockScroll();render();toast(T('copiedN')(ids.length),async()=>{for(const id of ids)await del('meals',id)})};


/* ---------- gym ---------- */
let exCache=null,exCacheN=-1;
function exList(){const n=D.exercises.size+(window.EXERCISES?1e4:0);if(exCache&&exCacheN===n)return exCache;const b=(window.EXERCISES||[]).map(([id,en,ar,m,sec,eq,k])=>({id,en,ar,m,sec,eq,k}));
  for(const c of D.exercises.values())b.push({id:c.id,en:c.name,ar:c.name,m:c.m||'chest',sec:[],eq:c.eq||'machine',k:c.k||'w',custom:true});exCache=b;exCacheN=n;exCache.map=new Map(b.map(e=>[e.id,e]));return b}
const exById=id=>exList().map.get(id);
const exName=e=>e?(lang==='ar'?e.ar:e.en):'?';
const musName=m=>(window.MUSCLES?.[m]||[m,m])[lang==='ar'?1:0];
// Its picture: the whole figure in pale ink and the muscle in the theme colour. The shapes stand once in the page; every picture only points at them
const MV={chest:['f','chest','115 65 132','133 97 97'],back:['b','lats','111 94 139','125 115 112'],traps:['b','upper_back','117 51 129','125 67 113'],shoulders:['f','shoulders','88 35 184','112 69 138'],rear:['b','shoulders','85 28 192','107 61 148'],
 biceps:['f','biceps','177 116 106','162 128 99'],triceps:['b','triceps','182 113 103','169 124 95'],forearms:['f','forearms','199 174 104','190 182 96'],abs:['f','abs','117 144 127','124 157 114'],obliques:['f','obliques','125 149 109','130 160 103'],lowerback:['b','lower_back','129 162 102','141 175 80'],
 quads:['f','quads','105 225 150','108 231 147'],adductors:['f','quads','105 225 150','108 231 147'],hams:['b','hamstrings','119 264 123','126 271 110'],glutes:['b','glutes','125 202 112','135 214 91'],calves:['b','calves','108 336 145','115 343 129']};
function musDefs(){const B=window.BODY2,sx=profile?.sex==='female'?'f':'m';let d=$('#musDefs');if(!B)return '';if(d?.dataset.sx===sx)return sx;d?.remove();
  const G={};for(const [s,v,g,x,y,p] of B.m){if(s!==sx)continue;const t=`<path d="${p}" transform="translate(${x} ${y})"/>`;(G['mb-'+v]??=[]).push(t);(G[`mm-${v}-${g}`]??=[]).push(t)}
  document.body.insertAdjacentHTML('beforeend',`<svg id="musDefs" data-sx="${sx}" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(G).map(([k,L])=>`<g id="${k}">${L.join('')}</g>`).join('')}</defs></svg>`);return sx}
function musIc(m,sec=[]){const V=MV[m],sx=V&&musDefs();if(!sx)return `<svg class="i"><use href="#i-${m==='cardio'?'heart':'dumbbell'}"/></svg>`;const b=(sx==='f'?V[3]:V[2]).split(' ');
  return `<svg class="mu" viewBox="${b[0]} ${b[1]} ${b[2]} ${b[2]}" aria-hidden="true"><use href="#mb-${V[0]}" fill="currentColor" opacity=".14"/>${sec.map(s=>MV[s]).filter(s=>s&&s[0]===V[0]&&s[1]!==V[1]).map(s=>`<use href="#mm-${s[0]}-${s[1]}" fill="var(--acc)" opacity=".36"/>`).join('')}<use href="#mm-${V[0]}-${V[1]}" fill="var(--acc)"/></svg>`}
// one of the app's own icons inside a line of text
const ico=n=>`<svg class="i ei" aria-hidden="true"><use href="#${n.includes('-')?n:'i-'+n}"/></svg>`;
const e1rm=(kg,r)=>(+kg>0&&+r>0)?+kg*(1+Math.min(+r,12)/30):0;
const wos=()=>[...D.workouts.values()].sort((a,b)=>(b.start||0)-(a.start||0));
function prevSets(id,skip){for(const w of wos()){if(skip&&w.id===skip)continue;const x=(w.ex||[]).find(e=>e.id===id);if(x&&x.sets?.length)return x.sets}return []}
function bestOf(id,skip){let b={e:0,kg:0,reps:0,date:''};for(const w of wos()){if(skip&&w.id===skip)continue;for(const x of w.ex||[]){if(x.id!==id)continue;for(const st of x.sets||[]){const e=e1rm(st.kg,st.reps);if(e>b.e)b={e,kg:+st.kg,reps:+st.reps,date:w.date}}}}return b}
const bodyW=()=>{const ws=[...D.weights.values()].filter(w=>+w.kg>0).sort((a,b)=>a.date<b.date?-1:1);return +(ws.at(-1)?.kg||profile?.weight||75)};
const fmtDur=ms=>{const m=Math.floor(ms/6e4),h=Math.floor(m/60);return h?`${h}:${String(m%60).padStart(2,'0')}:${String(Math.floor(ms/1e3)%60).padStart(2,'0')}`:`${m}:${String(Math.floor(ms/1e3)%60).padStart(2,'0')}`};
let wo=null,woTick=null;
const WOK=()=>'luqma.wo.'+uid;
function woSave(){try{wo?localStorage.setItem(WOK(),JSON.stringify(wo)):localStorage.removeItem(WOK())}catch{}}
addEventListener('luqma:ready',()=>{try{wo=JSON.parse(localStorage.getItem(WOK())||'null')}catch{}render()});
function startWorkout(rt){if(wo){openWo();return}const h=new Date().getHours();
  wo={id:'w'+Date.now().toString(36),name:rt?.name||T(h<12?'gMorning':h<17?'gAfternoon':'gEvening'),start:Date.now(),rt:rt?.id||null,
    ex:(rt?.exercises||[]).filter(r=>exById(r.id)).map(r=>({id:r.id,target:r.reps||'',sets:Array.from({length:Math.max(1,+r.sets||3)},()=>({kg:'',reps:'',done:false}))}))};
  woSave();openWo();render()}
function openWo(){drawWo();openScr('woScr');clearInterval(woTick);woTick=setInterval(()=>{if(!wo)return clearInterval(woTick);$('#woClock').textContent=fmtDur(Date.now()-wo.start)},1000)}
function setRow(e,st,i,prev,target){const k=e.k,p=prev[i];const pv=p?setTx(p,k,true):'–';
  const phK=p?.kg||'',phR=p?.reps||(target?String(target).split('-').pop():'');
  return `<div class="st ${st.done?'done':''}" data-si="${i}"><span class="num">${i+1}</span><span class="prev num"><bdi>${esc(pv)}</bdi></span><input type="number" inputmode="decimal" step="0.5" data-f="kg" value="${esc(st.kg)}" placeholder="${esc(phK||(k==='bw'?'+0':un(k==='t'?'km':'kg')))}" aria-label="${un(k==='t'?'km':'kg')}"><input type="number" inputmode="numeric" data-f="reps" value="${esc(st.reps)}" placeholder="${esc(phR||(k==='t'?un('min'):''))}" aria-label="${k==='t'?un('min'):esc(T('gReps'))}"><button class="ok" data-done aria-label="${esc(T('gDone'))}"><svg class="i"><use href="#i-check"/></svg></button></div>`}
function drawWo(){if(!wo)return;$('#woName').textContent=wo.name;$('#woClock').textContent=fmtDur(Date.now()-wo.start);
  $('#woBody').innerHTML=wo.ex.map((x,xi)=>{const e=exById(x.id),prev=prevSets(x.id,wo.id),k=e?.k||'w';
    return `<div class="wex" data-xi="${xi}"><div class="wh"><span class="mi">${musIc(e?.m)}</span><button class="nm" data-exinfo="${esc(x.id)}">${esc(exName(e))}<small>${esc(musName(e?.m))}${x.target?' · '+esc(x.target)+' '+esc(T('gReps')):''}</small></button><button class="x" data-exdel aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-x"/></svg></button></div>
     <div class="st head"><span>${esc(T('gSet'))}</span><span>${esc(T('gPrev'))}</span><span>${k==='t'?un('km'):(k==='bw'?'+':'')+un('kg')}</span><span>${k==='t'?un('min'):esc(T('gReps'))}</span><span>✓</span></div>
     ${x.sets.map((st,i)=>setRow(e||{},st,i,prev,x.target)).join('')}
     <div style="display:flex;gap:6px"><button class="add" data-addset>+ ${esc(T('gAddSet'))}</button>${x.sets.length>1?`<button class="add" data-rmset style="width:64px;flex:none" aria-label="${esc(T('remove'))}">−</button>`:''}</div></div>`}).join('')+
   `<button class="btn sec" id="woAddEx"><svg class="i"><use href="#i-plus"/></svg>${esc(T('gAddEx'))}</button>${!wo.ex.length?`<p class="mut" style="text-align:center;margin:14px 0">${esc(T('gEmptyWo'))}</p>`:''}<button id="woCancel" style="display:block;margin:18px auto;color:var(--over-t);font-weight:700;min-height:44px">${esc(T('gCancel'))}</button>`}
$('#woBody').addEventListener('input',e=>{const f=e.target.dataset.f;if(!f||!wo)return;const xi=+e.target.closest('[data-xi]').dataset.xi,si=+e.target.closest('[data-si]').dataset.si;wo.ex[xi].sets[si][f]=e.target.value;woSave()});
$('#woBody').addEventListener('click',e=>{if(!wo)return;const xe=e.target.closest('[data-xi]'),xi=xe?+xe.dataset.xi:-1,x=wo.ex[xi];
  if(e.target.closest('#woAddEx'))return openLib('wo');
  if(e.target.closest('#woCancel')){const keep=wo;wo=null;woSave();closeScrById('woScr');stopRest();render();toast(T('gCancelled'),()=>{wo=keep;woSave();openWo()});return}
  if(e.target.closest('[data-exinfo]'))return openEx(e.target.closest('[data-exinfo]').dataset.exinfo);
  if(!x)return;
  if(e.target.closest('[data-exdel]')){const rm=wo.ex.splice(xi,1)[0];woSave();drawWo();toast(T('removed'),()=>{wo.ex.splice(xi,0,rm);woSave();drawWo()});return}
  if(e.target.closest('[data-addset]')){const l=x.sets.at(-1)||{};x.sets.push({kg:l.kg||'',reps:l.reps||'',done:false});woSave();drawWo();return}
  if(e.target.closest('[data-rmset]')){x.sets.pop();woSave();drawWo();return}
  const d=e.target.closest('[data-done]');if(d){const row=d.closest('[data-si]'),si=+row.dataset.si,st=x.sets[si],ex=exById(x.id)||{};
    if(st.done){st.done=false;st.pr=false;woSave();drawWo();return}
    const ins=row.querySelectorAll('input');if(st.kg===''&&/^\d/.test(ins[0].placeholder))st.kg=ins[0].placeholder;if(st.reps===''&&ins[1].placeholder&&/^\d/.test(ins[1].placeholder))st.reps=ins[1].placeholder;
    if(!(+st.reps>0)){toast(T(ex.k==='t'?'gNeedMin':'gNeedReps'));ins[1].focus();return}
    st.done=true;navigator.vibrate?.(15);snd('tick');
    if(ex.k!=='t'){const b=bestOf(x.id,wo.id),cur=e1rm(st.kg,st.reps),inWo=Math.max(0,...x.sets.filter((q,j)=>j!==si&&q.done).map(q=>e1rm(q.kg,q.reps)));if(b.e&&cur>b.e&&cur>inWo){st.pr=true;toast(T('gNewPR')(exName(ex)))}startRest()}
    woSave();drawWo()}});
function closeScrById(id){$('#'+id).classList.remove('on');lockScroll()}
$('#woMin').onclick=()=>{closeScrById('woScr');render()};
$('#woFinish').onclick=async()=>{if(!wo)return;const done=wo.ex.map(x=>({id:x.id,sets:x.sets.filter(s=>s.done).map(s=>({kg:+s.kg||0,reps:+s.reps||0,...(s.pr?{pr:1}:{})}))})).filter(x=>x.sets.length);
  if(!done.length){toast(T('gNoSets'));return}
  const end=Date.now(),dur=Math.max(1,Math.round((end-wo.start)/6e4));let vol=0,sets=0,cardio=0,prs=0;
  for(const x of done){const k=exById(x.id)?.k||'w';for(const st of x.sets){sets++;if(st.pr)prs++;if(k==='t')cardio+=st.reps;else vol+=st.kg*st.reps}}
  const bw=bodyW(),kcal=Math.round(5*bw*Math.max(0,dur-cardio)/60+7.5*bw*Math.min(cardio,dur*2)/60);
  const date=dkey(new Date(wo.start)),w={date,name:wo.name,start:wo.start,end,dur,vol:Math.round(vol),sets,kcal,prs,ex:done,rt:wo.rt};
  try{await put('workouts',wo.id,w);const dd=D.days.get(date)||{};await put('days',date,{...dd,gymKcal:num(dd.gymKcal)+kcal})}catch{toast(T('saveFail'));return}
  wo=null;woSave();stopRest();clearInterval(woTick);closeScrById('woScr');
  $('#woSumB').innerHTML=`<h3>${esc(T('gGreat'))}</h3><div class="mut">${esc(w.name)}</div><div class="sumg"><div><b class="num">${dur}</b><span>${esc(T('gMin'))}</span></div><div><b class="num">${fmt(w.vol)}</b><span>${esc(T('gVolKg'))}</span></div><div><b class="num">${sets}</b><span>${esc(T('gSets'))}</span></div><div><b class="num">${fmt(kcal)}</b><span>${esc(T('burnedL'))}</span></div></div>${prs?`<div class="tipb" style="margin-top:10px">${ico('trophy')}${esc(T('gPRCount')(prs))}</div>`:''}`;
  sheet('#woSum');render();if(prs)setTimeout(()=>{celebrate({kind:'pr',title:T('clPR'),value:String(prs),sub:T('clPRs')(prs,w.name)})},900)};
$('#woSumOk').onclick=closeSheet;
/* rest timer */
let restEnd=0,restDur=90,restTk=null;
function startRest(){restDur=+(goals.gym?.rest)||90;restEnd=Date.now()+restDur*1e3;$('#woRest').hidden=false;clearInterval(restTk);restTk=setInterval(tickRest,250);tickRest()}
function tickRest(){const left=Math.max(0,restEnd-Date.now());$('#restT').textContent=fmtDur(left+999);$('#restBar').style.width=(left/(restDur*1e3)*100)+'%';
  if(left<=0){clearInterval(restTk);navigator.vibrate?.([200,100,200]);beep();setTimeout(()=>{if(Date.now()>=restEnd)$('#woRest').hidden=true},1500)}}
function stopRest(){clearInterval(restTk);$('#woRest').hidden=true}
// the end of a rest is announced even with the other sounds off
function beep(){try{play('bell')}catch{}}
$('#restM').onclick=()=>{restEnd-=15e3;restDur=Math.max(15,restDur-15);tickRest()};
$('#restP').onclick=()=>{restEnd+=15e3;restDur+=15;tickRest()};
$('#restSkip').onclick=stopRest;
/* gym tab */
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function muscleCounts(since){const c={};for(const w of wos()){if((w.start||0)<since)continue;for(const x of w.ex||[]){const e=exById(x.id);if(!e)continue;const n=(x.sets||[]).length;c[e.m]=(c[e.m]||0)+n;for(const s2 of e.sec||[])c[s2]=(c[s2]||0)+n*.5}}return c}
const MG={chest:['chest'],lats:['back'],upper_back:['traps','back','rear'],shoulders:['shoulders','rear'],biceps:['biceps'],triceps:['triceps'],forearms:['forearms'],abs:['abs'],obliques:['obliques'],lower_back:['lowerback'],quads:['quads','adductors'],hamstrings:['hams'],glutes:['glutes'],calves:['calves']};
function bodySVG(back,c){const B=window.BODY2;if(!B)return '';const sx=profile?.sex==='female'?'f':'m',v=back?'b':'f',img=t=>`/bodies/${sx==='f'?'female':'male'}-${back?'back':'front'}-${t}.webp`;
  const gv=g=>Math.max(0,...(MG[g]||[]).map((k,i)=>(c[k]||0)*(i&&g==='upper_back'&&k==='back'?.6:1)));
  const paths=B.m.filter(m=>m[0]===sx&&m[1]===v).map(([,,g,x,y,d])=>{const n=gv(g);return n>0?`<path d="${d}" transform="translate(${x} ${y})" style="opacity:${Math.min(.92,.28+n*.055).toFixed(2)}"><title>${esc(T('mg_'+g))}: ${Math.round(n)}</title></path>`:''}).join('');
  return `<svg class="bdy" viewBox="0 0 ${B.vb[0]} ${B.vb[1]}" role="img" aria-label="${esc(T(back?'gBack':'gFront'))}"><image class="bl" href="${img('light')}" width="${B.vb[0]}" height="${B.vb[1]}"/><image class="bd" href="${img('dark')}" width="${B.vb[0]}" height="${B.vb[1]}"/><g class="hm">${paths}</g></svg>`}
let ghN=5;
function renderGym(){
  $('#gActive').innerHTML=wo?`<button class="gact" id="gResume"><svg class="i"><use href="#i-dumbbell"/></svg><div><b>${esc(wo.name)}</b><span class="num">${esc(T('gInProg'))} · ${fmtDur(Date.now()-wo.start)}</span></div><span class="go">${esc(T('gResume'))}</span></button>`:'';
  $('#gStart').hidden=!!wo;renderGymRcv();
  const ws=weekStart(),wk=wos().filter(w=>(w.start||0)>=ws),c0=muscleCounts(ws),c={...c0,shoulders:(c0.shoulders||0)+(c0.rear||0)};
  $('#gWeek').innerHTML=`<div class="h"><b>${esc(T('gThisWeek'))}</b><span class="mut" style="font-size:13px">${esc(T('gSetsPerMuscle'))}</span></div>
   <div class="gstats"><div><b class="num">${wk.length}</b><span>${esc(T('gWorkouts'))}</span></div><div><b class="num">${fmt(wk.reduce((a,w)=>a+(w.vol||0),0))}</b><span>${esc(T('gVolKg'))}</span></div><div><b class="num">${fmt(wk.reduce((a,w)=>a+(w.dur||0),0))}</b><span>${esc(T('gMin'))}</span></div></div>
   ${(()=>{const M=['chest','back','shoulders','biceps','triceps','quads','hams','glutes','calves','abs'].filter(m=>window.MUSCLES?.[m]),on=M.filter(m=>(c[m]||0)>0).sort((a,b)=>c[b]-c[a]),off=M.filter(m=>!(c[m]>0));const mx=Math.max(1,...on.map(m=>c[m]));
     return `<div class="tly">${on.map(m=>`<div class="tl ${c[m]<mx*.4?'lo':''}"><span>${esc(musName(m))}</span><i></i><span class="tm">${tallyHTML(Math.round(c[m]))}</span><b class="num">${Math.round(c[m])}</b></div>`).join('')}${off.length?`<p class="tlo">${esc(T('notTrained'))}: ${esc(lst(off.map(musName)))}</p>`:''}</div>`})()}
   <div class="mmap"><figure>${bodySVG(false,c0)}<figcaption>${esc(T('gFront'))}</figcaption></figure><figure>${bodySVG(true,c0)}<figcaption>${esc(T('gBack'))}</figcaption></figure></div>
   <div class="mleg"><span><i style="background:var(--card2)"></i>0</span><span><i style="background:var(--acc);opacity:.32"></i>1–5</span><span><i style="background:var(--acc);opacity:.65"></i>6–11</span><span><i style="background:var(--acc)"></i>12+</span></div>`;
  const rts=[...D.routines.values()].sort((a,b)=>(a.order??0)-(b.order??0)||String(a.name).localeCompare(b.name));
  $('#gRoutines').innerHTML=rts.length?rts.map(r=>`<div class="rtc"><button class="tx" data-rted="${esc(r.id)}" style="text-align:start"><b>${esc(r.name)}${r.ai?`<span class="ai">${ico('sparkle')}</span>`:''}</b><span>${esc((r.exercises||[]).map(x=>exName(exById(x.id))).join(' · '))}</span></button><button class="play" data-rtgo="${esc(r.id)}" aria-label="${esc(T('gStartShort'))}"><svg class="i"><use href="#i-next"/></svg></button></div>`).join(''):`<div class="emp2" style="margin-top:0;padding:18px"><p style="margin:0">${esc(T('gNoRt'))}</p></div>`;
  const all=wos(),hs=all.slice(0,ghN);
  $('#gHistL').innerHTML=hs.length?hs.map(w=>`<button class="hic" data-wh="${esc(w.id)}"><b>${esc(w.name)}</b><span class="num">${esc(new Date(w.start).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'}))}</span><span class="num">${esc(minN(w.dur))} · ${wu(fmt(w.vol||0),'kg')} · ${esc(setsN(w.sets))}</span>${w.prs?`<span class="pr">${ico('trophy')}${w.prs}</span>`:'<span></span>'}</button>`).join('')+(all.length>ghN?`<button class="btn sec gmore" data-gmore>${esc(T('gMore')(all.length))}</button>`:''):`<p class="mut" style="text-align:center">${esc(T('gNoHist'))}</p>`}
$('#v-gym').addEventListener('click',e=>{if(e.target.closest('#gResume'))return openWo();if(e.target.closest('[data-gmore]')){ghN+=20;return renderGym()}if(e.target.closest('#gStart'))return startWorkout();if(e.target.closest('#gNewRt'))return openRt();if(e.target.closest('#gAI'))return openAIW();if(e.target.closest('#gPlates'))return openPlates();if(e.target.closest('#gLibB'))return openLib();
  const g=e.target.closest('[data-rtgo]');if(g){const r=D.routines.get(g.dataset.rtgo);if(r)startWorkout({...r,id:g.dataset.rtgo});return}
  const ed=e.target.closest('[data-rted]');if(ed)return openRt(ed.dataset.rted);
  const h=e.target.closest('[data-wh]');if(h)return openWh(h.dataset.wh)});
/* library */
let lib={mode:'browse',target:null,sel:[],m:'',q:''};
function openLib(target){lib={mode:target?'pick':'browse',target:target||null,sel:[],m:'',q:''};$('#libQ').value='';drawLib();openScr('libScr')}
function drawLib(){const ms=['',...Object.keys(window.MUSCLES||{})];$('#libM').innerHTML=ms.map(m=>`<button data-m="${m}" class="${lib.m===m?'on':''}">${esc(m?musName(m):T('all'))}</button>`).join('');
  const q=AR_N(lib.q),mq=e=>!q||AR_N(e.en+' '+e.ar).includes(q);const L=exList().filter(e=>(!lib.m||e.m===lib.m)&&mq(e)),L2=lib.m?exList().filter(e=>e.m!==lib.m&&(e.sec||[]).includes(lib.m)&&mq(e)):[];const row=e=>{const sel=lib.sel.includes(e.id);return `<button class="lx ${sel?'sel':''}" data-lx="${esc(e.id)}"><span class="mi">${musIc(e.m)}</span><span class="tx"><b>${esc(exName(e))}</b><span>${esc(musName(e.m))} · ${esc(T('eq_'+e.eq))}</span></span>${lib.mode==='pick'?`<span class="ck"><svg class="i"><use href="#i-check"/></svg></span>`:''}</button>`};
  $('#libL').innerHTML=(L.length?L.map(row).join(''):`<p class="mut" style="text-align:center">${esc(T('srNoRes'))}</p>`)+(L2.length?`<div class="gl" style="margin:16px 4px 8px">${esc(T('gAlso')(musName(lib.m)))}</div>`+L2.map(row).join(''):'')+(lib.newForm?libNewForm():'');
  $('#libFoot').hidden=lib.mode!=='pick';$('#libDone').textContent=T('gAddN')(lib.sel.length);$('#libDone').disabled=!lib.sel.length;
  if(lib.newForm)setTimeout(()=>$('#lnName')?.focus(),50)}
function libNewForm(){return `<div class="card" style="margin-top:10px" id="lnF"><b>${esc(T('gNewEx'))}</b><div class="fields" style="margin-top:10px"><label><span>${esc(T('gName'))}</span><input id="lnName"></label><label><span>${esc(T('gMuscle'))}</span><select id="lnM">${Object.keys(window.MUSCLES||{}).map(m=>`<option value="${m}">${esc(musName(m))}</option>`).join('')}</select></label><label><span>${esc(T('gEquip'))}</span><select id="lnE">${['barbell','dumbbell','machine','cable','bodyweight','kettlebell','band','cardio'].map(q=>`<option value="${q}">${esc(T('eq_'+q))}</option>`).join('')}</select></label><label><span>${esc(T('gTrack'))}</span><select id="lnK"><option value="w">${esc(T('gTrackW'))}</option><option value="bw">${esc(T('gTrackBW'))}</option><option value="t">${esc(T('gTrackT'))}</option></select></label></div><button class="btn" id="lnSave" style="margin-top:12px">${esc(T('save'))}</button></div>`}
$('#libQ').addEventListener('input',e=>{lib.q=e.target.value;drawLib()});
$('#libNew').onclick=()=>{lib.newForm=!lib.newForm;drawLib();if(lib.newForm)$('#lnF')?.scrollIntoView({block:'center'})};
$('#libScr').addEventListener('click',async e=>{const m=e.target.closest('[data-m]');if(m){lib.m=m.dataset.m;drawLib();return}
  if(e.target.closest('#lnSave')){const name=$('#lnName').value.trim();if(!name)return $('#lnName').focus();const id='cx'+Date.now().toString(36);try{await put('exercises',id,{name,m:$('#lnM').value,eq:$('#lnE').value,k:$('#lnK').value})}catch{return toast(T('saveFail'))}lib.newForm=false;if(lib.mode==='pick')lib.sel.push(id);drawLib();return}
  const x=e.target.closest('[data-lx]');if(!x)return;const id=x.dataset.lx;
  if(lib.mode==='pick'){const i=lib.sel.indexOf(id);i>=0?lib.sel.splice(i,1):lib.sel.push(id);drawLib()}else openEx(id)});
$('#libDone').onclick=()=>{const ids=lib.sel.slice();closeScrById('libScr');
  if(lib.target==='wo'&&wo){for(const id of ids){const p=prevSets(id,wo.id);wo.ex.push({id,sets:(p.length?p:[{},{},{}]).map(()=>({kg:'',reps:'',done:false}))})}woSave();drawWo()}
  if(lib.target==='rt'){for(const id of ids)rtEd.exercises.push({id,sets:3,reps:'8-12'});drawRt()}};
/* exercise detail */
function openEx(id){const e=exById(id);if(!e)return;$('#exH').textContent=exName(e);
  const hist=[];for(const w of wos()){const x=(w.ex||[]).find(q=>q.id===id);if(x)hist.push({w,x})}
  const b=bestOf(id),pts=hist.slice().reverse().map(({w,x})=>({d:w.start,v:Math.max(...x.sets.map(s=>e1rm(s.kg,s.reps)))})).filter(p=>p.v>0);
  let chart='';if(pts.length>1){const W=340,H=150,P=24,lo=Math.min(...pts.map(p=>p.v))*.95,hi=Math.max(...pts.map(p=>p.v))*1.03,t0=pts[0].d,t1=pts.at(-1).d||t0+1;
    const X=p=>{const v=P+(W-P*2)*((p.d-t0)/((t1-t0)||1));return lang==='ar'?W-v:v},Y=v=>H-P-(H-P*2)*(v-lo)/((hi-lo)||1);
    chart=`<div class="card" style="margin-top:10px"><b>${esc(T('gE1rm'))}</b><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;margin-top:8px"><polyline points="${pts.map(p=>X(p).toFixed(1)+','+Y(p.v).toFixed(1)).join(' ')}" fill="none" style="stroke:var(--acc)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(p=>`<circle cx="${X(p).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3.5" style="fill:var(--acc)"/>`).join('')}<g font-size="12" fill="currentColor" opacity=".62" text-anchor="start"><text x="${lang==='ar'?W-2:2}" y="13">${wu(Math.round(hi/1.03),'kg')}</text><text x="${lang==='ar'?W-2:2}" y="${H-4}">${wu(Math.round(lo/.95),'kg')}</text></g></svg></div>`}
  $('#exBody').innerHTML=`<div class="exhd"><span class="mi">${musIc(e.m,e.sec)}</span><div class="pc-chips"><span class="chip2">${esc(musName(e.m))}</span>${(e.sec||[]).map(m=>`<span class="chip2 lt">${esc(musName(m))}</span>`).join('')}<span class="chip2 lt">${esc(T('eq_'+e.eq))}</span></div></div>
   <div class="gstats"><div><b class="num">${b.e?Math.round(b.e):'–'}</b><span>${esc(T('gBestE1'))}</span></div><div><b class="num">${b.e?`<bdi>${b.kg}×${b.reps}</bdi>`:'–'}</b><span>${esc(T('gBestSet'))}</span></div><div><b class="num">${hist.length}</b><span>${esc(T('gSessions'))}</span></div></div>${chart}
   <div class="sec-h"><h2 style="font-size:17px">${esc(T('gHist'))}</h2></div>${hist.slice(0,12).map(({w,x})=>`<div class="hic" style="margin-bottom:6px"><b class="num">${esc(new Date(w.start).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'}))}</b><span></span><span class="num" style="grid-column:1/-1">${x.sets.map(s=>`<bdi>${setTx(s,e.k,true)}${s.pr?' '+ico('trophy'):''}</bdi>`).join('  ·  ')}</span></div>`).join('')||`<p class="mut">${esc(T('gNoHist'))}</p>`}`;
  openScr('exScr')}
/* records */
function drawPRs(){const best=new Map();
  for(const w of wos()){const d=w.date||(w.start?dkey(new Date(w.start)):'');for(const x of w.ex||[]){const e=exById(x.id);if(!e||e.k==='t')continue;
    for(const st of x.sets||[]){const kg=+st.kg||0,r=+st.reps||0;if(r<=0)continue;const sc=kg>0?e1rm(kg,r):0,b=best.get(x.id);
      if(!b||(sc>0?sc>b.e:(b.e===0&&r>b.reps)))best.set(x.id,{e:sc,kg,reps:r,date:d})}}}
  const L=[...best].sort((a,b)=>(b[1].date||'').localeCompare(a[1].date||''));
  const dt=d=>d?new Date(d+'T12:00').toLocaleDateString(loc(),{day:'numeric',month:'short'}):'';
  $('#prBody').innerHTML=L.length?`<p class="mut prn">${esc(T('prN')(L.length))}</p>`+L.map(([id,b])=>`<button class="lx" data-prx="${esc(id)}"><span class="mi">${musIc(exById(id)?.m)}</span><span class="tx"><b>${esc(exName(exById(id)))}</b><span class="num">${b.kg>0?`<bdi>${setTx(b)}</bdi>`:esc(T('prReps')(b.reps))}${b.date?' · '+esc(dt(b.date)):''}</span></span>${b.e?`<span class="num" style="font-weight:800">≈${Math.round(b.e)}<small class="mut" style="display:block;font-size:11px;font-weight:600">1RM</small></span>`:''}</button>`).join('')
    :`<div class="emp3 pre">${pose('gym')}<p>${esc(T('gNoPR'))}</p></div>`}
$('#prBody').addEventListener('click',e=>{const b=e.target.closest('[data-prx]');if(b)openEx(b.dataset.prx)});
/* routine editor */
let rtEd=null;
function openRt(id){const r=id?D.routines.get(id):null;rtEd={id:id||('rt'+Date.now().toString(36)),isNew:!r,name:r?.name||'',ai:r?.ai,exercises:(r?.exercises||[]).map(x=>({...x}))};$('#rtName').value=rtEd.name;$('#rtDel').hidden=!r;drawRt();openScr('rtScr')}
function drawRt(){$('#rtL').innerHTML=rtEd.exercises.map((x,i)=>`<div class="rte" data-ri="${i}"><span class="mi">${musIc(exById(x.id)?.m)}</span><div class="rn"><b>${esc(exName(exById(x.id)))}</b><div class="mut" style="font-size:12.5px">${esc(musName(exById(x.id)?.m))}</div></div><div class="ctl"><label style="display:grid;justify-items:center"><input type="number" inputmode="numeric" data-rf="sets" value="${esc(x.sets)}" aria-label="${esc(T('gSets'))}"><small>${esc(T('gSets'))}</small></label><label style="display:grid;justify-items:center"><input data-rf="reps" value="${esc(x.reps)}" aria-label="${esc(T('gReps'))}"><small>${esc(T('gReps'))}</small></label><button data-rmv="-1" aria-label="${esc(T('upL'))}"><svg class="i"><use href="#i-up"/></svg></button><button data-rx aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-x"/></svg></button></div></div>`).join('')||`<p class="mut" style="text-align:center">${esc(T('gRtEmpty'))}</p>`}
$('#rtL').addEventListener('input',e=>{const f=e.target.dataset.rf;if(!f)return;const i=+e.target.closest('[data-ri]').dataset.ri;rtEd.exercises[i][f]=f==='sets'?Math.max(1,Math.min(10,+e.target.value||1)):e.target.value});
$('#rtL').addEventListener('click',e=>{const r=e.target.closest('[data-ri]');if(!r)return;const i=+r.dataset.ri;if(e.target.closest('[data-rx]')){rtEd.exercises.splice(i,1);drawRt()}else if(e.target.closest('[data-rmv]')&&i>0){const a=rtEd.exercises;[a[i-1],a[i]]=[a[i],a[i-1]];drawRt()}});
$('#rtAdd').onclick=()=>openLib('rt');
async function saveRt(){rtEd.name=$('#rtName').value.trim()||T('gRoutine');const v={name:rtEd.name,exercises:rtEd.exercises,ai:rtEd.ai||undefined,order:D.routines.get(rtEd.id)?.order??D.routines.size};await put('routines',rtEd.id,v);return v}
$('#rtSave').onclick=async()=>{if(!rtEd.exercises.length){toast(T('gRtEmpty'));return}try{await saveRt();closeScrById('rtScr');render()}catch{toast(T('saveFail'))}};
$('#rtStart').onclick=async()=>{if(!rtEd.exercises.length){toast(T('gRtEmpty'));return}try{const v=await saveRt();closeScrById('rtScr');startWorkout({...v,id:rtEd.id})}catch{toast(T('saveFail'))}};
$('#rtDel').onclick=async()=>{const r=D.routines.get(rtEd.id);if(!r)return;closeScrById('rtScr');await del('routines',rtEd.id);const {id:_i,...rest}=r;toast(T('removed'),()=>put('routines',rtEd.id,rest))};
/* workout detail */
let whId=null;
function openWh(id){const w=D.workouts.get(id);if(!w)return;whId=id;$('#whH').textContent=w.name;
  $('#whBody').innerHTML=`<div class="mut" style="margin:0 4px 10px">${esc(new Date(w.start).toLocaleString(loc(),{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}))}</div><div class="sumg" style="margin-top:0"><div><b class="num">${w.dur}</b><span>${esc(T('gMin'))}</span></div><div><b class="num">${fmt(w.vol||0)}</b><span>${esc(T('gVolKg'))}</span></div><div><b class="num">${w.sets}</b><span>${esc(T('gSets'))}</span></div><div><b class="num">${fmt(w.kcal||0)}</b><span>${esc(T('burnedL'))}</span></div></div>
  ${(w.ex||[]).map(x=>{const e=exById(x.id)||{};return `<div class="wex" style="margin-top:10px"><div class="wh"><button class="nm" data-exinfo2="${esc(x.id)}">${esc(exName(e))}<small>${esc(musName(e.m))}</small></button></div>${x.sets.map((s2,i)=>`<div class="st" style="grid-template-columns:30px 1fr auto"><span class="num">${i+1}</span><span class="num" style="font-weight:700">${setTx(s2,e.k)}</span><span>${s2.pr?ico('trophy'):''}</span></div>`).join('')}</div>`}).join('')}
  <button class="btn sec" id="whRt" style="margin-top:6px"><svg class="i"><use href="#i-copy"/></svg>${esc(T('gSaveAsRt'))}</button>`;openScr('whScr')}
$('#whBody').addEventListener('click',async e=>{const x=e.target.closest('[data-exinfo2]');if(x)return openEx(x.dataset.exinfo2);
  if(e.target.closest('#whRt')){const w=D.workouts.get(whId);const id='rt'+Date.now().toString(36);await put('routines',id,{name:w.name,exercises:w.ex.map(q=>({id:q.id,sets:q.sets.length,reps:String(Math.max(...q.sets.map(s2=>+s2.reps||0))||'8-12')})),order:D.routines.size});toast(T('savedT'))}});
$('#whDel').onclick=async()=>{const w=D.workouts.get(whId);if(!w)return;closeScrById('whScr');await del('workouts',whId);const dd=D.days.get(w.date);if(dd)await put('days',w.date,{...dd,gymKcal:Math.max(0,num(dd.gymKcal)-num(w.kcal))});const {id:_i,...rest}=w;toast(T('removed'),async()=>{await put('workouts',whId,rest);const d2=D.days.get(w.date)||{};await put('days',w.date,{...d2,gymKcal:num(d2.gymKcal)+num(w.kcal)})})};
/* plate calculator */
const PLATES=[[25,'#d23a3a',110],[20,'#2f6fd6',104],[15,'#e2b21c',96],[10,'#2f9d5a',86],[5,'#8a8f99',70],[2.5,'#33353d',58],[1.25,'#b9bdc6',48]];
let plBar=20;
function openPlates(){drawPlates();sheet('#plateSheet')}
function drawPlates(){const tgt=+$('#plK').value||0;let rem=Math.max(0,(tgt-plBar)/2);const use=[];for(const [w,c,h] of PLATES){while(rem>=w-1e-9){use.push([w,c,h]);rem=+(rem-w).toFixed(3)}}
  const got=plBar+use.reduce((a,p)=>a+p[0],0)*2;
  $('#plOut').innerHTML=`<div class="plates">${use.slice().reverse().map(([w,c,h])=>`<span class="pl" style="background:${c};height:${h}px;width:${w>=10?18:13}px">${w}</span>`).join('')}<span class="bar"></span>${use.map(([w,c,h])=>`<span class="pl" style="background:${c};height:${h}px;width:${w>=10?18:13}px">${w}</span>`).join('')}</div>
   <div class="prow">${use.length?`<span>${esc(T('gPerSide'))}: ${wu(use.map(p=>p[0]).join(' + '),'kg')}</span>`:`<span>${esc(T('gBarOnly'))}</span>`}</div>${Math.abs(got-tgt)>.01?`<p class="mut" style="text-align:center;font-size:13px">${esc(T('gClosest')(got))}</p>`:''}`}
$('#plK').addEventListener('input',drawPlates);
$$('[data-pk]').forEach(b=>b.onclick=()=>{$('#plK').value=Math.max(0,(+$('#plK').value||0)+ +b.dataset.pk);drawPlates()});
$('#plBar').addEventListener('click',e=>{const b=e.target.closest('[data-bar]');if(!b)return;plBar=+b.dataset.bar;$$('#plBar button').forEach(x=>x.classList.toggle('on',x===b));drawPlates()});
/* AI workout builder */
let aiw={goal:'muscle',days:4,equip:'gym',min:60,level:'intermediate'};
function openAIW(){const opt=(k,vals)=>`<div><div class="gl">${esc(T('aw_'+k))}</div><div class="presets">${vals.map(v=>`<button type="button" data-aw="${k}" data-v="${v}" class="${String(aiw[k])===String(v)?'on':''}">${esc(T('aw_'+k+'_'+v)||String(v))}</button>`).join('')}</div></div>`;
  $('#aiwF').innerHTML=`<div class="aiwg">${opt('goal',['muscle','strength','fat','general'])}${opt('days',[2,3,4,5,6])}${opt('equip',['gym','dumbbells','home'])}${opt('min',[45,60,90])}${opt('level',['beginner','intermediate','advanced'])}</div>`;$('#aiwMsg').textContent='';sheet('#aiwSheet')}
$('#aiwF').addEventListener('click',e=>{const b=e.target.closest('[data-aw]');if(!b)return;aiw[b.dataset.aw]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;openAIW()});
$('#aiwGo').onclick=async()=>{const btn=$('#aiwGo');btn.disabled=true;$('#aiwMsg').textContent=T('gBuilding');$('#aiwMsg').classList.remove('err');
  try{const okEq=aiw.equip==='gym'?null:aiw.equip==='dumbbells'?['dumbbell','bodyweight','kettlebell','band']:['bodyweight','band'];
    const ex=exList().filter(e=>e.k!=='t'&&(!okEq||okEq.includes(e.eq))).map(e=>`${e.id}|${e.en}|${e.m}`).join('\n');
    const r=await api('workout',{...aiw,equipName:T('aw_equip_'+aiw.equip),ex,lang});
    const rts=(r?.routines||[]).map(x=>({name:String(x.name||'Day').slice(0,40),exercises:(x.exercises||[]).filter(q=>exById(q.id)).map(q=>({id:q.id,sets:Math.max(1,Math.min(8,+q.sets||3)),reps:String(q.reps||'8-12').slice(0,8)}))})).filter(x=>x.exercises.length);
    if(!rts.length)throw{message:T('errGen')};
    let o=D.routines.size;for(const x of rts){await put('routines','rt'+Date.now().toString(36)+o,{...x,ai:true,order:o++})}
    closeSheet();toast(T('gAIDone')(rts.length));render()}
  catch(e){$('#aiwMsg').textContent=errMsg(e);$('#aiwMsg').classList.add('err')}finally{btn.disabled=false}};
addEventListener('luqma:ready',()=>{},{once:true});


/* ---------- my foods + recipes ---------- */
$('#tMine').onclick=()=>{closeSheet();openScr('savedScr');renderSaved()};
let rcp=null;
function openRcp(id){const r=id?D.recipes.get(id):null;rcp={id:id||('rc'+Date.now().toString(36)),name:r?.name||'',sv:r?.sv||4,ings:(r?.ings||[]).map(x=>({...x}))};$('#rcpName').value=rcp.name;$('#rcpDel').hidden=!r;$('#rcpQ').value='';$('#rcpRes').innerHTML='';$('#rcpCF').innerHTML='';drawRcp();openScr('rcpScr')}
const ingVals=x=>x.per100?{kcal:x.per100.kcal*x.g/100,p:x.per100.p*x.g/100,c:x.per100.c*x.g/100,f:x.per100.f*x.g/100}:{kcal:+x.kcal||0,p:+x.p||0,c:+x.c||0,f:+x.f||0};
function rcpTotals(){const t={kcal:0,p:0,c:0,f:0};for(const x of rcp.ings){const v=ingVals(x);for(const k in t)t[k]+=v[k]}return t}
function drawRcp(){$('#rcpSv').textContent=rcp.sv;const t=rcpTotals(),per=Object.fromEntries(Object.entries(t).map(([k,v])=>[k,v/rcp.sv]));
  $('#rcpTot').innerHTML=`<div class="cap">${esc(T('perServing'))}</div><div><b class="num">${fmt(per.kcal)}</b><span>${esc(T('kcal'))}</span></div><div><b class="num">${wu(fmt(per.p),'g')}</b><span>${esc(T('proteinS'))}</span></div><div><b class="num">${wu(fmt(per.c),'g')}</b><span>${esc(T('carbsS'))}</span></div><div><b class="num">${wu(fmt(per.f),'g')}</b><span>${esc(T('fatS'))}</span></div>`;
  $('#rcpL').innerHTML=rcp.ings.map((x,i)=>{const v=ingVals(x);return `<div class="ri2" data-ii="${i}"><div><b>${esc(x.name)}</b><span class="num">${fmt(v.kcal)} ${esc(T('kcal'))}</span></div>${x.per100?`<input type="number" inputmode="decimal" data-ig value="${esc(x.g)}" aria-label="${esc(T('unitG'))}">`:'<span></span>'}<button data-irm aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-x"/></svg></button></div>`}).join('')||`<p class="mut" style="text-align:center;font-size:14px">${esc(T('rcpEmpty'))}</p>`}
$('#rcpSm').onclick=()=>{rcp.sv=Math.max(1,rcp.sv-1);drawRcp()};$('#rcpSp').onclick=()=>{rcp.sv=Math.min(50,rcp.sv+1);drawRcp()};
$('#rcpL').addEventListener('input',e=>{if(!e.target.matches('[data-ig]'))return;const i=+e.target.closest('[data-ii]').dataset.ii;rcp.ings[i].g=Math.max(0,+e.target.value||0);const t=rcpTotals(),per=t.kcal/rcp.sv;$('#rcpTot b').textContent=fmt(per);const v=ingVals(rcp.ings[i]);e.target.closest('[data-ii]').querySelector('span').textContent=fmt(v.kcal)+' '+T('kcal')});
$('#rcpL').addEventListener('change',drawRcp);
$('#rcpL').addEventListener('click',e=>{if(!e.target.closest('[data-irm]'))return;rcp.ings.splice(+e.target.closest('[data-ii]').dataset.ii,1);drawRcp()});
$('#rcpQ').addEventListener('input',e=>{const q=e.target.value.trim();if(!q){$('#rcpRes').innerHTML='';return}
  $('#rcpRes')._o=quickFoods(q,6);
  $('#rcpRes').innerHTML=$('#rcpRes')._o.map((o,i)=>`<button class="rr" data-ro="${i}"><b>${esc(o.name)}</b><span class="num">${wu(o.g,'gw')} · ${fmt(o.per100.kcal*o.g/100)} ${esc(T('kcal'))}</span></button>`).join('')||`<p class="mut" style="font-size:13px;margin:8px 4px">${esc(T('rcpNoRes'))}</p>`});
$('#rcpRes').addEventListener('click',e=>{const b=e.target.closest('[data-ro]');if(!b)return;const o=$('#rcpRes')._o[+b.dataset.ro];rcp.ings.push({name:o.name,per100:{...o.per100},g:o.g});$('#rcpQ').value='';$('#rcpRes').innerHTML='';drawRcp()});
$('#rcpCustom').onclick=()=>{$('#rcpCF').innerHTML=$('#rcpCF').innerHTML?'':`<div class="card" style="margin-top:8px"><div class="ggrid"><label style="grid-column:1/-1"><span>${esc(T('gName'))}</span><input id="cfN"></label><label><span>${esc(T('calories'))}</span><input id="cfK" type="number" inputmode="numeric"></label><label><span>${esc(T('proteinS'))} (g)</span><input id="cfP" type="number" inputmode="decimal"></label><label><span>${esc(T('carbsS'))} (g)</span><input id="cfC" type="number" inputmode="decimal"></label><label><span>${esc(T('fatS'))} (g)</span><input id="cfF" type="number" inputmode="decimal"></label></div><button class="btn" id="cfAdd" style="margin-top:10px">${esc(T('rcpAdd'))}</button></div>`;$('#cfN')?.focus()};
$('#rcpCF').addEventListener('click',e=>{if(!e.target.closest('#cfAdd'))return;const n=$('#cfN').value.trim();if(!n)return $('#cfN').focus();rcp.ings.push({name:n,kcal:+$('#cfK').value||0,p:+$('#cfP').value||0,c:+$('#cfC').value||0,f:+$('#cfF').value||0});$('#rcpCF').innerHTML='';drawRcp()});
async function saveRcp(){rcp.name=$('#rcpName').value.trim();if(!rcp.name){$('#rcpName').focus();throw 0}if(!rcp.ings.length){toast(T('rcpEmpty'));throw 0}
  const t=rcpTotals(),per={kcal:Math.round(t.kcal/rcp.sv),p:Math.round(t.p/rcp.sv),c:Math.round(t.c/rcp.sv),f:Math.round(t.f/rcp.sv)};const v={name:rcp.name,sv:rcp.sv,ings:rcp.ings,per};await put('recipes',rcp.id,v);return v}
$('#rcpSave').onclick=async()=>{try{await saveRcp();closeScrById('rcpScr');sTab='rcp';$$('#sSeg button').forEach(x=>x.classList.toggle('on',x.dataset.s==='rcp'));renderSaved();toast(T('savedT'))}catch(e){if(e)toast(T('saveFail'))}};
$('#rcpLog').onclick=async()=>{try{const v=await saveRcp();closeScrById('rcpScr');closeScrById('savedScr');go('home');quickLog({name:v.name,...v.per})}catch(e){if(e)toast(T('saveFail'))}};
$('#rcpDel').onclick=async()=>{const r=D.recipes.get(rcp.id);if(!r)return;closeScrById('rcpScr');await del('recipes',rcp.id);renderSaved();const {id:_i,...rest}=r;toast(T('removed'),()=>put('recipes',rcp.id,rest))};
$('#rcpNew').onclick=()=>openRcp();


/* ---------- caffeine ---------- */
const CAF=[[/cold ?brew/i,200],[/energy|red ?bull|monster|ريد بول|مشروب طاقة/i,80],[/espresso|إسبريسو|اسبريسو/i,63],[/latte|cappuccino|flat white|mocha|spanish|لاتيه|كابتشينو|موكا/i,130],[/americano|أمريكانو|امريكانو/i,120],[/arabic coffee|gahwa|قهوة عربية|قهوه عربيه/i,30],[/turkish coffee|قهوة تركية/i,60],[/matcha|ماتشا/i,70],[/coffee|قهوة|قهوه|نسكافيه|nescafe/i,95],[/karak|كرك/i,40],[/green tea|شاي أخضر/i,25],[/tea|شاي/i,30],[/cola|coke|pepsi|كولا|بيبسي/i,35]];
function cafOf(m){if(m.caf!=null&&m.caf!=='')return num(m.caf);const t=(m.name||'')+' '+(m.items||[]).map(i=>i.food).join(' ');for(const [rx,mg] of CAF)if(rx.test(t))return mg;return 0}
let renderCaf;
/* ---------- your usual ---------- */
function renderUsual(k,list){const el=$('#usual');if(k!==dkey(new Date())){el.innerHTML='';return}const slot=defMeal();
  let dis={};try{dis=JSON.parse(localStorage.getItem('luqma.usualx')||'{}')}catch{}if(dis[k+slot]||list.some(m=>m.meal===slot)){el.innerHTML='';return}
  const cut=addD(k,-30),by=new Map();for(const m of mealsArr()){if(m.meal!==slot||m.date<cut||m.date>=k)continue;const key=(m.name||'').trim().toLowerCase();const o=by.get(key);if(!o)by.set(key,{n:1,m});else{o.n++;if((m.at||0)>(o.m.at||0))o.m=m}}
  const best=[...by.values()].filter(x=>x.n>=2).sort((a,b)=>b.n-a.n)[0];if(!best){el.innerHTML='';return}
  el.innerHTML=`<div class="usual"><div class="tx"><span>${esc(T('meals')[slot]||slot)} · ${esc(T('yourUsual'))}</span><b>${esc(best.m.name)}</b><small class="num">${fmt(num(best.m.kcal))} ${esc(T('kcal'))} · ${esc(T('timesN')(best.n))}</small></div><button class="add2" data-uadd="${esc(best.m.id)}">+ ${esc(T('addL'))}</button><button class="x2" data-ux="${esc(k+slot)}" aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-x"/></svg></button></div>`}
$('#usual').addEventListener('click',async e=>{const a=e.target.closest('[data-uadd]');if(a){const m=D.meals.get(a.dataset.uadd);if(m){const id=newId();try{await put('meals',id,{date:dkey(day),at:stampFor(),meal:defMeal(),name:m.name,kcal:num(m.kcal),p:num(m.p),c:num(m.c),f:num(m.f),items:m.items,photo:m.photo,caf:m.caf,src:'usual'});toast(T('added')+' · '+m.name,()=>del('meals',id))}catch{toast(T('saveFail'))}}return}
  const x=e.target.closest('[data-ux]');if(x){let d={};try{d=JSON.parse(localStorage.getItem('luqma.usualx')||'{}')}catch{}d[x.dataset.ux]=1;try{localStorage.setItem('luqma.usualx',JSON.stringify(d))}catch{}$('#usual').innerHTML=''}});
/* ---------- goal date ---------- */
function renderEta(ws,cur,gw){const el=$('#pEta');el.textContent='';if(!gw||!cur||ws.length<2)return;const from=addD(dkey(new Date()),-28),pts=ws.filter(w=>w.date>=from);if(pts.length<2)return;
  const xs=pts.map(w=>(new Date(w.date)-new Date(pts[0].date))/864e5);if(xs.at(-1)<6)return;const ys=pts.map(w=>+w.kg),mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;
  const sl=xs.reduce((a,x,i)=>a+(x-mx)*(ys[i]-my),0)/(xs.reduce((a,x)=>a+(x-mx)**2,0)||1),diff=gw-cur;
  if(Math.abs(diff)<.2){el.innerHTML=ico('target')+esc(T('etaHere'));return}
  if(Math.abs(sl)<.005||Math.sign(sl)!==Math.sign(diff)){el.textContent=T('etaAway');el.style.color='var(--mut)';return}
  el.style.color='';const days=Math.round(diff/sl),d=new Date();d.setDate(d.getDate()+days);
  el.innerHTML=ico('cal')+esc(T('etaOn')(d.toLocaleDateString(loc(),{day:'numeric',month:'long',year:d.getFullYear()!==new Date().getFullYear()?'numeric':undefined}),Math.abs(sl*7).toFixed(2)))}
/* ---------- coach ---------- */
let chat=[];try{chat=JSON.parse(localStorage.getItem('luqma.chat')||'[]')}catch{}
const chatSave=()=>{try{localStorage.setItem('luqma.chat',JSON.stringify(chat.slice(-30)))}catch{}};
function coachCtx(){const k=dkey(new Date()),tl=dayMeals(k),t=total(tl),wk=[];for(let i=1;i<=7;i++){const tt=dayTot(addD(k,-i));if(tt.kcal)wk.push(tt)}
  const ws=[...D.weights.values()].filter(w=>+w.kg>0).sort((a,b)=>a.date<b.date?-1:1),c=checkin();
  const fq=freqMeals().slice(0,16).map(({n,m})=>({name:m.name,kcal:num(m.kcal),protein_g:num(m.p),times:n}));let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}
  return {tz,now:new Date().toLocaleString('en-GB',{weekday:'long',hour:'2-digit',minute:'2-digit'}),targets:{kcal:num(goals.kcal),protein_g:num(goals.p),carbs_g:num(goals.c),fat_g:num(goals.f),water_ml:waterGoal()},
    today:{eaten_kcal:t.kcal,protein_g:t.p,carbs_g:t.c,fat_g:t.f,left_kcal:num(goals.kcal)-t.kcal,meals:tl.map(m=>`${m.meal}: ${m.name} ${num(m.kcal)} kcal, ${num(m.p)} g protein`),water_ml:waterMl(D.days.get(k)),steps:num(D.days.get(k)?.steps),burned:num(D.days.get(k)?.activeKcal)+num(D.days.get(k)?.gymKcal),sleep_last_night_min:D.days.get(k)?.sleepMin??null,sleep_quality:(q=>q?`${q.band}, ${q.score}/100`:null)(sleepScore(D.days.get(k)||{})),recovery_score:recovery(k).score},
    last7days_avg:wk.length?{kcal:Math.round(wk.reduce((a,x)=>a+x.kcal,0)/wk.length),protein_g:Math.round(wk.reduce((a,x)=>a+x.p,0)/wk.length),days_logged:wk.length}:null,
    logged_before:fq,weight:{current:ws.at(-1)?.kg||profile?.weight||null,goal:goals.goalW||profile?.goalW||null,trend_kg_per_week:c.ready?+c.rate.toFixed(2):null},
    profile:{goal:profile?.goal,sex:profile?.sex,age:profile?.age,height:profile?.height},gym_this_week:wos().filter(w=>(w.start||0)>=weekStart()).map(w=>`${w.name} ${w.dur}min ${w.sets} sets`),
    ramadan:!!goals.fast?.ramadan,fasting_now:!!goals.fast?.start,score:scoreFor(k).score}}
let chatBusy=false,chatNew=-1,chatLead='',chatRun=0,thinkT=0,talkT=0;
// Rumanah sits on her latest answer. One live face for the whole chat, moved to wherever that answer is
function chFace(){if(chFace.f)return chFace.f;const el=document.createElement('button');el.type='button';el.className='rmc rmf';el.setAttribute('aria-label',T('budPL'));el.innerHTML='<canvas aria-hidden="true"></canvas><img src="/w/face-1.webp" alt="" decoding="async">';
  const f=chFace.f=new Face(el.firstChild,'chat');f.el=el;el.onclick=()=>{if(chatBusy||f.now==='talk')return;f.play('talk');budBounce(el);snd('hi')};return f}
// what goes through her head: pictures that belong to the question
function thinkOf(q){const t=String(q||'').toLowerCase(),is=r=>r.test(t);
  return is(/تمر[ّي]?ن|أتمر|اتمر|تدريب|عضل|جيم|نادي|كارديو|train|work ?out|gym|exercise|muscle|cardio/)?['i-dumbbell','i-flame','i-clock','i-trophy']:is(/نوم|نمت|أنام|انام|sleep/)?['i-moon','i-clock','i-cafe']
    :is(/مسار|أسبوع|اسبوع|وزن|تقد[ّ]?م|track|week|weight|progress/)?['i-chart','i-scale','i-target']:is(/بروتين|protein/)?['f-egg','f-fish','f-meat','f-shake']:is(/مي?اه|ماء|عطش|water|hydrat/)?['i-drop','f-glass']
    :is(/قهوة|شاي|كافي|coffee|caffeine|\btea\b/)?['f-cup','i-clock']:is(/حلو|حلى|شوكول|sweet|dessert|chocolate/)?['f-fruit','f-date','f-cake']:is(/سحور|إفطار|افطار|suhoor|iftar/)?['f-date','f-bowl','f-glass','f-egg']:['f-bowl','f-leaf','f-egg','f-meat','f-fruit']}
function thinking(q){const L=thinkOf(q);let i=0;clearInterval(thinkT);const next=()=>{const b=$('#chatL .ti');if(!b||!chatBusy)return clearInterval(thinkT);b.innerHTML=`<svg class="i"><use href="#${L[i++%L.length]}"/></svg>`;
    if(!RM())b.firstChild.animate([{opacity:0,transform:'scale(.3) rotate(-20deg)'},{opacity:1,transform:'scale(1.18) rotate(5deg)',offset:.22},{transform:'none',offset:.34},{opacity:1,transform:'none',offset:.84},{opacity:0,transform:'translateY(-9px) scale(.6)'}],{duration:1050,fill:'both',easing:'ease-out'})};next();thinkT=setInterval(next,1050);
  const f=chFace();f.play('thinkIn',()=>{if(chatBusy)f.loop('think')})}
const foodRow=(f,i,j)=>`<div class="fi fcd">${mealCard({name:f.name,kcal:f.kcal,p:f.protein,c:f.carbs,f:f.fat})}<button data-cf="${i}:${j}"${f.done?' disabled':''} aria-label="${esc(T('addL'))}"><svg class="i"><use href="#i-${f.done?'check':'plus'}"/></svg></button></div>`;
function drawChat(){const L=$('#chatL'),f=chFace(),z=chat.length-1,open=$('#coachScr').classList.contains('on'),seat='<div class="rmrow"><span class="rmslot"></span></div>';
  L.innerHTML=(chat.length?'':seat+`<div class="msga" data-last>${esc(T('coachHi')(userName()))}</div>`)+chat.map((m,i)=>m.r==='u'?`<div class="msgu">${esc(m.t)}</div>`:`${i===z?seat:''}<div class="msga${m.e?' bad':''}"${i===z?' data-last':''}>${esc(m.t)}${m.e&&i===z?`<button class="again" data-again>${esc(T('retry'))}</button>`:''}${m.foods?.length?`<div class="sug2">${m.foods.map((x,j)=>foodRow(x,i,j)).join('')}</div>`:''}</div>`).join('')
    +(chatBusy?`<div class="rmrow think"><span class="rmslot"></span><div class="thk" role="status" aria-label="${esc(T('chThink'))}"><b class="ti"></b><i></i><i></i><i></i></div></div>`:'');
  const slot=L.querySelector('.rmslot');if(slot){slot.replaceWith(f.el);f.load().catch(()=>{})}
  const base=goals.fast?.ramadan?['cq_iftar','cq_suhoor','cq_track','cq_protein']:['cq_next','cq_track','cq_protein','cq_gym'],nx=chatBusy?[]:chat[z]?.next||[],lead=chatLead&&!chatBusy?[chatLead]:[];
  $('#chatQ').innerHTML=nx.map(q=>`<button class="nx" data-cqt="${esc(q)}">${esc(q)}</button>`).join('')+[...lead,...base.filter(k=>!lead.includes(k))].map(k=>`<button data-cq="${k}"${k===chatLead?' class="nx"':''}>${esc(T(k))}</button>`).join('');$('#chatQ').scrollLeft=0;
  clearTimeout(talkT);if(!chatBusy){clearInterval(thinkT);if(chatNew>=0&&open){const n=chatNew;chatNew=-1;if(n===z)sayIt(L.querySelector('[data-last]'),chat[z])}else if(!chat.length&&open&&!chFace.hi){chFace.hi=1;sayIt(L.querySelector('[data-last]'),{hi:1})}else if(f.im&&f.now!=='rest'&&!f.busy)f.rest()}
  requestAnimationFrame(()=>{L.scrollTop=L.scrollHeight})}
// a new answer: the bubble opens under her, the words come one after the other while she talks, then the foods pop in
function sayIt(el,m){const f=chFace();if(!el)return;if(m.e){f.play('sorryIn',()=>{f.loop('sorry');talkT=setTimeout(()=>f.play('sorryOut'),2600)});if(!RM())el.classList.add('pop');return}
  if(RM()){f.rest();return}
  const t=el.firstChild,W=t?.nodeType===3?t.data.split(/(\s+)/):[],n=W.filter(x=>x.trim()).length,step=Math.min(52,2700/Math.max(1,n)),box=document.createElement('span');let i=0;box.className='wds';
  box.innerHTML=W.map(x=>x.trim()?`<span style="animation-delay:${Math.round(170+i++*step)}ms">${esc(x)}</span>`:esc(x)).join('');if(t?.nodeType===3)t.replaceWith(box);el.classList.add('pop');
  const end=170+n*step,at=Math.max(450,end*.74),L=$('#chatL'),row=el.previousElementSibling,g=el.querySelector('.sug2'),follow=()=>{if(L.contains(row))L.scrollTo({top:Math.min(L.scrollHeight-L.clientHeight,row.offsetTop-L.offsetTop-6),behavior:'smooth'})};
  if(g){g.style.overflow='hidden';g.animate([{height:'0px',marginTop:'0px'},{height:g.offsetHeight+'px',marginTop:'12px'}],{duration:460,delay:at-90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}).onfinish=()=>{g.style.overflow='';follow()};g.querySelectorAll('.fcd').forEach((x,j)=>{x.style.animationDelay=Math.round(at+j*130)+'ms'})}el.addEventListener('click',e=>{if(!e.target.closest('button'))el.classList.add('now')});
  const talk=left=>{if(left>200){f.loop('talk');talkT=setTimeout(()=>{if(f.now==='talk')f.rest()},left)}};if(m.hi)talk(end);else f.play('thinkOut',()=>talk(end-840))}
async function sendChat(text,again){text=String(text||'').trim();if(!text||chatBusy)return;chat=chat.filter(m=>!m.e);if(!again)chat.push({r:'u',t:text});const run=++chatRun,t0=performance.now();chatBusy=true;chatNew=-1;chatLead='';$('#chatT').value='';drawChat();thinking(text);snd('send');let m;
  try{let ctx={};try{ctx=coachCtx()}catch(e){console.warn(e)}
    const r=await api('coach',{msgs:chat.slice(-10).map(m=>({role:m.r==='u'?'user':'coach',text:m.t+(m.foods?.length?` [${m.foods.map(f=>f.name).join(' | ')}]`:'')})),ctx,lang});if(!r?.reply)throw{code:'ai_empty'};
    m={r:'a',t:String(r.reply).slice(0,1500),foods:(Array.isArray(r.foods)?r.foods:[]).slice(0,3),next:(Array.isArray(r.next)?r.next:[]).map(x=>String(x||'').slice(0,60)).filter(Boolean).slice(0,2)}}
  catch(e){m={r:'a',t:errMsg(e),e:1}}
  // she is seen thinking even when the answer is there at once
  const wait=1500-(performance.now()-t0);if(wait>0&&!RM())await new Promise(r=>setTimeout(r,wait));
  if(run!==chatRun)return;chat.push(m);chatNew=chat.length-1;chatBusy=false;chatSave();drawChat();snd(m.e?'aww':'pop');
  if(!$('#coachScr').classList.contains('on')&&!m.e)budSay(T('bl_ans'),3e4)}
$('#chatL').addEventListener('click',e=>{if(e.target.closest('[data-again]')){const u=chat.filter(m=>m.r==='u').at(-1);if(u)sendChat(u.t,true)}});
$('#coachB').onclick=()=>openScr('coachScr');
$('#chatGo').onclick=()=>sendChat($('#chatT').value);
$('#chatT').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat(e.target.value)}});
$('#chatQ').addEventListener('click',e=>{const b=e.target.closest('button');if(b)sendChat(b.dataset.cq?T(b.dataset.cq):b.dataset.cqt)});
$('#chatL').addEventListener('click',e=>{const b=e.target.closest('[data-cf]');if(!b)return;const [i,j]=b.dataset.cf.split(':').map(Number),f=chat[i]?.foods?.[j];if(!f)return;f.done=1;chatSave();quickLog({name:f.name,kcal:f.kcal,p:f.protein,c:f.carbs,f:f.fat});b.innerHTML='<svg class="i"><use href="#i-check"/></svg>';b.disabled=true;budBounce(chFace().el)});
$('#chatClr').onclick=()=>{chatRun++;chatBusy=false;clearInterval(thinkT);chat=[];chatNew=-1;chatSave();drawChat();const f=chFace();if(f.im)f.rest()};

/* ---------- Rumanah on Home: she blinks and looks around, her cloud talks about the day, and she plays along when touched ---------- */
const bud={i:-1,at:0,until:0,taps:[],turn:0,lead:'',f:null,yum:0};
const budBounce=el=>{if(!RM())el?.animate?.([{scale:'1'},{scale:'1.13 .85',offset:.22},{scale:'.93 1.09',offset:.5},{scale:'1.03 .98',offset:.76},{scale:'1'}],{duration:430,easing:'ease-out'})};
const homeFree=()=>view==='home'&&!openSheet&&!document.hidden&&!document.querySelector('.scr.on,#splash,.ob:not([hidden]),body.dwon');
// what she could say now, and which question her cloud then puts first in the chat
function budLines(){const now=new Date(),h=now.getHours(),k=dkey(now),dm=defMeal(),L=dayMeals(k),t=total(L),gap=Math.round(num(goals.p)-num(t.p)),o=[],
    M={Breakfast:['bl_b1','bl_b2'],Lunch:['cl_l','bl_l2'],Dinner:['bl_d1','bl_d2'],Suhoor:['bl_su'],Iftar:['bl_if']}[dm],eaten=L.some(m=>m.meal===dm);
  if(!goals.fast?.ramadan&&(h>=22||h<5))return[[T('bl_n')],...(h<5?[[T('bl_u')(profile?.sex==='female')]]:[]),[T('cl_s')]];
  if(M&&!eaten)for(const x of M)o.push([T(x),dm==='Suhoor'?'cq_suhoor':dm==='Iftar'?'cq_iftar':'cq_next']);
  if(t.kcal&&Math.abs(num(goals.kcal)-t.kcal)<num(goals.kcal)*.07&&gap<15)o.unshift([T('bl_ok'),'cq_track']);
  if(h>=12&&t.kcal&&gap>=15)o.push([T('bl_p')(gap),'cq_protein']);
  if(h>=13&&h<21&&waterMl(D.days.get(k))<waterGoal()*.45)o.push([T('bl_w')]);
  if(h>=15&&h<21&&!wos().some(w=>w.start&&dkey(new Date(w.start))===k))o.push([T('bl_g'),'cq_gym']);
  o.push([T('cl_s')]);return o}
function budText(x){const b=$('#buddyT');if(b.textContent===x)return;if(!b.textContent||RM()||!homeFree()){b.textContent=x;return}
  b.animate([{scale:'1'},{scale:'.8',opacity:.25}],{duration:120,easing:'ease-in'}).onfinish=()=>{b.textContent=x;b.animate([{scale:'.8',opacity:.25},{scale:'1.07',opacity:1,offset:.55},{scale:'1'}],{duration:300,easing:'ease-out'})}}
function budSay(x,ms=2600){bud.until=Date.now()+ms;bud.lead='';budText(x)}
function drawBuddy(turn){if(Date.now()<bud.until)return;const L=budLines();if(turn||bud.i<0){bud.i=(bud.i+1)%L.length;bud.at=Date.now()}const [x,q]=L[bud.i%L.length];bud.lead=q||'';budText(x);$('#buddyT').setAttribute('aria-label',x+' · '+T('buddyL'));$('#buddyP').setAttribute('aria-label',T('budPL'))}
setInterval(()=>{const fed=bud.yum&&Date.now()-bud.yum;
  // a meal was just added: she enjoys it as soon as Home can be seen again
  if(fed>15e3)bud.yum=0;else if(fed>600&&homeFree()){bud.yum=0;return budDo('yum','bt_yum',3000)}
  if(homeFree()&&Date.now()>=bud.until&&Date.now()-bud.at>14e3)drawBuddy(true);else if(bud.until&&Date.now()>=bud.until){bud.until=0;drawBuddy()}},900);
function budDo(a,line,ms,s){const el=$('#buddyP');budBounce(el);bud.f?.play(a);if(line)budSay(T(line),ms||2600);if(s)snd(s)}
$('#buddyT').onclick=()=>{chatLead=bud.lead;if(bud.until){bud.until=0}openScr('coachScr')};
$('#buddyP').onclick=()=>{const n=Date.now();bud.taps=bud.taps.filter(t=>n-t<2400);bud.taps.push(n);
  if(bud.taps.length>3){bud.taps=[];return budDo('dizzy','bt_dizzy',3200,'dizzy')}
  if(bud.f?.busy&&bud.f.now!=='blink'&&bud.f.now!=='look'){budBounce($('#buddyP'));snd('hi');return}
  const h=new Date().getHours(),L=[['laugh','bt_laugh','giggle'],['wow','bt_wow','gasp'],['wink','bt_wink','hi']];if((h>=22||h<5)&&!goals.fast?.ramadan)L.unshift(['yawn','bt_yawn','yawn']);const [a,l,x]=L[bud.turn++%L.length];budDo(a,l,a==='laugh'?3200:2600,x)};
// her pictures come once the page is calm; those for the chat are fetched after that, so the chat opens with her already there
(function budStart(){if(!window.Face)return;if(!homeFree()||!uid){setTimeout(budStart,900);return}
  setTimeout(()=>{bud.f=new Face($('#buddyP canvas'),'home');bud.f.idle=()=>{const h=new Date().getHours();return(h>=23||h<5)&&Math.random()<.22?'yawn':Math.random()<.2?'look':'blink'};
    bud.f.load().then(()=>{if(homeFree())bud.f.play('wink');if(!navigator.connection?.saveData)setTimeout(()=>fetch(Face.sets.chat.src).catch(()=>{}),2500)}).catch(()=>{})},700)})();
/* ---------- meal plan ---------- */
let planF={days:3,meals:3,cuisine:['gulf','egypt'],notes:''},planDay=0,planBusy=false;
function drawPlan(){const pl=D.plans.get('current'),b=$('#planB');
  if(!pl||planF.edit){const chip=(k,vals,multi)=>`<div class="presets">${vals.map(v=>`<button type="button" data-pf="${k}" data-v="${v}" class="${(multi?planF[k].includes(v):planF[k]==v)?'on':''}">${esc(T('pf_'+k+'_'+v))}</button>`).join('')}</div>`;
    b.innerHTML=`<div class="card aiwg"><div><div class="gl">${esc(T('pfDays'))}</div>${chip('days',[1,3,5,7])}</div><div><div class="gl">${esc(T('pfMeals'))}</div>${chip('meals',[3,4])}</div><div><div class="gl">${esc(T('pfCuisine'))}</div>${chip('cuisine',['gulf','egypt','levant','asian','western'],true)}</div><label style="display:grid;gap:6px"><span class="gl" style="margin:0">${esc(T('pfNotes'))}</span><input id="pfN" value="${esc(planF.notes)}" placeholder="${esc(T('pfNotesPh'))}"></label></div>
     <div class="mut" style="font-size:13px;margin:10px 4px">${esc(T('pfFits')(fmt(num(goals.kcal)),num(goals.p)))}</div><div class="msg" id="pfMsg"></div><button class="btn" id="pfGo" ${planBusy?'disabled':''}><svg class="i"><use href="#i-sparkle"/></svg>${esc(planBusy?T('pfBusy'):T('pfGo'))}</button>`;return}
  const days=pl.days||[];planDay=Math.min(planDay,days.length-1);const dd=days[planDay]||{meals:[]},tot=dd.meals.reduce((a,m)=>a+num(m.kcal),0);
  const cats={};(pl.grocery||[]).forEach((g,i)=>{(cats[g.cat||'Other']=cats[g.cat||'Other']||[]).push([g,i])});const ck=new Set(pl.checked||[]);
  b.innerHTML=`<div class="pday">${days.map((d,i)=>`<button data-pd="${i}" class="${i===planDay?'on':''}">${esc(T('pfDayN')(i+1))}<small class="num">${fmt(d.meals.reduce((a,m)=>a+num(m.kcal),0))}</small></button>`).join('')}</div>
   ${dd.meals.map((m,j)=>`<div class="pm"><div class="t"><span class="tagm">${esc(T('meals')[m.meal]||m.meal)}</span><span class="k num">${fmt(num(m.kcal))} ${esc(T('kcal'))}</span></div><b>${esc(m.name)}</b><p>${esc((m.ingredients||[]).join(' · '))}</p><button class="lg2" data-plog="${j}">+ ${esc(T('pfLog'))}</button></div>`).join('')}
   <div class="mut num" style="text-align:center;font-size:13px;margin:4px 0 16px">${esc(T('pfDayTot')(fmt(tot)))}</div>
   <div class="h" style="display:flex;justify-content:space-between;align-items:center;margin:0 4px 8px"><b style="font-size:18px">${esc(T('pfGrocery'))}</b><button class="chip" id="pfShare" style="background:var(--acc);color:var(--on-acc)">${esc(T('pfShare'))}</button></div>
   <div class="gro">${Object.entries(cats).map(([c,arr])=>`<h4>${esc(c)}</h4>${arr.map(([g,i])=>`<label class="${ck.has(i)?'ck':''}"><input type="checkbox" data-gi="${i}" ${ck.has(i)?'checked':''}><span>${esc(g.item)}</span><small>${esc(g.qty||'')}</small></label>`).join('')}`).join('')||`<p class="mut">–</p>`}</div>`}
$('#planB').addEventListener('click',async e=>{const f=e.target.closest('[data-pf]');if(f){const k=f.dataset.pf,v=isNaN(+f.dataset.v)?f.dataset.v:+f.dataset.v;planF.notes=$('#pfN')?.value||planF.notes;if(k==='cuisine'){const i=planF.cuisine.indexOf(v);i>=0?planF.cuisine.splice(i,1):planF.cuisine.push(v)}else planF[k]=v;drawPlan();return}
  if(e.target.closest('#pfGo')){planF.notes=$('#pfN').value.trim();planBusy=true;drawPlan();$('#pfGo')?.insertAdjacentHTML('afterend','<div class="walker" aria-hidden="true"></div>');runWalker($('#planB .walker'));
    try{const likes=freqMeals().slice(0,10).map(x=>x.m.name).join(', ');const r=await api('mealplan',{days:planF.days,meals:planF.meals,cuisine:planF.cuisine.map(c=>T('pf_cuisine_'+c)).join(', '),notes:planF.notes,likes,kcal:num(goals.kcal),p:num(goals.p),c:num(goals.c),f:num(goals.f),ramadan:!!goals.fast?.ramadan,lang});
      if(!Array.isArray(r?.days)||!r.days.length)throw{message:T('errGen')};
      await put('plans','current',{days:r.days.map(d=>({meals:(d.meals||[]).slice(0,6).map(m=>({meal:String(m.meal||'Snack'),name:String(m.name||''),kcal:num(m.kcal),protein:num(m.protein),carbs:num(m.carbs),fat:num(m.fat),ingredients:(m.ingredients||[]).slice(0,12).map(String)}))})),grocery:(r.grocery||[]).slice(0,80).map(g=>({item:String(g.item||''),qty:String(g.qty||''),cat:String(g.cat||'')})),checked:[],at:nowISO()});planF.edit=false;planDay=0}
    catch(err){planBusy=false;drawPlan();$('#pfMsg').textContent=errMsg(err);$('#pfMsg').classList.add('err');return}planBusy=false;drawPlan();return}
  const d=e.target.closest('[data-pd]');if(d){planDay=+d.dataset.pd;drawPlan();return}
  const l=e.target.closest('[data-plog]');if(l){const m=D.plans.get('current').days[planDay].meals[+l.dataset.plog];const id=newId();await put('meals',id,{date:dkey(day),at:stampFor(),meal:MEALS.includes(m.meal)?m.meal:defMeal(),name:m.name,kcal:m.kcal,p:m.protein,c:m.carbs,f:m.fat,src:'plan'});l.classList.add('done');l.textContent='✓ '+T('added');return}
  if(e.target.closest('#pfShare')){const pl=D.plans.get('current');const txt=T('pfGrocery')+':\n'+(pl.grocery||[]).map(g=>`• ${g.item}${g.qty?' – '+g.qty:''}`).join('\n');try{if(navigator.share)await navigator.share({title:T('pfGrocery'),text:txt});else{await navigator.clipboard.writeText(txt);toast(T('copied'))}}catch{}}});
$('#planB').addEventListener('change',async e=>{const c=e.target.closest('[data-gi]');if(!c)return;const pl=D.plans.get('current');const set=new Set(pl.checked||[]);const i=+c.dataset.gi;c.checked?set.add(i):set.delete(i);c.closest('label').classList.toggle('ck',c.checked);const {id:_i,...rest}=pl;await put('plans','current',{...rest,checked:[...set]})});
$('#planNew').onclick=()=>{planF.edit=true;drawPlan()};
/* ---------- monthly report ---------- */
let repM=0;
function drawRep(){const now=new Date(),d0=new Date(now.getFullYear(),now.getMonth()+repM,1,12),d1=new Date(d0.getFullYear(),d0.getMonth()+1,0,12),n=d1.getDate();
  const days=[];for(let i=1;i<=n;i++){const k=dkey(new Date(d0.getFullYear(),d0.getMonth(),i,12));days.push({k,t:dayTot(k),ms:dayMeals(k),dd:D.days.get(k)||{}})}
  const lg=days.filter(x=>x.ms.length),avg=f=>lg.length?Math.round(lg.reduce((a,x)=>a+x.t[f],0)/lg.length):0,g=num(goals.kcal)||2000;
  const wsM=[...D.weights.values()].filter(w=>+w.kg>0&&w.date>=days[0].k&&w.date<=days.at(-1).k).sort((a,b)=>a.date<b.date?-1:1),wch=wsM.length>1?wsM.at(-1).kg-wsM[0].kg:null;
  const wo=wos().filter(w=>w.date>=days[0].k&&w.date<=days.at(-1).k);let bs=0,cs=0;for(const x of days){if(x.ms.length){cs++;bs=Math.max(bs,cs)}else cs=0}
  const onT=lg.filter(x=>Math.abs(x.t.kcal-g)<=g*.1).length,max=Math.max(g*1.3,...days.map(x=>x.t.kcal));
  const fq=new Map();for(const x of lg)for(const m of x.ms){const k=(m.name||'').trim();fq.set(k,(fq.get(k)||0)+1)}const top=[...fq].sort((a,b)=>b[1]-a[1]).slice(0,5);
  const mname=d0.toLocaleDateString(loc(),{month:'long',year:'numeric'});
  $('#repB').innerHTML=`<div class="rep"><div class="h"><button class="rbtn" data-rm="-1" aria-label="${esc(T('prevM'))}"><svg class="i flip"><use href="#i-back"/></svg></button><b>${esc(mname)}</b><button class="rbtn" data-rm="1" aria-label="${esc(T('nextM'))}" ${repM>=0?'disabled style="opacity:.3"':''}><svg class="i flip"><use href="#i-next"/></svg></button></div>
   <div class="g4"><div><b class="num">${lg.length}/${n}</b><span>${esc(T('scLog'))}</span></div><div><b class="num">${fmt(avg('kcal'))}</b><span>${esc(T('repAvgK'))} (${esc(T('goal'))} ${fmt(g)})</span></div><div><b class="num">${wu(avg('p'),'g')}</b><span>${esc(T('repAvgP'))}</span></div><div><b class="num">${wch==null?'–':`${sgn(wch)} <small>${un('kg')}</small>`}</b><span>${esc(T('repWeight'))}</span></div><div><b class="num">${onT}</b><span>${esc(T('scCal'))}</span></div><div><b class="num">${bs}</b><span>${esc(T('repStreak'))}</span></div><div><b class="num">${wo.length}</b><span>${esc(T('gWorkouts'))}</span></div><div><b class="num">${fmt(wo.reduce((a,w)=>a+(w.vol||0),0))}</b><span>${esc(T('gVolKg'))}</span></div></div>
   <div class="card" style="margin-top:10px"><b>${esc(T('repDaily'))}</b><div class="bars">${days.map(x=>`<i class="${!x.t.kcal?'z':x.t.kcal>g*1.1?'ov':''}" style="height:${Math.max(2,x.t.kcal/max*120)}px" title="${x.k}: ${x.t.kcal}"></i>`).join('')}<s style="bottom:${g/max*120}px"></s></div></div>
   <div class="card top5" style="margin-top:10px"><b>${esc(T('repTop'))}</b>${top.map(([nm,c])=>`<div><span>${esc(nm)}</span><span class="mut num">${esc(T('timesN')(c))}</span></div>`).join('')||'<p class="mut">–</p>'}</div>
   <p class="mut" style="font-size:12.5px;text-align:center;margin-top:12px">${esc(T('repFoot')(userName()))}</p></div>`}
$('#repB').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b||b.disabled)return;repM+=+b.dataset.rm;if(repM>0)repM=0;drawRep()});
$('#repPrint').onclick=()=>{try{window.print()}catch{toast(T('errGen'))}};


/* ---------- sleep tip ---------- */
function renderSleepTip(k,dd){const el=$('#sleepTip'),m=num(dd.sleepMin);if(k!==dkey(new Date())||!m||m>=390){el.innerHTML='';return}
  el.innerHTML=`<div class="tipb" style="margin-top:10px"><span>${ico('moon')}${esc(T('sleepTip')(Math.floor(m/60),m%60))}</span></div>`}
/* ---------- widgets ---------- */
let wgKey='';
async function newKey(kind){const b=new Uint8Array(24);crypto.getRandomValues(b);const tok='lq_'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');const f=kind==='widget'?'widgetHash':'healthHash';
  await direct('put','healthkey',hash,{created:nowISO(),kind});if(profile?.[f])await direct('del','healthkey',profile[f]).catch(()=>{});profile={...(profile||{}),[f]:hash};await saveSettings();return tok}
function drawWg(){const ar=lang==='ar',has=!!profile?.widgetHash,k=dkey(new Date()),t=total(dayMeals(k)),left=(num(goals.kcal)||2000)-t.kcal;
  const steps=ar?['ثبّت تطبيق <b>Scriptable</b> المجاني من App Store.','اضغط <b>انسخ السكربت</b> بالأسفل. في Scriptable اضغط <b>+</b> والصق، وسمّه <b>Luqma</b>.','اضغط ▶ داخل Scriptable مرة واحدة والصق <b>مفتاح الودجت</b>.','شاشة القفل: اضغط مطولاً ← <b>تخصيص</b> ← شاشة القفل ← أضف ودجت ← <b>Scriptable</b> ← اختر الشكل. اضغط عليه واختر Script: <b>Luqma</b>.','الشاشة الرئيسية: اضغط مطولاً ← <b>+</b> ← Scriptable (صغير أو متوسط أو كبير) ← اضغط عليه واختر <b>Luqma</b>.']
   :['Install the free <b>Scriptable</b> app from the App Store.','Tap <b>Copy script</b> below. In Scriptable tap <b>+</b>, paste, and name it <b>Luqma</b>.','Tap ▶ in Scriptable once and paste your <b>widget key</b>.','Lock Screen: long-press → <b>Customize</b> → Lock Screen → add widget → <b>Scriptable</b> → pick a shape. Tap it and set Script to <b>Luqma</b>.','Home Screen: long-press → <b>+</b> → Scriptable (small, medium or large) → tap it and choose <b>Luqma</b>.'];
  $('#wgBody').innerHTML=`<p class="mut" style="margin:4px 4px 12px">${esc(T('wgIntro'))}</p>
   <div class="wgprev"><div class="c"><span class="num">${fmt(Math.abs(left))}</span><span style="font-size:11px;opacity:.75">${esc(T('kcal'))}</span></div><div>${ico('flame')}${fmt(Math.abs(left))} ${esc(left<0?T('kcalOverS'):T('kcalLeftS'))}<span style="opacity:.75;font-weight:500">${esc(String(T('protein')).replace(/\s*\(.*\)/,''))} ${fmt(t.p)}/${wu(fmt(num(goals.p)),'g')}</span></div></div>
   <a class="btn sec" href="https://apps.apple.com/app/scriptable/id1405459188" target="_blank" rel="noopener" style="text-decoration:none">${esc(T('wgGet'))}</a>
   <button class="btn" id="wgCopy" style="margin-top:10px"><svg class="i"><use href="#i-copy"/></svg>${esc(T('wgCopy'))}</button>
   ${wgKey?`<div class="note">${esc(T('hsKeyShown'))}</div>${cpRow(T('wgKeyL'),wgKey)}`:`<button class="btn sec" id="wgKey" style="margin-top:10px">${esc(has?T('wgKeyNew'):T('wgKeyBtn'))}</button>`}
   <h3 style="font-size:18px;margin:22px 4px 4px">${esc(T('wgSteps'))}</h3><ol>${steps.map(x=>`<li>${x}</li>`).join('')}</ol>`}
$('#wgBody').addEventListener('click',async e=>{if(e.target.closest('#wgKey')){e.target.closest('#wgKey').disabled=true;try{wgKey=await newKey('widget')}catch{toast(T('saveFail'))}drawWg();return}
  if(e.target.closest('#wgCopy')){try{const js=await fetch('/luqma-widget.js').then(r=>r.text());await navigator.clipboard.writeText(js);toast(T('wgCopied'))}catch{toast(T('errGen'))}return}
  const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent=T('copied');setTimeout(()=>c.textContent=T('copy'),1500)}catch{}}});
/* ---------- menu scanning ---------- */
$('#tMenu').onclick=()=>{closeSheet();openCam('menu')};
$('#fMenu').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)onMenuPhoto(f)};
let mnData=null,mnFilter='all';
async function onMenuPhoto(f){closeSheet();const u=URL.createObjectURL(f);anz(true,T('stepsMenu'),u);
  try{const k=dkey(new Date()),t=total(dayMeals(k));
    const r=await api('menu',{image:await b64(await shrink(f,1600)),mime:'image/jpeg',left:num(goals.kcal)-t.kcal,pleft:Math.max(0,num(goals.p)-t.p),goal:profile?.goal||'lose',lang});
    URL.revokeObjectURL(u);if(anzAbort)return;anz(false);
    if(!r||r.error||!Array.isArray(r.dishes)||!r.dishes.length)throw{message:T('menuFail')};
    mnData=r;mnFilter='all';drawMenu();openScr('menuScr')}
  catch(err){if(!anzAbort){anz(false);toast(errMsg(err))}}}
function drawMenu(){const r=mnData;$('#mnH').textContent=r.restaurant||T('mMenu');const ds=r.dishes.map((d,i)=>({...d,i}));const best=ds.filter(d=>d.tag==='best');
  const shown=mnFilter==='best'?best:ds;const secs={};for(const d of shown)(secs[d.section||'']=secs[d.section||'']||[]).push(d);
  $('#mnBody').innerHTML=`${r.tip?`<div class="tipb" style="margin-top:0">${ico('bulb')}${esc(r.tip)}</div>`:''}<div class="seg" style="margin:10px 0"><button data-mf="all" class="${mnFilter==='all'?'on':''}">${esc(T('all'))} (${ds.length})</button><button data-mf="best" class="${mnFilter==='best'?'on':''}">${esc(T('mnBest'))} (${best.length})</button></div>`+
   Object.entries(secs).map(([sec,arr])=>(sec?`<div class="mnsec">${esc(sec)}</div>`:'')+arr.map(d=>`<button class="mnd ${d.tag==='best'?'best':''}" data-mn="${d.i}"><b>${d.tag==='best'||d.tag==='heavy'?`<span class="tg ${d.tag}">${esc(T('mnTag_'+d.tag))}</span>`:''}${esc(d.name)}</b><span class="k num">${fmt(num(d.kcal))}</span><span class="m num">${mac3(num(d.protein),num(d.carbs),num(d.fat))}${d.price?' · '+esc(d.price):''}</span><span class="m">${esc(T('kcal'))}</span>${d.why?`<span class="w" style="color:${d.tag==='best'?'var(--ok-t)':d.tag==='heavy'?'var(--over-t)':'var(--mut)'}">${esc(d.why)}</span>`:''}</button>`).join('')).join('')+
   `<p class="mut" style="font-size:12.5px;text-align:center;margin-top:10px">${esc(T('mnNote'))}</p>`}
$('#mnBody').addEventListener('click',e=>{const f=e.target.closest('[data-mf]');if(f){mnFilter=f.dataset.mf;drawMenu();return}
  const b=e.target.closest('[data-mn]');if(!b)return;const d=mnData.dishes[+b.dataset.mn];closeScrById('menuScr');resetEst();openResult({name:d.name,kcal:d.kcal,protein:d.protein,carbs:d.carbs,fat:d.fat,items:[],_manual:true})});


/* ---------- recovery score ---------- */
// how well, not only how long: hours, time awake, wake-ups, deep and REM share, bedtime. null when the stages are unknown. (api/widget.js has the same function)
function sleepScore(dd){const P=dd.sleepParts,m=+dd.sleepMin||0;if(!P||!m)return null;
  const up=(v,lo,hi)=>Math.max(0,Math.min(1,(v-lo)/(hi-lo))),awake=+P.awake||0,staged=(+P.asleep||0)<m*.3&&(+P.deep||0)+(+P.rem||0)+(+P.core||0)>0,wakes=Array.isArray(dd.sleepSegs)?dd.sleepSegs.filter(q=>q[0]==='awake').length:null;
  if(!staged&&!awake)return null;   // hours alone say nothing about quality
  const c=String(dd.sleepStart||'').split(':'),st=c.length===2?+c[0]*60+ +c[1]:null,late=st==null||(st>=360&&st<1140)?null:(st+720)%1440-720;
  const L=[['hours',30,m>570?1-up(m,570,690)*.5:up(m,240,430)],['awake',20,1-up(awake,20,90)]];
  if(wakes!=null)L.push(['wakes',15,1-up(wakes,1,6)]);if(staged)L.push(['deep',15,up(P.deep/m,.03,.13)],['rem',10,up(P.rem/m,.05,.2)]);if(late!=null)L.push(['late',10,1-up(late,0,210)]);
  const W=L.reduce((a,x)=>a+x[1],0),score=Math.round(L.reduce((a,x)=>a+x[1]*x[2],0)/W*100);
  return {score,band:score<50?'poor':score<70?'fair':score<85?'good':'great',awake,wakes,lost:L.map(x=>[x[0],x[1]*(1-x[2]),x[2]]).filter(x=>x[2]<.6).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}}
function sleepWhy(q){let l=q.lost;if(l.includes('awake'))l=l.filter(x=>x!=='wakes');const W={hours:()=>T('swHours'),awake:()=>T('swAwake')(hmTxt(q.awake)),wakes:()=>T('swWakes')(q.wakes),deep:()=>T('swDeep'),rem:()=>T('swRem'),late:()=>T('swLate')},a=l.slice(0,3).map(x=>W[x]());if(!a.length)return T('swGood');
  let t;try{t=new Intl.ListFormat(lang,{type:'conjunction'}).format(a)}catch{t=a.join(', ')}return T(l.includes('hours')?'swBad':'swBut')(t)}
const BIGM=new Set(['chest','back','lats','quads','hamstrings','glutes','legs']);
function woSetsOn(k){return wos().filter(w=>w.date===k).reduce((a,w)=>a+(+w.sets||0),0)}
function recovery(k){k=k||dkey(new Date());const y=addD(k,-1),dd=D.days.get(k)||{},dy=D.days.get(y)||{};
  const sleepMin=dd.sleepMin?num(dd.sleepMin):null,load=woSetsOn(k)+0.7*woSetsOn(y)+0.35*woSetsOn(addD(k,-2));
  const steps=dy.steps!=null?num(dy.steps):null,ty=dayTot(y),pg=num(goals.p)||120,kg=num(goals.kcal)||2000;
  const sq=sleepScore(dd),sl=sq?sq.score*.4:sleepMin==null?26:Math.max(0,Math.min(1,(sleepMin-240)/240))*40;
  const tr=35-Math.max(0,Math.min(1,load/40))*27;
  const st=steps==null?11:steps<2000?9:steps<4000?12:steps<=12000?15:steps<=18000?12:8;
  const nu=!ty.kcal?5:Math.min(1,ty.p/pg)*6+(Math.abs(ty.kcal-kg)<=kg*.15?4:Math.abs(ty.kcal-kg)<=kg*.3?2:0);
  let score=Math.round(sl+tr+st+nu);if(sq?.band==='poor')score=Math.min(score,59);const level=score>=80?'high':score>=60?'good':score>=40?'low':'rest';
  return {score,level,sleepMin,sq,load:Math.round(load),steps,prot:ty.p,pg,parts:{sleep:[sl,40],train:[tr,35],move:[st,15],food:[nu,10]}}}
const rcvCol=l=>l==='high'?'var(--ok)':l==='good'?'var(--acc)':l==='low'?'#f5a524':'var(--over)';
function rcvRing(r,sz){const C=2*Math.PI*30;return `<svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="30" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="37" cy="37" r="30" fill="none" stroke="${rcvCol(r.level)}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C*r.score/100} ${C}"/></svg>`}
function rcvChips(r){const c=[];const sl=r.parts.sleep,tr=r.parts.train;
  if(r.sleepMin!=null)c.push(`<i class="${sl[0]>=30?'g':sl[0]<20?'b':''}">${ico('moon')}${hmTxt(r.sleepMin)}</i>`);
  c.push(`<i class="${tr[0]>=28?'g':tr[0]<18?'b':''}">${ico('dumbbell')}${esc(T('rcvLoad')(r.load))}</i>`);
  if(r.steps!=null)c.push(`<i>${ico('steps')}${fmt(r.steps)}</i>`);return c.join('')}
function renderRecovery(k){const el=$('#rcvCard');if(k!==dkey(new Date())){el.hidden=true;return}
  const hasAny=wos().length||[...D.days.values()].some(d=>d.sleepMin||d.steps);if(!hasAny){el.hidden=true;return}
  const r=recovery(k);el.hidden=false;
  el.innerHTML=`<div class="rg">${rcvRing(r)}</div><div class="tx"><b>${esc(T('rcvT'))} · <span style="display:inline;color:${({high:'var(--ok-t)',good:'var(--acc-t)',low:'light-dark(#8A5A00,#FFC562)'})[r.level]||'var(--over-t)'};font-size:16px;font-weight:800">${esc(T('rcvL_'+r.level))}</span></b><span>${esc(r.sq?.band==='poor'?T('rcvSq'):T('rcvS_'+r.level))}</span></div><svg class="i r flip" style="color:var(--mut)"><use href="#i-next"/></svg><div class="fx">${rcvChips(r)}</div>`}
$('#rcvCard').onclick=()=>{const r=recovery();const P=r.parts,row=(key,v)=>`<div class="row2"><b>${esc(T('rcvP_'+key))}</b><span class="num">${Math.round(v[0])}/${v[1]}</span></div><div class="bar"><i style="width:${v[0]/v[1]*100}%;background:${v[0]/v[1]>=.7?'var(--ok)':v[0]/v[1]<.45?'var(--over)':'#f5a524'}"></i></div><p>${esc(key==='sleep'&&r.sq?`${T('sq_'+r.sq.band)} (${r.sq.score}/100). ${sleepWhy(r.sq)}`:T('rcvH_'+key)(r))}</p>`;
  $('#rcvB').innerHTML=`<div style="display:flex;gap:14px;align-items:center"><div class="rg" style="--g:96px">${rcvRing(r)}</div><div><h3 style="margin:0;font-size:22px">${esc(T('rcvL_'+r.level))}</h3><p style="margin:4px 0 0;font-size:14px;color:var(--mut)">${esc(r.sq?.band==='poor'?T('rcvSq'):T('rcvS_'+r.level))}</p></div></div>
   ${row('sleep',P.sleep)}${row('train',P.train)}${row('move',P.move)}${row('food',P.food)}<p style="margin-top:16px">${esc(T('rcvNote'))}</p>`;sheet('#rcvSheet')};
function muscleReady(){const now=Date.now(),last={};for(const w of wos()){const t=w.end||w.start||0;if(now-t>72*36e5)continue;for(const e of w.ex||[]){const x=exById(e.id);if(!x)continue;if(!last[x.m]||last[x.m]<t)last[x.m]=t}}
  const rec=[];for(const [m,t] of Object.entries(last)){const need=(BIGM.has(m)?48:36)*36e5,left=need-(now-t);if(left>0)rec.push([m,Math.ceil(left/36e5)])}return rec.sort((a,b)=>b[1]-a[1])}
function renderGymRcv(){const el=$('#gRcv');if(!wos().length){el.hidden=true;return}const r=recovery(),rec=muscleReady();el.hidden=false;
  el.innerHTML=`<div style="display:flex;align-items:center;gap:12px"><div class="rg" style="--g:78px">${rcvRing(r)}</div><div><b style="font-size:16px">${esc(T('rcvL_'+r.level))}</b><div class="mut" style="font-size:13px">${esc(T('rcvG_'+r.level))}</div></div></div>
   <div class="mrd">${rec.length?rec.map(([m,h])=>`<span class="rc">${esc(musName(m))} · ${h}${esc(T('hShort'))}</span>`).join('')+`<span class="fr">${esc(T('rcvFreshRest'))}</span>`:`<span class="fr">${esc(T('rcvAllFresh'))}</span>`}</div>`}
$('#gRcv').onclick=()=>$('#rcvCard').click();
/* ---------- offline mode ---------- */
let netT=null;
function netBanner(state){const b=$('#netb');clearTimeout(netT);const q=uid?OUT.size:0,pq=pendCount;
  if(state==='off'){b.classList.remove('ok');$('#netbT').textContent=T('netOff')+((q+pq)?' · '+T('netWait')(q+pq):'');b.classList.add('on')}
  else if(state==='back'){b.classList.add('ok');$('#netbT').textContent=T('netBack');b.classList.add('on');netT=setTimeout(()=>b.classList.remove('on'),2600)}
  else b.classList.remove('on')}
addEventListener('offline',()=>netBanner('off'));
addEventListener('online',()=>{netBanner('back');runPending()});
/* photos waiting for internet (IndexedDB) */
const PDB={db:null,open(){return this.db??=new Promise((ok,no)=>{const r=indexedDB.open('luqma-pending',1);r.onupgradeneeded=()=>r.result.createObjectStore('q',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})},
  async tx(mode,fn){const db=await this.open();return new Promise((ok,no)=>{const t=db.transaction('q',mode),st=t.objectStore('q'),r=fn(st);t.oncomplete=()=>ok(r?.result);t.onerror=()=>no(t.error)})},
  all(){return this.tx('readonly',s=>s.getAll())},add(v){return this.tx('readwrite',s=>s.put(v))},del(id){return this.tx('readwrite',s=>s.delete(id))}};
let pendCount=0,pendBusy=false;
async function drawPending(){let L=[];try{L=(await PDB.all()||[]).filter(x=>x.uid===uid)}catch{}pendCount=L.length;const k=dkey(day);
  $('#pendQ').innerHTML=L.filter(x=>x.date===k).map(x=>{const u=x.blob?URL.createObjectURL(x.blob):'';return `<div class="pend"><span class="ph" style="${u?`background-image:url('${u}')`:''}"></span><div><b>${esc(x.desc||T('pendPhoto'))}</b><span>${esc(navigator.onLine?T('pendNow'):T('pendWait'))}</span></div></div>`}).join('')}
async function queueEstimate(){const x={id:'p'+Date.now(),uid,blob:est.blob||null,desc:est.desc||'',date:dkey(day),at:stampFor(),slot:est.slot||defMeal(),lang};
  await PDB.add(x);await drawPending();anz(false);descLoading?.(false);closeSheet();resetEst();toast(T('pendSaved'));netBanner('off')}
async function runPending(){if(pendBusy||!navigator.onLine||!uid||!session0())return;let L=[];try{L=(await PDB.all()||[]).filter(x=>x.uid===uid)}catch{return}if(!L.length)return;pendBusy=true;let n=0;
  for(const x of L){try{const pl={desc:x.desc,answers:[],fix:'',prev:null};if(x.blob){pl.image=await b64(x.blob);pl.mime='image/jpeg'}
      const r=await api('meal',pl);if(!r||r.error)throw 0;
      const m={date:x.date,at:x.at,meal:x.slot,name:String(r.name||x.desc||'Meal'),kcal:num(r.kcal),p:num(r.protein),c:num(r.carbs),f:num(r.fat),src:'ai',queued:true};
      if(Array.isArray(r.items))m.items=itemsOut(r.items);
      if(r.fiber!=null)m.fib=num(r.fiber);if(r.sugar!=null)m.sug=num(r.sugar);if(r.sodium_mg!=null)m.sod=num(r.sodium_mg);if(r.health_score)m.score=+r.health_score;
      if(x.blob){try{m.photo=await thumb(x.blob)}catch{}}
      await put('meals',newId(),m);await PDB.del(x.id);n++}catch{}}
  pendBusy=false;await drawPending();if(n)toast(T('pendDone')(n))}
const session0=()=>!!sb;


/* ---------- printed (halftone) meal photos ---------- */
const htCache=new Map();
function halftone(src){if(htCache.has(src))return Promise.resolve(htCache.get(src));return new Promise(res=>{const im=new Image();im.onload=()=>{try{
  const W=440,H=Math.round(W*im.naturalHeight/im.naturalWidth)||300,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d');
  const o=document.createElement('canvas');o.width=W;o.height=H;const og=o.getContext('2d');og.drawImage(im,0,0,W,H);const d=og.getImageData(0,0,W,H).data;
  const dark=matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark';
  g.fillStyle='#F7F5F0';g.fillRect(0,0,c.width,c.height);const st=5,acc=getComputedStyle(document.documentElement).getPropertyValue('--acc').trim()||'#D2364F';
  for(let y=0;y<H;y+=st)for(let x=(y/st%2)*st/2;x<W;x+=st){const i=(Math.floor(y)*W+Math.floor(x))*4,r=d[i],gg=d[i+1],b=d[i+2],l=(r*.3+gg*.59+b*.11)/255,sat=(Math.max(r,gg,b)-Math.min(r,gg,b))/255;
    const rad=(1-l)*st*.68;if(rad>.25){g.fillStyle='#151829';g.beginPath();g.arc(x*2,y*2,rad*2,0,7);g.fill()}
    if(sat>.28&&r>gg){g.fillStyle=acc;g.globalAlpha=.55;g.beginPath();g.arc(x*2+st,y*2+st*.6,sat*st*1.1,0,7);g.fill();g.globalAlpha=1}}
  const u=c.toDataURL('image/jpeg',.82);htCache.set(src,u);res(u)}catch{res(null)}};im.onerror=()=>res(null);im.src=src})}


/* ---------- the day as a mountain ---------- */
// The trail is the day's calories and the flag is the goal. Past the goal the path goes down the far side.
// Only the line, the dots and the marker ever change; the picture itself is static.
const peak=(()=>{
  const UP=[[68,209],[86,204],[112,199],[152,197],[176,190],[160,178],[136,170],[150,158],[182,156],[207,150],[196,138],[172,130],[182,120],[204,119],[217,111],[207,101],[196,95],[207,86],[218,79],[214,69],[223,55]],
    DN=[[234,68],[246,82],[240,96],[252,106],[273,114],[281,126],[263,137],[258,149],[281,157],[306,164]],r1=v=>+v.toFixed(1);
  // a smooth line through the points, plus a table to find the spot at any distance along it
  const line=P=>{let d='M'+P[0].join(' ');const q=[P[0]],L=[0];
    for(let i=0;i<P.length-1;i++){const p=P[Math.max(0,i-1)],b=P[i],c=P[i+1],e=P[Math.min(P.length-1,i+2)],m=[0,1].map(k=>b[k]+(c[k]-p[k])/6),n=[0,1].map(k=>c[k]-(e[k]-b[k])/6);d+=`C${[...m,...n,...c].map(r1).join(' ')}`;
      for(let j=1;j<=16;j++){const t=j/16,u=1-t,o=[0,1].map(k=>u*u*u*b[k]+3*u*u*t*m[k]+3*u*t*t*n[k]+t*t*t*c[k]),z=q.at(-1);q.push(o);L.push(L.at(-1)+Math.hypot(o[0]-z[0],o[1]-z[1]))}}
    return {d,L,at(v){let i=L.findIndex(x=>x>=v);if(i<0)i=L.length-1;if(i<1)i=1;const t=(v-L[i-1])/((L[i]-L[i-1])||1);return [0,1].map(k=>q[i-1][k]+(q[i][k]-q[i-1][k])*t)}}};
  const A=line([...UP,...DN]),top=A.L[(UP.length-1)*16],goal=top*.985,end=A.L.at(-1),len=p=>p<=1?goal*Math.max(0,p):goal+(end-goal)*Math.min(1,(p-1)/.5);
  const D0=$('#pkD0'),D1=$('#pkD1'),D2=$('#pkD2'),D3=$('#pkD3'),Y=$('#pkY'),C=$('#pkC');D0.setAttribute('d',line(UP).d);for(const x of [D1,D2,D3])x.setAttribute('d',A.d);
  let now=0,to=0,raf=0,tm=0,dots=[],held=false;
  const draw=p=>{now=p;const v=len(p),up=Math.min(v,top),[x,y]=A.at(v);D0.style.display=p>=1?'none':'';D1.style.strokeDasharray=`${r1(v)} 9999`;D2.style.strokeDasharray=`${r1(up)} 9999`;
    D3.style.display=v>top?'':'none';D3.style.strokeDasharray=`${r1(Math.max(0,v-top))} 9999`;D3.style.strokeDashoffset=-r1(top);Y.setAttribute('transform',`translate(${r1(x)} ${r1(y)})`);dots.forEach(o=>o.el.classList.toggle('on',v>=o.v-1))};
  const run=(n=0)=>{cancelAnimationFrame(raf);clearTimeout(tm);if(held){draw(0);return}if(RM()||document.hidden||view!=='home'||Math.abs(to-now)<.002){draw(to);return}
    // a sheet or the camera is still on top: hold on, so the climb is seen
    if(n<40&&(document.querySelector('.bs.on,.scr.on')||!$('#cam').hidden||!$('#anz').hidden)){tm=setTimeout(()=>run(n+1),160);return}
    const a=now,t0=performance.now(),d=Math.min(1500,520+Math.abs(to-a)*900);
    const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/d)),e=k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2;draw(a+(to-a)*e);if(k<1)raf=requestAnimationFrame(f);else{Y.classList.remove('pk-hit');void Y.getBoundingClientRect();Y.classList.add('pk-hit')}};raf=requestAnimationFrame(f)};
  return {set(p,qs,k){p=Math.max(0,Math.min(3,+p||0));if(k!==C._d){C._d=k;now=0}const key=qs.map(q=>q.toFixed(3)).join();if(key!==C._k){C._k=key;C.innerHTML='';dots=qs.map(q=>{const v=len(q),[x,y]=A.at(v),el=document.createElementNS('http://www.w3.org/2000/svg','circle');el.setAttribute('class','pk-q');el.setAttribute('r','3.4');el.setAttribute('cx',r1(x));el.setAttribute('cy',r1(y));C.append(el);return {el,v}})}
      to=p;run()},climb(){now=0;run()},hold(v){held=v;now=0;run()},get p(){return now}}})();
function drawPeak(k,list,t,g,burned,addB){const el=$('#hero'),left=g-t.kcal,p=t.kcal/g,h=new Date().getHours();
  el.dataset.sky=k!==dkey(new Date())?'set':h>=5&&h<10?'rise':h>=10&&h<17?'day':h>=17&&h<20?'set':'night';
  el.classList.toggle('over',left<0);
  animNum($('#hLeft'),Math.abs(left));$('#hLbl').textContent=T(left<0?'kcalOverS':'kcalLeftS');animNum($('#hEat'),t.kcal);animNum($('#hGoal'),num(goals.kcal));
  // burned calories only show up once there are some; the plus sign means they are added to what you can eat
  $('#hBurnBox').hidden=!burned;$('#hBurn').textContent=(addB?'+':'')+fmt(burned);
  // one dot for each meal in the list below, not for each food; dots that would touch the marker or each other are left out
  let run=0;const q=sittings(list).map(x=>{run+=total(x.L).kcal;return {q:run/g}});
  const dots=[];for(const o of q)if(p-o.q>.03&&o.q-(dots.at(-1)??0)>.03)dots.push(o.q);
  drawMacros(t);peak.set(p,dots,k);drawNext(k,list,t,left,g)}

/* ---------- the next meal ---------- */
// What is left is shared between the meals still to come, by their usual size, and no meal gets more than 45% of the day.
const NXW={Breakfast:.25,Lunch:.35,Dinner:.3,Suhoor:.3,Iftar:.5};let nxt=null;
function nextMeal(k,list,t,left,g){if(k!==dkey(new Date()))return null;const f=goals.fast||{},h=new Date().getHours();
  if(f.start&&!f.ramadan&&(Date.now()-new Date(f.start))/36e5<(FPLANS.find(p=>p[0]===f.plan)?.[1]||16))return null;
  const has=new Set(list.map(m=>m.meal)),main=f.ramadan?['Suhoor','Iftar']:['Breakfast','Lunch','Dinner'],now=defMeal();
  const i=main.indexOf(now),rest=(i<0?main.slice(-1):main.slice(i)).filter(m=>!has.has(m));
  if(!rest.length)return left>=100&&h>=12?{snack:1,kcal:Math.min(300,Math.floor(left/10)*10)}:null;
  const m=rest[0],w=rest.reduce((a,x)=>a+NXW[x],has.has('Snack')?0:.1),aim=Math.min(left*NXW[m]/w,g*.45);
  if(aim<200)return {m,light:1,kcal:Math.max(200,Math.round(aim/10)*10)};
  return {m,kcal:Math.round(aim/50)*50,p:Math.min(60,Math.round(Math.max(0,num(goals.p)-t.p)*(aim/left)/5)*5)}}
function drawNext(k,list,t,left,g){const n=nxt=nextMeal(k,list,t,left,g),el=$('#nextM');el.hidden=!n;if(!n)return;
  const name=n.m?T('meals')[n.m]:'',txt=n.snack?T('nxUpTo')(fmt(n.kcal)):n.light?T('nxLight'):T('nxAbout')(fmt(n.kcal),n.p>=10?n.p:0);
  el.innerHTML=`<span><b>${esc(n.snack?T('nxSnack'):T('nxT')(name))}</b>${esc(txt)}</span><svg class="i flip"><use href="#i-next"/></svg>`}
$('#nextM').onclick=()=>{if(nxt)openRecent(nxt)};
/* ---------- ink writing ---------- */
// while the welcome plays: the marker waits at the foot of the mountain, nothing eaten yet, the whole day's calories left
function heroHold(on){if(RM())return;const L=$('#hLeft'),E=$('#hEat'),show=(el,v)=>{cancelAnimationFrame(el._raf);el._v=v;showNum(el,v)};
  if(on){if(L._held!=null)return;const g=Math.round(num(goals.kcal)),over=$('#hero').classList.contains('over');L._held=L._v??0;E._held=E._v??0;show(L,over?0:g);show(E,0);peak.hold(true);return}
  if(L._held==null)return;const l=L._held,e=E._held,d=Math.min(1500,520+(g=>g?e/g:0)(num(goals.kcal))*900);L._held=E._held=null;peak.hold(false);animNum(L,l,d);animNum(E,e,d)}
function inkHero(){if(RM())return;const b=$('#hLeft');b.classList.remove('ink');void b.offsetWidth;b.classList.add('ink');peak.climb()}
/* ---------- celebrations + stamps ---------- */
const CK='luqma.cele.';let celeReady=false;
function celeSeen(k){try{return JSON.parse(localStorage.getItem(CK+k)||'[]')}catch{return[]}}
function celeMark(k,kind){const a=celeSeen(k);if(!a.includes(kind)){a.push(kind);try{localStorage.setItem(CK+k,JSON.stringify(a))}catch{}}}
function achieved(k){const t=total(dayMeals(k)),dd=D.days.get(k)||{},out=[];const pg=num(goals.p),wg=num(goals.water)||8,st=streak();
  if(pg&&t.p>=pg)out.push(['protein',wu(fmt(t.p),'gw')]);if(waterMl(dd)>=waterGoal())out.push(['water',wu(fL(waterMl(dd)),'L')]);
  for(const m of [3,7,14,21,30,50,100,150,200,365])if(st>=m&&dayMeals(k).length)out.push(['streak'+m,String(m)]);return out}
function checkAch(){const k=dkey(new Date());if(!uid)return;const got=achieved(k);
  if(!celeReady){got.forEach(([kind])=>celeMark(k,kind));celeReady=true;return}
  const seen=celeSeen(k),nw=got.find(([kind])=>!seen.includes(kind));if(!nw)return;celeMark(k,nw[0]);
  const [kind,val]=nw,isS=kind.startsWith('streak'),n=isS?+kind.slice(6):0;
  celebrate({kind:isS?'streak':kind,title:T(isS?'clStreak':kind==='protein'?'clProtein':'clWater'),value:val,sub:isS?T('clStreakS')(n):kind==='protein'?T('clProteinS')(val,fmt(num(goals.p))):T('clWaterS')})}
function celebrate({kind,title,value,sub}){const k=dkey(new Date());
  const lab={protein:T('stkProtein'),water:T('stkWater'),streak:T('stkStreak'),pr:T('stkPR')}[kind]||'';
  $('#clK').textContent=lab;$('#clV').textContent=value;$('#clD').textContent=new Date().toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
  $('#clT').textContent=title;$('#clS').textContent=sub||'';$('#clPm').src=`/w/${kind==='pr'?'hi-gym':'yay'}-1.webp`;
  let h='';if(!RM())for(let i=0;i<30;i++){const a=Math.random()*Math.PI*2,r=90+Math.random()*120;h+=`<i style="--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r*0.9}px;--r:${Math.random()*360}deg;--s:${(.6+Math.random()*.6).toFixed(2)};animation-delay:${(.35+Math.random()*.12).toFixed(2)}s"></i>`}
  $('#clSeeds').innerHTML=h;const c=$('#cele');c.hidden=false;c.classList.remove('on');void c.offsetWidth;c.classList.add('on');navigator.vibrate?.([12,40,20]);lockScroll?.();
  const id='s'+k+kind;if(!D.stamps.has(id))put('stamps',id,{kind,label:lab,value,title,date:k,at:Date.now()}).catch(()=>{})}
$('#clOk').onclick=()=>{$('#cele').hidden=true;lockScroll?.()};
$('#clShare').onclick=async()=>{const t=`${$('#clT').textContent}: ${$('#clV').textContent} · Luqma`;try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);toast(T('copied'))}}catch{}};
function stampHTML(st,sz=64){const col=st.kind==='pr'?'var(--ink)':st.kind==='water'?'var(--water)':'var(--acc)';const rot=((st.date||'').split('-').pop()%5-2)*3;
  return `<div class="stmp" style="--c:${col};--sz:${sz}px;transform:rotate(${rot}deg)"><div><span>${esc(st.label||'')}</span><b class="num">${esc(st.value||'')}</b><span>${esc((st.date||'').slice(5).replace('-','/'))}</span></div></div>`}
// what can still be won: one of each kind, and the next streaks
function stampGoals(){const L=[...D.stamps.values()],has=k=>L.some(x=>x.kind===k),mx=Math.max(0,...L.filter(x=>x.kind==='streak').map(x=>+x.value||0));
  return [['protein','i-protein'],['water','i-drop'],['pr','i-trophy']].filter(([k])=>!has(k)).map(([k,i])=>({i,l:T('stk'+({protein:'Protein',water:'Water',pr:'PR'})[k]),d:T('stg_'+k)})).concat([3,7,14,30,50,100,200,365].filter(n=>n>mx).slice(0,3).map(n=>({n,l:daysN(n),d:T('stg_streak')(n)})))}
const ghostHTML=(g,sz=64)=>`<div class="stmp gh" style="--sz:${sz}px"><div>${g.n?`<b class="num">${g.n}</b>`:`<svg class="i"><use href="#${g.i}"/></svg>`}</div></div>`;
function renderStamps(){const L=[...D.stamps.values()].sort((a,b)=>(b.at||0)-(a.at||0)),G=stampGoals(),n=Math.max(1,4-L.length);
  $('#stCard').innerHTML=`<div class="sth"><b>${esc(T('stmT'))}</b><button data-scr="stmScr">${esc(L.length?T('stmAll')(L.length):T('stmSee'))}</button></div><button class="strow" data-scr="stmScr">${L.slice(0,4-Math.min(1,G.length)).map(x=>`<span>${stampHTML(x)}<small>${esc(x.kind==='streak'?daysN(+x.value||0):x.label||'')}</small></span>`).join('')}${G.slice(0,n).map(g=>`<span>${ghostHTML(g)}<small>${esc(g.l)}</small></span>`).join('')}</button>${L.length?'':`<p class="mut stn">${esc(T('stmNone'))}</p>`}`}
function drawStampsScr(){const L=[...D.stamps.values()].sort((a,b)=>(b.at||0)-(a.at||0)),G=stampGoals();$('#stmBody').innerHTML=(L.length?`<div class="stgrid">${L.map(x=>`<div>${stampHTML(x,92)}<small>${esc(x.title||'')}</small></div>`).join('')}</div>`:`<div class="emp3 pre stp">${pose('yay')}<p>${esc(T('stmNone'))}</p></div>`)+(G.length?`<h3 class="sth">${esc(T('stmNext'))}</h3><div class="stgrid">${G.map(g=>`<div>${ghostHTML(g,92)}<small>${esc(g.d)}</small></div>`).join('')}</div>`:'')}
/* ---------- gym: sets per muscle as tally marks ---------- */
function tallyHTML(n){let h='',left=Math.min(n,20);while(left>0){const g=Math.min(5,left);h+=`<span class="${g===5?'x':''}">${'<i></i>'.repeat(Math.min(4,g))}</span>`;left-=g}return h}


/* ---------- swipe between tabs ---------- */
(()=>{let s0=null;const NO='#hero,.sw,.strip,.mchips,.presets,.qrow,.pday,.chatq,input,textarea,select,canvas,.bs,.scr,.cam,[data-noswipe],.wex,.tly,.cups,.seg,.rng';
  document.addEventListener('touchstart',e=>{if(e.touches.length!==1||!e.target.closest('.app')||e.target.closest(NO)||document.querySelector('.scr.on,.bs.on')){s0=null;return}const t=e.touches[0];s0={x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});
  document.addEventListener('touchend',e=>{if(!s0)return;const t=e.changedTouches[0],dx=t.clientX-s0.x,dy=t.clientY-s0.y,dt=Date.now()-s0.t;s0=null;
    if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*2||dt>650)return;const i=VIEWS.indexOf(view);let n=(dx<0)!==(lang==='ar')?i+1:i-1;if(n<0||n>=VIEWS.length)return;go(VIEWS[n]);navigator.vibrate?.(6)},{passive:true});
})();

/* ---------- round 9: sound ---------- */
// iOS stops the audio engine whenever the app goes to the background or a call comes in, and only a touch may start it
// again, so every touch checks it. Sounds sit in the range a phone speaker can play.
let AC=null;
const newAC=()=>{const C=self.AudioContext||self.webkitAudioContext;if(!C)return null;try{if(navigator.audioSession)navigator.audioSession.type=ui.soundSil?'playback':'ambient'}catch{}try{return new C()}catch{return null}};
function actx(){if(!AC||AC.state==='closed')AC=newAC();if(AC&&AC.state!=='running')AC.resume().catch(()=>{});return AC}
function wakeAudio(){if(!ui.sound)return;const a=actx();if(a&&a.state!=='running')setTimeout(()=>{if(AC===a&&a.state!=='running'){a.close?.().catch(()=>{});AC=null}},400)}
for(const ev of ['touchend','click'])document.addEventListener(ev,wakeAudio,{passive:true,capture:true});
function noiseBuf(a,sec){const b=a.createBuffer(1,Math.ceil(a.sampleRate*sec),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
// how loud each one is, set by ear-weighted level from a phone-sized speaker
const SVOL={hi:1.1,giggle:.9,gasp:.9,dizzy:.8,yawn:.8,send:.8,aww:.9,pen:.66,page:.7,stamp:1.08,drop:1.25,pop:1.6,tick:1.25,tap:1.35,found:.9,ready:.62,bell:.68,crush:.76};
function synth(a,kind,t){const out=a.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=6;out.attack.value=.002;out.release.value=.08;const vol=a.createGain();vol.gain.value=SVOL[kind]||1;out.connect(vol).connect(a.destination);
  const nz=(sec,type,f0,f1,q,g0,at)=>{const s=a.createBufferSource();s.buffer=noiseBuf(a,sec);const f=a.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+sec);const g=a.createGain();g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(g0,at+.01);g.gain.exponentialRampToValueAtTime(.001,at+sec);s.connect(f).connect(g).connect(out);s.start(at);s.stop(at+sec+.02)};
  const tone=(type,f0,f1,sec,g0,at)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,at);o.frequency.exponentialRampToValueAtTime(f1,at+sec);g.gain.setValueAtTime(g0,at);g.gain.exponentialRampToValueAtTime(.001,at+sec);o.connect(g).connect(out);o.start(at);o.stop(at+sec+.02)};
  if(kind==='pen'){nz(.085,'bandpass',2200,3800,1,2.1,t);nz(.11,'bandpass',3000,2100,1.1,1.9,t+.1);nz(.08,'bandpass',2500,3600,1,1.5,t+.235)}
  else if(kind==='page'){nz(.36,'bandpass',3600,900,.5,1.15,t);nz(.16,'highpass',2600,4600,.7,.42,t+.06)}
  else if(kind==='stamp'){tone('triangle',760,280,.11,1,t);tone('sine',300,120,.16,.7,t);nz(.07,'bandpass',1900,800,.7,1.7,t);nz(.03,'highpass',2600,2000,.7,.35,t+.012)}
  // a drop of water: the pitch of the bubble rises, and a smaller one follows
  else if(kind==='drop'){tone('sine',480,1280,.095,.85,t);tone('sine',760,1750,.065,.5,t+.12);nz(.02,'highpass',3200,4200,.7,.2,t)}
  // the two halves of a camera shutter
  else if(kind==='snap'){nz(.03,'bandpass',4300,3000,.8,1.7,t);nz(.05,'bandpass',2100,1300,.8,1.7,t+.062);nz(.03,'highpass',5200,4200,.7,.55,t+.066);tone('triangle',620,300,.045,.45,t+.062)}
  // Rumanah's own little noises
  else if(kind==='hi'){tone('triangle',620,880,.07,.6,t);tone('triangle',880,1180,.09,.55,t+.085)}
  else if(kind==='giggle'){for(let i=0;i<5;i++)tone('triangle',980-i*46,720-i*34,.075,.62-i*.06,t+i*.115)}
  else if(kind==='gasp'){nz(.13,'bandpass',900,2400,.8,.5,t);tone('sine',430,1180,.17,.6,t+.03)}
  else if(kind==='dizzy'){for(let i=0;i<6;i++)tone('sine',700-i*62,560-i*52,.11,.55-i*.05,t+i*.12)}
  else if(kind==='yawn'){tone('sine',520,700,.2,.34,t);tone('sine',700,300,.55,.42,t+.2)}
  else if(kind==='send'){nz(.11,'bandpass',1300,3600,.9,.6,t);tone('sine',520,1040,.09,.28,t+.02)}
  else if(kind==='aww'){tone('triangle',560,470,.16,.5,t);tone('triangle',420,330,.26,.5,t+.18)}
  else if(kind==='pop'){tone('sine',420,940,.07,.85,t);tone('sine',900,1500,.04,.22,t+.012)}
  else if(kind==='tick'){tone('triangle',1650,950,.05,.85,t);nz(.02,'bandpass',3600,2600,1,.9,t)}
  else if(kind==='tap'){tone('sine',980,620,.032,.4,t);nz(.02,'bandpass',2200,1500,1.1,.5,t)}
  else if(kind==='found'){tone('sine',1568,1568,.075,.42,t);tone('sine',2093,2093,.13,.42,t+.08)}
  else if(kind==='ready'){for(const [f,a0] of [[784,0],[1046.5,.12]]){tone('sine',f,f,.42,.5,t+a0);tone('sine',f*3.98,f*3.98,.07,.16,t+a0)}}
  else if(kind==='bell'){for(const [f,a0] of [[1318.5,0],[1318.5,.24],[1760,.48]]){tone('sine',f,f,.95,.5,t+a0);tone('sine',f*2.76,f*2.76,.4,.16,t+a0);tone('sine',f*5.4,f*5.4,.12,.07,t+a0)}}
  // paper crushed in a hand
  else if(kind==='crush'){let a0=0;for(let i=0;i<7;i++){nz(.03+Math.random()*.03,'bandpass',2200+Math.random()*3200,1800+Math.random()*2200,.9,.8+Math.random()*.9,t+a0);a0+=.022+Math.random()*.03}}}
function play(kind,said){const a=actx();if(!a)return;const go=()=>{try{synth(a,kind,a.currentTime+.02)}catch(e){console.warn(e)}};
  if(a.state==='running')return go();let done=false;a.resume().then(()=>{done=true;go()},()=>{});if(said)setTimeout(()=>{if(!done)toast(T('sndNo'))},900)}
let sndAt=0;
function snd(kind){if(!ui.sound||document.hidden)return;const n=performance.now();if(kind==='tap'&&n-sndAt<90)return;sndAt=n;play(kind)}
// The silent switch cannot be read from a web page, so the first time there is something to hear, say how to hear it on silent too
function sndHint(){let h=1;try{h=localStorage.getItem('luqma.sndHint')}catch{}if(h||!isIOS||!ui.sound||ui.soundSil)return;
  const w=(n=0)=>{if(n>20)return;if(openSheet||document.querySelector('.scr.on,#splash')||!$('#toast').hidden||!$('#cam').hidden||document.hidden){setTimeout(()=>w(n+1),1500);return}
    try{localStorage.setItem('luqma.sndHint','1')}catch{}toast(T('sndHint'),()=>{sndSilent(true);setTimeout(()=>toast(T('sndSilOn')),700)},T('sndAny'),9000)};setTimeout(w,900)}
function sndSilent(on){setUI({soundSil:on});try{AC?.close?.()}catch{}AC=null;play('stamp',true);drawApprX()}
{const _put=put;put=async function(col,id,val){const isNew=col==='meals'&&!D.meals.has(id);const r=_put(col,id,val);if(isNew){snd('pen');sndHint();bud.yum=Date.now()}return r}}
{const _del=del;del=async function(col,id){if(col==='meals')snd('crush');return _del(col,id)}}
$$('.tabbar [data-v]').forEach(b=>b.addEventListener('click',()=>{snd('tap');sndHint()}));
$('#fab').addEventListener('click',()=>{if(openSheet)snd('pop')});
for(const q of ['#buddyT','#coachB'])$(q)?.addEventListener('click',()=>snd('pop'));
{const _c=celebrate;celebrate=function(o){setTimeout(()=>snd('stamp'),RM()?0:380);return _c(o)}}
{const _s=shiftDay;shiftDay=function(n){const ok=_s(n);if(ok)snd('page');return ok}}
$('#sndTg').addEventListener('change',e=>{setUI({sound:e.target.checked});if(e.target.checked)play('stamp',true);drawApprX()});
$('#sndSil').addEventListener('change',e=>sndSilent(e.target.checked));
$('#sndX').addEventListener('click',e=>{const b=e.target.closest('[data-snd]');if(b)play(b.dataset.snd,true)});

/* ---------- round 9: paper that follows the time ---------- */
setInterval(()=>{if(ui.theme==='time')applyTheme(true)},5*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.theme==='time')applyTheme()});
function drawApprX(){$('#sndTg').checked=!!ui.sound;$('#sndX').hidden=!ui.sound;$('#sndSil').checked=!!ui.soundSil;$('#sndW').hidden=!isIOS;$('#todNote').hidden=ui.theme!=='time'}
{const _d=drawAppearance;drawAppearance=function(...a){const r=_d(...a);drawApprX();return r}}

/* ---------- round 9: voice logging ---------- */
const canRec=!!(navigator.mediaDevices?.getUserMedia&&self.MediaRecorder);
const vx={rec:null,chunks:[],stream:null,t0:0,timer:null,busy:false};
if(canRec)$('#micBtn').hidden=false;else $('#tVoice').hidden=true;
$('#tVoice').onclick=()=>openVoice();
function micUI2(){const on=!!vx.rec;$('#micBtn').classList.toggle('on',on);$('#micBtn').classList.toggle('busy',vx.busy);
  $('#micTxt').textContent=vx.busy?T('vThinking'):on?T('vStop'):T('vSpeak');
  $('#micLive').innerHTML=on?`<span class="rdot"></span><span class="num">${Math.floor((performance.now()-vx.t0)/1000)}s</span> <span class="mut">${esc(T('vHint'))}</span>`:vx.busy?`<span class="pencil"><i></i><i></i><i></i></span>`:''}
async function wavFrom(blob){const C=self.AudioContext||self.webkitAudioContext,ac=new C();const buf=await new Promise((ok,no)=>{blob.arrayBuffer().then(ab=>{const p=ac.decodeAudioData(ab,ok,no);if(p?.then)p.then(ok,no)},no)});ac.close?.();
  const sr=16000,len=Math.max(1,Math.ceil(buf.duration*sr)),O=self.OfflineAudioContext||self.webkitOfflineAudioContext,off=new O(1,len,sr),src=off.createBufferSource();src.buffer=buf;src.connect(off.destination);src.start();
  const r=await off.startRendering(),d=r.getChannelData(0),out=new DataView(new ArrayBuffer(44+d.length*2));
  const w=(o,s)=>{for(let i=0;i<s.length;i++)out.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');out.setUint32(4,36+d.length*2,true);w(8,'WAVE');w(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,sr,true);out.setUint32(28,sr*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);w(36,'data');out.setUint32(40,d.length*2,true);
  let peak=0;for(let i=0;i<d.length;i++)peak=Math.max(peak,Math.abs(d[i]));const gain=peak>0&&peak<.5?.9/peak:1;
  for(let i=0;i<d.length;i++)out.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]*gain))*0x7fff,true);
  return {blob:new Blob([out],{type:'audio/wav'}),sec:buf.duration}}
async function vStart(){if(vx.rec||vx.busy)return;$('#descMsg').textContent='';
  try{vx.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch{$('#descMsg').textContent=T('vNoMic');return}
  vx.chunks=[];const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m));
  try{vx.rec=new MediaRecorder(vx.stream,mt?{mimeType:mt}:undefined)}catch{vx.rec=new MediaRecorder(vx.stream)}
  vx.rec.ondataavailable=e=>{if(e.data?.size)vx.chunks.push(e.data)};vx.rec.onstop=vDone;vx.rec.start(250);vx.t0=performance.now();navigator.vibrate?.(10);
  clearInterval(vx.timer);vx.timer=setInterval(()=>{micUI2();if(performance.now()-vx.t0>30000)vStop()},250);micUI2()}
function vStop(){if(vx.rec&&vx.rec.state!=='inactive')vx.rec.stop()}
function vRelease(){clearInterval(vx.timer);vx.stream?.getTracks().forEach(t=>t.stop());vx.stream=null;vx.rec=null}
async function vDone(){const type=vx.rec?.mimeType||'audio/mp4',sec=(performance.now()-vx.t0)/1000;vRelease();
  if(sec<.8||!vx.chunks.length){micUI2();$('#descMsg').textContent=T('vShort');return}
  if(!navigator.onLine){micUI2();$('#descMsg').textContent=T('vOffline');return}
  vx.busy=true;micUI2();
  try{const w=await wavFrom(new Blob(vx.chunks,{type}));const audio=await b64(w.blob);
    const r=await api('voice',{audio,lang,ramadan:!!goals.fast?.ramadan});
    if(r?.transcript)$('#descTxt').value=r.transcript;
    if(!r||r.error){throw{message:r?.error==='no_food'?T('vNoFood'):String(r?.error||'')}}
    est.blob=null;est.url='';est.desc=r.transcript||'';est.answers=[];est.fix='';
    vx.busy=false;micUI2();closeSheet();openResult(r)}
  catch(e){vx.busy=false;micUI2();$('#descMsg').textContent=errMsg(e)}}
$('#micBtn').onclick=()=>{if(vx.busy)return;vx.rec?vStop():vStart()};
function openVoice(){$('#tDesc').click();setTimeout(()=>{if(canRec)vStart()},RM()?0:280)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qa="voice"]');if(b){e.stopImmediatePropagation();openVoice()}},true);
{const _cs=closeSheet;closeSheet=function(...a){if(vx.rec){vx.chunks=[];vx.rec.onstop=null;try{vx.rec.stop()}catch{}vRelease();micUI2()}return _cs(...a)}}

/* ---------- round 9: meal prep ---------- */
const pp={n:5,days:4,busy:false};
function prepActive(){const t=dkey(new Date());return [...D.preps.values()].filter(x=>x.left>0&&!x.done&&addD(x.made,14)>=t).sort((a,b)=>a.made<b.made?-1:1)}
function prepAge(x){const t=dkey(new Date()),eat=addD(x.made,(x.days||4)-1);return eat<t?'past':eat===t?'today':'ok'}
function prepLine(x){const a=prepAge(x),eat=addD(x.made,(x.days||4)-1);return a==='past'?T('prepPast'):a==='today'?T('prepToday'):T('prepBy')(new Date(eat+'T12:00').toLocaleDateString(loc(),{weekday:'short'}))}
function prepRowHTML(x,big){const a=prepAge(x);return `<div class="prep ${a}" data-pid="${esc(x.id)}"><div class="pjar" aria-hidden="true">${Array.from({length:Math.min(x.servings,10)},(_,i)=>`<i class="${i<x.servings-x.left?'gone':''}"></i>`).join('')}</div>
  <div class="pi"><b>${esc(x.name)}</b><small><span class="num">${fmt(x.kcal)}</span> ${esc(T('kcal'))} · ${esc(T('prepLeft')(x.left,x.servings))}</small><small class="pw">${esc(prepLine(x))}</small></div>
  <button class="eat" data-peat="${esc(x.id)}">${esc(T('prepEat'))}</button>${big?`<button class="rbtn sm" data-pdel="${esc(x.id)}" aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-trash"/></svg></button>`:''}</div>`}
function renderPreps(){const L=prepActive(),el=$('#prepRow');el.innerHTML=L.length?L.slice(0,3).map(x=>prepRowHTML(x)).join(''):''}
function drawPrepSheet(){const L=prepActive();$('#prepList').innerHTML=L.length?`<div class="plist">${L.map(x=>prepRowHTML(x,true)).join('')}</div>`:`<p class="mut pempty">${esc(T('prepNone'))}</p>`;
  $('#prepN').textContent=pp.n;$$('#prepDays button').forEach(b=>b.classList.toggle('on',+b.dataset.pd===pp.days))}
function openPrep(){drawPrepSheet();$('#prepMsg').textContent='';sheet('#prepSheet')}
$('#tPrep').onclick=()=>{closeSheet();setTimeout(openPrep,RM()?0:260)};
async function eatPrep(id){const x=D.preps.get(id);if(!x||x.left<=0)return;const mid=newId();
  const m={date:dkey(day),at:stampFor(),name:x.name,meal:defMeal(),kcal:num(x.kcal),p:num(x.p),c:num(x.c),f:num(x.f),src:'prep',prep:id};
  try{await put('meals',mid,m);const left=x.left-1;await put('preps',id,{...x,left,done:left<=0});
    toast(T('prepAte')(left),async()=>{await del('meals',mid);const y=D.preps.get(id);if(y)await put('preps',id,{...y,left:y.left+1,done:false})})}catch{toast(T('saveFail'))}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-peat]');if(b){e.stopPropagation();b.disabled=true;await eatPrep(b.dataset.peat);if($('#prepSheet').classList.contains('on'))drawPrepSheet();return}
  const d=e.target.closest('[data-pdel]');if(d){const id=d.dataset.pdel,x=D.preps.get(id);if(!x)return;try{await put('preps',id,{...x,done:true});toast(T('prepGone'),()=>put('preps',id,{...x,done:false}))}catch{toast(T('saveFail'))}drawPrepSheet()}});
$('#prepSheet').addEventListener('click',e=>{const s=e.target.closest('[data-ps]');if(s){pp.n=Math.max(2,Math.min(14,pp.n+ +s.dataset.ps));$('#prepN').textContent=pp.n}
  const d=e.target.closest('[data-pd]');if(d){pp.days=+d.dataset.pd;$$('#prepDays button').forEach(b=>b.classList.toggle('on',b===d))}});
$('#prepGo').onclick=async()=>{const desc=$('#prepTxt').value.trim();if(!desc){$('#prepMsg').textContent=T('prepNeed');return}if(pp.busy)return;
  pp.busy=true;$('#prepGo').disabled=true;$('#prepMsg').textContent='';$('#prepGoT').innerHTML=`<span class="spin"></span> ${esc(T('analyzingT'))}`;
  try{const r=await api('meal',{desc:'A whole batch cooked for meal prep, total for everything: '+desc,lang});if(!r||r.error)throw{message:r?.error==='no_food'?T('noFood'):String(r?.error||'')};
    const n=pp.n,per=v=>Math.round(num(v)/n),id=newId();
    await put('preps',id,{name:String(r.name||desc).slice(0,50),desc:desc.slice(0,300),servings:n,left:n,kcal:per(r.kcal),p:per(r.protein),c:per(r.carbs),f:per(r.fat),made:dkey(new Date()),days:pp.days,at:Date.now()});
    $('#prepTxt').value='';toast(T('prepSaved')(n,fmt(per(r.kcal))));drawPrepSheet()}
  catch(e){$('#prepMsg').textContent=errMsg(e)}
  finally{pp.busy=false;$('#prepGo').disabled=false;$('#prepGoT').textContent=T('prepGo')}};

/* ---------- round 9: month ledger ---------- */
let ledM=null;
const TICK='<svg viewBox="0 0 24 24" class="tk" aria-hidden="true"><path d="M5 12.5c1.6 1.2 3 2.9 4.2 4.8C11.6 12 14.8 8.2 19.5 5.5"/></svg>',CROSS='<svg viewBox="0 0 24 24" class="cx" aria-hidden="true"><path d="M6.5 6c3.6 3.4 7.4 8 11 12.5M18 6.2C13.9 9.6 9.8 14 6 18"/></svg>';
function renderLedger(){const el=$('#ledCard');if(!el)return;const now=new Date();if(!ledM)ledM=new Date(now.getFullYear(),now.getMonth(),1,12);
  const y=ledM.getFullYear(),mo=ledM.getMonth(),first=new Date(y,mo,1,12),dim=new Date(y,mo+1,0).getDate(),today=dkey(now),g=num(goals.kcal)||2000;
  const wk0=lang==='ar'?6:1,lead=(first.getDay()-wk0+7)%7,stampD=new Set([...D.stamps.values()].map(s=>s.date));let on=0,over=0,none=0,cells='';
  const dn=[];for(let i=0;i<7;i++)dn.push(wdN(new Date(2024,0,(wk0===1?1:6)+i,12)));
  for(let i=0;i<lead;i++)cells+='<i></i>';
  for(let d=1;d<=dim;d++){const k=dkey(new Date(y,mo,d,12)),fut=k>today,t=fut?{kcal:0}:dayTot(k);let mk='',cl='';
    if(!fut&&t.kcal>0){if(t.kcal<=g*1.05){mk=TICK;cl='ok';on++}else{mk=CROSS;cl='ov';over++}}else if(!fut&&k<today)none++;
    cells+=`<button class="ld ${cl}${k===today?' td':''}${fut?' fu':''}${k===dkey(day)?' sel':''}" data-ld="${k}" ${fut?'disabled':''}><span class="num">${d}</span>${mk}${stampD.has(k)?'<em></em>':''}</button>`}
  const canNext=new Date(y,mo+1,1)<=now;
  el.innerHTML=`<div class="lh"><button class="rbtn sm" data-lm="-1" aria-label="${esc(T('prevM'))}"><svg class="i flip"><use href="#i-back"/></svg></button><b>${esc(first.toLocaleDateString(loc(),{month:'long',year:'numeric'}))}</b><button class="rbtn sm" data-lm="1" ${canNext?'':'disabled'} aria-label="${esc(T('nextM'))}"><svg class="i flip"><use href="#i-next"/></svg></button></div>
   <div class="lgrid dn">${dn.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="lgrid">${cells}</div>
   <div class="lsum"><span>${TICK}<b class="num">${on}</b> ${esc(T('ledOn'))}</span><span class="ov">${CROSS}<b class="num">${over}</b> ${esc(T('ledOver'))}</span><span class="mut"><b class="num">${none}</b> ${esc(T('ledNone'))}</span></div>`}
$('#ledCard').addEventListener('click',e=>{const m=e.target.closest('[data-lm]');if(m){ledM=new Date(ledM.getFullYear(),ledM.getMonth()+ +m.dataset.lm,1,12);renderLedger();return}
  const d=e.target.closest('[data-ld]');if(d&&!d.disabled){const [Y,M,Dd]=d.dataset.ld.split('-').map(Number);day=new Date(Y,M-1,Dd,12);go('home');render();window.scrollTo(0,0)}});

/* ---------- round 9: page edge ---------- */
function tearPath(seed){let x=0,d='M0 0H400V8',r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const pts=[];while(x<400){x=Math.min(400,x+6+rnd()*10);pts.push([x,8+rnd()*12])}
  d='M0 0H400'+pts.reverse().map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')+'L0 '+(10+rnd()*8).toFixed(1)+'Z';return d}
function renderEdge(){const k=dkey(day),today=dkey(new Date()),n=addD(k,1),firsts=[...D.meals.values()].map(m=>m.date).filter(Boolean).sort();const start=firsts[0]||k;
  const pno=Math.max(1,Math.round((new Date(n+'T12:00')-new Date(start+'T12:00'))/864e5)+1);
  $('#tearP').setAttribute('d',tearPath([...k].reduce((a,c)=>a+c.charCodeAt(0),0)*7));
  const fut=n>today;$('#pgNext').textContent=fut?T('tomorrow'):new Date(n+'T12:00').toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'short'});
  $('#pgNo').textContent=T('pageN')(pno);$('#pgEdge').classList.toggle('go',!fut)}
$('#pgEdge').addEventListener('click',()=>{if($('#pgEdge').classList.contains('go')&&shiftDay(1))window.scrollTo({top:0,behavior:RM()?'auto':'smooth'})});

/* ---------- pull any page down to refresh: the ribbon drops in and the page follows the finger ---------- */
(()=>{const rb=$('#ribbon');let t0=null,x0=0,base=null,dy=0,busy=false,pg=null,atTop=false;const TH=62;
  const set=v=>{rb.style.setProperty('--pull',v+'px');if(pg)pg.style.transform=v?`translateY(${(v*.45).toFixed(1)}px)`:''};
  const stop=()=>{t0=base=null;dy=0};
  document.addEventListener('touchstart',e=>{stop();if(busy||!uid||e.touches.length!==1||document.body.matches('.lock,.dwon')||document.querySelector('.ob:not([hidden])')||e.target.closest('input,textarea,.cam,.tabbar,#bindTab,#drawer'))return;
    atTop=window.scrollY<=0;t0=e.touches[0].clientY;x0=e.touches[0].clientX;pg=$('#v-'+view);pg.style.transition='none';rb.classList.remove('snap')},{passive:true});
  document.addEventListener('touchmove',e=>{if(t0==null)return;const y=e.touches[0].clientY,x=e.touches[0].clientX;
    if(window.scrollY>0){atTop=false;if(base!=null){base=null;dy=0;set(0);rb.classList.add('off')}return}
    if(base==null){if(Math.abs(x-x0)>Math.abs(y-t0)&&Math.abs(x-x0)>10){stop();return}if(y<=t0)return;base=atTop?t0:y;rb.classList.remove('off')}
    dy=Math.max(0,Math.min(120,(y-base)*.5));set(dy);rb.classList.toggle('arm',dy>=TH)},{passive:true});
  const end=async()=>{if(t0==null)return;const go=dy>=TH&&base!=null,had=base!=null;stop();if(!had)return;const p=pg;rb.classList.add('snap');rb.classList.remove('arm');p.style.transition='transform .45s cubic-bezier(.2,.8,.25,1)';set(0);setTimeout(()=>{p.style.transition=p.style.transform=''},480);
    if(go){busy=true;rb.classList.add('spin2');navigator.vibrate?.(12);snd('page');try{await pull(true)}catch{}render();rb.classList.remove('spin2');busy=false;toast(T('refreshed'))}
    setTimeout(()=>{if(!busy)rb.classList.add('off')},go?0:420)};
  document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
})();

/* ---------- round 9: pencil to ink ---------- */

/* ---------- round 9: hooks ---------- */
{const _r=render;render=function(...a){const r=_r(...a);try{renderPreps();renderEdge();if(view==='prog')renderLedger();ciAuto()}catch(e){console.warn(e)}return r}}
{const _g=go;go=function(v,...a){const r=_g(v,...a);if(v==='prog')try{renderLedger()}catch{}return r}}

/* ---------- round 10 designs ---------- */
// 1. macros: three quiet columns inside the mountain picture
function drawMacros(t){const el=$('#macros');if(!el)return;
  el.innerHTML=[['protein','p'],['carbs','c'],['fat','f']].map(([n,key])=>{const g=num(goals[key])||1,v=t[key];
    return `<div class="${v>g*1.05?'hi':''}"><span class="mn">${esc(String(T(n)).replace(/\s*\(.*\)/,''))}</span><span class="mv num"><b>${fmt(v)}</b>${lang==='ar'?` من ${fmt(g)} غ`:`/${wu(fmt(g),'g')}`}</span><i class="ml"><i style="width:${Math.min(100,v/g*100).toFixed(1)}%"></i></i></div>`}).join('')}

// 2. calories as a plate seen from above
const SLOTS=['Breakfast','Lunch','Dinner','Snack','Suhoor','Iftar'];
function plateSVG(list,g){const by={};for(const m of list){const s=m.meal||'Snack';by[s]=(by[s]||0)+num(m.kcal)}const tot=Object.values(by).reduce((a,b)=>a+b,0),cap=Math.max(g,tot);
  let a0=-Math.PI/2,slices='',legend='';const R=34,cx=50,cy=50,ord=Object.keys(by).sort((a,b)=>SLOTS.indexOf(a)-SLOTS.indexOf(b));
  ord.forEach((s,i)=>{const fr=by[s]/cap;if(fr<=0)return;const a1=a0+fr*Math.PI*2,big=fr>.5?1:0,op=[1,.75,.55,.38,.8,.6][i%6];
    const p=fr>=.999?`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:var(--acc);opacity:${op}"/>`:`<path d="M${cx} ${cy}L${(cx+R*Math.cos(a0)).toFixed(2)} ${(cy+R*Math.sin(a0)).toFixed(2)}A${R} ${R} 0 ${big} 1 ${(cx+R*Math.cos(a1)).toFixed(2)} ${(cy+R*Math.sin(a1)).toFixed(2)}Z" style="fill:var(--acc);opacity:${op}"/>`;
    slices+=p;legend+=`<span><i style="opacity:${op}"></i>${esc(T('meals')[s]||s)} <b class="num">${fmt(by[s])}</b></span>`;a0=a1});
  const over=tot>g;
  return `<div class="plate${over?' over':''}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="rim" cx="50" cy="50" r="46"/><circle class="well" cx="50" cy="50" r="36"/>${slices}<circle class="shine" cx="50" cy="50" r="36"/></svg>
   <div class="pl">${legend||`<span class="mut">${esc(T('plateEmpty'))}</span>`}<span class="pleft mut">${over?esc(T('plateOver')(fmt(tot-g))):tot?esc(T('plateLeft')(Math.round((1-tot/g)*100))):''}</span></div></div>`}

// 3. weight on graph paper
drawChart=function(ws){if(ws)chartEl._ws=ws;let pts=chartEl._ws||[];
  if(wRange){const cut=new Date();cut.setDate(cut.getDate()-wRange);const ck=dkey(cut);pts=pts.filter(p=>p.date>=ck)}
  const W=chartEl.clientWidth||320,H=200,P=30;chartEl.setAttribute('viewBox',`0 0 ${W} ${H}`);chartEl.classList.add('gp');
  if(pts.length<2){chartEl.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" opacity=".5" font-size="14">${esc(T('wNone'))}</text>`;return}
  const ys=pts.map(p=>+p.kg),tk=niceTicks(Math.min(...ys),Math.max(...ys)),lo=tk[0],hi=tk.at(-1),t0=new Date(pts[0].date).getTime(),t1=new Date(pts.at(-1).date).getTime()||t0+1;
  const x=p=>{const v=P+(W-P*1.5)*((new Date(p.date).getTime()-t0)/((t1-t0)||1));return lang==='ar'?W-v:v},y=v=>H-P-(H-P*1.8)*(v-lo)/(hi-lo);
  let grid='';for(let gx=0;gx<=W;gx+=10)grid+=`<line x1="${gx}" x2="${gx}" y1="0" y2="${H}" class="${gx%50?'mn':'mj'}"/>`;for(let gy=0;gy<=H;gy+=10)grid+=`<line x1="0" x2="${W}" y1="${gy}" y2="${gy}" class="${gy%50?'mn':'mj'}"/>`;
  let lab='';for(const v of tk)lab+=`<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="tkl"/><text x="${lang==='ar'?W-4:4}" y="${y(v)-4}" text-anchor="start">${+v.toFixed(1)}</text>`;
  const tr=pts.map((p,i)=>{const s=pts.slice(Math.max(0,i-6),i+1);return [x(p),y(s.reduce((a,q)=>a+ +q.kg,0)/s.length)]});
  const ink=pts.map(p=>`${x(p).toFixed(1)},${y(+p.kg).toFixed(1)}`).join(' ');
  chartEl.innerHTML=`<g class="grid">${grid}</g><g class="lab">${lab}</g><polyline class="trend" points="${tr.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}"/><polyline class="inkl" points="${ink}"/>${pts.map((p,i)=>`<circle class="${i===pts.length-1?'last':'dot'}" cx="${x(p).toFixed(1)}" cy="${y(+p.kg).toFixed(1)}" r="${i===pts.length-1?5:2.6}"/>`).join('')}`};

// 4. sleep as a night strip  5. steps as a walking path
function hm(v){if(!v)return null;if(typeof v==='number')return v;const m=String(v).match(/(\d{1,2}):(\d{2})/);if(m)return +m[1]*60+ +m[2];const d=new Date(v);return isNaN(d)?null:d.getHours()*60+d.getMinutes()}
// minutes asleep. Real samples are trusted as they are; an old-style total over 11 hours is a double count and only a guess
function sleepMins(dd){const m=num(dd.sleepMin);return !dd.sleepParts&&m>660?Math.round(m/2):m}
const hmTxt=m=>{m=Math.round(m);const h=Math.floor(m/60),q=m%60,[H,M]=lang==='ar'?[' س',' د']:['h','m'];return h?`${h}${H}${q?` ${q}${M}`:''}`:`${q}${M}`};
const clockTxt=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60);return `${h%12||12}:${String(m%60).padStart(2,'0')} ${lang==='ar'?(h<12?'ص':'م'):(h<12?'am':'pm')}`};
// last night as hills under the stars: a peak is time awake, a valley is deep sleep. Drawn only from real times, never a guess
const SL_LV={awake:0,rem:1,core:2,asleep:2,deep:3};
function sleepHills(seg,span){const lv=new Float32Array(Math.max(2,Math.ceil(span))).fill(2);for(const [k,a,d] of seg||[])for(let i=Math.max(0,a);i<Math.min(lv.length,a+d);i++)lv[i]=SL_LV[k]??2;
  const line=(sig,y0,h)=>{const o=[],R=Math.ceil(sig*2.6),n=120;for(let q=0;q<=n;q++){const c=q/n*(lv.length-1);let s=0,w=0;for(let j=-R;j<=R;j++){const g=Math.exp(-j*j/(2*sig*sig));s+=g*lv[Math.max(0,Math.min(lv.length-1,Math.round(c+j)))];w+=g}o.push(`${(q/n*342).toFixed(1)} ${(y0+s/w*h).toFixed(1)}`)}return o.join('L')};
  const f=Math.max(.5,span/533);return [line(9*f,76,24),line(16*f,102,20)].map(d=>`M${d}V264H0Z`)}
function sleepStrip(dd){const sm=sleepMins(dd);if(!sm)return '';
  const st=hm(dd.sleepStart),en=hm(dd.sleepEnd),P=dd.sleepParts,seg=Array.isArray(dd.sleepSegs)&&dd.sleepSegs.length?dd.sleepSegs:null;
  if(st==null||en==null)return `<button class="slfix" data-slfix>${esc(num(dd.sleepRaw)>660?T('slGuess')(hmTxt(num(dd.sleepRaw))):T('sleepNoTimes'))}</button>`;
  const span=((en-st)%1440+1440)%1440||1440,rows=[['awake','slAwake'],['rem','slRem'],['core','slCore'],['deep','slDeep'],['asleep','slAsleep']].filter(([k])=>P&&num(P[k])>0),[a,b]=sleepHills(seg,span),q=sleepScore(dd);
  const stars=[[6,38],[12,62],[23,14],[29,44],[34,24],[41,8],[44,52],[50,30],[55,12],[58,46],[64,20],[68,58],[17,30],[38,66]].map(([x,y],i)=>`<i style="inset-inline-start:${x}%;top:${y}px;opacity:${(.35+(i%4)*.18).toFixed(2)};--z:${1.4+(i%3)*.7}px"></i>`).join('');
  return `<div class="sln" role="img" aria-label="${esc(`${T('sleepL')} ${hmTxt(sm)}. ${T('slFell')} ${clockTxt(st)}, ${T('slWoke')} ${clockTxt(en)}. ${rows.map(([k,l])=>`${T(l)} ${hmTxt(P[k])}`).join(', ')}`)}"><div class="slst">${stars}</div><div class="slsun"></div>
    <svg viewBox="0 0 342 264" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="slh1" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="70" y2="200"><stop offset="0" stop-color="#8490DC"/><stop offset="1" stop-color="#3A4390"/></linearGradient><linearGradient id="slh2" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="100" y2="250"><stop offset="0" stop-color="#3D4697"/><stop offset=".55" stop-color="#1C2255"/><stop offset="1" stop-color="#0F1435"/></linearGradient></defs><path d="${a}" fill="url(#slh1)"/><path class="slept" d="${b}" fill="url(#slh2)"/></svg>
    <div class="slc"><div class="slt"><span>${esc(T('sleepL'))}${q?`<em class="sq-${q.band}">${esc(T('sq_'+q.band))} <span class="num">${q.score}</span></em>`:''}</span><b class="num">${esc(hmTxt(sm))}</b></div>
    <div class="slb"><div class="sle"><span>${esc(T('slFell'))} <b class="num">${esc(clockTxt(st))}</b></span><span>${esc(T('slWoke'))} <b class="num">${esc(clockTxt(en))}</b></span></div>
    ${rows.length?`<div class="slk">${rows.map(([k,l])=>`<span><b class="num">${esc(hmTxt(P[k]))}</b>${esc(T(l))}</span>`).join('')}</div>`:''}</div></div></div>${q?`<p class="mut slrun">${esc(sleepWhy(q))}</p>`:''}${!seg&&rows.length?`<p class="mut slrun">${esc(T('slRerun'))}</p>`:''}`}
document.addEventListener('click',e=>{if(e.target.closest('[data-slfix]')){openHealth();setTimeout(()=>$('#slStep')?.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'}),350)}});
function stepPath(dd){const st=num(dd.steps);if(dd.steps==null)return '';const goal=num(goals.steps)||8000,f=Math.min(1,st/goal),km=st*0.00075,gkm=goal*0.00075;
  const d=lang==='ar'?'M292 40 C 250 8, 220 64, 180 36 S 110 10, 70 38 S 20 58, 8 30':'M8 40 C 50 8, 80 64, 120 36 S 190 10, 230 38 S 280 58, 292 30';
  return `<div class="walk" data-f="${f}" data-gkm="${gkm}"><svg viewBox="0 0 300 70" aria-hidden="true"><path class="wt" d="${d}"/><path class="wd" d="${d}" pathLength="100" style="stroke-dasharray:${(f*100).toFixed(1)} 100"/><g class="wk"></g><circle class="me" r="5"/><path class="fl" d=""/></svg>
   <div class="wf"><span><b class="num">${km.toLocaleString(loc(),{maximumFractionDigits:1})}</b> ${lang==='ar'?'كم':'km'}</span><span class="mut">${st>=goal?esc(T('stepsDone')):esc(T('stepsTo')(fmt(goal-st),fmt(goal)))}</span></div></div>`}
function placeWalk(){const w=$('#stepPath .walk');if(!w)return;const svg=w.querySelector('svg'),p=svg.querySelector('.wt'),L=p.getTotalLength(),f=+w.dataset.f,gkm=+w.dataset.gkm;
  let marks='';for(let k=1;k<gkm;k++){const pt=p.getPointAtLength(L*k/gkm);marks+=`<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="2.4"/><text x="${pt.x.toFixed(1)}" y="${(pt.y+15).toFixed(1)}">${k}</text>`}
  svg.querySelector('.wk').innerHTML=marks;const me=p.getPointAtLength(L*f),end=p.getPointAtLength(L);svg.querySelector('.me').setAttribute('cx',me.x);svg.querySelector('.me').setAttribute('cy',me.y);
  svg.querySelector('.fl').setAttribute('d',`M${end.x} ${end.y}v-18l${lang==='ar'?-9:9} 4${lang==='ar'?' ':'-'}9 4`)}
{const _ra=renderActivity;renderActivity=function(k,dd){_ra(k,dd);let n=$('#nightRow'),s=$('#stepPath');
  if(!n){n=document.createElement('div');n.id='nightRow';$('#actCard .ag').after(n)}if(!s){s=document.createElement('div');s.id='stepPath';n.after(s)}
  n.innerHTML=sleepStrip(dd);$('#aSleep').parentNode.classList.toggle('slhide',!!n.querySelector('.sln'));s.innerHTML=stepPath(dd);requestAnimationFrame(placeWalk)}}

// 8. recovery as a fuel gauge
rcvRing=function(r){const a=Math.PI*(1-r.score/100),nx=50+34*Math.cos(a),ny=52-34*Math.sin(a);
  const arc=(s,e,c)=>{const p=t=>[50+40*Math.cos(Math.PI*(1-t)),52-40*Math.sin(Math.PI*(1-t))];const [x0,y0]=p(s),[x1,y1]=p(e);return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A40 40 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" style="stroke:${c}"/>`};
  let ticks='';for(let i=0;i<=10;i++){const t=Math.PI*(1-i/10),r1=i%5?41:39;ticks+=`<line x1="${(50+r1*Math.cos(t)).toFixed(1)}" y1="${(52-r1*Math.sin(t)).toFixed(1)}" x2="${(50+46*Math.cos(t)).toFixed(1)}" y2="${(52-46*Math.sin(t)).toFixed(1)}"/>`}
  return `<svg class="gauge" viewBox="0 0 100 84"><g class="zn">${arc(0,.4,'var(--over)')}${arc(.4,.6,'#f5a524')}${arc(.6,1,'var(--ok)')}</g><g class="tk">${ticks}</g><line class="nd" x1="50" y1="52" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/><circle class="hub" cx="50" cy="52" r="3.6"/><text class="num" x="50" y="81" text-anchor="middle">${r.score}</text></svg>`};

// 9. caffeine as a cooling cup
function cafLeft(atMs){let s=0;const since=atMs-24*3600e3;for(const m of mealsArr()){const mg=cafOf(m),t=+m.at||0;if(!mg||!t||t>atMs||t<since)continue;s+=mg*Math.pow(.5,(atMs-t)/(5*3600e3))}return Math.round(s)}
renderCaf=function(list){const mg=list.reduce((a,m)=>a+cafOf(m),0),el=$('#cafRow');if(!mg){el.innerHTML='';return}
  const isToday=dkey(day)===dkey(new Date()),now=isToday?Date.now():new Date(day).setHours(23,0),bed=new Date(day).setHours(23,0,0,0),nowMg=cafLeft(now),bedMg=cafLeft(bed),f=Math.min(1,nowMg/400),hot=isToday&&list.some(m=>cafOf(m)&&Date.now()-(+m.at||0)<90*60e3);
  if(nowMg<5&&bedMg<5){el.innerHTML='';return}
  const lvl=(58-40*f).toFixed(1);
  el.innerHTML=`<div class="cupc${mg>400?' hi':''}"><svg viewBox="0 0 70 70" aria-hidden="true"><defs><clipPath id="cupc"><path d="M10 18h40v24a18 18 0 0 1-18 18h-4A18 18 0 0 1 10 42z"/></clipPath></defs>
    ${hot?'<path class="stm" d="M24 12c0-4 4-4 4-8M33 12c0-4 4-4 4-8"/>':''}<g clip-path="url(#cupc)"><rect class="cg" width="70" height="70"/><rect class="cf" y="${lvl}" width="70" height="70"/></g>
    <path class="co" d="M10 18h40v24a18 18 0 0 1-18 18h-4A18 18 0 0 1 10 42z"/><path class="co" d="M50 24h4a7 7 0 0 1 0 14h-5"/><path class="co" d="M4 64h52"/></svg>
   <div><b>${esc(T('cafNow')(fmt(nowMg)))}</b><span class="mut">${esc(T('cafBed')(fmt(bedMg)))}${bedMg>50?' · '+esc(T('cafLate')):''}</span><small class="mut num">${esc(T('cafToday')(fmt(mg)))}</small></div></div>`};

// 10. profile as a library card
function cardNo(){let h=0;for(const c of String(uid||uEmail||'luqma'))h=(h*31+c.charCodeAt(0))>>>0;return String(h%1000000).padStart(6,'0')}
{const _rp=renderProf;renderProf=function(...a){const r=_rp(...a);const pc=$('.pcard');if(pc&&!pc.querySelector('.lc-face')){
    const front=document.createElement('div');front.className='lc-face lc-front';while(pc.firstChild)front.append(pc.firstChild);
    front.insertAdjacentHTML('afterbegin',`<div class="lc-h"><span data-i="lcT">${esc(T('lcT'))}</span><span class="num" id="lcNo"></span></div>`);
    front.insertAdjacentHTML('beforeend',`<button class="lc-hint" data-i="cardStamps">${esc(T('cardStamps'))}</button>`);front.querySelector('.pc-top').insertAdjacentHTML('beforeend','<svg class="i lc-chev" aria-hidden="true"><use href="#i-next"/></svg>');
    const back=document.createElement('div');back.className='lc-face lc-back';back.innerHTML=`<div class="lc-h"><span data-i="lcBack">${esc(T('lcBack'))}</span></div><div class="lc-st" id="lcSt"></div>`;
    const inner=document.createElement('div');inner.className='lc-in';inner.append(front,back);pc.append(inner);pc.classList.add('lcard','mini');pc.setAttribute('role','button');pc.tabIndex=0;
    const tap=e=>{if(e.target.closest('.lc-hint')){pc.classList.add('flip');return}if(e.target.closest('button,a,input,[contenteditable=true]'))return;if(pc.classList.contains('flip'))pc.classList.remove('flip');else pc.classList.toggle('mini');pc.setAttribute('aria-expanded',!pc.classList.contains('mini'))};
    pc.addEventListener('click',tap);pc.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===pc)tap(e)})}
  if(pc){$('#lcNo').textContent='No. '+cardNo();const L=[...D.stamps.values()].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,6);
    $('#lcSt').innerHTML=L.length?L.map(x=>`<div>${stampHTML(x,58)}</div>`).join(''):`<p class="mut">${esc(T('stmNone'))}</p>`}
  return r}}

{const _r=render;render=function(...a){const r=_r(...a);try{const k=dkey(day),list=dayMeals(k);drawBuddy();let pr=$('#plateRow');if(!pr){pr=document.createElement('div');pr.id='plateRow';$('.sec-meals .sh').after(pr)}pr.innerHTML=list.length?plateSVG(list,num(goals.kcal)||2000):''}catch(e){console.warn(e)}return r}}

/* ---------- round 10 features ---------- */
const dLong=k=>new Date(k+'T12:00').toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
const leftToday=()=>{const t=total(dayMeals(dkey(new Date())));return {kcal:Math.max(0,num(goals.kcal)-t.kcal),p:Math.max(0,num(goals.p)-t.p)}};
const macroLine=m=>`<span class="num">${fmt(num(m.kcal))} ${esc(T('kcal'))} · ${mac3(num(m.protein??m.p),num(m.carbs??m.c),num(m.fat??m.f))}</span>`;
function busyScr(id,txt){$('#'+id+'B').innerHTML=`<div class="busy"><div class="walker" aria-hidden="true"></div><p class="mut">${esc(txt)}</p></div>`;openScr(id);runWalker($('#'+id+'B .walker'))}
// Rumanah thinks it over while the AI works
function runWalker(el){if(!el)return;el.innerHTML='<span class="rmc"><canvas aria-hidden="true"></canvas><img src="/w/face-1.webp" alt="" decoding="async"></span><i></i><i></i><i></i>';if(!window.Face||RM())return;
  const f=new Face(el.querySelector('canvas'),'chat');f.temp=true;f.load().then(()=>{if(el.isConnected)f.play('thinkIn',()=>{if(el.isConnected)f.loop('think')})}).catch(()=>{})}
// a full page that could not be made: say why, and try the same thing again
function sorryScr(id,err,again){const b=$('#'+id+'B');b.innerHTML=`<div class="emp3 pre">${pose('sorry')}<p>${esc(errMsg(err))}</p><button class="btn sec" data-re>${esc(T('retry'))}</button></div>`;b.querySelector('[data-re]').onclick=again}

/* 1. fridge scan */
let frData=null;
$('#tFridge').onclick=()=>{closeSheet();$('#fFridge').click()};
$('#fFridge').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)fridgeOf(f)};
async function fridgeOf(f){busyScr('fridgeScr',T('fridgeBusy'));
  try{const r=await api('fridge',{image:await b64(await shrink(f,1400)),mime:'image/jpeg',left:leftToday(),lang});if(!r||r.error||!Array.isArray(r.meals)||!r.meals.length)throw{message:r?.error==='no_food'?T('fridgeNone'):T('errGen')};frData=r;drawFridge()}
  catch(err){sorryScr('fridgeScr',err,()=>fridgeOf(f))}}
function drawFridge(){const r=frData,L=leftToday();
  $('#fridgeScrB').innerHTML=`<p class="mut frs">${esc(T('fridgeSeen'))} ${(r.seen||[]).slice(0,14).map(x=>`<span class="tagx">${esc(x)}</span>`).join('')}</p><p class="mut frs">${esc(T('fridgeLeft')(fmt(L.kcal),fmt(L.p)))}</p>
   ${r.meals.map((m,i)=>`<div class="card frm"><div class="frh"><b>${esc(m.name)}</b><span class="num mut">${m.minutes?esc(minN(m.minutes)):''}</span></div>${macroLine(m)}<small class="mut">${esc(m.portion||'')}</small>
    ${m.uses?.length?`<div class="fru">${m.uses.map(u=>`<span class="tagx">${esc(u)}</span>`).join('')}</div>`:''}${m.steps?.length?`<ol>${m.steps.slice(0,6).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
    <button class="btn" data-frlog="${i}">${esc(T('fridgeLog'))}</button></div>`).join('')}`}
$('#fridgeScrB').addEventListener('click',e=>{const b=e.target.closest('[data-frlog]');if(!b||!frData)return;const m=frData.meals[+b.dataset.frlog];
  $('#fridgeScr').classList.remove('on');lockScroll();go('home');quickLog({name:m.name,kcal:m.kcal,p:m.protein,c:m.carbs,f:m.fat})});

/* 2. grocery receipts */
let rcData=null;
$('#tReceipt').onclick=()=>{closeSheet();$('#fReceipt').click()};
$('#fReceipt').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)receiptOf(f)};
async function receiptOf(f){busyScr('rcptScr',T('rcptBusy'));
  try{const r=await api('receipt',{image:await b64(await shrink(f,1800)),mime:'image/jpeg',lang});if(!r||r.error||!Array.isArray(r.items))throw{message:T('rcptNone')};
    rcData={...r,items:r.items.map(x=>({...x,keep:!!x.food}))};drawRcpt()}
  catch(err){sorryScr('rcptScr',err,()=>receiptOf(f))}}
const money=(v,c)=>`${c?c+' ':''}${(+v||0).toLocaleString(loc(),{minimumFractionDigits:2,maximumFractionDigits:2})}`;
function drawRcpt(){const r=rcData,food=r.items.filter(x=>x.food).reduce((a,x)=>a+(+x.price||0),0);
  $('#rcptScrB').innerHTML=`<div class="rch"><b>${esc(r.store||T('rcptStore'))}</b><span class="mut num">${esc(r.date||dkey(new Date()))}</span></div>
   <div class="rct"><span>${esc(T('rcptTotal'))}</span><b class="num">${money(r.total,r.currency)}</b></div><div class="rct"><span>${esc(T('rcptFood'))}</span><b class="num">${money(food,r.currency)}</b></div>
   <p class="mut frs">${esc(T('rcptPick'))}</p>
   ${r.items.map((x,i)=>`<label class="rci${x.food?'':' nf'}"><input type="checkbox" data-rci="${i}" ${x.keep?'checked':''} ${x.food?'':'disabled'}><span><b>${esc(x.name)}</b><small class="mut">${x.food&&x.per100?`${fmt(num(x.per100.kcal))} ${esc(T('kcal'))} / ${wu(100,'gw')}`:esc(T('rcptNotFood'))}</small></span><span class="num">${money(x.price)}</span></label>`).join('')}
   <button class="btn" id="rcSave" style="margin-top:14px">${esc(T('rcptSave'))}</button>`}
$('#rcptScrB').addEventListener('change',e=>{const c=e.target.closest('[data-rci]');if(c&&rcData)rcData.items[+c.dataset.rci].keep=c.checked});
$('#rcptScrB').addEventListener('click',async e=>{if(!e.target.closest('#rcSave')||!rcData)return;const r=rcData,id='r'+Date.now().toString(36);let n=0;
  try{for(const x of r.items.filter(x=>x.keep&&x.food&&x.per100)){const pid='p'+Date.now().toString(36)+(n++);await put('products',pid,{name:String(x.name).slice(0,60),brand:r.store||'',per100:{kcal:num(x.per100.kcal),p:num(x.per100.protein),c:num(x.per100.carbs),f:num(x.per100.fat)},serving:num(x.serving_g)||null,src:'receipt'})}
    const food=r.items.filter(x=>x.food).reduce((a,x)=>a+(+x.price||0),0);
    await put('receipts',id,{store:r.store||'',date:/^\d{4}-\d{2}-\d{2}$/.test(r.date||'')?r.date:dkey(new Date()),total:+r.total||0,food:Math.round(food*100)/100,currency:r.currency||'',items:r.items.length,at:Date.now()});
    $('#rcptScr').classList.remove('on');lockScroll();toast(T('rcptSaved')(n))}catch{toast(T('saveFail'))}});
function renderSpend(){const el=$('#spendCard');const R=[...D.receipts.values()];if(!R.length){el.hidden=true;return}el.hidden=false;const cur=R.at(-1)?.currency||'';
  const wk=[];for(let i=3;i>=0;i--){const s=new Date(weekStart()-i*7*864e5),e=new Date(s.getTime()+7*864e5),sk=dkey(s),ek=dkey(e);wk.push({l:s.toLocaleDateString(loc(),{day:'numeric',month:'short'}),v:R.filter(r=>r.date>=sk&&r.date<ek).reduce((a,r)=>a+(+r.food||0),0)})}
  const mx=Math.max(1,...wk.map(w=>w.v));
  el.innerHTML=`<div class="h"><b>${esc(T('spendT'))}</b><span class="mut num">${money(wk.at(-1).v,cur)}</span></div><div class="spb">${wk.map((w,i)=>`<div><i style="height:${Math.max(3,w.v/mx*70)}px" class="${i===3?'on':''}"></i><span>${esc(w.l)}</span></div>`).join('')}</div><p class="mut ciw">${esc(T('spendS')(R.length))}</p>`}

/* 3. my plates and bowls */
const DISHK=['plate','bowl','cup','box'];let dsEd=null;
function drawDishes(){const L=profile?.dishes||[];
  $('#dishScrB').innerHTML=`<p class="mut frs">${esc(T('dishS'))}</p>${L.map((d,i)=>`<div class="dsh">${d.img?`<img src="${d.img}" alt="">`:`<span class="dsi"><svg class="i"><use href="#i-pot"/></svg></span>`}<span><b>${esc(d.name)}</b><small class="mut">${esc(T('dk_'+d.kind))} · ${esc(d.size)}</small></span><button class="rbtn sm" data-dsdel="${i}" aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-trash"/></svg></button></div>`).join('')}
   <div class="card dsnew"><b>${esc(T('dishAdd'))}</b><input id="dsName" data-ip="dishName" placeholder="${esc(T('dishName'))}"><div class="seg sm" id="dsKind">${DISHK.map(k=>`<button data-dk="${k}" class="${(dsEd?.kind||'plate')===k?'on':''}">${esc(T('dk_'+k))}</button>`).join('')}</div>
   <input id="dsSize" placeholder="${esc(T('dishSize'))}"><button class="btn sec" id="dsPhoto">${esc(dsEd?.img?T('dishPhotoOk'):T('dishPhoto'))}</button><button class="btn" id="dsSave">${esc(T('save'))}</button></div>`}
$('#dishScrB').addEventListener('click',async e=>{dsEd=dsEd||{kind:'plate'};const k=e.target.closest('[data-dk]');if(k){dsEd.kind=k.dataset.dk;$$('#dsKind button').forEach(b=>b.classList.toggle('on',b===k));return}
  if(e.target.closest('#dsPhoto')){$('#fDish').click();return}
  const d=e.target.closest('[data-dsdel]');if(d){const L=[...(profile?.dishes||[])];L.splice(+d.dataset.dsdel,1);profile={...profile,dishes:L};await saveSettings().catch(()=>{});drawDishes();return}
  if(e.target.closest('#dsSave')){const name=$('#dsName').value.trim(),size=$('#dsSize').value.trim();if(!name||!size){toast(T('dishNeed'));return}
    profile={...(profile||{}),dishes:[...(profile?.dishes||[]),{name:name.slice(0,40),kind:dsEd.kind,size:size.slice(0,20),img:dsEd.img||''}].slice(0,8)};dsEd=null;
    try{await saveSettings();toast(T('dishSaved'))}catch{toast(T('saveFail'))}drawDishes()}});
$('#fDish').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const bl=await shrink(f,160);dsEd=dsEd||{kind:'plate'};dsEd.img=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(bl)});const n=$('#dsName').value,sz=$('#dsSize').value;drawDishes();$('#dsName').value=n;$('#dsSize').value=sz};
{const _api=api;api=function(task,payload={}){if((task==='meal'||task==='voice')&&profile?.dishes?.length)payload={...payload,dishes:profile.dishes.map(({name,kind,size})=>({name,kind,size}))};return _api(task,payload)}}

/* 4. home dishes */
let hdTab=(lang==='ar'?'sa':'my');
function plateFill(g){const f=Math.max(.15,Math.min(1,g/450));return `<svg class="pf" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" class="r"/><circle cx="20" cy="20" r="${(13*Math.sqrt(f)).toFixed(1)}" class="f"/></svg>`}
function drawHome(){const H=window.HOME_DISHES||{},F=new Map((window.FOODS||[]).map(f=>[f[0],f]));
  $('#homeScrB').innerHTML=`<div class="seg" id="hdTabs">${['eg','sa','my'].map(k=>`<button data-hd="${k}" class="${hdTab===k?'on':''}">${esc(T('hd_'+k))}</button>`).join('')}</div><p class="mut frs">${esc(T('hdS'))}</p>
   ${(H[hdTab]||[]).map(id=>F.get(id)).filter(Boolean).map(f=>{const kc=Math.round(f[3]*f[7]/100);return `<button class="hdi" data-hdf="${esc(f[0])}">${plateFill(f[7])}<span><b>${esc(lang==='ar'?f[2]:f[1])}</b><small class="mut">${esc(lang==='ar'?f[9]:f[8])} · ${wu(fmt(f[7]),'gw')}</small></span><span class="num hdk">${fmt(kc)}<small>${esc(T('kcal'))}</small></span></button>`}).join('')}`}
$('#tHome').onclick=()=>{closeSheet();drawHome();openScr('homeScr')};
$('#homeScrB').addEventListener('click',e=>{const t=e.target.closest('[data-hd]');if(t){hdTab=t.dataset.hd;drawHome();return}
  const f=e.target.closest('[data-hdf]');if(f){const x=(window.FOODS||[]).find(y=>y[0]===f.dataset.hdf);if(x){$('#homeScr').classList.remove('on');openProduct(foodObj(x))}}});

// a small form on a sheet: ask({t: title, s: text, f: [{l: label, v: value, num: 1}]}) gives the answers once "save" is pressed
let askDone=null;
function ask({t,s='',f,ok}){return new Promise(res=>{askDone=res;$('#askT').textContent=t;$('#askS').textContent=s;$('#askS').hidden=!s;$('#askOk').textContent=ok||T('save');
  $('#askF').innerHTML=f.map((x,i)=>`<label><span>${esc(x.l)}</span><input data-ask="${i}" ${x.num?'type="number" inputmode="decimal" step="0.1" min="0"':'type="text" maxlength="40" autocomplete="off"'} value="${esc(x.v??'')}" placeholder="${esc(x.ph||'')}"></label>`).join('');
  sheet('#askSheet');const i=$('#askF input');i?.focus({preventScroll:true});if(i&&!f[0].num)i.select()})}
$('#askOk').onclick=()=>{const v=$$('#askF [data-ask]').map(i=>i.value.trim()),d=askDone;askDone=null;closeSheet();d?.(v)};
$('#askF').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#askOk').click()}});
/* 5. body composition */
function renderBC(){const el=$('#bcCard'),rows=[...D.days.values()].filter(d=>d.bodyFat||d.muscleKg).sort((a,b)=>(a.date||'')<(b.date||'')?-1:1);
  const spark=(key)=>{const v=rows.filter(r=>r[key]).slice(-30).map(r=>+r[key]);if(v.length<2)return '';const lo=Math.min(...v),hi=Math.max(...v)||1,W=120,H=28;return `<svg viewBox="0 0 ${W} ${H}" class="spk"><polyline points="${v.map((y,i)=>`${(i/(v.length-1)*W).toFixed(1)},${(H-3-(y-lo)/((hi-lo)||1)*(H-6)).toFixed(1)}`).join(' ')}"/></svg>`};
  const last=k=>rows.filter(r=>r[k]).at(-1),first=k=>rows.filter(r=>r[k])[0],ch=k=>{const a=first(k),b=last(k);return a&&b&&a!==b?(b[k]-a[k]):null};
  const fat=last('bodyFat'),mus=last('muscleKg');
  el.innerHTML=`<div class="h"><b>${esc(T('bcT'))}</b><button class="chip" id="bcAdd">${esc(T('bcAdd'))}</button></div>
   ${rows.length?`<div class="bcg"><div><span class="mut">${esc(T('bcFat'))}</span><b class="num">${fat?fat.bodyFat+'%':'–'}</b>${ch('bodyFat')!=null?`<small class="num ${ch('bodyFat')<=0?'good':'bad'}">${sgn(ch('bodyFat'))}%</small>`:''}${spark('bodyFat')}</div>
   <div><span class="mut">${esc(T('bcMus'))}</span><b class="num">${mus?wu(mus.muscleKg,'kg'):'–'}</b>${ch('muscleKg')!=null?`<small class="num ${ch('muscleKg')>=0?'good':'bad'}">${wu(sgn(ch('muscleKg')),'kg')}</small>`:''}${spark('muscleKg')}</div></div>`
   :`<p class="mut ciw">${esc(T('bcNone'))}</p>`}`}
document.addEventListener('click',async e=>{if(!e.target.closest('#bcAdd'))return;const k=dkey(new Date()),dd=D.days.get(k)||{};
  const [f,m]=await ask({t:T('bcT'),s:T('bcAskS'),f:[{l:T('bcAskFat'),num:1,v:dd.bodyFat},{l:T('bcAskMus'),num:1,v:dd.muscleKg}]}),bf=parseFloat(f),mk=parseFloat(m),patch={};
  if(bf>2&&bf<70)patch.bodyFat=Math.round(bf*10)/10;if(mk>10&&mk<150)patch.muscleKg=Math.round(mk*10)/10;
  if(!Object.keys(patch).length){if(f||m)toast(T('bcBad'));return}try{await put('days',k,{...(D.days.get(k)||{}),...patch});renderBC();toast(T('savedT'))}catch{toast(T('saveFail'))}});

/* 6. supplements */
const SUPP_PRE=[['creatine','Creatine','كرياتين','5 g',0,0],['whey','Whey protein','واي بروتين','1 scoop',120,24],['multi','Multivitamin','فيتامينات متعددة','1 tablet',0,0],['omega3','Omega-3','أوميغا 3','1 capsule',10,0],['vitd','Vitamin D','فيتامين د','1 capsule',0,0],['mag','Magnesium','ماغنيسيوم','1 tablet',0,0]];
const supps=()=>goals.supps||[];
function renderSuppRow(){const el=$('#suppRow'),L=supps();if(!L.length||dkey(day)>dkey(new Date())){el.innerHTML='';return}const done=new Set(D.days.get(dkey(day))?.supps||[]);
  el.innerHTML=`<div class="sups"><span class="mut">${esc(T('suppToday'))}</span>${L.map(x=>`<button class="sup${done.has(x.id)?' on':''}" data-sup="${esc(x.id)}"><i>${done.has(x.id)?'✓':''}</i>${esc(x.name)}</button>`).join('')}</div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sup]');if(!b)return;const k=dkey(day),dd=D.days.get(k)||{},set=new Set(dd.supps||[]),x=supps().find(s=>s.id===b.dataset.sup);if(!x)return;
  const on=!set.has(x.id);on?set.add(x.id):set.delete(x.id);navigator.vibrate?.(6);
  try{await put('days',k,{...dd,supps:[...set]});const mid='sup-'+k+'-'+x.id;
    if(on&&(x.kcal||x.p))await put('meals',mid,{date:k,at:stampFor(),name:x.name+(x.dose?' ('+x.dose+')':''),meal:'Snack',kcal:num(x.kcal),p:num(x.p),c:0,f:0,src:'supp'});
    else if(!on&&D.meals.has(mid))await del('meals',mid)}catch{toast(T('saveFail'))}});
function drawSupps(){const L=supps(),have=new Set(L.map(x=>x.id));
  $('#suppScrB').innerHTML=`<p class="mut frs">${esc(T('suppS'))}</p>${L.map((x,i)=>`<div class="spr"><span><b>${esc(x.name)}</b><small class="mut">${esc(x.dose||'')}${x.p?' · '+wu(x.p,'gw')+' '+esc(T('proteinS')):''}</small></span><input type="time" value="${esc(x.time||'')}" data-spt="${i}" aria-label="${esc(T('suppTime'))}"><button class="rbtn sm" data-spdel="${i}" aria-label="${esc(T('remove'))}"><svg class="i"><use href="#i-trash"/></svg></button></div>`).join('')}
   <div class="sgrp">${esc(T('suppAdd'))}</div><div class="sppre">${SUPP_PRE.filter(p=>!have.has(p[0])).map(p=>`<button data-spadd="${p[0]}">+ ${esc(lang==='ar'?p[2]:p[1])}</button>`).join('')}</div>
   <div class="card dsnew"><input id="spName" placeholder="${esc(T('suppOwn'))}"><input id="spDose" placeholder="${esc(T('suppDose'))}"><button class="btn sec" id="spOwn">${esc(T('suppAddBtn'))}</button></div>`}
async function saveSupps(L){goals={...goals,supps:L.slice(0,8)};try{await saveSettings()}catch{toast(T('saveFail'))}drawSupps();renderSuppRow()}
$('#suppScrB').addEventListener('click',e=>{const a=e.target.closest('[data-spadd]');if(a){const p=SUPP_PRE.find(x=>x[0]===a.dataset.spadd);saveSupps([...supps(),{id:p[0],name:lang==='ar'?p[2]:p[1],dose:p[3],kcal:p[4],p:p[5],time:p[0]==='creatine'||p[0]==='whey'?'':'09:00'}]);return}
  const d=e.target.closest('[data-spdel]');if(d){const L=[...supps()];L.splice(+d.dataset.spdel,1);saveSupps(L);return}
  if(e.target.closest('#spOwn')){const n=$('#spName').value.trim();if(!n)return;saveSupps([...supps(),{id:'s'+Date.now().toString(36),name:n.slice(0,30),dose:$('#spDose').value.trim().slice(0,20),kcal:0,p:0,time:''}])}});
$('#suppScrB').addEventListener('change',e=>{const t=e.target.closest('[data-spt]');if(!t)return;const L=supps().map((x,i)=>i===+t.dataset.spt?{...x,time:t.value}:x);saveSupps(L)});

/* 7. heat-aware water */
const heatGet=()=>{try{return JSON.parse(localStorage.getItem('luqma.heat')||'null')}catch{return null}};
async function heatFetch(){const h=goals.heat;if(!h?.on||!h.lat)return;const k=dkey(new Date()),c=heatGet();if(c?.date===k&&c.lat===h.lat)return;
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${h.lat}&longitude=${h.lon}&daily=temperature_2m_max&timezone=auto&forecast_days=1`).then(r=>r.json());const tmax=r?.daily?.temperature_2m_max?.[0];
    if(tmax!=null){localStorage.setItem('luqma.heat',JSON.stringify({date:k,lat:h.lat,tmax}));render()}}catch{}}
function heatBonus(k){if(!goals.heat?.on||k!==dkey(new Date()))return {ml:0};const c=heatGet(),dd=D.days.get(k)||{};let ml=0,why=[];
  if(c?.date===k&&c.tmax>=30){const hot=Math.min(750,Math.ceil((c.tmax-29)/2)*250);ml+=hot;why.push(T('heatHot')(Math.round(c.tmax)))}
  const trained=wos().some(w=>w.start&&dkey(new Date(w.start))===k)||num(dd.activeKcal)>=400;if(trained){ml+=500;why.push(T('heatTrain'))}return {ml,why}}
const waterBase=waterGoal;waterGoal=function(){return waterBase()+heatBonus(dkey(day)).ml};
{const _dw=drawWater;drawWater=function(k){_dw(k);const b=heatBonus(k);$('#wHeat').textContent=b.ml?`${b.why.join(' · ')}: +${fmt(b.ml)} ${T('mlU')}`:''}}
{const _o=$('#wTxt').onclick;$('#wTxt').onclick=()=>{_o();wgV=waterBase()/1000;wgDraw();$('#heatTg').checked=!!goals.heat?.on;$('#heatCity').hidden=!goals.heat?.on;$('#heatCity').value=goals.heat?.city||''}}
$('#heatTg').addEventListener('change',e=>{$('#heatCity').hidden=!e.target.checked});
{const _s=$('#wgSave').onclick;$('#wgSave').onclick=async()=>{const on=$('#heatTg').checked,city=$('#heatCity').value.trim();let h={...(goals.heat||{}),on};
  if(on&&city&&city!==goals.heat?.city){try{const g=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`).then(r=>r.json());const p=g?.results?.[0];if(p)h={on,city,lat:+p.latitude.toFixed(3),lon:+p.longitude.toFixed(3)};else toast(T('heatNoCity'))}catch{toast(T('heatNoCity'))}}
  goals={...goals,heat:h};await _s();heatFetch()}}

/* 8. plateau detector */
function plateau(){const g=profile?.goal||'lose';if(g==='maintain')return null;const today=dkey(new Date()),from=addD(today,-21);
  const ws=[...D.weights.values()].filter(w=>+w.kg>0&&w.date>=from).sort((a,b)=>a.date<b.date?-1:1);if(ws.length<4)return null;
  const span=(new Date(ws.at(-1).date)-new Date(ws[0].date))/864e5;if(span<14)return null;
  const xs=ws.map(w=>(new Date(w.date)-new Date(ws[0].date))/864e5),ys=ws.map(w=>+w.kg),mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;
  const wk=7*xs.reduce((a,x,i)=>a+(x-mx)*(ys[i]-my),0)/(xs.reduce((a,x)=>a+(x-mx)**2,0)||1);
  if(g==='lose'?wk<-.1:wk>.08)return null;let logged=0;for(let i=1;i<=21;i++)if(dayTot(addD(today,-i)).kcal>0)logged++;return {wk,logged,goal:g}}
function renderPlateau(){const el=$('#platCard'),p=plateau();if(goals.dietBreak&&goals.dietBreak.until<dkey(new Date())){const prev=goals.dietBreak.prev;goals={...goals,kcal:prev||goals.kcal,dietBreak:null};saveSettings().catch(()=>{});toast(T('breakOver'))}
  if(goals.dietBreak){el.hidden=false;el.innerHTML=`<div class="h"><b>${esc(T('breakOn'))}</b></div><p class="mut ciw">${esc(T('breakS')(dLong(goals.dietBreak.until),fmt(goals.dietBreak.prev)))}</p><button class="btn sec" data-pl="end">${esc(T('breakEnd'))}</button>`;return}
  if(!p||goals.platHide===dkey(new Date())){el.hidden=true;return}el.hidden=false;const low=p.logged<15;
  el.innerHTML=`<div class="h"><b>${esc(T('platT'))}</b><span class="mut num">${sgn(p.wk,2)} ${esc(T('perWk'))}</span></div>
   <p class="ciw">${esc(low?T('platLow')(p.logged):T('platWhy'))}</p>
   <div class="plo"><button class="btn sec" data-pl="break"><b>${esc(T('platBreak'))}</b><small>${esc(T('platBreakS'))}</small></button><button class="btn sec" data-pl="cut"><b>${esc(T('platCut'))}</b><small>${esc(T('platCutS'))}</small></button><button class="btn sec" data-pl="steps"><b>${esc(T('platSteps'))}</b><small>${esc(T('platStepsS')(fmt((num(goals.steps)||8000)+2000)))}</small></button></div>
   <button class="lnk" data-pl="hide">${esc(T('platHide'))}</button>`}
$('#platCard').addEventListener('click',async e=>{const b=e.target.closest('[data-pl]');if(!b)return;const a=b.dataset.pl,k0=num(goals.kcal)||2000;
  if(a==='break'){const c=checkin(),m=c.ready?c.tdee:Math.round(formulaTDEE()/10)*10||k0+400;goals={...goals,kcal:m,dietBreak:{until:addD(dkey(new Date()),14),prev:k0}};toast(T('breakStarted')(fmt(m)))}
  else if(a==='end'){goals={...goals,kcal:goals.dietBreak?.prev||k0,dietBreak:null}}
  else if(a==='cut'){goals={...goals,kcal:k0-150};toast(T('platCutDone')(fmt(k0-150)))}
  else if(a==='steps'){goals={...goals,steps:(num(goals.steps)||8000)+2000};toast(T('platStepsDone'))}
  else if(a==='hide')goals={...goals,platHide:dkey(new Date())};
  try{await saveSettings()}catch{toast(T('saveFail'))}render();renderPlateau()});

/* 9. log with Siri */
function drawSiri(){const ar=lang==='ar',url=location.origin+'/api/log',has=!!profile?.healthHash;
  const st=ar?['افتح <b>الاختصارات</b> ← <b>+</b> ← سمّه <b>سجّل في لقمة</b> (هذا ما ستقوله لسيري).','أضف <b>Dictate Text</b> (إملاء النص)، اللغة: العربية أو الإنجليزية.','أضف <b>Get Contents of URL</b>: الرابط أدناه، Method: <b>POST</b>، Headers: <b>Authorization</b> = مفتاح المزامنة، Request Body: <b>JSON</b> بالحقل <b>text</b> = النص المملى.','أضف <b>Get Dictionary Value</b> للمفتاح <b>say</b>، ثم <b>Speak Text</b>.','قل: <b>"يا سيري، سجّل في لقمة"</b> ثم قل ماذا أكلت.']
   :['Open <b>Shortcuts</b> → <b>+</b> → name it <b>Log in Luqma</b> (this is what you will say to Siri).','Add <b>Dictate Text</b>. Pick English or Arabic.','Add <b>Get Contents of URL</b>: the URL below, Method <b>POST</b>, Headers: <b>Authorization</b> = your sync key, Request Body <b>JSON</b> with field <b>text</b> = Dictated Text.','Add <b>Get Dictionary Value</b> for key <b>say</b>, then <b>Speak Text</b>.','Say <b>"Hey Siri, Log in Luqma"</b>, then say what you ate.'];
  $('#siriScrB').innerHTML=`<p class="mut frs">${esc(T('siriS'))}</p>${cpRow('URL',url)}<p class="mut frs">${esc(has?T('siriKey'):T('siriNoKey'))}</p>${has?'':`<button class="btn sec" id="siriHealth">${esc(T('siriOpen'))}</button>`}<h3 class="sth">${esc(T('hsStepsT'))}</h3><ol>${st.map(s=>`<li>${s}</li>`).join('')}</ol>`}
$('#siriScrB').addEventListener('click',async e=>{if(e.target.closest('#siriHealth')){$('#siriScr').classList.remove('on');openHealth();return}const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent=T('copied')}catch{}}});

/* 10. Sunday letter */
function letterKey(){const d=new Date(weekStart()+6*864e5);return dkey(d)}  // the Sunday that ends this week
function lastSunday(){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-d.getDay());return dkey(d)}
function weekFacts(endK){const days=[];for(let i=6;i>=0;i--){const k=addD(endK,-i),t=dayTot(k),dd=D.days.get(k)||{};days.push({date:k,kcal:t.kcal,protein:t.p,water_ml:waterMl(dd),steps:dd.steps??null,sleep_min:dd.sleepMin??null})}
  const ws=[...D.weights.values()].filter(w=>w.date>addD(endK,-14)&&w.date<=endK).sort((a,b)=>a.date<b.date?-1:1);
  const wkw=wos().filter(w=>w.start&&dkey(new Date(w.start))>addD(endK,-7)&&dkey(new Date(w.start))<=endK).length;
  return {goal:profile?.goal||'lose',targets:{kcal:num(goals.kcal),protein:num(goals.p),water_ml:waterGoal()},days,weights:ws.map(w=>[w.date,+w.kg]),workouts:wkw,streak:streak()}}
let ltBusy=false;
async function ensureLetter(force){const k=lastSunday();if(D.letters.has(k)||ltBusy||!uid||!navigator.onLine)return;let n=0;for(let i=0;i<7;i++)if(dayTot(addD(k,-i)).kcal>0)n++;if(n<3&&!force)return;
  ltBusy=true;try{const r=await api('letter',{week:weekFacts(k),name:userName(),lang});if(r&&r.body)await put('letters',k,{title:String(r.title||'').slice(0,80),body:String(r.body).slice(0,1500),focus:String(r.focus||'').slice(0,80),at:Date.now(),lang})}catch{}ltBusy=false}
function renderLetterRow(){const el=$('#letterRow');const L=[...D.letters.values()].sort((a,b)=>(b.at||0)-(a.at||0));const x=L[0];if(!x){el.innerHTML='';return}
  const fresh=Date.now()-(x.at||0)<7*864e5,seen=localStorage.getItem('luqma.lseen')===x.id;
  el.innerHTML=`<button class="env${fresh&&!seen?' new':''}" id="envBtn"><svg viewBox="0 0 48 34" aria-hidden="true"><rect x="1" y="1" width="46" height="32" rx="3"/><path d="M2 3l22 16L46 3"/><circle cx="38" cy="25" r="5" class="seal"/></svg><span><b>${esc(T('ltRow'))}</b><small class="mut">${esc(x.focus||x.title||'')}</small></span><svg class="i r flip"><use href="#i-next"/></svg></button>`}
function drawLetter(id){const L=[...D.letters.values()].sort((a,b)=>(b.at||0)-(a.at||0)),x=id?D.letters.get(id):L[0];if(!x){$('#letterScrB').innerHTML=`<div class="emp3 pre">${pose('hi')}<p>${esc(T('ltNone'))}</p></div>`;return}try{localStorage.setItem('luqma.lseen',x.id)}catch{}
  $('#letterScrB').innerHTML=`<article class="letter"><div class="ldate num">${esc(dLong(x.id))}</div><h2>${esc(x.title||T('letterT'))}</h2>${String(x.body).split(/\n+|\\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('')}${x.focus?`<div class="lfocus"><span>${esc(T('ltFocus'))}</span><b>${esc(x.focus)}</b></div>`:''}</article>
   ${L.length>1?`<div class="sgrp">${esc(T('ltOld'))}</div>${L.filter(y=>y!==x).slice(0,8).map(y=>`<button class="row" data-lt="${esc(y.id)}"><span>${esc(y.title||dLong(y.id))}</span><span class="r num">${esc(dLong(y.id))}</span></button>`).join('')}`:''}`;renderLetterRow()}
document.addEventListener('click',e=>{if(e.target.closest('#envBtn')){drawLetter();openScr('letterScr');return}const b=e.target.closest('[data-lt]');if(b){drawLetter(b.dataset.lt);$('#letterScr').scrollTop=0}});
if(/[?&]letter=1/.test(location.search))setTimeout(()=>{if(D.letters.size){drawLetter();openScr('letterScr')}},2500);

/* ---------- side menu (pull the binding), Ramadan look, welcome-scene hints ---------- */
const dw=$('#drawer'),dwBg=$('#drawerBg'),clamp01=v=>Math.max(0,Math.min(1,v)),dwSign=()=>document.documentElement.dir==='rtl'?1:-1;
let HJ=null;try{HJ=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric'})}catch{}
const isRamadan=d=>{try{return HJ?.format(d).replace(/\D/g,'')==='9'}catch{return false}};
function ramadanNear(now=new Date()){for(let i=0;i<=4;i++){const d=new Date(now);d.setDate(d.getDate()+i);if(isRamadan(d))return true}return false}
function placeRamadan(){const near=ramadanNear(),row=dw.querySelector('[data-scr=fastScr]'),sw=dw.querySelector('.dwram'),top=$('#dwTop');if(near){if(sw.parentNode!==top)top.append(sw,row)}else if(sw.parentNode===top){dw.querySelector('[data-scr=dishScr]').before(row,sw)}}
function openDrawer(){placeRamadan();dw.scrollTop=0;$('#dwRam').checked=!!goals.fast?.ramadan;try{$('#fastV').textContent=fastLabel()}catch{}$('#dwSub').textContent=T(goals.fast?.ramadan?'dwRamHi':'dwHi');
  dw.style.transform='';dwBg.style.opacity='';dw.classList.remove('drag');dw.classList.add('on');dwBg.classList.add('on');dw.setAttribute('aria-hidden','false');document.body.classList.add('dwon')}
function closeDrawer(){dw.style.transform='';dwBg.style.opacity='';dw.classList.remove('on','drag');dwBg.classList.remove('on');dw.setAttribute('aria-hidden','true');document.body.classList.remove('dwon')}
(()=>{let x0=null,y0=0,moved=false,w=330,from=0;
  const start=(e,open)=>{x0=e.clientX;y0=e.clientY;moved=false;w=dw.getBoundingClientRect().width||330;from=open?1:0};
  const move=e=>{if(x0==null)return;const dx=(e.clientX-x0)*-dwSign(),dy=e.clientY-y0;if(!moved&&Math.abs(dx)<8&&Math.abs(dy)<8)return;
    if(!moved&&Math.abs(dy)>Math.abs(dx)){x0=null;return}moved=true;const p=clamp01(from+dx/w);
    dw.classList.add('drag');dw.style.transition='none';dw.style.transform=`translateX(${dwSign()*(1-p)*104}%)`;dwBg.style.transition='none';dwBg.classList.add('on');dwBg.style.opacity=p};
  const end=e=>{if(x0==null)return;const dx=(e.clientX-x0)*-dwSign(),p=clamp01(from+dx/w);x0=null;dw.style.transition='';dwBg.style.transition='';
    if(!moved){if(!from)openDrawer();return}requestAnimationFrame(()=>(p>(from?.7:.3))?openDrawer():closeDrawer())};
  const tab=$('#bindTab');tab.addEventListener('pointerdown',e=>{start(e,false);try{tab.setPointerCapture(e.pointerId)}catch{}});
  tab.addEventListener('pointermove',move);tab.addEventListener('pointerup',end);tab.addEventListener('pointercancel',end);
  dw.addEventListener('pointerdown',e=>{if(e.target.closest('button,label,input'))return;start(e,true)});dw.addEventListener('pointermove',move);dw.addEventListener('pointerup',end);dw.addEventListener('pointercancel',end);
})();
dwBg.onclick=closeDrawer;$('#dwX').onclick=closeDrawer;$$('[data-menu]').forEach(b=>b.onclick=()=>{openDrawer();snd('tap')});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(dw.classList.contains('on'))closeDrawer();else if(openSheet)dropSheet()});
dw.addEventListener('click',e=>{const b=e.target.closest('.dwr');if(!b)return;closeDrawer();const a=b.dataset.dw;
  if(a==='mine'){openScr('savedScr');renderSaved()}else if(a==='homeD'){drawHome();openScr('homeScr')}else if(a==='coach')openScr('coachScr');
  else if(a==='menu')$('#fMenu').click();else if(a==='fridge')$('#fFridge').click();else if(a==='rcpt')$('#fReceipt').click();
  else if(a==='guide')setTimeout(()=>openGuide(),220);
  else if(a==='welcome')setTimeout(()=>playWelcome(),250)});
$('#dwRam').addEventListener('change',async e=>{const on=e.target.checked;try{await saveFast({ramadan:on})}catch{}appDeco(true);render();
  if(on){closeDrawer();setTimeout(()=>playWelcome('ramadan'),300)}else $('#dwSub').textContent=T('dwHi')});
// the Ramadan look, and hints the welcome animation reads before the app has loaded (Ramadan on, usual gym hour)
let decoAt=0;
function appDeco(force){const ram=!!goals.fast?.ramadan,r=document.documentElement;document.body.classList.toggle('ram',ram);
  if(ram)r.style.setProperty('--garland','url(/w/garland-1.svg)'),r.style.setProperty('--cres','url(/w/crescent-1.svg)');
  if(!force&&Date.now()-decoAt<6e4)return;decoAt=Date.now();
  try{const hist={};for(const w of D.workouts.values()){if((w.start||0)<Date.now()-60*864e5)continue;const h=new Date(w.start).getHours();hist[h]=(hist[h]||0)+1}
    let bh=null,bn=0;for(const h in hist)if(hist[h]>bn){bn=hist[h];bh=+h}
    const hint={ramadan:ram};if(ram){const pt=prayerToday();if(pt){hint.fajr=pt.fajr/60;hint.maghrib=pt.maghrib/60}}if(bh!=null&&bn>=3){hint.gymFrom=bh-.5;hint.gymTo=bh+1.5}
    localStorage.setItem('luqma.spHint',JSON.stringify(hint))}catch{}}
// Appearance: which welcome animation
function drawWlc(){let v='auto';try{v=localStorage.getItem('luqma.spMode')||'auto'}catch{}$$('#wlcSeg button').forEach(b=>b.classList.toggle('on',b.dataset.wl===v))}
$('#wlcSeg').addEventListener('click',e=>{const b=e.target.closest('[data-wl]');if(!b)return;try{localStorage.setItem('luqma.spMode',b.dataset.wl)}catch{}drawWlc()});
// the welcome opens onto Home, so whatever is on top of it closes first, at once and without its own animation
function playWelcome(v){if(openSheet)closeSheet();$$('.scr.on').forEach(x=>{x.style.transition='none';x.classList.remove('on');void x.offsetWidth;setTimeout(()=>x.style.transition='',80)});lockScroll();
  go('home');$$('.vclone').forEach(e=>e.remove());$('#v-home').classList.remove('vin','back');scrollTo(0,0);window.__playWelcome?.(v,()=>heroHold(false));if(window.Film?.on)heroHold(true)}
$('#wlcPlay').onclick=()=>{let v='auto';try{v=localStorage.getItem('luqma.spMode')||'auto'}catch{}playWelcome(v==='auto'?undefined:v)};

/* hooks */
{const _os=openScr;openScr=function(id){if(id==='dishScr')drawDishes();if(id==='suppScr')drawSupps();if(id==='siriScr')drawSiri();return _os(id)}}
{const _r=render;render=function(...a){const r=_r(...a);try{renderSuppRow();renderLetterRow();if(view==='prog'){renderBC();renderSpend();renderPlateau()}}catch(e){console.warn(e)}return r}}
{const _g=go;go=function(v,...a){const r=_g(v,...a);if(v==='prog')try{renderBC();renderSpend();renderPlateau()}catch{}return r}}
let r10Boot=false;{const _r=render;render=function(...a){const r=_r(...a);if(uid&&!r10Boot){r10Boot=true;setTimeout(()=>{heatFetch();const go=n=>{if(mode==='db'){if(!D.letters.has(lastSunday()))ensureLetter()}else if(n<20)setTimeout(()=>go(n+1),3000)};go(0)},3000)}return r}}

/* ---------- boot ---------- */
applyLang();
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
const storedSession=()=>{try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){const v=JSON.parse(localStorage.getItem(k)),s=v?.currentSession||v;if(s?.user?.id)return s}}}catch{}return null};
// no request may hang for ever: on a dead connection it ends after 20 seconds and is tried again later
const tFetch=(u,o={})=>{if(o.signal||!self.AbortController)return fetch(u,o);const c=new AbortController(),t=setTimeout(()=>c.abort(),2e4);return fetch(u,{...o,signal:c.signal}).finally(()=>clearTimeout(t))};
const loaded=new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
(async()=>{
  // whoever used the app last sees their own page at once; signing in and syncing go on behind it
  const s0=storedSession();if(s0)start(s0);
  let cfg=null;try{cfg=JSON.parse(localStorage.getItem('luqma.cfg')||'null')}catch{}
  const fresh=tFetch('/api/config').then(r=>r.json()).then(c=>{if(c?.url)localStorage.setItem('luqma.cfg',JSON.stringify(c));return c}).catch(()=>null);
  if(!cfg?.url)cfg=await fresh;
  if(!self.supabase)await loaded;
  if(!cfg?.url||!cfg?.anon||!self.supabase){if(!s0){showLogin();$('#lMsg').textContent=T(navigator.onLine?'noConfig':'netOff')}return}
  sb=supabase.createClient(cfg.url,cfg.anon,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true},global:{fetch:tFetch}});
  sb.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_OUT'){uid=readyFor=null;OUT.clear();SEEN.clear();COLS.forEach(c=>D[c]=new Map());dayIx=nameIx=setWas=null;mode=null;lastPull=0;profile=null;render();showLogin()}else if(s?.user)start(s)});
  let session=null;try{session=(await sb.auth.getSession()).data.session}catch{}
  sbReady();
  // no session without a connection is no reason to ask for the password: the stored one is still there
  if(session)start(session);else if(!storedSession())showLogin();
  if(!navigator.onLine)setTimeout(()=>netBanner('off'),900);else setTimeout(runPending,2500);
})();
}
