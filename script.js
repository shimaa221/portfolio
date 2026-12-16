/* ==========================================================================
   Shimaa Elsayed Mansour — Portfolio JavaScript (Vanilla ES6+)
   Handles: Config, Theme Switcher, EN/AR i18n + RTL/LTR, Scroll Spy,
   Reveal Animations, Particles, Mouse Effects, CV Check, and Feedback Storage
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Central Configuration (Edit URLs here as they become available)
     ------------------------------------------------------------------------ */
  const PORTFOLIO_CONFIG = {
    cvPath: "assets/cv.pdf",
    social: {
      linkedin:
        "https://www.linkedin.com/in/shimaa-mansourr?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      github: "", // Add your GitHub profile URL when ready
      facebook: "", // Add your Facebook profile URL when ready
    },
    projects: {
      smartWaste: {
        live: "", // Add live project URL when ready (button reveals automatically)
        github: "", // Add GitHub repository URL when ready (button reveals automatically)
      },
      aeroPulse: {
        live: "",
        github: "",
      },
    },
  };

  const STORAGE_KEYS = {
    theme: "shimaa_portfolio_theme",
    lang: "shimaa_portfolio_lang",
    feedback: "shimaa_portfolio_feedback_v1",
  };

  /* ------------------------------------------------------------------------
     2. Bilingual Translations (English & Arabic)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    en: {
      "meta.title": "Shimaa Elsayed Mansour | AI & Machine Learning Enthusiast",
      "meta.description":
        "Portfolio of Shimaa Elsayed Mansour — AI & Machine Learning Enthusiast and Computer Science Student at Higher Technological Institute (HTI).",
      "a11y.skipToContent": "Skip to main content",

      "nav.brand": "Shimaa Mansour",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.education": "Education",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.services": "Services",
      "nav.feedback": "Feedback",
      "nav.contact": "Contact",

      "hero.greeting": "Hello, I’m",
      "hero.name": "Shimaa Elsayed Mansour",
      "hero.rolePrimary": "AI & Machine Learning Enthusiast",
      "hero.roleSecondary": "AI & Machine Learning Enthusiast | Computer Science Student",
      "hero.quote":
        "“Turning ideas into intelligent solutions through AI and Machine Learning.”",
      "hero.btnHire": "Hire Me",
      "hero.btnProjects": "View Projects",
      "hero.btnCv": "Download CV",
      "hero.photoPlaceholder": "assets/images/shimaa.jpg",
      "hero.chipAi": "AI & ML",
      "hero.chipCs": "CS @ HTI",

      "about.title": "About Me",
      "about.subtitle": "AI & Machine Learning Enthusiast | NTI AI Course | Python",
      "about.p1":
        "I’m a Computer Science student with a growing passion for Artificial Intelligence and Machine Learning.",
      "about.p2":
        "My journey in technology is driven by curiosity, logical thinking, and a strong desire to turn ideas into real-world solutions.",
      "about.p3":
        "I’m currently a second-year Computer Science student at the Higher Technological Institute (HTI), where I’m building my foundation in programming, problem-solving, and computer science fundamentals.",
      "about.p4":
        "I believe that learning technology is not just about writing code; it’s about understanding problems, exploring different approaches, and building solutions that make a real difference.",
      "about.p5":
        "One of my projects is Smart Waste AI, where I applied Python and Machine Learning to explore how AI can contribute to solving real-world environmental challenges.",
      "about.p6":
        "I’m also continuously developing my knowledge through technical courses and hands-on projects, including my AI learning journey through Huawei HCIA-AI V4.0.",
      "about.p7":
        "I’m passionate about challenging myself, exploring new technologies, and growing into a skilled AI & Machine Learning professional.",
      "about.goal":
        "My goal is simple: Keep learning, keep building, and turn knowledge into impact.",
      "about.interestsHeading": "My technical interests include:",
      "about.interest1": "Python & C++",
      "about.interest2": "Machine Learning",
      "about.interest3": "Artificial Intelligence",
      "about.interest4": "SQL & Data Analysis",
      "about.factUniLabel": "Institute",
      "about.factUniValue": "HTI — Computer Science",
      "about.factFocusLabel": "Core Focus",
      "about.factFocusValue": "AI, ML & Data Analysis",
      "about.factCertLabel": "Certifications",
      "about.factCertValue": "Huawei HCIA-AI V4.0 & NTI",

      "education.title": "My Education",
      "education.institute": "Higher Technological Institute (HTI)",
      "education.degree": "Bachelor’s Degree in Computer Science",
      "education.badge": "Expected 2028",
      "education.levelLabel": "Academic Level",
      "education.levelValue": "Second Year",
      "education.gradLabel": "Expected Graduation",
      "education.gradValue": "2028",
      "education.gpaLabel": "GPA",
      "education.gpaValue": "Very Good (2.89)",
      "education.locationLabel": "Location",
      "education.locationValue": "Egypt",
      "education.interestsTitle": "Relevant Interests",
      "education.interestsText":
        "Artificial Intelligence, Machine Learning, Data Analysis, and Software Development.",

      "experience.title": "My Experience",
      "experience.projectsHeading": "AI & Machine Learning Projects",
      "experience.p1Title": "Smart Waste AI",
      "experience.p1Desc":
        "Applied Python and Machine Learning to explore AI-based solutions for environmental challenges.",
      "experience.p2Title": "AeroPulse AI",
      "experience.p2Point1":
        "Working on an aviation data analysis project focused on flight data.",
      "experience.p2Point2":
        "Exploring data analysis and Machine Learning techniques to extract insights and support predictive analysis.",
      "experience.trainingHeading": "Technical Training",
      "experience.t1Title": "HCIA-AI V4.0 – Huawei",
      "experience.t1Desc":
        "Huawei Certified ICT Associate – Artificial Intelligence foundational training program.",
      "experience.t2Title": "Machine Learning for Data Analysis – NTI",
      "experience.t2Desc":
        "National Telecommunication Institute (NTI) 120-hour hands-on training program in machine learning for data analysis.",

      "status.completed": "Completed",
      "status.inProgress": "In Progress",

      "skills.title": "My Skills",
      "skills.cat1": "Programming Languages",
      "skills.cat2": "AI & Machine Learning",
      "skills.cat3": "Data Analysis",
      "skills.cat4": "Core Skills",
      "skills.python": "Python",
      "skills.cpp": "C++",
      "skills.ml": "Machine Learning",
      "skills.ai": "Artificial Intelligence",
      "skills.sklearn": "Scikit-learn",
      "skills.sql": "SQL",
      "skills.pandas": "Pandas",
      "skills.numpy": "NumPy",
      "skills.matplotlib": "Matplotlib",
      "skills.problemSolving": "Problem Solving",
      "skills.logicalThinking": "Logical Thinking",
      "skills.dataAnalysisCore": "Data Analysis",
      "skills.criticalThinking": "Critical Thinking",

      "projects.title": "Featured Projects",
      "projects.p1Title": "Smart Waste AI",
      "projects.p1Desc":
        "A Machine Learning project using Python to explore intelligent solutions for waste management and environmental challenges.",
      "projects.p2Title": "AeroPulse AI",
      "projects.p2Desc":
        "An aviation data analysis project focused on flight data, extracting useful insights, and exploring predictive analysis using Machine Learning.",
      "projects.viewBtn": "View Project",
      "projects.githubBtn": "GitHub",
      "projects.linksPending": "Repository & demo links will be added soon.",

      "tech.python": "Python",
      "tech.ml": "Machine Learning",
      "tech.dataAnalysis": "Data Analysis",

      "services.title": "My Services",
      "services.s1Title": "Data Analysis",
      "services.s1Desc":
        "Analyzing datasets, cleaning data, and extracting meaningful insights to support better decisions.",
      "services.s2Title": "Machine Learning",
      "services.s2Desc":
        "Building and evaluating basic Machine Learning models to solve real-world problems.",
      "services.s3Title": "Data Visualization",
      "services.s3Desc":
        "Creating clear and informative visualizations to understand data and discover patterns.",
      "services.s4Title": "Python Development",
      "services.s4Desc":
        "Writing Python scripts to automate tasks and handle data efficiently.",
      "services.s5Title": "AI Solutions",
      "services.s5Desc":
        "Exploring and developing AI-powered solutions for practical challenges.",
      "services.s6Title": "SQL & Database Management",
      "services.s6Desc":
        "Working with databases, writing SQL queries, and retrieving useful information.",

      "feedback.title": "What People Say",
      "feedback.formTitle": "Leave Your Feedback",
      "feedback.nameLabel": "Your Name",
      "feedback.namePlaceholder": "Enter your name",
      "feedback.messageLabel": "Your Feedback",
      "feedback.messagePlaceholder": "Share your thoughts...",
      "feedback.submitBtn": "Submit Feedback",
      "feedback.localNote":
        "Note: Submitted feedback is saved locally in your browser (localStorage) for preview purposes and is not sent to a remote server or visible to other visitors.",
      "feedback.empty":
        "No feedback submitted in this browser yet. Be the first to leave a note!",

      "contact.headline": "Let’s Connect!",
      "contact.description":
        "I’m always open to new opportunities, collaborations, and exciting challenges in AI & Machine Learning.",
      "contact.gmailTitle": "Gmail",
      "contact.gmailDesc": "Send me an email anytime.",
      "contact.sendEmailBtn": "Send Email",
      "contact.whatsappTitle": "WhatsApp",
      "contact.whatsappDesc": "Quick replies on WhatsApp.",
      "contact.messageMeBtn": "Message Me",
      "contact.linkedinTitle": "LinkedIn",
      "contact.linkedinHandle": "Shimaa Elsayed Mansour",
      "contact.linkedinDesc": "Connect with me professionally.",
      "contact.linkedinBtn": "Visit LinkedIn",
      "contact.locationTitle": "Location",
      "contact.locationValue": "Egypt",
      "contact.locationDesc": "Available for remote & local collaborations.",

      "footer.name": "Shimaa Elsayed Mansour",
      "footer.role": "AI & Machine Learning Enthusiast",
      "footer.backToTop": "Back to Top",
      "footer.copyright": "© 2026 Shimaa Elsayed Mansour. All Rights Reserved.",

      // Dynamic UI & Validation Strings
      "ui.langSwitchText": "العربية",
      "ui.langSwitchAria": "Switch language to Arabic",
      "ui.themeToLight": "Switch to Light Mode",
      "ui.themeToDark": "Switch to Dark Mode",
      "ui.menuOpen": "Open Navigation Menu",
      "ui.menuClose": "Close Navigation Menu",
      "ui.errName": "Please enter your name (at least 2 characters).",
      "ui.errMessage": "Please enter your feedback message (at least 3 characters).",
      "ui.feedbackSuccess": "Thank you! Your feedback has been added and saved in this browser.",
      "ui.cvMissing":
        "CV file not found yet. Please place your PDF file at assets/cv.pdf.",
      "ui.socialNotSet":
        "Link not configured yet. Add the profile URL in js/script.js (PORTFOLIO_CONFIG.social).",
    },

    ar: {
      "meta.title": "شيماء السيد منصور | مهتمة بالذكاء الاصطناعي وتعلم الآلة",
      "meta.description":
        "الموقع الشخصي لشيماء السيد منصور — مهتمة بالذكاء الاصطناعي وتعلم الآلة وطالبة علوم الحاسب بالمعهد التكنولوجي العالي (HTI).",
      "a11y.skipToContent": "انتقل إلى المحتوى الرئيسي",

      "nav.brand": "شيماء منصور",
      "nav.home": "الرئيسية",
      "nav.about": "نبذة عني",
      "nav.education": "التعليم",
      "nav.experience": "الخبرات",
      "nav.skills": "المهارات",
      "nav.projects": "المشاريع",
      "nav.services": "الخدمات",
      "nav.feedback": "آراء الزوار",
      "nav.contact": "تواصل معي",

      "hero.greeting": "مرحباً، أنا",
      "hero.name": "شيماء السيد منصور",
      "hero.rolePrimary": "مهتمة بالذكاء الاصطناعي وتعلم الآلة",
      "hero.roleSecondary": "مهتمة بالذكاء الاصطناعي وتعلم الآلة | طالبة علوم حاسب",
      "hero.quote":
        "«تحويل الأفكار إلى حلول ذكية من خلال الذكاء الاصطناعي وتعلم الآلة.»",
      "hero.btnHire": "تواصل للتوظيف",
      "hero.btnProjects": "عرض المشاريع",
      "hero.btnCv": "تحميل السيرة الذاتية",
      "hero.photoPlaceholder": "assets/images/shimaa.jpg",
      "hero.chipAi": "الذكاء الاصطناعي",
      "hero.chipCs": "علوم الحاسب @ HTI",

      "about.title": "نبذة عني",
      "about.subtitle": "مهتمة بالذكاء الاصطناعي وتعلم الآلة | منحة NTI | بايثون",
      "about.p1":
        "أنا طالبة في علوم الحاسب ولدي شغف متنامٍ بالذكاء الاصطناعي وتعلم الآلة.",
      "about.p2":
        "رحلتي في عالم التقنية يقودها الفضول، والتفكير المنطقي، والرغبة القوية في تحويل الأفكار إلى حلول واقعية.",
      "about.p3":
        "أدرس حالياً في السنة الثانية بكلية علوم الحاسب في المعهد التكنولوجي العالي (HTI)، حيث أبني أساساً قوياً في البرمجة وحل المشكلات وأساسيات علوم الحاسب.",
      "about.p4":
        "أؤمن بأن تعلم التكنولوجيا لا يقتصر على كتابة الأكواد فحسب؛ بل يتعلق بفهم المشكلات، واستكشاف أساليب مختلفة، وبناء حلول تُحدث فرقاً حقيقياً.",
      "about.p5":
        "أحد مشاريعي هو Smart Waste AI، حيث طبّقت بايثون وتعلم الآلة لاستكشاف كيف يمكن للذكاء الاصطناعي المساهمة في حل التحديات البيئية الواقعية.",
      "about.p6":
        "كما أعمل باستمرار على تطوير معرفتي من خلال الدورات التقنية والمشاريع العملية، بما في ذلك رحلتي في تعلم الذكاء الاصطناعي عبر برنامج Huawei HCIA-AI V4.0.",
      "about.p7":
        "أنا شغوفة بتحدي نفسي، واستكشاف التقنيات الحديثة، والنمو لأصبح متخصصة متميزة في الذكاء الاصطناعي وتعلم الآلة.",
      "about.goal":
        "هدفي بسيط: الاستمرار في التعلم، والاستمرار في البناء، وتحويل المعرفة إلى أثر ملموس.",
      "about.interestsHeading": "تشمل اهتماماتي التقنية:",
      "about.interest1": "بايثون و C++",
      "about.interest2": "تعلم الآلة (Machine Learning)",
      "about.interest3": "الذكاء الاصطناعي (Artificial Intelligence)",
      "about.interest4": "SQL وتحليل البيانات",
      "about.factUniLabel": "المؤسسة التعليمية",
      "about.factUniValue": "HTI — علوم الحاسب",
      "about.factFocusLabel": "التركيز الأساسي",
      "about.factFocusValue": "الذكاء الاصطناعي وتعلم الآلة وتحليل البيانات",
      "about.factCertLabel": "التدريب والشهادات",
      "about.factCertValue": "Huawei HCIA-AI V4.0 و NTI",

      "education.title": "التعليم",
      "education.institute": "المعهد التكنولوجي العالي (HTI)",
      "education.degree": "بكالوريوس في علوم الحاسب",
      "education.badge": "التخرج المتوقع 2028",
      "education.levelLabel": "المستوى الأكاديمي",
      "education.levelValue": "الفرقة الثانية",
      "education.gradLabel": "سنة التخرج المتوقعة",
      "education.gradValue": "2028",
      "education.gpaLabel": "المعدل التراكمي (GPA)",
      "education.gpaValue": "جيد جداً (2.89)",
      "education.locationLabel": "الموقع",
      "education.locationValue": "مصر",
      "education.interestsTitle": "الاهتمامات ذات الصلة",
      "education.interestsText":
        "الذكاء الاصطناعي، تعلم الآلة، تحليل البيانات، وتطوير البرمجيات.",

      "experience.title": "الخبرات والتدريب",
      "experience.projectsHeading": "مشاريع الذكاء الاصطناعي وتعلم الآلة",
      "experience.p1Title": "Smart Waste AI",
      "experience.p1Desc":
        "تطبيق بايثون وتعلم الآلة لاستكشاف حلول قائمة على الذكاء الاصطناعي للتحديات البيئية.",
      "experience.p2Title": "AeroPulse AI",
      "experience.p2Point1":
        "العمل على مشروع لتحليل بيانات الطيران يركز على بيانات الرحلات الجوية.",
      "experience.p2Point2":
        "استكشاف تقنيات تحليل البيانات وتعلم الآلة لاستخلاص الرؤى ودعم التحليل التنبؤي.",
      "experience.trainingHeading": "التدريب التقني",
      "experience.t1Title": "HCIA-AI V4.0 – هواوي",
      "experience.t1Desc":
        "برنامج هواوي التدريبي المعتمد في أساسيات الذكاء الاصطناعي.",
      "experience.t2Title": "تعلم الآلة لتحليل البيانات – NTI",
      "experience.t2Desc":
        "برنامج تدريبي عملي لمدة 120 ساعة في تعلم الآلة لتحليل البيانات بالمعهد القومي للاتصالات (NTI).",

      "status.completed": "مكتمل",
      "status.inProgress": "قيد التنفيذ",

      "skills.title": "مهاراتي",
      "skills.cat1": "لغات البرمجة",
      "skills.cat2": "الذكاء الاصطناعي وتعلم الآلة",
      "skills.cat3": "تحليل البيانات",
      "skills.cat4": "المهارات الأساسية",
      "skills.python": "Python",
      "skills.cpp": "C++",
      "skills.ml": "تعلم الآلة (Machine Learning)",
      "skills.ai": "الذكاء الاصطناعي (Artificial Intelligence)",
      "skills.sklearn": "Scikit-learn",
      "skills.sql": "SQL",
      "skills.pandas": "Pandas",
      "skills.numpy": "NumPy",
      "skills.matplotlib": "Matplotlib",
      "skills.problemSolving": "حل المشكلات",
      "skills.logicalThinking": "التفكير المنطقي",
      "skills.dataAnalysisCore": "تحليل البيانات",
      "skills.criticalThinking": "التفكير النقدي",

      "projects.title": "المشاريع المميزة",
      "projects.p1Title": "Smart Waste AI",
      "projects.p1Desc":
        "مشروع تعلم آلة باستخدام لغة بايثون لاستكشاف حلول ذكية لإدارة النفايات ومواجهة التحديات البيئية.",
      "projects.p2Title": "AeroPulse AI",
      "projects.p2Desc":
        "مشروع لتحليل بيانات الطيران يركز على بيانات الرحلات الجوية، واستخلاص رؤى مفيدة، واستكشاف التحليل التنبؤي باستخدام تعلم الآلة.",
      "projects.viewBtn": "عرض المشروع",
      "projects.githubBtn": "GitHub",
      "projects.linksPending": "ستُضاف روابط المشروع والمستودع البرمجي قريباً.",

      "tech.python": "بايثون",
      "tech.ml": "تعلم الآلة",
      "tech.dataAnalysis": "تحليل البيانات",

      "services.title": "خدماتي",
      "services.s1Title": "تحليل البيانات",
      "services.s1Desc":
        "تحليل مجموعات البيانات وتنظيفها واستخلاص رؤى ذات قيمة لدعم اتخاذ قرارات أفضل.",
      "services.s2Title": "تعلم الآلة",
      "services.s2Desc":
        "بناء وتقييم نماذج تعلم الآلة الأساسية لحل مشكلات واقعية.",
      "services.s3Title": "تصور البيانات",
      "services.s3Desc":
        "إنشاء رسوم بيانية واضحة وغنية بالمعلومات لفهم البيانات واكتشاف الأنماط.",
      "services.s4Title": "تطوير بايثون",
      "services.s4Desc":
        "كتابة نصوص بايثون برمجية لأتمتة المهام ومعالجة البيانات بكفاءة.",
      "services.s5Title": "حلول الذكاء الاصطناعي",
      "services.s5Desc":
        "استكشاف وتطوير حلول مدعومة بالذكاء الاصطناعي للتحديات العملية.",
      "services.s6Title": "SQL وإدارة قواعد البيانات",
      "services.s6Desc":
        "العمل مع قواعد البيانات، وكتابة استعلامات SQL، واسترجاع المعلومات المفيدة.",

      "feedback.title": "آراء الزوار",
      "feedback.formTitle": "اترك رأيك",
      "feedback.nameLabel": "الاسم",
      "feedback.namePlaceholder": "أدخل اسمك",
      "feedback.messageLabel": "رأيك أو تعليقك",
      "feedback.messagePlaceholder": "شاركني رأيك...",
      "feedback.submitBtn": "إرسال الرأي",
      "feedback.localNote":
        "ملاحظة: يتم حفظ الآراء المرسلة محلياً في متصفحك (localStorage) للمعاينة فقط، ولا يتم إرسالها إلى خادم خارجي أو إظهارها للزوار الآخرين.",
      "feedback.empty":
        "لم يتم إرسال أي آراء في هذا المتصفح بعد. كن أول من يترك ملاحظة!",

      "contact.headline": "لنتواصل!",
      "contact.description":
        "أنا منفتحة دائماً على الفرص الجديدة والتعاون والتحديات المُلهمة في مجال الذكاء الاصطناعي وتعلم الآلة.",
      "contact.gmailTitle": "البريد الإلكتروني (Gmail)",
      "contact.gmailDesc": "راسلني عبر البريد الإلكتروني في أي وقت.",
      "contact.sendEmailBtn": "إرسال بريد",
      "contact.whatsappTitle": "واتساب",
      "contact.whatsappDesc": "ردود سريعة عبر واتساب.",
      "contact.messageMeBtn": "راسلني الآن",
      "contact.linkedinTitle": "لينكدإن (LinkedIn)",
      "contact.linkedinHandle": "شيماء السيد منصور",
      "contact.linkedinDesc": "تواصل معي مهنياً.",
      "contact.linkedinBtn": "زيارة الحساب",
      "contact.locationTitle": "الموقع",
      "contact.locationValue": "مصر",
      "contact.locationDesc": "متاحة للتعاون عن بُعد ومحلياً.",

      "footer.name": "شيماء السيد منصور",
      "footer.role": "مهتمة بالذكاء الاصطناعي وتعلم الآلة",
      "footer.backToTop": "العودة للأعلى",
      "footer.copyright": "© 2026 شيماء السيد منصور. جميع الحقوق محفوظة.",

      // Dynamic UI & Validation Strings
      "ui.langSwitchText": "English",
      "ui.langSwitchAria": "Switch language to English",
      "ui.themeToLight": "التبديل إلى الوضع الفاتح",
      "ui.themeToDark": "التبديل إلى الوضع الداكن",
      "ui.menuOpen": "فتح قائمة التنقل",
      "ui.menuClose": "إغلاق قائمة التنقل",
      "ui.errName": "يرجى إدخال الاسم (حرفان على الأقل).",
      "ui.errMessage": "يرجى كتابة رأيك (3 أحرف على الأقل).",
      "ui.feedbackSuccess": "شكراً لك! تمت إضافة رأيك وحفظه في هذا المتصفح.",
      "ui.cvMissing":
        "ملف السيرة الذاتية غير موجود بعد. يرجى وضع ملف PDF في المسار assets/cv.pdf.",
      "ui.socialNotSet":
        "لم يتم إضافة هذا الرابط بعد. يمكنك إضافته في ملف js/script.js ضمن PORTFOLIO_CONFIG.social.",
    },
  };

  /* ------------------------------------------------------------------------
     3. Application State & DOM References
     ------------------------------------------------------------------------ */
  let currentLang = "en";
  let currentTheme = "dark";
  let toastTimer = null;

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isFinePointer = () =>
    window.matchMedia("(pointer: fine)").matches;

  const getTranslation = (key) =>
    (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
    TRANSLATIONS.en[key] ||
    "";

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     4. Theme Management (Dark / Light)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const isDark = currentTheme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        getTranslation(isDark ? "ui.themeToLight" : "ui.themeToDark")
      );
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.theme);
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (_) {
      saved = "dark";
    }
    applyTheme(saved);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Internationalization (EN / AR + RTL / LTR)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const isArabic = currentLang === "ar";

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    try {
      localStorage.setItem(STORAGE_KEYS.lang, currentLang);
    } catch (_) {
      // Ignore storage failures
    }

    // Update text content for all [data-i18n] nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getTranslation(key);
      if (value) {
        el.textContent = value;
      }
    });

    // Update placeholders for [data-i18n-placeholder]
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = getTranslation(key);
      if (value) {
        el.setAttribute("placeholder", value);
      }
    });

    // Update meta description & document title
    document.title = getTranslation("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", getTranslation("meta.description"));
    }

    // Update language switch button label & aria
    const langBtn = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-label");
    if (langLabel) langLabel.textContent = getTranslation("ui.langSwitchText");
    if (langBtn) langBtn.setAttribute("aria-label", getTranslation("ui.langSwitchAria"));

    // Update theme & menu ARIA labels
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        getTranslation(currentTheme === "dark" ? "ui.themeToLight" : "ui.themeToDark")
      );
    }

    const menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute(
        "aria-label",
        getTranslation(isOpen ? "ui.menuClose" : "ui.menuOpen")
      );
    }

    // Re-render feedback timestamps in current locale
    renderFeedbackList();
  }

  function initLanguage() {
    let savedLang = "en";
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.lang);
      if (stored === "ar" || stored === "en") savedLang = stored;
    } catch (_) {
      savedLang = "en";
    }
    applyLanguage(savedLang);

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Configurable Social Links, Project Links, Profile Photo & CV Check
     ------------------------------------------------------------------------ */
  function initConfigurableLinks() {
    // Social links wiring
    document.querySelectorAll("[data-social]").forEach((link) => {
      const platform = link.getAttribute("data-social");
      const url = (PORTFOLIO_CONFIG.social[platform] || "").trim();

      if (url) {
        link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.removeAttribute("aria-disabled");
      } else {
        link.setAttribute("href", "#");
        link.removeAttribute("target");
        link.setAttribute("aria-disabled", "true");
        link.addEventListener("click", (event) => {
          event.preventDefault();
          showToast(getTranslation("ui.socialNotSet"));
        });
      }
    });

    // Project buttons wiring (hidden until real URLs are configured)
    Object.entries(PORTFOLIO_CONFIG.projects).forEach(([projectKey, urls]) => {
      const liveBtn = document.querySelector(
        `[data-project="${projectKey}"][data-link-type="live"]`
      );
      const gitBtn = document.querySelector(
        `[data-project="${projectKey}"][data-link-type="github"]`
      );
      const note = document.querySelector(`[data-project-note="${projectKey}"]`);

      let hasAnyLink = false;

      if (liveBtn && urls.live && urls.live.trim()) {
        liveBtn.setAttribute("href", urls.live.trim());
        liveBtn.hidden = false;
        hasAnyLink = true;
      }

      if (gitBtn && urls.github && urls.github.trim()) {
        gitBtn.setAttribute("href", urls.github.trim());
        gitBtn.hidden = false;
        hasAnyLink = true;
      }

      if (note) {
        note.hidden = hasAnyLink;
      }
    });
  }

  function initProfileImageFallback() {
    const img = document.getElementById("profile-img");
    const wrap = document.getElementById("profile-image-wrap");
    if (!img || !wrap) return;

    const showFallback = () => wrap.classList.add("is-fallback");
    const hideFallback = () => wrap.classList.remove("is-fallback");

    img.addEventListener("error", showFallback);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) hideFallback();
      else showFallback();
    });

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  }

  function initCvDownload() {
    const cvBtn = document.getElementById("download-cv-btn");
    if (!cvBtn) return;

    cvBtn.addEventListener("click", async (event) => {
      // Only probe with fetch when served over http(s) so file:// links remain native
      if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
        return;
      }

      event.preventDefault();
      try {
        const res = await fetch(PORTFOLIO_CONFIG.cvPath, { method: "HEAD" });
        if (res.ok) {
          const tempLink = document.createElement("a");
          tempLink.href = PORTFOLIO_CONFIG.cvPath;
          tempLink.download = "Shimaa_Elsayed_Mansour_CV.pdf";
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
        } else {
          showToast(getTranslation("ui.cvMissing"));
        }
      } catch (_) {
        showToast(getTranslation("ui.cvMissing"));
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Navigation Bar, Mobile Drawer, Scroll Progress & Active Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress-bar");
    const menuBtn = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const backdrop = document.getElementById("nav-backdrop");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const setMenuState = (open) => {
      if (!menuBtn || !navMenu || !backdrop) return;
      navMenu.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        getTranslation(open ? "ui.menuClose" : "ui.menuOpen")
      );
      document.body.style.overflow = open ? "hidden" : "";
    };

    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
        setMenuState(!isOpen);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => setMenuState(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuState(false);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    // Scroll progress + header shadow + active section spy
    const updateScrollState = () => {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 16);
      }

      if (progressBar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      // Active link highlighting
      const offset = (header ? header.offsetHeight : 76) + 90;
      let activeId = sections[0] ? sections[0].id : "home";

      for (const section of sections) {
        if (scrollY + offset >= section.offsetTop) {
          activeId = section.id;
        }
      }

      // Handle bottom of page cleanly
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        activeId = sections[sections.length - 1]?.id || activeId;
      }

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", isMatch);
      });
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    // Back to Top button
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Feedback Section (Backend-Ready Storage Adapter + LocalStorage)
     ------------------------------------------------------------------------ */
  // Replace these adapter methods with fetch() calls when connecting a real backend/API.
  const FeedbackStorageAdapter = {
    getAll() {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.feedback);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    },
    save(entry) {
      const items = this.getAll();
      const updated = [entry, ...items];
      try {
        localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(updated));
      } catch (_) {
        // Ignore storage quota errors
      }
      return updated;
    },
  };

  function formatFeedbackDate(isoString) {
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat(currentLang === "ar" ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(date);
    } catch (_) {
      return "";
    }
  }

  function renderFeedbackList() {
    const listEl = document.getElementById("feedback-list");
    const emptyEl = document.getElementById("feedback-empty");
    if (!listEl || !emptyEl) return;

    const entries = FeedbackStorageAdapter.getAll();
    listEl.innerHTML = "";

    if (entries.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    entries.forEach((item) => {
      const card = document.createElement("article");
      card.className = "glass-card feedback-card";

      const head = document.createElement("div");
      head.className = "feedback-card-head";

      const authorWrap = document.createElement("div");
      authorWrap.className = "feedback-author-wrap";

      const avatar = document.createElement("div");
      avatar.className = "feedback-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = (item.name || "?").trim().charAt(0).toUpperCase();

      const author = document.createElement("h4");
      author.className = "feedback-author";
      author.textContent = item.name;

      authorWrap.append(avatar, author);

      const dateEl = document.createElement("span");
      dateEl.className = "feedback-date";
      dateEl.textContent = formatFeedbackDate(item.createdAt);

      head.append(authorWrap, dateEl);

      const body = document.createElement("p");
      body.className = "feedback-text";
      body.textContent = item.message;

      card.append(head, body);
      listEl.appendChild(card);
    });
  }

  function initFeedbackForm() {
    const form = document.getElementById("feedback-form");
    const nameInput = document.getElementById("feedback-name");
    const messageInput = document.getElementById("feedback-message");
    const statusEl = document.getElementById("feedback-status");

    renderFeedbackList();
    if (!form || !nameInput || !messageInput || !statusEl) return;

    const setStatus = (type, message) => {
      statusEl.className = `form-status ${type ? `is-${type}` : ""}`;
      statusEl.textContent = message;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      if (name.length < 2) {
        setStatus("error", getTranslation("ui.errName"));
        nameInput.focus();
        return;
      }

      if (message.length < 3) {
        setStatus("error", getTranslation("ui.errMessage"));
        messageInput.focus();
        return;
      }

      FeedbackStorageAdapter.save({
        id: Date.now().toString(36),
        name,
        message,
        createdAt: new Date().toISOString(),
      });

      form.reset();
      renderFeedbackList();
      setStatus("success", getTranslation("ui.feedbackSuccess"));
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll-Triggered Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll(".reveal-up");
    if (revealEls.length === 0) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          if (delay > 0) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. Interactive Mouse Glow, Cursor Ring & Subtle Desktop Card Tilt
     ------------------------------------------------------------------------ */
  function initMouseInteractions() {
    if (prefersReducedMotion() || !isFinePointer()) return;

    const glow = document.getElementById("mouse-glow");
    const ring = document.getElementById("cursor-ring");

    let targetX = -500;
    let targetY = -500;
    let ringX = -500;
    let ringY = -500;
    let pointerActive = false;

    window.addEventListener(
      "mousemove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!pointerActive) {
          pointerActive = true;
          ringX = targetX;
          ringY = targetY;
          if (ring) ring.classList.add("is-visible");
        }
        if (glow) {
          glow.style.left = `${targetX}px`;
          glow.style.top = `${targetY}px`;
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      pointerActive = false;
      if (ring) ring.classList.remove("is-visible");
    });

    // Smooth cursor ring follow
    const animateCursor = () => {
      if (pointerActive && ring) {
        ringX += (targetX - ringX) * 0.2;
        ringY += (targetY - ringY) * 0.2;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    // Interactive cursor ring expansion on clickable elements
    const interactiveSelectors = "a, button, input, textarea, .project-card";
    document.addEventListener("mouseover", (event) => {
      if (!ring) return;
      ring.classList.toggle("is-active", Boolean(event.target.closest(interactiveSelectors)));
    });

    // Gentle 3D tilt on desktop cards
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = relX * 5.5;
        const rotateX = -relY * 5.5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Lightweight Floating Particles Canvas
     ------------------------------------------------------------------------ */
  function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    const getParticleColor = () => {
      const rgb = getComputedStyle(document.documentElement)
        .getPropertyValue("--particle-rgb")
        .trim();
      return rgb || "221, 174, 173";
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1024 ? 36 : 52;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 2 + 1.1,
      }));
    };

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const rgb = getParticleColor();
      const maxDist = 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.52)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(draw);

    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* ------------------------------------------------------------------------
     12. Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initConfigurableLinks();
    initProfileImageFallback();
    initCvDownload();
    initNavigation();
    initFeedbackForm();
    initScrollReveals();
    initMouseInteractions();
    initParticles();
  });
})();
