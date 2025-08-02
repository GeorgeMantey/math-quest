import { HandsOnActivity } from '@/components/UAEHandsOnActivity'

export const uaeHandsOnActivities: HandsOnActivity[] = [
  {
    id: 'vat_calculator_activity',
    titleEn: 'UAE VAT Calculator Challenge',
    titleAr: 'تحدي حاسبة ضريبة القيمة المضافة الإماراتية',
    descriptionEn: 'Learn to calculate VAT on real UAE purchases and understand how it affects your shopping budget.',
    descriptionAr: 'تعلم حساب ضريبة القيمة المضافة على المشتريات الحقيقية في الإمارات وفهم كيف تؤثر على ميزانية تسوقك.',
    category: 'finance',
    difficulty: 'beginner',
    estimatedTime: 15,
    materials: [
      { icon: 'Calculator', nameEn: 'Calculator', nameAr: 'آلة حاسبة' },
      { icon: 'ShoppingCart', nameEn: 'Shopping receipts', nameAr: 'إيصالات التسوق' },
      { icon: 'BookOpen', nameEn: 'Notebook', nameAr: 'دفتر ملاحظات' }
    ],
    learningObjectives: [
      { en: 'Calculate 5% VAT on various purchase amounts', ar: 'حساب ضريبة القيمة المضافة 5% على مبالغ المشتريات المختلفة' },
      { en: 'Understand the difference between pre-VAT and post-VAT prices', ar: 'فهم الفرق بين الأسعار قبل وبعد ضريبة القيمة المضافة' },
      { en: 'Apply VAT calculations to real shopping scenarios', ar: 'تطبيق حسابات ضريبة القيمة المضافة على سيناريوهات التسوق الحقيقية' }
    ],
    steps: [
      {
        id: 'vat_step_1',
        titleEn: 'Convert VAT Percentage to Decimal',
        titleAr: 'تحويل نسبة الضريبة المئوية إلى عدد عشري',
        descriptionEn: 'UAE VAT is 5%. Convert this percentage to a decimal for calculations.',
        descriptionAr: 'ضريبة القيمة المضافة في الإمارات هي 5%. حول هذه النسبة المئوية إلى عدد عشري للحسابات.',
        type: 'calculation',
        inputType: 'number',
        formula: 'VAT % ÷ 100 = Decimal',
        correctAnswer: '0.05',
        unit: '',
        hintEn: 'Divide 5 by 100 to get the decimal form',
        hintAr: 'اقسم 5 على 100 للحصول على الشكل العشري',
        uaeContextEn: 'All businesses in UAE must add 5% VAT to most goods and services. Understanding this conversion is essential for accurate calculations.',
        uaeContextAr: 'جميع الشركات في الإمارات يجب أن تضيف 5% ضريبة القيمة المضافة على معظم السلع والخدمات. فهم هذا التحويل ضروري للحسابات الدقيقة.'
      },
      {
        id: 'vat_step_2',
        titleEn: 'Calculate VAT on a Phone Purchase',
        titleAr: 'حساب ضريبة القيمة المضافة على شراء هاتف',
        descriptionEn: 'A smartphone costs AED 2,500. Calculate the VAT amount.',
        descriptionAr: 'الهاتف الذكي يكلف 2,500 درهم إماراتي. احسب مبلغ ضريبة القيمة المضافة.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Price × VAT Rate = VAT Amount',
        correctAnswer: '125',
        unit: 'AED',
        hintEn: 'Multiply 2,500 by 0.05',
        hintAr: 'اضرب 2,500 في 0.05',
        uaeContextEn: 'Smartphones are popular purchases in UAE. Knowing how to calculate VAT helps you budget for your next phone upgrade.',
        uaeContextAr: 'الهواتف الذكية هي مشتريات شائعة في الإمارات. معرفة كيفية حساب ضريبة القيمة المضافة يساعدك في التخطيط لميزانية ترقية هاتفك القادم.'
      },
      {
        id: 'vat_step_3',
        titleEn: 'Calculate Total Cost with VAT',
        titleAr: 'حساب التكلفة الإجمالية مع ضريبة القيمة المضافة',
        descriptionEn: 'Calculate the total amount you would pay for the smartphone including VAT.',
        descriptionAr: 'احسب المبلغ الإجمالي الذي ستدفعه للهاتف الذكي شاملاً ضريبة القيمة المضافة.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Original Price + VAT Amount = Total Cost',
        correctAnswer: '2625',
        unit: 'AED',
        hintEn: 'Add the original price (2,500) to the VAT amount (125)',
        hintAr: 'أضف السعر الأصلي (2,500) إلى مبلغ الضريبة (125)',
        uaeContextEn: 'When shopping in UAE malls like Dubai Mall or Mall of the Emirates, the price you see includes VAT. Understanding the breakdown helps you make informed decisions.',
        uaeContextAr: 'عند التسوق في المراكز التجارية في الإمارات مثل مركز دبي التجاري أو مركز الإمارات، السعر الذي تراه يشمل ضريبة القيمة المضافة. فهم التفاصيل يساعدك في اتخاذ قرارات مستنيرة.'
      }
    ]
  },
  {
    id: 'dubai_taxi_math',
    titleEn: 'Dubai Taxi Fare Calculator',
    titleAr: 'حاسبة أجرة سيارة الأجرة في دبي',
    descriptionEn: 'Master the math behind Dubai taxi fares and learn to calculate trip costs for different destinations.',
    descriptionAr: 'أتقن الرياضيات خلف أجرة سيارات الأجرة في دبي وتعلم حساب تكاليف الرحلات لمختلف الوجهات.',
    category: 'travel',
    difficulty: 'intermediate',
    estimatedTime: 20,
    materials: [
      { icon: 'Calculator', nameEn: 'Calculator', nameAr: 'آلة حاسبة' },
      { icon: 'MapPin', nameEn: 'Dubai map', nameAr: 'خريطة دبي' },
      { icon: 'BookOpen', nameEn: 'Distance chart', nameAr: 'جدول المسافات' }
    ],
    learningObjectives: [
      { en: 'Calculate taxi fares using base rate and distance charges', ar: 'حساب أجرة سيارات الأجرة باستخدام السعر الأساسي ورسوم المسافة' },
      { en: 'Solve linear equations for real transportation problems', ar: 'حل المعادلات الخطية لمشاكل النقل الحقيقية' },
      { en: 'Compare costs between different transportation options', ar: 'مقارنة التكاليف بين خيارات النقل المختلفة' }
    ],
    steps: [
      {
        id: 'taxi_step_1',
        titleEn: 'Base Fare Understanding',
        titleAr: 'فهم الأجر الأساسي',
        descriptionEn: 'Dubai taxis charge AED 5 base fare. This is the starting cost for any trip.',
        descriptionAr: 'سيارات الأجرة في دبي تتقاضى 5 دراهم أجر أساسي. هذا هو التكلفة البدائية لأي رحلة.',
        type: 'calculation',
        inputType: 'number',
        correctAnswer: '5',
        unit: 'AED',
        hintEn: 'This is the minimum cost you pay when you enter a Dubai taxi',
        hintAr: 'هذه هي الحد الأدنى للتكلفة التي تدفعها عند دخول سيارة أجرة في دبي',
        uaeContextEn: 'Dubai Transport Authority regulates taxi fares to ensure fair pricing across the emirate. The base fare covers the first few kilometers and initial service.',
        uaeContextAr: 'هيئة الطرق والمواصلات في دبي تنظم أجرة سيارات الأجرة لضمان تسعير عادل في جميع أنحاء الإمارة. الأجر الأساسي يغطي الكيلومترات الأولى والخدمة الأولية.'
      },
      {
        id: 'taxi_step_2',
        titleEn: 'Calculate Distance Cost',
        titleAr: 'حساب تكلفة المسافة',
        descriptionEn: 'After the base fare, Dubai taxis charge AED 2 per kilometer. Calculate the cost for a 12 km trip.',
        descriptionAr: 'بعد الأجر الأساسي، تتقاضى سيارات الأجرة في دبي 2 درهم لكل كيلومتر. احسب تكلفة رحلة 12 كم.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Distance × Rate per km = Distance Cost',
        correctAnswer: '24',
        unit: 'AED',
        hintEn: 'Multiply 12 kilometers by AED 2 per kilometer',
        hintAr: 'اضرب 12 كيلومترًا في 2 درهم لكل كيلومتر',
        uaeContextEn: 'Popular routes like Dubai Airport to Burj Khalifa are approximately 15 km. Understanding distance costs helps you budget for daily commutes.',
        uaeContextAr: 'الطرق الشائعة مثل مطار دبي إلى برج خليفة حوالي 15 كم. فهم تكاليف المسافة يساعدك في تخطيط ميزانية التنقلات اليومية.'
      },
      {
        id: 'taxi_step_3',
        titleEn: 'Total Fare Calculation',
        titleAr: 'حساب الأجر الإجمالي',
        descriptionEn: 'Calculate the total fare for a 12 km trip including base fare and distance charges.',
        descriptionAr: 'احسب الأجر الإجمالي لرحلة 12 كم شاملاً الأجر الأساسي ورسوم المسافة.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Base Fare + Distance Cost = Total Fare',
        correctAnswer: '29',
        unit: 'AED',
        hintEn: 'Add the base fare (AED 5) to the distance cost (AED 24)',
        hintAr: 'أضف الأجر الأساسي (5 دراهم) إلى تكلفة المسافة (24 درهم)',
        uaeContextEn: 'This calculation helps you decide between taxi, metro, or ride-sharing apps like Careem for your Dubai travels.',
        uaeContextAr: 'هذا الحساب يساعدك في الاختيار بين سيارة الأجرة والمترو أو تطبيقات مشاركة الرحلة مثل كريم لسفرك في دبي.'
      }
    ]
  },
  {
    id: 'burj_khalifa_geometry',
    titleEn: 'Burj Khalifa Geometry Challenge',
    titleAr: 'تحدي هندسة برج خليفة',
    descriptionEn: 'Explore the geometry of the world\'s tallest building and solve real-world measurement problems.',
    descriptionAr: 'استكشف هندسة أطول مبنى في العالم وحل مشاكل القياس الواقعية.',
    category: 'measurement',
    difficulty: 'advanced',
    estimatedTime: 25,
    materials: [
      { icon: 'Ruler', nameEn: 'Ruler or measuring tape', nameAr: 'مسطرة أو شريط قياس' },
      { icon: 'Calculator', nameEn: 'Calculator', nameAr: 'آلة حاسبة' },
      { icon: 'Building', nameEn: 'Building diagrams', nameAr: 'رسوم المباني' }
    ],
    learningObjectives: [
      { en: 'Apply geometric concepts to real-world architecture', ar: 'تطبيق المفاهيم الهندسية على الهندسة المعمارية الواقعية' },
      { en: 'Calculate areas and perimeters of complex shapes', ar: 'حساب المساحات والمحيطات للأشكال المعقدة' },
      { en: 'Understand scale and proportion in building design', ar: 'فهم المقياس والتناسب في تصميم المباني' }
    ],
    steps: [
      {
        id: 'burj_step_1',
        titleEn: 'Height Conversion Challenge',
        titleAr: 'تحويل ارتفاع التحدي',
        descriptionEn: 'Burj Khalifa is 828 meters tall. Convert this height to kilometers.',
        descriptionAr: 'برج خليفة يرتفع 828 مترًا. حول هذا الارتفاع إلى كيلومترات.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Meters ÷ 1000 = Kilometers',
        correctAnswer: '0.828',
        unit: 'km',
        hintEn: 'Divide 828 by 1000 to convert meters to kilometers',
        hintAr: 'اقسم 828 على 1000 لتحويل الأمتار إلى كيلومترات',
        uaeContextEn: 'Burj Khalifa stands as a symbol of UAE\'s architectural ambition. At 828 meters, it\'s more than twice the height of the Empire State Building.',
        uaeContextAr: 'برج خليفة يقف كرمز للطموح المعماري للإمارات. بارتفاع 828 متر، هو أكثر من ضعف ارتفاع مبنى إمباير ستيت.'
      },
      {
        id: 'burj_step_2',
        titleEn: 'Estimate Base Area',
        titleAr: 'تقدير مساحة القاعدة',
        descriptionEn: 'The base of Burj Khalifa is approximately a square with sides of 80 meters. Estimate the base area.',
        descriptionAr: 'قاعدة برج خليفة هي مربع تقريبًا بأضلاع طولها 80 مترًا. قدّر مساحة القاعدة.',
        type: 'calculation',
        inputType: 'number',
        formula: 'Side × Side = Area of Square',
        correctAnswer: '6400',
        unit: 'm²',
        hintEn: 'Multiply 80 meters by 80 meters',
        hintAr: 'اضرب 80 مترًا في 80 مترًا',
        uaeContextEn: 'The Y-shaped floor plan of Burj Khalifa provides structural stability and reduces wind forces. Each wing has its own concrete core.',
        uaeContextAr: 'الخطة الأرضية على شكل Y لبرج خليفة توفر الاستقرار الهيكلي وتقلل من قوى الرياح. كل جناح له نواة خرسانية خاصة به.'
      },
      {
        id: 'burj_step_3',
        titleEn: 'Scale Model Calculation',
        titleAr: 'حساب النموذج المصغر',
        descriptionEn: 'If a scale model of Burj Khalifa is 50 cm tall, what is the scale ratio? (1 cm = how many meters?)',
        descriptionAr: 'إذا كان النموذج المصغر لبرج خليفة طوله 50 سم، ما هو نسبة المقياس؟ (1 سم = كم متر؟)',
        type: 'calculation',
        inputType: 'number',
        formula: 'Real Height ÷ Model Height = Scale Ratio',
        correctAnswer: '16.56',
        unit: 'meters',
        hintEn: 'Divide 828 meters by 50 cm (but convert to same units first)',
        hintAr: 'اقسم 828 مترًا على 50 سم (ولكن حول إلى نفس الوحدات أولاً)',
        uaeContextEn: 'Scale models are used in architecture and engineering to visualize buildings before construction. The Dubai Mall features a detailed scale model of Downtown Dubai.',
        uaeContextAr: 'تستخدم النماذج المصغرة في الهندسة المعمارية والهندسة لتصور المباني قبل البناء. مركز دبي التجاري يتميز بنموذج مصغر مفصل لوسط مدينة دبي.'
      }
    ]
  },
  {
    id: 'algebraic_expressions_lab',
    titleEn: 'Algebraic Expressions Laboratory',
    titleAr: 'مختبر التعبيرات الجبرية',
    descriptionEn: 'Master algebraic expressions using real UAE scenarios and interactive variable manipulation.',
    descriptionAr: 'أتقن التعبيرات الجبرية باستخدام سيناريوهات إماراتية حقيقية وتلاعب متغيرات تفاعلي.',
    category: 'algebra',
    difficulty: 'intermediate',
    estimatedTime: 25,
    materials: [
      { icon: 'Calculator', nameEn: 'Advanced calculator', nameAr: 'آلة حاسبة متقدمة' },
      { icon: 'Variable', nameEn: 'Variable tools', nameAr: 'أدوات المتغيرات' },
      { icon: 'FunctionSquare', nameEn: 'Expression parser', nameAr: 'محلل التعبيرات' }
    ],
    learningObjectives: [
      { en: 'Write and evaluate algebraic expressions with multiple variables', ar: 'اكتب وقيم التعبيرات الجبرية مع متغيرات متعددة' },
      { en: 'Apply algebra to solve real-world UAE problems', ar: 'طبق الجبر لحل مشاكل عالمية واقعية في الإمارات' },
      { en: 'Understand the relationship between variables and expressions', ar: 'افهم العلاقة بين المتغيرات والتعبيرات' }
    ],
    steps: [
      {
        id: 'algebra_step_1',
        titleEn: 'Dubai Taxi Expression',
        titleAr: 'تعبير سيارة الأجرة في دبي',
        descriptionEn: 'Write an expression for taxi fare: base fare (AED 5) plus distance rate (AED 2/km) times kilometers traveled.',
        descriptionAr: 'اكتب تعبيرًا لأجرة سيارة الأجرة: الأجر الأساسي (5 دراهم) بالإضافة إلى معدل المسافة (2 درهم/كم) مضروبًا في الكيلومترات المقطوعة.',
        type: 'calculation',
        inputType: 'text',
        correctAnswer: '5 + 2 * x',
        unit: '',
        hintEn: 'Use x for kilometers and write the expression in the form: base + rate * distance',
        hintAr: 'استخدم x للكيلومترات واكتب التعبير بالشكل: أساسي + معدل * مسافة',
        uaeContextEn: 'Dubai taxi fares follow a linear equation model. Understanding this helps you estimate costs for any trip within the emirate.',
        uaeContextAr: 'تتبع أجور سيارات الأجرة في دبي نموذج المعادلة الخطية. فهم هذا يساعدك في تقدير التكاليف لأي رحلة داخل الإمارة.'
      },
      {
        id: 'algebra_step_2',
        titleEn: 'UAE VAT Expression',
        titleAr: 'تعبير ضريبة القيمة المضافة الإماراتية',
        descriptionEn: 'Write an expression to calculate total cost including 5% VAT on any purchase amount.',
        descriptionAr: 'اكتب تعبيرًا لحساب التكلفة الإجمالية شاملة ضريبة القيمة المضافة 5% على أي مبلغ شراء.',
        type: 'calculation',
        inputType: 'text',
        correctAnswer: 'price * 1.05',
        unit: '',
        hintEn: 'Multiply the price by 1.05 to add 5% VAT',
        hintAr: 'اضرب السعر في 1.05 لإضافة ضريبة القيمة المضافة 5%',
        uaeContextEn: 'VAT calculation is essential for budgeting in the UAE. The expression price × 1.05 is used daily by businesses and consumers.',
        uaeContextAr: 'حساب ضريبة القيمة المضافة ضروري للتخطيط الميزاني في الإمارات. يستخدم التعبير السعر × 1.05 يوميًا من قبل الشركات والمستهلكين.'
      },
      {
        id: 'algebra_step_3',
        titleEn: 'Mobile Phone Plan Expression',
        titleAr: 'تعبير باقة الهاتف المحمول',
        descriptionEn: 'Write an expression for monthly phone cost: AED 50 base fee plus AED 0.10 per GB of data used.',
        descriptionAr: 'اكتب تعبيرًا لتكلفة الهاتف الشهرية: 50 درهم رسوم أساسية بالإضافة إلى 0.10 درهم لكل GB من البيانات المستخدمة.',
        type: 'calculation',
        inputType: 'text',
        correctAnswer: '50 + 0.1 * gb',
        unit: '',
        hintEn: 'Use gb for gigabytes and write: base_fee + rate_per_gb * gb',
        hintAr: 'استخدم gb للجيجابايت واكتب: الرسوم_الأساسية + المعدل_لكل_gb * gb',
        uaeContextEn: 'Mobile plans in the UAE use tiered pricing. Understanding the algebraic expression helps you choose the best plan for your usage.',
        uaeContextAr: 'تستخدم باقات الهاتف في الإمارات التسعير المتدرج. يساعدك فهم التعبير الجبري على اختيار أفضل باقة لاستخدامك.'
      }
    ]
  },
  {
    id: 'variable_manipulation_studio',
    titleEn: 'Variable Manipulation Studio',
    titleAr: 'استوديو تلاعب المتغيرات',
    descriptionEn: 'Explore how changing variables affects mathematical expressions in real-time UAE business scenarios.',
    descriptionAr: 'استكشف كيف يؤثر تغيير المتغيرات على التعبيرات الرياضية في الوقت الفعلي لسيناريوهات الأعمال الإماراتية.',
    category: 'algebra',
    difficulty: 'advanced',
    estimatedTime: 30,
    materials: [
      { icon: 'Variable', nameEn: 'Variable controls', nameAr: 'عناصر تحكم المتغيرات' },
      { icon: 'TrendingUp', nameEn: 'Real-time graphs', nameAr: 'رسوم بيانية في الوقت الفعلي' },
      { icon: 'Target', nameEn: 'Scenario analysis', nameAr: 'تحليل السيناريوهات' }
    ],
    learningObjectives: [
      { en: 'Manipulate multiple variables and observe their effects', ar: 'تلاعب بمتغيرات متعددة و观察 آثارها' },
      { en: 'Analyze real-time changes in mathematical expressions', ar: 'حلل التغيرات في الوقت الفعلي في التعبيرات الرياضية' },
      { en: 'Apply variable manipulation to UAE business problems', ar: 'طبق تلاعب المتغيرات على مشاكل الأعمال في الإمارات' }
    ],
    steps: [
      {
        id: 'variable_step_1',
        titleEn: 'Restaurant Profit Analysis',
        titleAr: 'تحليل ربح المطعم',
        descriptionEn: 'Given profit = revenue - (fixed_costs + variable_costs × customers), find profit when revenue = AED 10,000, fixed_costs = AED 3,000, variable_costs = AED 25, customers = 200.',
        descriptionAr: 'بمعرفة الربح = الإيرادات - (التكاليف_الثابتة + التكاليف_المتغيرة × العملاء)، ابحث عن الربح عندما تكون الإيرادات = 10,000 درهم، التكاليف_الثابتة = 3,000 درهم، التكاليف_المتغيرة = 25 درهم، العملاء = 200.',
        type: 'calculation',
        inputType: 'number',
        formula: 'revenue - (fixed_costs + variable_costs × customers)',
        correctAnswer: '2000',
        unit: 'AED',
        hintEn: 'Calculate variable costs first: 25 × 200 = 5,000, then subtract from revenue: 10,000 - (3,000 + 5,000) = 2,000',
        hintAr: 'احسب التكاليف المتغيرة أولاً: 25 × 200 = 5,000، ثم اطرح من الإيرادات: 10,000 - (3,000 + 5,000) = 2,000',
        uaeContextEn: 'Restaurant profit analysis in Dubai competitive market requires understanding both fixed and variable costs. This helps in menu pricing and business planning.',
        uaeContextAr: 'يتطلب تحليل ربح المطعم في السوق التنافسي في دبي فهم كل من التكاليف الثابتة والمتغيرة. هذا يساعد في تسعير القائمة والتخطيط التجاري.'
      },
      {
        id: 'variable_step_2',
        titleEn: 'Break-even Analysis',
        titleAr: 'تحليل نقطة التعادل',
        descriptionEn: 'Find the number of customers needed to break even when fixed_costs = AED 5,000, price_per_customer = AED 40, variable_cost_per_customer = AED 15.',
        descriptionAr: 'ابحث عن عدد العملاء اللازم لتحقيق نقطة التعادل عندما تكون التكاليف_الثابتة = 5,000 درهم، السعر_لكل_عميل = 40 درهم، التكلفة_المتغيرة_لكل_عميل = 15 درهم.',
        type: 'calculation',
        inputType: 'number',
        formula: 'fixed_costs ÷ (price_per_customer - variable_cost_per_customer)',
        correctAnswer: '200',
        unit: 'customers',
        hintEn: 'Divide fixed costs by profit per customer: 5,000 ÷ (40 - 15) = 200 customers',
        hintAr: 'اقسم التكاليف الثابتة على الربح لكل عميل: 5,000 ÷ (40 - 15) = 200 عميل',
        uaeContextEn: 'Break-even analysis is crucial for UAE startups. It helps determine how many customers or sales are needed to cover all costs.',
        uaeContextAr: 'تحليل نقطة التعادل حاسم للشركات الناشئة في الإمارات. يساعد في تحديد عدد العملاء أو المبيعات اللازمة لتغطية جميع التكاليف.'
      },
      {
        id: 'variable_step_3',
        titleEn: 'Impact Analysis',
        titleAr: 'تحليل التأثير',
        descriptionEn: 'If variable costs increase by 20% (from AED 25 to AED 30), how does this affect the break-even point?',
        descriptionAr: 'إذا زادت التكاليف المتغيرة بنسبة 20% (من 25 درهم إلى 30 درهم)، كيف يؤثر هذا على نقطة التعادل؟',
        type: 'calculation',
        inputType: 'number',
        formula: 'fixed_costs ÷ (price_per_customer - new_variable_cost)',
        correctAnswer: '250',
        unit: 'customers',
        hintEn: 'New break-even = 5,000 ÷ (40 - 30) = 250 customers (50 more than before)',
        hintAr: 'نقطة التعادل الجديدة = 5,000 ÷ (40 - 30) = 250 عميل (50 أكثر من قبل)',
        uaeContextEn: 'Understanding cost sensitivity helps UAE businesses prepare for market changes and make informed pricing decisions.',
        uaeContextAr: 'يساعد فهم حساسية التكاليف الشركات في الإمارات على الاستعداد للتغيرات في السوق واتخاذ قرارات تسعير مستنيرة.'
      }
    ]
  }
]