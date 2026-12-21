
'use strict';

/* =========================================================
   Study Hub - JavaScript المشترك بين صفحات الموقع الأربع
   ========================================================= */

const STORAGE_KEY = 'study_hub_psa_v6';
// الرمز  .
const ADMIN_PASSCODE = '1234';

const semesterNames = {
  1: 'الفصل الأول', 2: 'الفصل الثاني', 3: 'الفصل الثالث', 4: 'الفصل الرابع',
  5: 'الفصل الخامس', 6: 'الفصل السادس', 7: 'الفصل السابع', 8: 'الفصل الثامن'
};

const defaultCourses = {
  1: [
    { code: 'IT101', name: 'أساسيات تقنية المعلومات', hours: 3, instructor: 'د. أحمد سالم', book: 'Introduction to Information Technology', source: 'مرجع أساسيات تقنية المعلومات ونظم الحاسب', pdf: 'pdfs/' + encodeURIComponent('اساسيات تقنية المعلومات.pdf') },
    { code: 'C102', name: 'أساسيات البرمجة بلغة C', hours: 4, instructor: 'د. محمد علي', book: 'The C Programming Language', source: 'مرجع البرمجة بلغة C مع أمثلة وتمارين', pdf: 'pdfs/' + encodeURIComponent('خطوة_بخطوة_لتعلم_لغة_سي_وسي_بلاس.pdf') },
    { code: 'EE103', name: 'أسس الهندسة الكهربائية', hours: 3, instructor: 'د. خالد محمود', book: 'Fundamentals of Electric Circuits', source: 'مرجع أسس الهندسة الكهربائية والدوائر', pdf: 'pdfs/' + encodeURIComponent('اساسيات_الهندسة_الكهربائية_بشكل.pdf') },
    { code: 'ENG104', name: 'اللغة الإنجليزية 1', hours: 2, instructor: 'د. سارة إبراهيم', book: 'English for Computer and IT Students - Level 1', source: 'دليل اللغة الإنجليزية والمصطلحات الأكاديمية', pdf: 'pdfs/' + encodeURIComponent('English File Beginner 3rd Student s Book.pdf') },
    { code: 'MATH105', name: 'رياضة 1', hours: 3, instructor: 'د. مصطفى عمر', book: 'Calculus and Analytic Geometry - Part 1', source: 'مرجع رياضة 1 والتفاضل والتكامل', pdf: 'pdfs/' + encodeURIComponent('المفيد في رياضة 1.pdf') }
  ],
  2: [
    { code: 'COA201', name: 'تنظيم وبنية الحاسوب', hours: 3, instructor: 'د. يوسف عبدالسلام', book: 'Computer Organization and Architecture', source: 'مرجع تنظيم وبنية الحاسوب والذاكرة', pdf: 'pdfs/' + encodeURIComponent('معمارية الحاسوب  معاذ الخضر.pdf') },
    { code: 'DL202', name: 'النظم الرقمية', hours: 3, instructor: 'د. عبد الرحمن خليفة', book: 'Digital Design and Computer Architecture', source: 'مرجع النظم الرقمية والمنطق الرقمي', pdf: 'pdfs/' + encodeURIComponent('2767.pdf') },
    { code: 'VC203', name: 'البرمجة بلغة Visual C', hours: 4, instructor: 'د. أيمن فتحي', book: 'Programming with Visual C++', source: 'مرجع البرمجة بلغة Visual C وتطبيقاتها', pdf: 'pdfs/' + encodeURIComponent('اساسيات البرمجة-فيجول بيسك.pdf') },
    { code: 'MATH204', name: 'رياضة 2', hours: 3, instructor: 'د. محمود السنوسي', book: 'Calculus and Linear Algebra - Part 2', source: 'مرجع رياضة 2 والمسائل الرياضية', pdf: 'pdfs/' + encodeURIComponent('رياضة_2_مذكرة_1_الدوال_الأسية_واللوغاريثمية.pdf') },
    { code: 'ENG205', name: 'اللغة الإنجليزية 2', hours: 2, instructor: 'د. ريم خالد', book: 'English for Computer and IT Students - Level 2', source: 'دليل اللغة الإنجليزية 2 والقراءة التقنية', pdf: 'pdfs/' + encodeURIComponent('Giao-trinh-English-for-Information-Technology-2.pdf') }
  ],
  3: [
    { code: 'VP301', name: 'البرمجة المرئية 1', hours: 4, instructor: 'د. طارق منصور', book: 'Visual Programming Fundamentals', source: 'مرجع البرمجة المرئية 1 وتصميم الواجهات', pdf: 'pdfs/' + encodeURIComponent('البرمجة المرئية فيجول بيسك.pdf') },
    { code: 'ENG302', name: 'اللغة الإنجليزية 3', hours: 2, instructor: 'د. هبة أحمد', book: 'Technical English for Systems and Computing - 3', source: 'دليل اللغة الإنجليزية 3 ومصطلحات الحاسوب', pdf: 'pdfs/' + encodeURIComponent('Oxford English for Information Technology 3.pdf') },
    { code: 'IS303', name: 'مقدمة إلى نظم المعلومات', hours: 3, instructor: 'د. أسامة علي', book: 'Introduction to Information Systems', source: 'مرجع مقدمة إلى نظم المعلومات ومكوناتها', pdf: 'pdfs/' + encodeURIComponent('Management Information System[784].pdf') },
    { code: 'DM304', name: 'التراكيب المنفصلة', hours: 3, instructor: 'د. إبراهيم سالم', book: 'Discrete Mathematics and Its Applications', source: 'مرجع التراكيب المنفصلة والمنطق والمجموعات', pdf: 'pdfs/' + encodeURIComponent('التراكيب المنفصلة.عمر زرتي.pdf') },
    { code: 'STAT305', name: 'الإحصاء والاحتمالات', hours: 3, instructor: 'د. ناصر محمد', book: 'Probability and Statistics for Engineers and Scientists', source: 'مرجع الإحصاء والاحتمالات والتوزيعات', pdf: 'pdfs/' + encodeURIComponent('احصاء.pdf') }
  ],
  4: [
    { code: 'DSA401', name: 'تراكيب البيانات والخوارزميات', hours: 4, instructor: 'د. فادي عمر', book: 'Data Structures and Algorithm Analysis', source: 'مرجع تراكيب البيانات والخوارزميات', pdf: 'pdfs/' + encodeURIComponent('تركيب البيانات و تصميم الخوارزميات-مبادئ تحليل الخوارزميات .pdf') },
    { code: 'DBC402', name: 'مفاهيم قواعد البيانات', hours: 3, instructor: 'د. مروان خالد', book: 'Database System Concepts', source: 'مرجع قواعد البيانات والنمذجة وSQL', pdf: 'pdfs/' + encodeURIComponent('مفاهيم قواعد البيانات .pdf') },
    { code: 'OS403', name: 'نظم التشغيل', hours: 3, instructor: 'د. وليد محمود', book: 'Operating System Concepts', source: 'مرجع نظم التشغيل والعمليات والذاكرة', pdf: 'pdfs/' + encodeURIComponent('مفاهيم نظم التشغيل  .pdf') },
    { code: 'ENG404', name: 'اللغة الإنجليزية 4', hours: 2, instructor: 'د. آمنة يوسف', book: 'Academic and Technical English - Level 4', source: 'دليل اللغة الإنجليزية 4 والمراسلات التقنية', pdf: 'pdfs/' + encodeURIComponent('ENGLISH 4.pdf') },
    { code: 'VP405', name: 'برمجة مرئية 2', hours: 3, instructor: 'د. حسام علي', book: 'Applied Visual Programming and Data Controls', source: 'مرجع البرمجة المرئية المتقدمة', pdf: 'pdfs/' + encodeURIComponent('Programming-2.pdf') }
  ],
  5: [
    { code: 'SAD501', name: 'تحليل وتصميم النظم', hours: 4, instructor: 'د. سامي عبد الله', book: 'Systems Analysis and Design', source: 'مرجع تحليل وتصميم النظم والنمذجة', pdf: 'pdfs/' + encodeURIComponent('تحليل و تصميم النظم .pdf') },
    { code: 'ADB502', name: 'أنظمة قواعد البيانات المتقدمة', hours: 3, instructor: 'د. رائد مصطفى', book: 'Fundamentals of Database Systems', source: 'مرجع أنظمة قواعد البيانات المتقدمة', pdf: 'pdfs/' + encodeURIComponent('قواعد بيانات متقدمة .pdf') },
    { code: 'AD503', name: 'تطوير التطبيقات', hours: 4, instructor: 'د. أنس إبراهيم', book: 'Application Development Architecture and Practice', source: 'مرجع تطوير التطبيقات وبناء الأنظمة', pdf: 'pdfs/' + encodeURIComponent('تطوير تطبيقات.pdf') },
    { code: 'ENG605', name: 'اللغة الإنجليزية 6', hours: 2, instructor: 'د. منى سالم', book: 'Advanced Technical Communication in English', source: 'الفصل الخامس - دليل اللغة الإنجليزية 6 والعروض التقنية', pdf: 'pdfs/' + encodeURIComponent('ENGLISH 5.pdf') },
    { code: 'NET505', name: 'أساسيات الشبكات', hours: 3, instructor: 'د. نبيل أحمد', book: 'Computer Networks: Principles and Protocols', source: 'مرجع أساسيات الشبكات وبروتوكولات الاتصال', pdf: 'pdfs/' + encodeURIComponent('اساسيات الشبكات.pdf') }
  ],
  6: [
    { code: 'HCI601', name: 'تفاعل الإنسان مع الحاسوب', hours: 3, instructor: 'د. ياسر محمود', book: 'Designing the User Interface (HCI)', source: 'مرجع تفاعل الإنسان مع الحاسوب وتصميم الواجهات', pdf: 'pdfs/' + encodeURIComponent('تفاعل الانسان مع الحاسوب.pdf') },
    { code: 'MM602', name: 'تقنية الوسائط المتعددة', hours: 3, instructor: 'د. إيمان خالد', book: 'Fundamentals of Multimedia', source: 'مرجع تقنية الوسائط المتعددة ومعالجة الوسائط', pdf: 'pdfs/' + encodeURIComponent('الوسائط المتعددة.pdf') },
    { code: 'WA603', name: 'تطوير التطبيقات', hours: 4, instructor: 'د. فاطمة علي', book: 'Python Application Development and Predictive Modeling', source: 'مرجع تطوير التطبيقات وبناء النماذج التنبؤية واختبارها', pdf: 'pdfs/' + encodeURIComponent('تصميم تطبيقات الويب.pdf') },
    { code: 'ISec604', name: 'الشبكات', hours: 3, instructor: 'د. عادل منصور', book: 'Computer Networks: A Systems Approach', source: 'مرجع الشبكات وبروتوكولات الاتصال والعنونة', pdf: 'pdfs/' + encodeURIComponent('اساسيات الشبكات.pdf') },
    { code: 'SEC605', name: 'الأمن الإلكتروني', hours: 3, instructor: 'د. عماد سالم', book: 'Electronic Security Fundamentals', source: 'مرجع الأمن الإلكتروني وحماية الأنظمة والشبكات', pdf: 'pdfs/' + encodeURIComponent('الأمن الألكتروني.pdf') },
    { code: 'TD606', name: 'التوثيق التقني', hours: 3, instructor: 'د. مروان إبراهيم', book: 'Technical Documentation and Software Specifications', source: 'مرجع التوثيق التقني وكتابة الأدلة', pdf: 'pdfs/' + encodeURIComponent('التوثيق التقني.pdf') }
  ],
  7: [
    { code: 'BPM701', name: 'نمذجة العمليات التجارية', hours: 3, book: 'Fundamentals of Business Process Management', source: 'مرجع نمذجة العمليات التجارية وتحسينها', pdf: 'pdfs/' + encodeURIComponent('نمذجة العمليات التجارية.pdf') },
    { code: 'SE702', name: 'أساسيات هندسة البرمجيات', hours: 3, instructor: 'د. خالد عبدالسلام', book: 'Software Engineering Fundamentals', source: 'مرجع أساسيات هندسة البرمجيات ومنهجياتها', pdf: 'pdfs/' + encodeURIComponent('Software Engineering.pdf') },
    { code: 'EL703', name: 'اختيارية 1', hours: 3, instructor: 'د. أحمد منصور', book: 'Elective Track 1 Reference Manual', source: 'مرجع ومصادر مادة اختيارية 1', pdf: 'pdfs/' + encodeURIComponent('اختيارية 1.pdf') },
    { code: 'PM704', name: 'إدارة مشاريع', hours: 3, instructor: 'د. سامر يوسف', book: 'Information Technology Project Management', source: 'مرجع إدارة المشاريع وجدولة المهام', pdf: 'pdfs/' + encodeURIComponent('كتاب-ادارة-المشاريع.pdf') },
    { code: 'RM705', name: 'طرق بحث', hours: 3, instructor: 'د. نجلاء محمود', book: 'Research Methodology for Computing and Systems', source: 'مرجع طرق البحث وإعداد الدراسات', pdf: 'pdfs/' + encodeURIComponent('طرق البحث العلمي أسس وتطبيقات_Compressed.pdf') }
  ],
  8: [
    { code: 'PT801', name: 'مواضيع احترافية', hours: 3, book: 'Professional Issues in Computing and Systems', source: 'مرجع المواضيع الاحترافية وأخلاقيات المهنة', pdf: 'pdfs/' + encodeURIComponent('Unit_1_Information_Technology_Notes.pdf') },
    { code: 'FT802', name: 'تدريب ميداني', hours: 6, instructor: 'د. مشرف التدريب', book: 'Field Training Guidelines and Portfolio', source: 'دليل ومتطلبات التدريب الميداني والتقرير', pdf: 'pdfs/' + encodeURIComponent('دليل-محتويات-تقرير-التدريب-الميداني.pdf') }
  ]
};

const semesterPlans = {
  1: { focus: 'بناء الأساس المنطقي والرياضي والكهربائي واللغوي', goal: 'الانتقال المنظم إلى أساسيات تقنية المعلومات والبرمجة بلغة C والهندسة الكهربائية والرياضيات واللغة الإنجليزية.', weeklyRhythm: '7–9 ساعات مذاكرة وتدريب أسبوعيًا خارج المحاضرات.', plan: 'التركيز على أساسيات تقنية المعلومات، وكتابة برامج C، وفهم الدوائر والأسس الكهربائية، ومراجعة رياضة 1 واللغة الإنجليزية.', tasks: ['مراجعة أساسيات تقنية المعلومات وتدريبات البرمجة بلغة C', 'حل مسائل أسس الهندسة الكهربائية ورياضة 1', 'ممارسة مفردات وقواعد اللغة الإنجليزية 1'] },
  2: { focus: 'تنظيم وبنية الحاسوب، النظم الرقمية، والبرمجة بلغة Visual C', goal: 'فهم البنية الداخلية للحاسوب والمنطق الرقمي وتطوير تطبيقات Visual C مع رياضة 2 واللغة الإنجليزية 2.', weeklyRhythm: '8–10 ساعات أسبوعيًا بين التطبيق والتمارين.', plan: 'ربط تنظيم وبنية الحاسوب بالنظم الرقمية، والتدرب على البرمجة بلغة Visual C، ومتابعة رياضة 2 واللغة الإنجليزية 2.', tasks: ['فهم تنظيم وبنية الحاسوب والبوابات والأنظمة الرقمية', 'تطبيق مشاريع وتدريبات البرمجة بلغة Visual C', 'حل تمارين رياضة 2 ومراجعة اللغة الإنجليزية 2'] },
  3: { focus: 'البرمجة المرئية 1، نظم المعلومات، التراكيب المنفصلة، والإحصاء', goal: 'بناء واجهات البرمجة المرئية 1 وفهم نظم المعلومات والتراكيب المنفصلة والإحصاء والاحتمالات.', weeklyRhythm: '8–10 ساعات أسبوعيًا.', plan: 'التدرب على البرمجة المرئية 1، واستيعاب نظم المعلومات، وحل مسائل التراكيب المنفصلة والإحصاء والاحتمالات.', tasks: ['تنفيذ نماذج وتطبيقات البرمجة المرئية 1', 'حل مسائل التراكيب المنفصلة والإحصاء والاحتمالات', 'مراجعة مصطلحات اللغة الإنجليزية 3'] },
  4: { focus: 'تراكيب البيانات والخوارزميات، قواعد البيانات، نظم التشغيل، والبرمجة المرئية', goal: 'تعميق تراكيب البيانات والخوارزميات ومفاهيم قواعد البيانات ونظم التشغيل والبرمجة المرئية.', weeklyRhythm: '9–11 ساعة أسبوعيًا.', plan: 'تطبيق تراكيب البيانات والخوارزميات، وتصميم قواعد البيانات، ودراسة نظم التشغيل والبرمجة المرئية.', tasks: ['تنفيذ تراكيب البيانات والخوارزميات', 'مراجعة قواعد البيانات ونظم التشغيل', 'تطبيقات البرمجة المرئية ومراجعة الإنجليزية 4'] },
  5: { focus: 'تحليل وتصميم النظم، قواعد البيانات المتقدمة، تطوير التطبيقات، والشبكات', goal: 'إتقان تحليل وتصميم النظم وقواعد البيانات المتقدمة وتطوير التطبيقات وأساسيات الشبكات.', weeklyRhythm: '9–11 ساعة أسبوعيًا.', plan: 'إعداد مخططات تحليل وتصميم النظم، والعمل على قواعد البيانات المتقدمة وتطوير التطبيقات، ودراسة أساسيات الشبكات.', tasks: ['رسم مخططات تحليل وتصميم النظم', 'مراجعة قواعد البيانات المتقدمة وتطوير التطبيقات', 'حل تدريبات أساسيات الشبكات والإنجليزية 5'] },
  6: { focus: 'تفاعل الإنسان مع الحاسوب، الوسائط المتعددة، تطوير التطبيقات، والشبكات', goal: 'تصميم واجهات المستخدم ودراسة الوسائط المتعددة وتطوير التطبيقات والشبكات والتوثيق التقني.', weeklyRhythm: '9–11 ساعة أسبوعيًا.', plan: 'تطبيق مبادئ HCI والوسائط المتعددة، وتطوير التطبيقات باستخدام Python، ومراجعة أساسيات الشبكات والتوثيق التقني.', tasks: ['تطبيق مبادئ تفاعل الإنسان مع الحاسوب والوسائط المتعددة', 'تطوير التطبيقات وتجربة النموذج التنبؤي ومراجعته', 'مراجعة الشبكات وإعداد التوثيق التقني'] },
  7: { focus: 'نمذجة العمليات التجارية، هندسة البرمجيات، إدارة المشاريع، وطرق البحث', goal: 'إتقان نمذجة العمليات التجارية وهندسة البرمجيات وإدارة المشاريع وطرق البحث ومادة اختيارية.', weeklyRhythm: '9–12 ساعة أسبوعيًا.', plan: 'التركيز على نمذجة العمليات التجارية وهندسة البرمجيات وأدوات إدارة المشاريع وطرق البحث.', tasks: ['إعداد مخططات نمذجة العمليات التجارية', 'مراجعة أساسيات هندسة البرمجيات وإدارة المشاريع', 'تحديد خطة ومنهجية طرق البحث'] },
  8: { focus: 'المواضيع الاحترافية والتدريب الميداني', goal: 'تطبيق الخبرات المكتسبة في المواضيع الاحترافية والتدريب الميداني العملي.', weeklyRhythm: '10–12 ساعة أسبوعيًا.', plan: 'الالتزام بمتطلبات التدريب الميداني وتطبيق المهارات المهنية والعملية وتوثيقها.', tasks: ['مراجعة أخلاقيات المهنة والمواضيع الاحترافية', 'إنجاز مهام التدريب الميداني وتوثيق التقرير'] }
};

const courseStudyGuides = {
  IT101:{hours:'3 ساعات',mode:'نظري',plan:'قراءة وتلخيص أساسيات تقنية المعلومات ومفاهيم الحاسب.'},
  C102:{hours:'4 ساعات',mode:'عملي',plan:'كتابة وتجربة البرامج والدوال والمصفوفات بلغة C.'},
  EE103:{hours:'3 ساعات',mode:'عملي ونظري',plan:'فهم قوانين الدوائر وحل التمارين الكهربائية.'},
  ENG104:{hours:'2.5 ساعة',mode:'نظري',plan:'مراجعة قواعد ومفردات اللغة الإنجليزية 1.'},
  MATH105:{hours:'3 ساعات',mode:'نظري',plan:'حل تمارين رياضة 1 والتفاضل والتكامل.'},
  COA201:{hours:'3 ساعات',mode:'نظري',plan:'دراسة المعالج والذاكرة ومسارات البيانات.'},
  DL202:{hours:'3 ساعات',mode:'عملي ونظري',plan:'تحليل وتصميم الدوائر والمنطق الرقمي.'},
  VC203:{hours:'4 ساعات',mode:'عملي',plan:'بناء البرامج وتطبيق الأحداث والواجهات بلغة Visual C.'},
  MATH204:{hours:'3 ساعات',mode:'نظري',plan:'حل المسائل والتطبيقات الرياضية في رياضة 2.'},
  ENG205:{hours:'2.5 ساعة',mode:'نظري',plan:'تطوير المفردات والقواعد في الإنجليزية 2.'},
  VP301:{hours:'4 ساعات',mode:'عملي',plan:'تصميم النماذج والأدوات ومعالجة الأحداث.'},
  ENG302:{hours:'2.5 ساعة',mode:'نظري',plan:'مراجعة المصطلحات التقنية والقراءة.'},
  IS303:{hours:'3 ساعات',mode:'نظري',plan:'فهم مكونات وأنواع نظم المعلومات.'},
  DM304:{hours:'3 ساعات',mode:'نظري',plan:'حل تمارين المنطق والمجموعات والعلاقات والرسوم.'},
  STAT305:{hours:'3 ساعات',mode:'نظري',plan:'التدرب على مسائل الاحتمالات والتوزيعات.'},
  DSA401:{hours:'4 ساعات',mode:'عملي',plan:'تنفيذ تراكيب البيانات والخوارزميات وتحليلها.'},
  DBC402:{hours:'3 ساعات',mode:'عملي ونظري',plan:'دراسة نمذجة البيانات والنماذج العلائقية وSQL.'},
  OS403:{hours:'3 ساعات',mode:'نظري',plan:'مراجعة العمليات والجدولة والذاكرة ونظم الملفات.'},
  ENG404:{hours:'2.5 ساعة',mode:'نظري',plan:'تنمية القراءة والتعبير والمصطلحات التقنية.'},
  VP405:{hours:'3.5 ساعة',mode:'عملي',plan:'تطوير تطبيقات متقدمة وربط البيانات.'},
  SAD501:{hours:'3.5 ساعة',mode:'عملي ونظري',plan:'إعداد مخططات تحليل وتصميم النظم وتوثيق المتطلبات.'},
  ADB502:{hours:'3 ساعات',mode:'عملي ونظري',plan:'دراسة الفهرسة والمعاملات والتحسين في قواعد البيانات.'},
  AD503:{hours:'4 ساعات',mode:'عملي',plan:'بناء واختبار وحدات وواجهات تطوير التطبيقات.'},
  NET505:{hours:'3 ساعات',mode:'نظري',plan:'فهم طبقات الشبكات وبروتوكولات الاتصال والعنونة.'},
  HCI601:{hours:'3 ساعات',mode:'عملي ونظري',plan:'تطبيق معايير تصميم الواجهات وتجربة المستخدم.'},
  MM602:{hours:'3 ساعات',mode:'عملي ونظري',plan:'دراسة معالجة الصور والصوت والفيديو والضغط.'},
  WA603:{hours:'4 ساعات',mode:'عملي',plan:'تطوير التطبيقات باستخدام Python وبناء نموذج تنبؤي وتدريبه واختباره.'},
  ISec604:{hours:'3 ساعات',mode:'عملي ونظري',plan:'مراجعة أساسيات الشبكات وطبقات الاتصال وبروتوكولات النقل والعنونة.'},
  SEC605:{hours:'3 ساعات',mode:'نظري',plan:'دراسة حماية الأنظمة والشبكات والتهديدات وإجراءات الأمن الإلكتروني.'},
  ENG605:{hours:'2.5 ساعة',mode:'نظري',plan:'تطوير مهارات العرض والكتابة التقنية.'},
  TD606:{hours:'3 ساعات',mode:'عملي ونظري',plan:'إعداد أدلة المستخدم ومواصفات النظام والوثائق.'},
  BPM701:{hours:'3 ساعات',mode:'عملي ونظري',plan:'تحليل ورسم وتحسين العمليات التجارية.'},
  SE702:{hours:'3 ساعات',mode:'نظري',plan:'دراسة منهجيات تطوير البرمجيات ومراحلها.'},
  EL703:{hours:'3 ساعات',mode:'عملي ونظري',plan:'متابعة المقرر المحدد في اختيارية 1.'},
  PM704:{hours:'3 ساعات',mode:'عملي ونظري',plan:'إعداد الجداول الزمنية والموارد والمخاطر.'},
  RM705:{hours:'3 ساعات',mode:'نظري',plan:'تحديد مشكلة البحث ومنهجية الدراسة والتوثيق.'},
  PT801:{hours:'3 ساعات',mode:'نظري',plan:'دراسة أخلاقيات المهنة ومعايير العمل.'},
  FT802:{hours:'6 ساعات',mode:'عملي',plan:'تنفيذ المهام الميدانية وإعداد تقرير التدريب.'}
};

const defaultState = {
  ads: [
    { id: 1, tag: 'إعلان القسم', title: 'تحديث الجداول والكتب والمصادر', desc: 'يمكنك استعراض مقررات الفصول من الأول إلى الثامن والرجوع إلى المراجع المقترحة لكل مادة.' },
    { id: 2, tag: 'تنويه أكاديمي', title: 'استخدم الخطة الدراسية وحاسبة النسبة', desc: 'اختر الفصل لتتبع إنجاز المواد، وأدخل الدرجات في الحاسبة لمعرفة النسبة التقديرية.' }
  ],
  courses: defaultCourses,
  suggestions: [],
  completedItems: [],
  activePlanSemester: 1
};

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneData(defaultState);

    const parsed = JSON.parse(raw);
    const storedCourses = parsed.courses && typeof parsed.courses === 'object' ? parsed.courses : {};
    const courses = {};

    for (const sem of Object.keys(semesterNames)) {
      courses[sem] = Array.isArray(storedCourses[sem])
        ? storedCourses[sem]
        : cloneData(defaultCourses[sem]);
    }

    const storedVisualProgramming2 = (courses[4] || []).find(course => course?.code === 'VP405');
    if (storedVisualProgramming2) {
      storedVisualProgramming2.name = 'برمجة مرئية 2';
      storedVisualProgramming2.pdf = 'pdfs/' + encodeURIComponent('Programming-2.pdf');
    }

    const storedSystemsAnalysis = (courses[5] || []).find(course => course?.code === 'SAD501');
    if (storedSystemsAnalysis) {
      storedSystemsAnalysis.pdf = 'pdfs/' + encodeURIComponent('تحليل و تصميم النظم .pdf');
    }
    const storedAdvancedDatabaseSystems = (courses[5] || []).find(course => course?.code === 'ADB502');
    if (storedAdvancedDatabaseSystems) {
      storedAdvancedDatabaseSystems.pdf = 'pdfs/' + encodeURIComponent('قواعد بيانات متقدمة .pdf');
    }
    const storedApplicationDevelopment = (courses[5] || []).find(course => course?.code === 'AD503');
    if (storedApplicationDevelopment) {
      storedApplicationDevelopment.pdf = 'pdfs/' + encodeURIComponent('تطوير تطبيقات.pdf');
    }
    const storedEnglish6 = (courses[6] || []).find(course => course?.code === 'ENG605')
      || (courses[5] || []).find(course => course?.code === 'ENG605');
    courses[6] = (courses[6] || []).filter(course => course?.code !== 'ENG605');
    courses[5] = (courses[5] || []).filter(course => course?.code !== 'ENG504');
    const english6 = storedEnglish6
      || cloneData(defaultCourses[5].find(course => course?.code === 'ENG605'));
    if (english6) {
      english6.source = 'الفصل الخامس - دليل اللغة الإنجليزية 6 والعروض التقنية';
      english6.pdf = 'pdfs/' + encodeURIComponent('ENGLISH 5.pdf');
      if (!(courses[5] || []).some(course => course?.code === 'ENG605')) {
        courses[5].splice(3, 0, english6);
      }
    }

    for (const sem of Object.keys(semesterNames)) {
      (courses[sem] || []).forEach(course => {
        const def = defaultCourses[sem]?.find(d => d.code === course.code);
        if (def && !course.instructor) {
          course.instructor = def.instructor || '';
        }
      });
    }

    const active = Number(parsed.activePlanSemester);

    return {
      ads: Array.isArray(parsed.ads) ? parsed.ads : cloneData(defaultState.ads),
      courses,
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      completedItems: Array.isArray(parsed.completedItems) ? parsed.completedItems : [],
      activePlanSemester: semesterNames[active] ? active : 1
    };
  } catch (error) {
    console.warn('تعذر قراءة بيانات Study Hub المحفوظة:', error);
    return cloneData(defaultState);
  }
}

let appState = loadAppState();
let activeSemester = 1;
let currentAdIndex = 0;
let adPointerStartX = null;
let isAdminUnlocked = false;
let isPlanActivatedForCurrentSelection = true;
let completedPlanItems = new Set(appState.completedItems || []);
let calcRows = [];

function $(id) {
  return document.getElementById(id);
}

function saveAppState() {
  try {
    appState.completedItems = Array.from(completedPlanItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.error('تعذر حفظ بيانات Study Hub:', error);
    showToast('تعذر حفظ البيانات في المتصفح');
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = $('hub-toast');
  const text = $('hub-toast-text');

  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('toast-visible');

  window.clearTimeout(window.__hubToastTimer);

  window.__hubToastTimer = window.setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('toast-visible');
  }, 2800);
}

/* -------------------- القائمة والتنقل -------------------- */
function toggleDrawer(open) {
  const backdrop = $('drawer-backdrop');
  const panel = $('drawer-panel');

  if (!backdrop || !panel) return;

  backdrop.classList.toggle('open', Boolean(open));
  panel.classList.toggle('open', Boolean(open));
}

function updateDrawerActiveState() {
  const page = document.body.dataset.page || 'home';

  document.querySelectorAll('.nav-link[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page);
  });
}

/* -------------------- شريط الإعلانات -------------------- */
function renderAdsBar() {
  const contentEl = $('ads-strip-content');
  const dotsEl = $('ads-strip-dots');

  if (!contentEl || !dotsEl) return;

  if (!appState.ads.length) {
    contentEl.innerHTML = '<p class="text-sm font-bold text-gray-500">لا توجد إعلانات منشورة حاليًا.</p>';
    dotsEl.innerHTML = '';
    return;
  }

  if (currentAdIndex >= appState.ads.length) currentAdIndex = 0;
  if (currentAdIndex < 0) currentAdIndex = appState.ads.length - 1;

  const ad = appState.ads[currentAdIndex];

  contentEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
      <span class="px-2.5 py-0.5 rounded-full bg-lavender-200 text-royal-900 text-xs font-extrabold">${escapeHtml(ad.tag)}</span>
      <span class="text-xs font-bold text-royal-700">${currentAdIndex + 1} / ${appState.ads.length}</span>
    </div>
    <h3 class="text-base sm:text-lg font-extrabold text-royal-950">${escapeHtml(ad.title)}</h3>
    <p class="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">${escapeHtml(ad.desc)}</p>`;

  dotsEl.innerHTML = appState.ads.map((item, index) => `
    <button type="button" onclick="goToAd(${index})" aria-label="الانتقال إلى الإعلان ${index + 1}"
      class="h-2.5 rounded-full transition-all ${index === currentAdIndex ? 'w-7 bg-royal-700' : 'w-2.5 bg-lavender-300'}"></button>`).join('');
}

function nextAd() {
  if (!appState.ads.length) return;
  currentAdIndex = (currentAdIndex + 1) % appState.ads.length;
  renderAdsBar();
}

function prevAd() {
  if (!appState.ads.length) return;
  currentAdIndex = (currentAdIndex - 1 + appState.ads.length) % appState.ads.length;
  renderAdsBar();
}

function goToAd(index) {
  currentAdIndex = index;
  renderAdsBar();
}

function handleAdPointerDown(event) {
  adPointerStartX = event.clientX;
}

function handleAdPointerUp(event) {
  if (adPointerStartX === null) return;

  const difference = event.clientX - adPointerStartX;
  adPointerStartX = null;

  if (Math.abs(difference) > 40) {
    difference > 0 ? prevAd() : nextAd();
  }
}

/* -------------------- جدول المواد -------------------- */
function renderSemesterTabs() {
  const container = $('semester-tabs');
  if (!container) return;

  container.innerHTML = Object.keys(semesterNames).map(numberText => {
    const number = Number(numberText);
    const selected = number === activeSemester;
    const checked = completedPlanItems.has(`sem-plan-${number}`);

    return `<div class="flex items-center gap-1.5"><button type="button" onclick="toggleSemesterCheckbox(${number})" aria-label="تأشير إكمال ${semesterNames[number]}" class="plan-check-box shrink-0 ${checked ? 'checked' : ''}">${checked ? '✓' : ''}</button><button type="button" onclick="selectSemester(${number})" aria-pressed="${selected}" class="flex-1 py-2.5 px-2 rounded-2xl text-xs font-extrabold transition ${selected ? 'hub-gradient text-white shadow-md' : 'bg-lavender-50 hover:bg-lavender-100 text-royal-900 border border-lavender-200'} ${checked ? 'done-strike' : ''}">${semesterNames[number]}</button></div>`;
  }).join('');
}

function toggleSemesterCheckbox(number) {
  togglePlanCheckbox(`sem-plan-${number}`);
  renderSemesterTabs();
}

function selectSemester(number) {
  activeSemester = Number(number);
  renderSemesterTabs();
  renderCoursesTable();
}

function renderCoursesTable() {
  const tbody = $('courses-table-body');
  const badge = $('semester-summary-badge');

  if (!tbody || !badge) return;

  const query = ($('course-search-input')?.value || '').trim().toLocaleLowerCase('ar');
  const list = appState.courses[activeSemester] || [];
  const totalHours = list.reduce((sum, course) => sum + (Number(course.hours) || 0), 0);

  badge.textContent = `${semesterNames[activeSemester]} • ${list.length} مواد • ${totalHours} ساعة`;

  const filtered = list.filter(course =>
    !query || [course.code, course.name, course.book, course.source]
      .some(value => String(value || '').toLocaleLowerCase('ar').includes(query))
  );

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td data-label="النتيجة" colspan="6" class="py-8 px-4 text-center text-gray-500 font-bold">لا توجد مواد مطابقة في ${escapeHtml(semesterNames[activeSemester])}.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(course => {
    const realIndex = list.indexOf(course);
    const key = `course-${activeSemester}-${course.code}-${realIndex}`;
    const checked = completedPlanItems.has(key);

    return `<tr class="hover:bg-lavender-50/80 transition">
     <td data-label="إنجاز" class="py-3.5 px-3 text-center"><button type="button" onclick="toggleCourseCheckbox('${escapeHtml(key)}')" aria-label="تأشير إنجاز ${escapeHtml(course.name)}" class="plan-check-box ${checked ? 'checked' : ''}">${checked ? '✓' : ''}</button></td>
     <td data-label="رمز المادة" class="py-3.5 px-4 font-extrabold text-royal-800 whitespace-nowrap ${checked ? 'done-strike' : ''}">${escapeHtml(course.code)}</td>
     <td data-label="المدرس" class="py-3.5 px-4 text-center font-extrabold text-royal-900 ${checked ? 'done-strike' : ''}">${escapeHtml(course.instructor || '-')}</td>
     <td data-label="اسم المادة" class="py-3.5 px-4 font-bold text-gray-900 ${checked ? 'done-strike' : ''}">${escapeHtml(course.name)}</td>
     <td data-label="الساعات" class="py-3.5 px-4 text-center font-extrabold text-royal-900 ${checked ? 'done-strike' : ''}">${Number(course.hours) || 0}</td>
     <td data-label="الكتاب والمصدر" class="py-3.5 px-4 ${checked ? 'done-strike' : ''}"><div class="font-extrabold text-royal-950">${escapeHtml(course.book)}</div><div class="text-xs text-gray-500 mt-0.5">${escapeHtml(course.source)}</div></td>
      <td data-label="PDF" class="py-3.5 px-4 text-center">${renderCoursePdfActions(course, activeSemester, realIndex)}</td>
    </tr>`;
  }).join('');
}

function getCoursePdfUrl(course) {
  if (course?.pdf) return course.pdf;
  if (course?.code === 'IT101') {
     return 'pdfs/' + encodeURIComponent('اساسيات تقنية المعلومات.pdf');
  }
  if (course?.code === 'ENG104') {
     return 'pdfs/' + encodeURIComponent('English File Beginner 3rd Student s Book.pdf');
  }
  if (course?.code === 'MATH105') {
     return 'pdfs/' + encodeURIComponent('المفيد في رياضة 1.pdf');
  }
  if (course?.code === 'COA201') {
     return 'pdfs/' + encodeURIComponent('معمارية الحاسوب  معاذ الخضر.pdf');
  }
  if (course?.code === 'DL202') {
     return 'pdfs/' + encodeURIComponent('2767.pdf');
  }
  if (course?.code === 'VC203') {
     return 'pdfs/' + encodeURIComponent('اساسيات البرمجة-فيجول بيسك.pdf');
  }
  if (course?.code === 'MATH204') {
     return 'pdfs/' + encodeURIComponent('رياضة_2_مذكرة_1_الدوال_الأسية_واللوغاريثمية.pdf');
  }
  if (course?.code === 'ENG205') {
     return 'pdfs/' + encodeURIComponent('Giao-trinh-English-for-Information-Technology-2.pdf');
  }
  if (course?.code === 'VP301') {
     return 'pdfs/' + encodeURIComponent('البرمجة المرئية فيجول بيسك.pdf');
  }
  if (course?.code === 'ENG302') {
     return 'pdfs/' + encodeURIComponent('Oxford English for Information Technology 3.pdf');
  }
  if (course?.code === 'IS303') {
     return 'pdfs/' + encodeURIComponent('Management Information System[784].pdf');
  }
  if (course?.code === 'DM304') {
     return 'pdfs/' + encodeURIComponent('التراكيب المنفصلة.عمر زرتي.pdf');
  }
  if (course?.code === 'STAT305') {
     return 'pdfs/' + encodeURIComponent('احصاء.pdf');
  }
  if (course?.code === 'DSA401') {
     return 'pdfs/' + encodeURIComponent('تركيب البيانات و تصميم الخوارزميات-مبادئ تحليل الخوارزميات .pdf');
  }
  if (course?.code === 'DBC402') {
     return 'pdfs/' + encodeURIComponent('مفاهيم قواعد البيانات .pdf');
  }
  if (course?.code === 'OS403') {
     return 'pdfs/' + encodeURIComponent('مفاهيم نظم التشغيل  .pdf');
  }
  if (course?.code === 'ENG404') {
     return 'pdfs/' + encodeURIComponent('ENGLISH 4.pdf');
  }
  if (course?.code === 'ENG605') {
     return 'pdfs/' + encodeURIComponent('ENGLISH 5.pdf');
  }
  if (course?.code === 'NET505') {
     return 'pdfs/' + encodeURIComponent('اساسيات الشبكات.pdf');
  }
  if (course?.code === 'HCI601') {
     return 'pdfs/' + encodeURIComponent('تفاعل الانسان مع الحاسوب.pdf');
  }
  if (course?.code === 'MM602') {
     return 'pdfs/' + encodeURIComponent('الوسائط المتعددة.pdf');
  }
  if (course?.code === 'WA603') {
     return 'pdfs/' + encodeURIComponent('تصميم تطبيقات الويب.pdf');
  }
  if (course?.code === 'SEC605') {
     return 'pdfs/' + encodeURIComponent('الأمن الألكتروني.pdf');
  }
  if (course?.code === 'VP405') {
     return 'pdfs/' + encodeURIComponent('Programming-2.pdf');
  }
  if (course?.code === 'AD503') {
     return 'pdfs/' + encodeURIComponent('تطوير تطبيقات.pdf');
  }
  return '';
}

function renderCoursePdfActions(course, semesterNumber, courseIndex) {
  const pdfUrl = getCoursePdfUrl(course);

  if (pdfUrl) {
     return `<div class="pdf-actions flex flex-wrap items-center justify-center gap-2">
        <a href="${pdfUrl}" target="_blank" rel="noopener" class="hub-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-royal-800 text-royal-900 hover:text-white font-extrabold text-xs border border-lavender-200"><i class="ph-bold ph-eye text-base"></i><span>فتح PDF</span></a>
        <a href="${pdfUrl}" download class="pdf-download-action"><i class="ph-bold ph-download-simple"></i><span>تحميل</span></a>
      </div>`;
  }

  return `<button type="button" onclick="downloadCoursePdf(${semesterNumber},${courseIndex})" class="hub-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-lavender-100 hover:bg-royal-800 text-royal-900 hover:text-white font-extrabold text-xs border border-lavender-200"><i class="ph-bold ph-file-pdf text-base"></i><span>فتح PDF</span></button>`;
}

function toggleCourseCheckbox(itemKey) {
  togglePlanCheckbox(itemKey);
  renderCoursesTable();
}

function downloadCoursePdf(semesterNumber, courseIndex) {
  const course = (appState.courses[semesterNumber] || [])[courseIndex];

  if (!course) return;

  const pdfUrl = getCoursePdfUrl(course);
  if (pdfUrl) {
     window.open(pdfUrl, '_blank', 'noopener,noreferrer');
     return;
  }

  const query = `${course.book} ${course.name} PDF`;
  const archiveUrl = `https://archive.org/search?query=${encodeURIComponent(query)}&and[]=mediatype:texts`;
  const pdfWindow = window.open(archiveUrl, '_blank', 'noopener,noreferrer');

  if (!pdfWindow) {
    showToast('اسمحي بالنوافذ المنبثقة لفتح روابط كتب PDF');
    return;
  }
}

/* -------------------- حاسبة النسبة والتقدير -------------------- */
function getGradeInfo(score) {
  const value = Number(score);

  if (score === '' || !Number.isFinite(value) || value < 0 || value > 100) {
    return { label: 'غير محدد', points: 0, badgeClass: 'bg-gray-100 text-gray-600' };
  }

  if (value >= 90) return { label: 'ممتاز (A+)', points: 4.0, badgeClass: 'bg-emerald-100 text-emerald-800' };
  if (value >= 80) return { label: 'جيد جدًا (B+)', points: 3.5, badgeClass: 'bg-lavender-200 text-royal-900' };
  if (value >= 70) return { label: 'جيد (C+)', points: 2.5, badgeClass: 'bg-amber-100 text-amber-800' };
  if (value >= 50) return { label: 'مقبول (D)', points: 1.5, badgeClass: 'bg-orange-100 text-orange-800' };

  return { label: 'راسب (F)', points: 0, badgeClass: 'bg-red-100 text-red-700' };
}

function addCalcRow(name = '', hours = 3, score = '') {
  calcRows.push({
    id: Date.now() + Math.random(),
    name,
    hours: Number(hours) || 3,
    score
  });

  renderCalculatorRows();
}

function removeCalcRow(id) {
  calcRows = calcRows.filter(row => row.id !== id);
  renderCalculatorRows();
}

function updateCalcRow(id, field, value) {
  const row = calcRows.find(item => item.id === id);
  if (!row) return;

  if (field === 'name') row.name = value;
  if (field === 'hours') row.hours = Math.min(8, Math.max(1, Number(value) || 1));
  if (field === 'score') row.score = value === '' ? '' : Math.min(100, Math.max(0, Number(value)));

  renderCalculatorRows();
}

function importSemesterToCalculator() {
  const select = $('import-semester-select');
  if (!select) return;

  const semester = Number(select.value);
  const list = appState.courses[semester] || [];

  if (!list.length) {
    showToast('لا توجد مواد في هذا الفصل للاستيراد');
    return;
  }

  calcRows = list.map((course, index) => ({
    id: Date.now() + index,
    name: course.name,
    hours: Number(course.hours) || 3,
    score: ''
  }));

  renderCalculatorRows();
  showToast(`تم استيراد مواد ${semesterNames[semester]}؛ أدخلي الدرجات`);
}

function recalculateSummaryOnly() {
  let totalHours = 0;
  let weightedPercent = 0;
  let weightedPoints = 0;

  for (const row of calcRows) {
    if (row.score !== '' && Number.isFinite(Number(row.score))) {
      const hours = Math.max(1, Number(row.hours) || 1);
      const score = Math.min(100, Math.max(0, Number(row.score)));
      const grade = getGradeInfo(score);

      totalHours += hours;
      weightedPercent += score * hours;
      weightedPoints += grade.points * hours;
    }
  }

  const percentageEl = $('overall-percentage');
  const gpaEl = $('overall-gpa');
  const gradeEl = $('overall-grade-hours');

  if (!percentageEl || !gpaEl || !gradeEl) return;

  if (!totalHours) {
    percentageEl.textContent = '0.00%';
    gpaEl.textContent = '0.00';
    gradeEl.textContent = 'أدخلي درجات المواد • 0 ساعة';
    return;
  }

  const average = weightedPercent / totalHours;
  const gpa = weightedPoints / totalHours;

  percentageEl.textContent = `${average.toFixed(2)}%`;
  gpaEl.textContent = gpa.toFixed(2);
  gradeEl.textContent = `${getGradeInfo(average).label} • ${totalHours} ساعة`;
}

function renderCalculatorRows() {
  const tbody = $('calc-rows-body');
  if (!tbody) return;

  if (!calcRows.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="py-6 px-4 text-center text-gray-500 font-bold">لا توجد مواد في الحاسبة. أضيفي مادة أو استوردي مواد فصل.</td></tr>';
    recalculateSummaryOnly();
    return;
  }

  tbody.innerHTML = calcRows.map(row => {
    const hasScore = row.score !== '' && Number.isFinite(Number(row.score));
    const info = getGradeInfo(row.score);

    return `<tr>
      <td class="py-2.5 px-2"><input type="text" value="${escapeHtml(row.name)}" onchange="updateCalcRow(${row.id},'name',this.value)" placeholder="اسم المادة" class="w-full px-3 py-2 rounded-xl bg-lavender-50 border border-lavender-200 text-xs sm:text-sm font-bold"></td>
      <td class="py-2.5 px-2 text-center"><input type="number" min="1" max="8" value="${Number(row.hours)}" onchange="updateCalcRow(${row.id},'hours',this.value)" class="w-20 px-2 py-2 rounded-xl bg-lavender-50 border border-lavender-200 text-center text-xs sm:text-sm font-extrabold"></td>
      <td class="py-2.5 px-2 text-center"><input type="number" min="0" max="100" value="${row.score === '' ? '' : Number(row.score)}" onchange="updateCalcRow(${row.id},'score',this.value)" placeholder="0-100" class="w-24 px-2 py-2 rounded-xl bg-lavender-50 border border-lavender-200 text-center text-xs sm:text-sm font-extrabold"></td>
      <td class="py-2.5 px-2 text-center font-extrabold text-royal-900">${hasScore ? `${Number(row.score).toFixed(1)}%` : '-'}</td>
      <td class="py-2.5 px-2 text-center"><span class="inline-block px-2.5 py-1 rounded-full text-xs font-extrabold ${info.badgeClass}">${escapeHtml(info.label)}</span></td>
      <td class="py-2.5 px-2 text-center"><button type="button" onclick="removeCalcRow(${row.id})" aria-label="حذف المادة" class="w-8 h-8 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white inline-flex items-center justify-center"><i class="ph-bold ph-trash"></i></button></td>
    </tr>`;
  }).join('');

  recalculateSummaryOnly();
}

/* -------------------- الخطة الدراسية ومربعات الإنجاز -------------------- */
function syncPlanSelectorWithState() {
  const select = $('activated-plan-semester-select');
  if (!select) return;

  const savedSemester = semesterNames[Number(appState.activePlanSemester)]
    ? Number(appState.activePlanSemester)
    : 1;

  select.value = String(savedSemester);
  isPlanActivatedForCurrentSelection = true;
  updatePlanActivationVisualState(savedSemester, true);
}

function updatePlanActivationVisualState(semester, activated) {
  const button = $('activate-plan-btn');
  const box = $('plan-focus-box');
  const status = $('plan-activation-status-badge');
  const panel = $('activated-semester-plan-panel');

  if (!button || !status) return;

  if (activated) {
    button.textContent = 'تم تفعيل الخطة ✓';
    button.classList.remove('hub-gradient');
    button.classList.add('bg-emerald-600');

    if (box) {
      box.classList.remove('bg-lavender-50', 'border-lavender-200');
      box.classList.add('bg-emerald-50', 'border-emerald-300');
    }

    status.textContent = `خطة ${semesterNames[semester]} مفعلة`;
    status.className = 'text-xs font-extrabold text-emerald-700';

    if (panel) panel.classList.remove('opacity-60');
  } else {
    button.textContent = 'تفعيل الخطة';
    button.classList.remove('bg-emerald-600');
    button.classList.add('hub-gradient');

    if (box) {
      box.classList.remove('bg-emerald-50', 'border-emerald-300');
      box.classList.add('bg-lavender-50', 'border-lavender-200');
    }

    status.textContent = `اضغط تفعيل الخطة لعرض ${semesterNames[semester]}`;
    status.className = 'text-xs font-bold text-royal-700';

    if (panel) panel.classList.add('opacity-60');
  }
}

function handlePlanSemesterSelectionChange() {
  const select = $('activated-plan-semester-select');
  if (!select) return;

  const chosen = Number(select.value) || 1;
  const activated = chosen === Number(appState.activePlanSemester) && isPlanActivatedForCurrentSelection;

  updatePlanActivationVisualState(chosen, activated);
}

function activatePlanGoal() {
  const chosen = Number($('activated-plan-semester-select')?.value) || 1;

  appState.activePlanSemester = chosen;
  isPlanActivatedForCurrentSelection = true;

  saveAppState();
  updatePlanActivationVisualState(chosen, true);
  renderActivatedSemesterCoursePlan();

  showToast(`تم تفعيل وعرض خطة ${semesterNames[chosen]}`);
}

function togglePlanCheckbox(itemKey) {
  if (completedPlanItems.has(itemKey)) {
    completedPlanItems.delete(itemKey);
  } else {
    completedPlanItems.add(itemKey);
  }

  saveAppState();
  renderActivatedSemesterCoursePlan();
  renderStudyPlanSummary();
  renderCoursesTable();
}

function renderActivatedSemesterCoursePlan() {
  const select = $('activated-plan-semester-select');
  const title = $('selected-plan-semester-title');
  const description = $('selected-plan-semester-desc');
  const progress = $('selected-plan-progress-badge');
  const tbody = $('activated-semester-plan-table-body');
  const checklist = $('activated-semester-checklist');

  if (!select || !tbody || !checklist) return;

  const semester = Number(appState.activePlanSemester || select.value) || 1;

  select.value = String(semester);

  const plan = semesterPlans[semester];
  const courses = appState.courses[semester] || [];
  const tasks = plan?.tasks || [];

  if (title) title.textContent = `خطة ${semesterNames[semester]} • المواد كاملة`;

  if (description && plan) {
    description.textContent = `${plan.focus} — ${plan.weeklyRhythm}`;
  }

  let doneCount = 0;
  const total = courses.length + tasks.length;

  if (!courses.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-5 px-3 text-center text-gray-500">لا توجد مواد مسجلة في ${escapeHtml(semesterNames[semester])}.</td></tr>`;
  } else {
    tbody.innerHTML = courses.map((course, index) => {
      const key = `course-${semester}-${course.code}-${index}`;
      const checked = completedPlanItems.has(key);

      if (checked) doneCount++;

      const guide = courseStudyGuides[course.code] || {
        hours: `${Number(course.hours) || 3} ساعات`,
        mode: 'عملي ونظري',
        plan: `مراجعة مرجع ${course.book} وحل التمارين.`
      };

      return `<tr class="hover:bg-lavender-50/70 transition">
        <td class="py-2.5 px-3 text-center"><button type="button" onclick="togglePlanCheckbox('${escapeHtml(key)}')" aria-label="تأشير إنجاز ${escapeHtml(course.name)}" class="plan-check-box ${checked ? 'checked' : ''}">${checked ? '✓' : ''}</button></td>
        <td class="py-2.5 px-3 font-extrabold text-royal-950 ${checked ? 'done-strike' : ''}">${escapeHtml(course.name)} <span class="text-xs font-bold text-royal-700">(${escapeHtml(course.code)})</span></td>
        <td class="py-2.5 px-3 text-center font-bold text-royal-900 whitespace-nowrap ${checked ? 'done-strike' : ''}">${escapeHtml(course.instructor || '-')}</td>
        <td class="py-2.5 px-3 text-center font-bold text-royal-900 whitespace-nowrap ${checked ? 'done-strike' : ''}">${escapeHtml(guide.hours)}</td>
        <td class="py-2.5 px-3 text-center whitespace-nowrap"><span class="inline-block px-2.5 py-0.5 rounded-full bg-lavender-100 text-royal-900 text-xs font-extrabold ${checked ? 'done-strike' : ''}">${escapeHtml(guide.mode)}</span></td>
        <td class="py-2.5 px-3 text-gray-700 ${checked ? 'done-strike' : ''}">${escapeHtml(guide.plan)}</td>
      </tr>`;
    }).join('');
  }

  checklist.innerHTML = tasks.map((task, index) => {
    const key = `task-${semester}-${index}`;
    const checked = completedPlanItems.has(key);

    if (checked) doneCount++;

    return `<div class="rounded-xl bg-white border border-lavender-200 px-3.5 py-2.5 flex items-center gap-2.5"><button type="button" onclick="togglePlanCheckbox('${escapeHtml(key)}')" aria-label="تأشير خطوة الخطة" class="plan-check-box ${checked ? 'checked' : ''}">${checked ? '✓' : ''}</button><span class="text-xs font-bold text-royal-950 ${checked ? 'done-strike' : ''}">${escapeHtml(task)}</span></div>`;
  }).join('');

  if (progress) progress.textContent = `المنجز: ${doneCount} / ${total}`;
}

function renderStudyPlanSummary() {
  const grid = $('semester-plans-grid');
  if (!grid) return;

  grid.innerHTML = Object.keys(semesterNames).map(numberText => {
    const semester = Number(numberText);
    const plan = semesterPlans[semester];
    const courses = appState.courses[semester] || [];
    const hours = courses.reduce((sum, course) => sum + (Number(course.hours) || 0), 0);
    const key = `sem-plan-${semester}`;
    const checked = completedPlanItems.has(key);
    const names = courses.map(course => `${course.name} (${course.code})`).join(' • ');

    return `<article class="hub-card rounded-3xl p-5 space-y-2.5"><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2.5"><button type="button" onclick="togglePlanCheckbox('${key}')" aria-label="تأشير خطة ${semesterNames[semester]}" class="plan-check-box ${checked ? 'checked' : ''}">${checked ? '✓' : ''}</button><h3 class="text-base font-extrabold text-royal-950 ${checked ? 'done-strike' : ''}">${semesterNames[semester]}</h3></div><span class="px-3 py-1 rounded-full bg-lavender-100 text-royal-800 text-xs font-extrabold">${courses.length} مواد • ${hours} ساعة</span></div><p class="text-xs font-extrabold text-royal-700 ${checked ? 'done-strike' : ''}">${escapeHtml(plan.focus)}</p><p class="text-xs sm:text-sm text-gray-600 leading-relaxed ${checked ? 'done-strike' : ''}">${escapeHtml(plan.plan)}</p><div class="rounded-2xl bg-lavender-50 border border-lavender-200 p-3 space-y-1 text-xs text-royal-950"><div><strong class="text-royal-800">مواد الفصل:</strong> ${escapeHtml(names)}</div><div><strong class="text-royal-800">هدف الفصل:</strong> ${escapeHtml(plan.goal)}</div><div><strong class="text-royal-800">الإيقاع الأسبوعي المقترح:</strong> ${escapeHtml(plan.weeklyRhythm)}</div></div></article>`;
  }).join('');
}

/* -------------------- التواصل والاقتراحات -------------------- */
function submitSuggestion(event) {
  event.preventDefault();

  const name = $('sender-name')?.value.trim();
  const email = $('sender-email')?.value.trim();
  const message = $('sender-message')?.value.trim();

  if (!name || !email || !message) return;

  appState.suggestions.unshift({
    id: Date.now(),
    name,
    email,
    message,
    date: new Date().toLocaleDateString('ar-LY')
  });

  saveAppState();
  event.target.reset();
  renderAdminPanel();
  renderPublicSuggestions();
  showToast('تم حفظ اقتراحك في هذا المتصفح');
}

function renderPublicSuggestions() {
  const list = $('public-suggestions-list');
  const count = $('suggestions-count-badge');

  if (!list || !count) return;

  count.textContent = `${appState.suggestions.length} اقتراح`;
  list.innerHTML = '<p class="text-xs text-gray-500">تُرسل الاقتراحات لمراجعتها من قبل إدارة القسم.</p>';
}

/* -------------------- لوحة الأدمن -------------------- */
function openAdminModal() {
  const modal = $('admin-passcode-modal');

  if (!modal) {
    window.location.href = 'index.html#admin-panel';
    return;
  }

  if (isAdminUnlocked) {
    showAdminPanel();
    return;
  }

  $('admin-passcode-error')?.classList.add('hidden');

  const input = $('admin-passcode-input');

  if (input) {
    input.value = '';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  input?.focus();
}

function closeAdminModal() {
  const modal = $('admin-passcode-modal');

  if (!modal) return;

  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function verifyAdminPasscode(event) {
  event.preventDefault();

  if (($('admin-passcode-input')?.value || '') === ADMIN_PASSCODE) {
    isAdminUnlocked = true;
    closeAdminModal();
    showAdminPanel();
    showToast('تم فتح لوحة الأدمن');
  } else {
    $('admin-passcode-error')?.classList.remove('hidden');
  }
}

function showAdminPanel() {
  const panel = $('admin-panel');

  if (!panel) {
    window.location.href = 'index.html#admin-panel';
    return;
  }

  panel.classList.remove('hidden');
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  renderAdminPanel();
}

function lockAdminPanel() {
  isAdminUnlocked = false;
  $('admin-panel')?.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast('تم قفل لوحة الأدمن');
}

function addNewCourse(event) {
  event.preventDefault();

  const semester = Number($('new-course-sem')?.value);
  const code = $('new-course-code')?.value.trim();
  const hours = Math.min(8, Math.max(1, Number($('new-course-hours')?.value) || 1));
  const name = $('new-course-name')?.value.trim();
  const book = $('new-course-book')?.value.trim();
  const source = $('new-course-source')?.value.trim();

  if (!semesterNames[semester] || !code || !name || !book || !source) return;

  if (!appState.courses[semester]) {
    appState.courses[semester] = [];
  }

  appState.courses[semester].push({
    code,
    name,
    hours,
    book,
    source
  });

  saveAppState();
  event.target.reset();

  if ($('admin-manage-sem')) {
    $('admin-manage-sem').value = String(semester);
  }

  renderAdminPanel();

  if (activeSemester === semester) {
    renderCoursesTable();
  }

  if (Number(appState.activePlanSemester) === semester) {
    renderActivatedSemesterCoursePlan();
  }

  renderStudyPlanSummary();
  showToast(`تمت إضافة المادة إلى ${semesterNames[semester]}`);
}

function deleteCourse(semester, index) {
  if (!appState.courses[semester]) return;

  appState.courses[semester].splice(index, 1);
  saveAppState();
  renderAdminPanel();

  if (activeSemester === semester) {
    renderCoursesTable();
  }

  if (Number(appState.activePlanSemester) === semester) {
    renderActivatedSemesterCoursePlan();
  }

  renderStudyPlanSummary();
  showToast('تم حذف المادة');
}

function addNewAd(event) {
  event.preventDefault();

  const tag = $('new-ad-tag')?.value.trim();
  const title = $('new-ad-title')?.value.trim();
  const desc = $('new-ad-desc')?.value.trim();

  if (!tag || !title || !desc) return;

  appState.ads.push({
    id: Date.now(),
    tag,
    title,
    desc
  });

  saveAppState();
  event.target.reset();
  currentAdIndex = appState.ads.length - 1;
  renderAdsBar();
  renderAdminPanel();
  showToast('تم نشر الإعلان وسيظهر للطلاب في الصفحة الرئيسية');
}

function deleteAd(index) {
  appState.ads.splice(index, 1);

  if (currentAdIndex >= appState.ads.length) {
    currentAdIndex = 0;
  }

  saveAppState();
  renderAdsBar();
  renderAdminPanel();
  showToast('تم حذف الإعلان');
}

function deleteSuggestion(index) {
  appState.suggestions.splice(index, 1);
  saveAppState();
  renderAdminPanel();
  showToast('تم حذف الاقتراح');
}

function renderAdminPanel() {
  const manageSemester = Number($('admin-manage-sem')?.value || 1);
  const coursesContainer = $('admin-courses-list');
  const adsContainer = $('admin-ads-list');
  const suggestionsContainer = $('admin-suggestions-list');

  if (coursesContainer) {
    const list = appState.courses[manageSemester] || [];

    coursesContainer.innerHTML = list.length
      ? list.map((course, index) => `<div class="flex items-center justify-between gap-2 bg-lavender-50 border border-lavender-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm"><div class="truncate"><span class="font-extrabold text-royal-800">${escapeHtml(course.code)}</span><span class="font-bold text-royal-950 mx-1">${escapeHtml(course.name)}</span>${course.instructor ? `<span class="text-gray-500 mx-1">• د. ${escapeHtml(course.instructor)}</span>` : ''}<span class="text-gray-500">• ${escapeHtml(course.book)}</span></div><button type="button" onclick="deleteCourse(${manageSemester},${index})" class="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-600 text-red-700 hover:text-white font-bold text-xs shrink-0">حذف</button></div>`).join('')
      : `<p class="text-xs text-gray-500">لا توجد مواد في ${semesterNames[manageSemester]}.</p>`;
  }

  if (adsContainer) {
    adsContainer.innerHTML = appState.ads.length
      ? appState.ads.map((ad, index) => `<div class="flex items-center justify-between gap-2 bg-lavender-50 border border-lavender-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"><div class="truncate"><span class="font-extrabold text-royal-950">${escapeHtml(ad.title)}</span><span class="text-gray-500 text-xs block truncate">${escapeHtml(ad.desc)}</span></div><button type="button" onclick="deleteAd(${index})" class="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-600 text-red-700 hover:text-white font-bold text-xs shrink-0">حذف</button></div>`).join('')
      : '<p class="text-xs text-gray-500">لا توجد إعلانات حالية.</p>';
  }

  if (suggestionsContainer) {
    suggestionsContainer.innerHTML = appState.suggestions.length
      ? appState.suggestions.map((item, index) => `<div class="flex items-start justify-between gap-2 bg-lavender-50 border border-lavender-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"><div><div class="font-extrabold text-royal-950">${escapeHtml(item.name)} <span class="text-gray-400 font-normal">(${escapeHtml(item.email)})</span></div><p class="text-gray-700 mt-0.5">${escapeHtml(item.message)}</p></div><button type="button" onclick="deleteSuggestion(${index})" class="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-600 text-red-700 hover:text-white font-bold text-xs shrink-0">حذف</button></div>`).join('')
      : '<p class="text-xs text-gray-500">لا توجد اقتراحات واردة.</p>';
  }
}

/* المؤثرات البصرية والنصوص المتحركة موجودة في animations.js */

/* -------------------- بدء التشغيل -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  updateDrawerActiveState();
  renderAdsBar();
  renderSemesterTabs();
  renderCoursesTable();
  syncPlanSelectorWithState();
  renderCalculatorRows();
  renderActivatedSemesterCoursePlan();
  renderStudyPlanSummary();
  renderPublicSuggestions();
  renderAdminPanel();
  initSpotlightsAndTypewriters();

  $('contact-suggestion-form')?.addEventListener('submit', submitSuggestion);
  $('admin-login-form')?.addEventListener('submit', verifyAdminPasscode);
  $('new-course-form')?.addEventListener('submit', addNewCourse);
  $('new-ad-form')?.addEventListener('submit', addNewAd);
  $('admin-manage-sem')?.addEventListener('change', renderAdminPanel);

  if (window.location.hash === '#admin-panel' && document.body.dataset.page === 'home') {
    window.history.replaceState(null, '', window.location.pathname);
    openAdminModal();
  }
});

/* 
   ربط نموذج إضافة المادة بخادم Node.js لحفظ البيانات في إكسل
   */

/**
 * دالة لجلب القيم التي كتبها المستخدم في حقول نموذج "إضافة مادة" في الصفحة الرئيسية (index.html)
 * الحقول المستهدفة: new-course-hours, new-course-book, new-course-source
 */
function getNewCourseFormData() {
  const hoursInput = $('new-course-hours');
  const bookInput = $('new-course-book');
  const sourceInput = $('new-course-source');

  // قراءة القيمة من حقل "الساعات" في واجهة إضافة المادة
  const hoursValue = hoursInput ? hoursInput.value.trim() : '';
  // قراءة القيمة من حقل "اسم الكتاب" في واجهة إضافة المادة
  const bookValue = bookInput ? bookInput.value.trim() : '';
  // قراءة القيمة من حقل "المصدر" في واجهة إضافة المادة
  const sourceValue = sourceInput ? sourceInput.value.trim() : '';
  // لا يوجد حقل لـ pdf_path في الواجهة حاليًا، تُرسل قيمة فارغة
  const pdfPathValue = '';

  return {
    hours: hoursValue,
    book: bookValue,
    source: sourceValue,
    pdf_path: pdfPathValue
  };
}

/**
 * عند الضغط على زر "حفظ المادة" في نموذج الإضافة (index.html)،
 * تُرسل البيانات إلى الخادم المحلي عبر fetch.
 */
$('new-course-form')?.addEventListener('submit', function () {
  // جلب القيم الفعلية من حقول النموذج التي كتبها المستخدم
  const formData = getNewCourseFormData();

  // إرسال البيانات إلى السيرفر على المنفذ 3000 باستخدام الكود المطلوب بدقة
  fetch('http://localhost:3000/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      hours: formData.hours,       // قيمة حقل "الساعات" من الواجهة
      book: formData.book,         // قيمة حقل "اسم الكتاب" من الواجهة
      source: formData.source,     // قيمة حقل "المصدر" من الواجهة
      pdf_path: formData.pdf_path  // مسار ملف PDF (فارغ حاليًا)
    })
  })
  .then(response => response.json())
  .then(result => {
    // رسالة تأكيد عند نجاح الحفظ في الإكسل
    alert('تم الحفظ في الإكسل!');
  })
  .catch(error => {
    // رسالة خطأ إذا لم يكن السيرفر يعمل أو حدث مشكلة في الإرسال
    console.error('خطأ في الإرسال إلى خادم الحفظ:', error);
    alert('تعذر الاتصال بخادم الحفظ. تأكد من تشغيل الخادم على المنفذ 3000.');
  });
});


