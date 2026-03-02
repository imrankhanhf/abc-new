const siteData = {
    // ---- TRANSLATIONS ----
    translations: {
        en: {
            "top-marquee": "Admissions Are Open - Apply Now! - Free Dakhla Jari Hy",
            "nav-home": "Home",
            "nav-about": "About Us",
            "nav-campuses": "Campuses",
            "nav-gallery": "Gallery",
            "slogan": "Knowledge is Power",
            "news-label": "LATEST NEWS",
            "hero-welcome": "Welcome to",
            "mission-text": '"To provide quality education and excellent training at an affordable cost. Our grade one student can read the newspaper."',
            "learn-more": "Learn More",
            "leadership-title": "Leadership & Vision",
            "founder-title": "Founder (Late)",
            "founder-desc": "A visionary leader who set the foundation for affordable and quality education for all.",
            "chairman-title": "Chairman",
            "chairman-desc": "Carrying forward the mission of excellence with dedication and modern educational approaches.",
            "campuses-title": "Our Branches (5 Campuses)",
            "parents-title": "Parents Comments",
            "gallery-title": "Media Gallery",
            "pic-gallery-btn": "Picture Gallery",
            "vid-gallery-btn": "Video Gallery"
        },
        ur: {
            "top-marquee": "مفت داخلہ جاری ہے - آج ہی رابطہ کریں!",
            "nav-home": "ہوم",
            "nav-about": "ہمارے بارے میں",
            "nav-campuses": "کیمپسز",
            "nav-gallery": "گیلری",
            "slogan": "علم ایک طاقت ہے",
            "news-label": "تازہ ترین خبریں",
            "hero-welcome": "خوش آمدید",
            "mission-text": '"کم پیسوں میں معیاری تعلیم اور بہترین تربیت کرنا ہے، ہمارا ون کلاس کا بچہ اخبار پڑھ سکتا ہے۔"',
            "learn-more": "مزید جانیں",
            "leadership-title": "قیادت اور وژن",
            "founder-title": "بانی (مرحوم)",
            "founder-desc": "ایک دور اندیش رہنما جنہوں نے سب کے لیے سستی اور معیاری تعلیم کی بنیاد رکھی۔",
            "chairman-title": "چیئرمین",
            "chairman-desc": "جدید تعلیمی طریقوں اور لگن کے ساتھ کمال کے مشن کو آگے بڑھا رہے ہیں۔",
            "campuses-title": "ہماری برانچیں (5 کیمپس)",
            "parents-title": "والدین کے تاثرات",
            "gallery-title": "میڈیا گیلری",
            "pic-gallery-btn": "تصویری گیلری",
            "vid-gallery-btn": "ویڈیو گیلری"
        },
        ru: {
            "top-marquee": "Free Dakhla Jari Hy - Aaj hi rabta karein!",
            "nav-home": "Home",
            "nav-about": "Hamare Baray Mein",
            "nav-campuses": "Campuses",
            "nav-gallery": "Gallery",
            "slogan": "Knowledge is Power",
            "news-label": "TAZA TAREEN KHABRAIN",
            "hero-welcome": "Khush Amadeed",
            "mission-text": '"Kam pesoon mein miari taleem aur behtreen tarbiyat. Hamara one class ka bacha akhbar parh sakta hai."',
            "learn-more": "Mazeed Janein",
            "leadership-title": "Qayadat Aur Vision",
            "founder-title": "Baani (Marhoom)",
            "founder-desc": "Aik door andesh rehnuma jinhon ne sab ke liye sasti aur mayari taleem ki buniyad rakhi.",
            "chairman-title": "Chairman",
            "chairman-desc": "Jadeed taleemi tariqon aur lagan ke sath kamal ke mission ko aagay barha rahay hain.",
            "campuses-title": "Hamari Branches (5 Campuses)",
            "parents-title": "Walden Ke Tasurat",
            "gallery-title": "Media Gallery",
            "pic-gallery-btn": "Tasweeri Gallery",
            "vid-gallery-btn": "Video Gallery"
        }
    },

    // ---- NEWS SETTINGS ----
    // You can add or remove news here. Set an endDate in "YYYY-MM-DD" format.
    // The news will automatically stop sliding after the endDate passes.
    news: [
        {
            id: 1,
            text_ur: "مفت داخلہ جاری ہے، آج ہی رابطہ کریں!",
            text_en: "Admissions are Open, Contact us today!",
            text_ru: "Free Dakhla Jari Hy, Aaj hi rabta karein!",
            endDate: "2026-12-31"
        },
        {
            id: 2,
            text_ur: "سالانہ سپورٹس گالا اگلے ماہ شیڈول ہے۔",
            text_en: "Annual Sports Gala is scheduled for next month.",
            text_ru: "Salana Sports Gala aglay mah schedule hai.",
            endDate: "2026-05-15"
        },
        {
            id: 3,
            text_ur: "والدین اور اساتذہ کی میٹنگ اس ہفتے ہوگی۔",
            text_en: "Parent-Teacher meeting will be held this Saturday.",
            text_ru: "Walden aur Asatiza ki meeting is haftay hogi.",
            endDate: "2026-03-10"
        }
    ],

    // ---- PICTURE GALLERY ----
    // Save your .jpg or .png pictures inside the "Alzahab web pictures" folder.
    // Name them exactly like this: 1.jpg, 2.jpg, 3.jpg ... 
    // And add their exact names inside this list below:
    galleryImages: [
        "https://via.placeholder.com/600x400/003366/ffffff?text=Add+Picture+1.jpg",
        "https://via.placeholder.com/600x400/004d99/ffffff?text=Add+Picture+2.jpg",
        "Alzahab web pictures/1.jpg",
        "Alzahab web pictures/2.jpg",
        "Alzahab web pictures/3.jpg"
    ],

    // ---- VIDEO GALLERY ----
    // Save your .mp4 videos inside the "Alzahab web video" folder.
    // Name them exactly like this: 1.mp4, 2.mp4, 3.mp4 ... 
    // And add their exact names inside this list below:
    galleryVideos: [
        "Alzahab web video/1.mp4",
        "Alzahab web video/2.mp4",
        "Alzahab web video/3.mp4"
    ],

    // ---- PARENT COMMENTS ----
    // You can add parent testimonials here.
    parentComments: [
        {
            name_en: "Ali Raza",
            text_en: "High-quality education at low cost, the school management is very good.",
            name_ur: "علی رضا",
            text_ur: "کم پیسوں میں اعلیٰ معیار کی تعلیم، سکول کی انتظامیہ بہت اچھی ہے۔",
            name_ru: "Ali Raza",
            text_ru: "Kam pesoon mein aala mayar ki taleem, school ki management bohat achi hai."
        },
        {
            name_en: "Saba Tariq",
            text_en: "My son is in class one and he can actually read the newspaper now. So happy!",
            name_ur: "صبا طارق",
            text_ur: "میرا بیٹا کلاس ون میں ہے اور واقعی اب وہ اخبار پڑھ سکتا ہے۔ بہت خوشی ہوئی!",
            name_ru: "Saba Tariq",
            text_ru: "Mera beta class one mein hai aur waqai ab wo akhbar parh sakta hai. Bohat khushi hui!"
        },
        {
            name_en: "Muhammad Usman",
            text_en: "The excellent training and hard work of the teachers is truly praiseworthy.",
            name_ur: "محمد عثمان",
            text_ur: "بہترین تربیت اور اساتذہ کی محنت واقعی قابلِ تعریف ہے۔",
            name_ru: "Muhammad Usman",
            text_ru: "Behtreen tarbiyat aur asatiza ki mehnat waqai qabil-e-tareef hai."
        }
    ]
};
