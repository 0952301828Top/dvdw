'use strict';

/* ═══════════════════════════════════════════════════════
   TRANSLATIONS — EN / TH / ZH
═══════════════════════════════════════════════════════ */
const translations = {
  en: {
    'nav.services':'Services','nav.programs':'Programs','nav.doctors':'Our Doctors',
    'nav.stories':'Stories','nav.education':'Education','nav.contact':'Contact','nav.bookNow':'Book Now',

    'hero.tag':'Traditional · Evidence-Based · Compassionate',
    'hero.title':'Holistic Healing','hero.titleAccent':'for Modern Life',
    'hero.subtitle':'Rooted in 3,000 years of wisdom. Guided by modern science.<br>We restore balance — body, mind, and spirit.',
    'hero.bookBtn':'Book a Consultation','hero.exploreBtn':'Explore Treatments',
    'hero.stat1':'Years of Practice','hero.stat2':'Patients Helped','hero.stat3':'Satisfaction Rate',
    'hero.scroll':'Scroll to explore',

    'trust.moh':'Ministry of Health Certified','trust.practitioners':'Licensed TCM Practitioners',
    'trust.insurance':'Insurance Accepted','trust.gmp':'GMP-Certified Herbal Pharmacy',
    'trust.rating':'4.9 ★ Google Rating',

    'services.tag':'Core Treatments','services.title':'Ancient Arts,<br>Modern Precision',
    'services.subtitle':'Each treatment is tailored to your unique constitution — no two patients receive identical care.',

    'acu.badge':'Most Popular','acu.title':'Acupuncture Therapy','acu.meridianLabel':'Meridian Points',
    'acu.lead':'Restore the flow of <em>Qi</em> (vital energy) through scientifically validated meridian stimulation — reducing pain and promoting deep healing.',
    'acu.h4a':'How Meridians Work',
    'acu.p1':'Your body has 12 primary meridian channels — energy highways connecting organs, muscles, and tissues. When Qi stagnates, pain and illness arise. Our certified practitioners insert ultra-fine needles at precisely mapped acupoints to clear blockages and restore balance.',
    'acu.h4b':'Conditions We Address',
    'acu.c1':'Chronic back, neck & joint pain','acu.c2':'Migraines & tension headaches',
    'acu.c3':'Anxiety, stress & insomnia','acu.c4':'Digestive disorders & IBS',
    'acu.c5':'Hormonal imbalances','acu.c6':'Post-operative recovery',
    'acu.science':'<strong>Evidence-based:</strong> Clinical studies show acupuncture increases endorphin release by up to 27% and modulates the autonomic nervous system for lasting pain relief.',
    'acu.time':'45–60 min','acu.price':'From ฿1,200','acu.sessions':'6-session packages available','acu.btn':'Book Acupuncture',

    'cup.title':'Cupping Therapy',
    'cup.lead':'Harness the power of therapeutic suction to accelerate detoxification, release fascia, and restore peak muscle performance.',
    'cup.h4a':'Detox & Recovery',
    'cup.p1':'Our glass and silicone cups create negative pressure that lifts soft tissue, dramatically increasing local blood circulation. This flushes metabolic waste, lactic acid, and inflammatory markers from deep muscle layers — offering relief that massage cannot reach.',
    'cup.h4b':'Muscle Recovery Benefits',
    'cup.c1':'Deep myofascial release','cup.c2':'Reduced DOMS after intense workouts',
    'cup.c3':'Improved range of motion','cup.c4':'Scar tissue breakdown','cup.c5':'Enhanced lymphatic drainage',
    'cup.type1':'Dry Cupping','cup.type2':'Wet Cupping','cup.type3':'Fire Cupping','cup.type4':'Flash Cupping',
    'cup.time':'30–45 min','cup.price':'From ฿900','cup.note':'Marks fade in 7–10 days','cup.btn':'Book Cupping',

    'herb.title':'Chinese Herbal Medicine',
    'herb.lead':'Bespoke herbal prescriptions formulated for your individual constitution — precise, potent, and GMP-certified for purity and safety.',
    'herb.h4a':'Bespoke Prescriptions',
    'herb.p1':'After a thorough diagnostic consultation — pulse reading, tongue analysis, and health history — your doctor composes a formula from our in-house pharmacy of 300+ premium herbs. Each prescription evolves as your condition improves.',
    'herb.h4b':'Extract Powder Convenience',
    'herb.p2':'Our concentrated extract powders dissolve instantly in warm water — all the potency of raw decoctions without hours of preparation. Lab-tested for heavy metals, pesticides, and microbial contaminants.',
    'herb.f1':'Raw Decoction','herb.f1sub':'Traditional & most potent',
    'herb.f2':'Extract Granules','herb.f2sub':'Convenient daily dosing',
    'herb.f3':'Patent Pills','herb.f3sub':'Travel-friendly classics',
    'herb.time':'Consult: 45 min','herb.price':'From ฿1,500 / formula','herb.btn':'Book Herbal Consult',

    'prog.tag':'Specialized Programs','prog.title':'Targeted Healing<br>Pathways',
    'prog.subtitle':'Comprehensive multi-modal programs combining acupuncture, herbs, and lifestyle coaching.',
    'prog.office.badge':'Most Requested','prog.office.title':'Office Syndrome',
    'prog.office.desc':'Comprehensive rehabilitation for desk workers suffering from chronic neck pain, upper back tension, carpal tunnel, eye strain, and tech-neck posture damage.',
    'prog.office.f1':'Trigger point acupuncture','prog.office.f2':'Cupping for thoracic release',
    'prog.office.f3':'Ergonomic consultation','prog.office.f4':'Qi-Gong movement prescription',
    'prog.office.f5':'Anti-inflammatory herbal formula',
    'prog.office.duration':'8-week program','prog.office.price':'From ฿8,500','prog.office.btn':'Learn More & Book',
    'prog.fertility.badge':'Specialized Care','prog.fertility.title':'Fertility Support',
    'prog.fertility.desc':'A holistic program supporting natural conception and IVF success — balancing hormones, improving uterine blood flow, and reducing stress through the fertility journey.',
    'prog.fertility.f1':'Hormonal balance acupuncture','prog.fertility.f2':'Uterine warming moxibustion',
    'prog.fertility.f3':'Sperm quality herbal support','prog.fertility.f4':'IVF pre/post transfer protocol',
    'prog.fertility.f5':'Nutritional TCM guidance','prog.fertility.f6':'Emotional support sessions',
    'prog.fertility.duration':'3–6 month program','prog.fertility.price':'From ฿15,000','prog.fertility.btn':'Begin Your Journey',
    'prog.aging.badge':'Luxury Wellness','prog.aging.title':'Anti-Aging Program',
    'prog.aging.desc':'Rejuvenate from within using time-honored Jing (essence) cultivation techniques combined with modern cosmetic acupuncture for radiant skin and vitality.',
    'prog.aging.f1':'Facial cosmetic acupuncture','prog.aging.f2':'Gua Sha lymphatic sculpting',
    'prog.aging.f3':'Kidney Jing tonifying herbs','prog.aging.f4':'Collagen-boosting protocol',
    'prog.aging.f5':'Anti-inflammatory lifestyle plan',
    'prog.aging.duration':'12-session program','prog.aging.price':'From ฿18,000','prog.aging.btn':'Book Consultation',

    'about.tag':'Our Practitioners','about.title':'Meet Your<br>Healing Team',
    'about.subtitle':'Our doctors combine classical TCM training with modern medical understanding to deliver safe, effective, personalized care.',
    'dr.specializes':'Specializes in:','cert.pain':'Pain Mgmt. Fellowship',
    'dr.chen.title':'Chief TCM Physician · Acupuncture Specialist',
    'dr.chen.bio':'With 18 years of clinical experience spanning Beijing, Taiwan, and Southeast Asia, Dr. Chen specializes in pain management and neurological conditions. Her integrative approach blends classical pulse diagnosis with evidence-based protocols.',
    'dr.chen.specialties':'Chronic pain · Migraine · Post-stroke recovery · Insomnia',
    'dr.liang.title':'Senior Herbalist · Fertility & Women\'s Health',
    'dr.liang.bio':'Dr. Liang is internationally recognized for her work in reproductive medicine and women\'s health. She has helped hundreds of couples achieve successful pregnancies and works closely with IVF clinics throughout the region.',
    'dr.liang.specialties':'Fertility · PCOS · Endometriosis · Menopause · Postpartum care',
    'dr.tanaka.title':'TCM Sports Medicine · Cupping Specialist',
    'dr.tanaka.bio':'Formerly the TCM physician for a regional athletics team, Dr. Tanaka brings elite sports medicine expertise to everyday patients. He integrates cupping, Tui Na, and electro-acupuncture for rapid musculoskeletal recovery.',
    'dr.tanaka.specialties':'Sports injuries · Office syndrome · Anti-aging · Skin health',

    'testi.tag':'Patient Stories','testi.title':'Real People,<br>Real Healing',
    'testi.verified':'Verified Patient','testi.based':'Based on 312 reviews','testi.allReviews':'Read All Reviews',
    'testi.role.patient1':'Chronic Back Pain Patient','testi.role.patient2':'Fertility Program',
    'testi.role.patient3':'Marathon Runner, 34','testi.role.patient4':'Software Engineer, 29',
    'testi.role.patient5':'Business Executive, 48',
    'testi.tx1':'Acupuncture · 6-session package','testi.tx2':'Fertility Support Program',
    'testi.tx3':'Cupping Therapy · Sports Recovery','testi.tx4':'Office Syndrome Program','testi.tx5':'Anti-Aging Program',

    'book.tag':'Appointments','book.title':'Book Your<br>Consultation',
    'book.desc':'Your healing journey begins with a comprehensive 45-minute initial consultation where we assess your constitution, health history, and goals.',
    'book.f1title':'Personalized Assessment','book.f1sub':'Pulse & tongue diagnosis included',
    'book.f2title':'Treatment Plan','book.f2sub':'Custom roadmap for your condition',
    'book.f3title':'Flexible Scheduling','book.f3sub':'Mon–Sat, 9am–7pm · Emergency slots available',
    'book.prefer':'Prefer to speak with us first?','book.formTitle':'Request Appointment',
    'book.firstName':'First Name *','book.lastName':'Last Name *',
    'book.phone':'Phone / WhatsApp *','book.email':'Email',
    'book.service':'Service of Interest *','book.selectService':'Select a service…',
    'book.individual':'Individual Treatments','book.programs':'Specialized Programs',
    'book.date':'Preferred Date *','book.time':'Preferred Time *','book.selectTime':'Select time…',
    'book.notes':'Health Concerns / Notes','book.notesPlaceholder':'Briefly describe your main health concerns or questions…',
    'book.newPatient':'I am a new patient','book.submitBtn':'Confirm Appointment Request',
    'book.privacyNote':'Your information is private and secure. We will confirm within 24 hours.',
    'book.successTitle':'Appointment Requested!','book.successGreet':'Thank you,',
    'book.successMsg':'Our team will contact you within a few hours to confirm your appointment. Check your WhatsApp or email.',
    'book.backBtn':'Explore Our Services',
    'book.firstName.ph':'Your first name','book.lastName.ph':'Your last name',
    'book.phone.ph':'091-745-8589','book.email.ph':'your@email.com',
    'opt.acupuncture':'Acupuncture','opt.cupping':'Cupping Therapy','opt.herbal':'Chinese Herbal Medicine',
    'opt.moxibustion':'Moxibustion','opt.tuina':'Tui Na Massage','opt.guasha':'Gua Sha',
    'opt.office':'Office Syndrome Program','opt.fertility':'Fertility Support Program',
    'opt.antiaging':'Anti-Aging Program','opt.consult':'General Consultation (Unsure)',

    'blog.tag':'TCM Education Hub','blog.title':'Learn &<br>Understand',
    'blog.subtitle':'Evidence-based articles and videos to deepen your understanding of Traditional Chinese Medicine.',
    'blog.searchPh':'Search topics: insomnia, fertility, cupping, stress…','blog.searchBtn':'Search',
    'blog.new':'New','blog.filterAll':'All','blog.filterAcu':'Acupuncture',
    'blog.filterHerbs':'Herbal Medicine','blog.filterWellness':'Wellness','blog.filterResearch':'Research',
    'blog.readMore':'Read Article','blog.viewAll':'View All Articles','blog.subscribe':'Subscribe to Newsletter',
    'blog.a1.title':'How Acupuncture Rewires Your Brain\'s Pain Response',
    'blog.a1.desc':'New neuroimaging studies reveal how acupuncture modulates the default mode network and reduces chronic pain sensitization at the neurological level.',
    'blog.a2.title':'TCM for Insomnia: Beyond Counting Sheep',
    'blog.a2.desc':'Discover how Heart-Kidney disharmony — a core TCM pattern — maps onto modern sleep science, and which acupuncture points and herbs restore restorative sleep.',
    'blog.a3.title':'2025 Meta-Analysis: Acupuncture vs. Pharmaceutical Pain Relief',
    'blog.a3.desc':'A landmark review of 54 RCTs across 13,000 patients confirms acupuncture\'s superiority for chronic musculoskeletal pain with significantly fewer adverse effects.',
    'blog.a4.title':'Adaptogens in TCM: Ashwagandha vs. Astragalus for Stress',
    'blog.a4.desc':'Both are celebrated stress adaptogens, but their mechanisms differ significantly. Understanding which suits your constitution can make all the difference.',
    'blog.a5.title':'TCM & IVF: How to Maximize Your Transfer Success Rate',
    'blog.a5.desc':'Our clinical data shows a 38% improvement in IVF implantation rates when patients follow a structured TCM protocol in the 3 months prior to retrieval.',
    'blog.a6.title':'Electroacupuncture for Neuropathic Pain: A Patient Guide',
    'blog.a6.desc':'Combining traditional needling with micro-current stimulation amplifies therapeutic effects for diabetic neuropathy, sciatica, and post-herpetic neuralgia.',

    'contact.tag':'Find Us','contact.title':'Visit Our Clinic',
    'contact.address':'123 Sukhumvit Soi 31<br>Watthana, Bangkok 10110<br>Thailand',
    'contact.hoursLabel':'Opening Hours',
    'contact.hours':'Monday – Friday: 9:00 AM – 7:00 PM<br>Saturday: 9:00 AM – 5:00 PM<br>Sunday: Closed',
    'contact.phoneLabel':'Phone & WhatsApp','contact.emailLabel':'Email',
    'contact.transport':'Getting Here',
    'contact.bts':'<strong>BTS:</strong> Phrom Phong Station (Exit 3, 5 min walk)',
    'contact.parking':'<strong>Parking:</strong> Free parking available in building',
    'contact.directions':'Get Directions',

    'footer.desc':'Rooted in ancient wisdom, guided by modern science. Compassionate healing for the whole person.',
    'footer.treatments':'Treatments','footer.clinic':'Clinic','footer.quickbook':'Quick Book',
    'footer.hours':'Mon–Fri: 9AM–7PM<br>Saturday: 9AM–5PM',
    'footer.cert':'Ministry of Health Licensed',
    'footer.disclaimer':'For medical emergencies, please call 1669 or visit your nearest hospital.',
    'footer.rights':'© 2025 ZenRoot TCM Clinic. All rights reserved.',
    'footer.privacy':'Privacy Policy','footer.terms':'Terms of Service','footer.cookies':'Cookie Policy',
    'footer.acupuncture':'Acupuncture','footer.cupping':'Cupping Therapy','footer.herbal':'Chinese Herbal Medicine',
    'footer.office':'Office Syndrome','footer.fertility':'Fertility Support','footer.antiaging':'Anti-Aging',
    'footer.doctors':'Our Doctors','footer.stories':'Patient Stories','footer.education':'Education Hub',
    'footer.contactmap':'Contact & Map','footer.faq':'FAQ','footer.insurance':'Insurance Partners',
    'footer.bookBtn':'Book Appointment',
    'cookie.text':'We use cookies to personalize your experience and analyze website traffic.',
    'cookie.learn':'Learn more','cookie.accept':'Accept','cookie.decline':'Decline',
    'float.chat':'Chat with us',
  },

  /* ─── THAI ─── */
  th: {
    'nav.services':'บริการของเรา','nav.programs':'โปรแกรมพิเศษ','nav.doctors':'แพทย์ผู้เชี่ยวชาญ',
    'nav.stories':'เรื่องราวผู้ป่วย','nav.education':'บทความสุขภาพ','nav.contact':'ติดต่อเรา','nav.bookNow':'จองนัดหมาย',

    'hero.tag':'ดั้งเดิม · มีหลักฐานรองรับ · ใส่ใจผู้ป่วย',
    'hero.title':'การรักษาแบบองค์รวม','hero.titleAccent':'สำหรับชีวิตยุคใหม่',
    'hero.subtitle':'หยั่งรากลึกในภูมิปัญญา 3,000 ปี นำทางด้วยวิทยาศาสตร์สมัยใหม่<br>เราฟื้นฟูสมดุล — กาย ใจ และจิตวิญญาณ',
    'hero.bookBtn':'จองการปรึกษา','hero.exploreBtn':'สำรวจการรักษา',
    'hero.stat1':'ปีแห่งประสบการณ์','hero.stat2':'ผู้ป่วยที่รักษาแล้ว','hero.stat3':'ความพึงพอใจ',
    'hero.scroll':'เลื่อนลงเพื่อดูเพิ่มเติม',

    'trust.moh':'รับรองโดยกระทรวงสาธารณสุข','trust.practitioners':'แพทย์แผนจีนที่ได้รับใบอนุญาต',
    'trust.insurance':'รับประกันสุขภาพ','trust.gmp':'ร้านยาสมุนไพรมาตรฐาน GMP',
    'trust.rating':'คะแนน Google 4.9 ★',

    'services.tag':'การรักษาหลัก','services.title':'ศิลปะโบราณ<br>ความแม่นยำสมัยใหม่',
    'services.subtitle':'การรักษาแต่ละอย่างถูกปรับให้เหมาะกับสรีระของคุณ ไม่มีผู้ป่วยสองคนที่ได้รับการดูแลเหมือนกัน',

    'acu.badge':'ยอดนิยม','acu.title':'การฝังเข็ม','acu.meridianLabel':'จุดเส้นลมปราณ',
    'acu.lead':'ฟื้นฟูการไหลเวียนของ <em>ชี่</em> (พลังงานชีวิต) ผ่านการกระตุ้นเส้นลมปราณที่ได้รับการพิสูจน์ทางวิทยาศาสตร์ — ลดความเจ็บปวดและส่งเสริมการรักษาเชิงลึก',
    'acu.h4a':'เส้นลมปราณทำงานอย่างไร',
    'acu.p1':'ร่างกายของคุณมีเส้นลมปราณหลัก 12 เส้น — ทางหลวงพลังงานที่เชื่อมต่ออวัยวะ กล้ามเนื้อ และเนื้อเยื่อ เมื่อชี่ติดขัด ความเจ็บปวดและความเจ็บป่วยจึงเกิดขึ้น แพทย์ผู้เชี่ยวชาญของเราแทงเข็มที่บางเฉียบอย่างแม่นยำที่จุดฝังเข็มที่ถูกต้อง เพื่อระบายการอุดตันและฟื้นฟูสมดุล',
    'acu.h4b':'อาการที่เราดูแล',
    'acu.c1':'ปวดหลัง คอ และข้อต่อเรื้อรัง','acu.c2':'ไมเกรนและปวดศีรษะตึงเครียด',
    'acu.c3':'วิตกกังวล เครียด และนอนไม่หลับ','acu.c4':'ความผิดปกติของระบบย่อยอาหารและลำไส้แปรปรวน',
    'acu.c5':'ความไม่สมดุลของฮอร์โมน','acu.c6':'การฟื้นฟูหลังผ่าตัด',
    'acu.science':'<strong>หลักฐานทางวิทยาศาสตร์:</strong> การศึกษาทางคลินิกแสดงให้เห็นว่าการฝังเข็มเพิ่มการหลั่งเอนดอร์ฟินได้ถึง 27% และควบคุมระบบประสาทอัตโนมัติเพื่อบรรเทาความเจ็บปวดอย่างยั่งยืน',
    'acu.time':'45–60 นาที','acu.price':'เริ่มต้น ฿1,200','acu.sessions':'มีแพ็กเกจ 6 ครั้ง','acu.btn':'จองฝังเข็ม',

    'cup.title':'การครอบแก้ว',
    'cup.lead':'ใช้พลังของการดูดเพื่อการรักษา เพื่อเร่งการล้างพิษ คลายพังผืด และฟื้นฟูสมรรถภาพกล้ามเนื้อ',
    'cup.h4a':'การล้างพิษและฟื้นฟู',
    'cup.p1':'แก้วและซิลิโคนของเราสร้างแรงดันลบที่ยกเนื้อเยื่ออ่อนขึ้น เพิ่มการไหลเวียนเลือดในบริเวณนั้นอย่างมาก ซึ่งช่วยล้างของเสียจากเมตาบอลิซึม กรดแลกติก และสารก่อการอักเสบออกจากชั้นกล้ามเนื้อที่ลึก',
    'cup.h4b':'ประโยชน์ต่อการฟื้นฟูกล้ามเนื้อ',
    'cup.c1':'คลายพังผืดลึก','cup.c2':'ลดอาการปวดกล้ามเนื้อหลังออกกำลังกาย',
    'cup.c3':'เพิ่มพิสัยการเคลื่อนไหว','cup.c4':'สลายพังผืดเป็นแผลเป็น','cup.c5':'เพิ่มประสิทธิภาพระบบน้ำเหลือง',
    'cup.type1':'ครอบแก้วแบบแห้ง','cup.type2':'ครอบแก้วแบบเปียก','cup.type3':'ครอบแก้วแบบไฟ','cup.type4':'ครอบแก้วแบบแฟลช',
    'cup.time':'30–45 นาที','cup.price':'เริ่มต้น ฿900','cup.note':'รอยจะหายภายใน 7–10 วัน','cup.btn':'จองครอบแก้ว',

    'herb.title':'ยาสมุนไพรจีน',
    'herb.lead':'สูตรยาสมุนไพรที่ปรุงเฉพาะบุคคล เหมาะกับสรีระของคุณ — แม่นยำ มีประสิทธิภาพ และผ่านการรับรองมาตรฐาน GMP',
    'herb.h4a':'ตำรับยาเฉพาะบุคคล',
    'herb.p1':'หลังจากการวินิจฉัยอย่างละเอียด — การอ่านชีพจร การตรวจลิ้น และประวัติสุขภาพ — แพทย์จะปรุงยาจากร้านยาภายในที่มีสมุนไพรพรีเมียมกว่า 300 ชนิด ตำรับยาแต่ละอันจะปรับเปลี่ยนตามความก้าวหน้าของอาการ',
    'herb.h4b':'ความสะดวกของผงสกัด',
    'herb.p2':'ผงสกัดเข้มข้นของเราละลายได้ทันทีในน้ำอุ่น — มีประสิทธิภาพเทียบเท่ายาต้มแบบดั้งเดิมโดยไม่ต้องเสียเวลาเตรียม ผ่านการทดสอบห้องปฏิบัติการสำหรับโลหะหนัก สารกำจัดศัตรูพืช และเชื้อจุลินทรีย์',
    'herb.f1':'ยาต้มดิบ','herb.f1sub':'แบบดั้งเดิมและมีประสิทธิภาพสูงสุด',
    'herb.f2':'ผงสกัด','herb.f2sub':'สะดวกสำหรับการใช้รายวัน',
    'herb.f3':'ยาเม็ดสำเร็จรูป','herb.f3sub':'พกพาสะดวก',
    'herb.time':'ปรึกษา: 45 นาที','herb.price':'เริ่มต้น ฿1,500 / ตำรับ','herb.btn':'จองปรึกษาสมุนไพร',

    'prog.tag':'โปรแกรมพิเศษ','prog.title':'เส้นทางการรักษา<br>เฉพาะทาง',
    'prog.subtitle':'โปรแกรมแบบบูรณาการที่ผสมผสานการฝังเข็ม ยาสมุนไพร และคำแนะนำด้านการดำเนินชีวิต',
    'prog.office.badge':'ยอดนิยมที่สุด','prog.office.title':'ออฟฟิศซินโดรม',
    'prog.office.desc':'การฟื้นฟูครบถ้วนสำหรับผู้ทำงานนั่งโต๊ะที่มีอาการปวดคอเรื้อรัง ความตึงเครียดที่หลังส่วนบน โรคอุโมงค์ข้อมือ ตาล้า และท่าทางผิดปกติจากการใช้เทคโนโลยี',
    'prog.office.f1':'การฝังเข็มที่จุดกดเจ็บ','prog.office.f2':'ครอบแก้วเพื่อคลายกระดูกอก',
    'prog.office.f3':'คำปรึกษาด้านการยศาสตร์','prog.office.f4':'การออกกำลังกายชี่กง',
    'prog.office.f5':'สูตรยาสมุนไพรต้านการอักเสบ',
    'prog.office.duration':'โปรแกรม 8 สัปดาห์','prog.office.price':'เริ่มต้น ฿8,500','prog.office.btn':'ดูเพิ่มเติมและจอง',
    'prog.fertility.badge':'การดูแลเฉพาะทาง','prog.fertility.title':'โปรแกรมเพิ่มโอกาสมีบุตร',
    'prog.fertility.desc':'โปรแกรมแบบองค์รวมที่สนับสนุนการตั้งครรภ์ตามธรรมชาติและความสำเร็จของ IVF — สร้างสมดุลฮอร์โมน ปรับปรุงการไหลเวียนเลือดในมดลูก และลดความเครียดตลอดการเดินทางสู่การมีบุตร',
    'prog.fertility.f1':'การฝังเข็มสมดุลฮอร์โมน','prog.fertility.f2':'การรมยาอุ่นมดลูก',
    'prog.fertility.f3':'สมุนไพรเพิ่มคุณภาพอสุจิ','prog.fertility.f4':'โปรโตคอลก่อน/หลังการย้ายตัวอ่อน IVF',
    'prog.fertility.f5':'คำแนะนำโภชนาการตามหลัก TCM','prog.fertility.f6':'การสนับสนุนด้านจิตใจ',
    'prog.fertility.duration':'โปรแกรม 3–6 เดือน','prog.fertility.price':'เริ่มต้น ฿15,000','prog.fertility.btn':'เริ่มต้นการเดินทาง',
    'prog.aging.badge':'ความเป็นอยู่ที่ดีระดับลักซ์ชัวรี','prog.aging.title':'โปรแกรมต่อต้านวัย',
    'prog.aging.desc':'ฟื้นฟูจากภายในด้วยเทคนิคการบำรุง Jing (แก่นสาร) ที่ผ่านกาลเวลา ผสมผสานกับการฝังเข็มเพื่อความงามสมัยใหม่สำหรับผิวที่เปล่งปลั่งและชีวิตชีวา',
    'prog.aging.f1':'การฝังเข็มเพื่อความงามใบหน้า','prog.aging.f2':'การขูดกัวซาเพื่อกระตุ้นระบบน้ำเหลือง',
    'prog.aging.f3':'สมุนไพรบำรุง Kidney Jing','prog.aging.f4':'โปรโตคอลเสริมสร้างคอลลาเจน',
    'prog.aging.f5':'แผนการดำเนินชีวิตต้านการอักเสบ',
    'prog.aging.duration':'โปรแกรม 12 ครั้ง','prog.aging.price':'เริ่มต้น ฿18,000','prog.aging.btn':'จองการปรึกษา',

    'about.tag':'แพทย์ผู้เชี่ยวชาญ','about.title':'พบกับทีมรักษา<br>ของเรา',
    'about.subtitle':'แพทย์ของเราผสมผสานการฝึกอบรม TCM แบบคลาสสิกกับความเข้าใจทางการแพทย์สมัยใหม่ เพื่อมอบการดูแลที่ปลอดภัย มีประสิทธิภาพ และเป็นส่วนตัว',
    'dr.specializes':'ความเชี่ยวชาญ:','cert.pain':'วุฒิบัตรการจัดการความเจ็บปวด',
    'dr.chen.title':'แพทย์ TCM หลัก · ผู้เชี่ยวชาญการฝังเข็ม',
    'dr.chen.bio':'ด้วยประสบการณ์คลินิก 18 ปีในปักกิ่ง ไต้หวัน และเอเชียตะวันออกเฉียงใต้ ดร.เฉิน เชี่ยวชาญด้านการจัดการความเจ็บปวดและภาวะทางระบบประสาท แนวทางบูรณาการของเธอผสมผสานการวินิจฉัยชีพจรแบบคลาสสิกกับโปรโตคอลที่อิงหลักฐาน',
    'dr.chen.specialties':'ปวดเรื้อรัง · ไมเกรน · ฟื้นฟูหลังโรคหลอดเลือดสมอง · นอนไม่หลับ',
    'dr.liang.title':'นักสมุนไพรอาวุโส · ผู้เชี่ยวชาญสุขภาพสตรีและการเจริญพันธุ์',
    'dr.liang.bio':'ดร.เหลียงได้รับการยอมรับในระดับนานาชาติสำหรับงานด้านการแพทย์ระบบสืบพันธุ์และสุขภาพสตรี เธอช่วยให้คู่รักหลายร้อยคู่ตั้งครรภ์ได้สำเร็จ และทำงานร่วมกับคลินิก IVF ทั่วภูมิภาค',
    'dr.liang.specialties':'การเจริญพันธุ์ · PCOS · เยื่อบุโพรงมดลูกเจริญผิดที่ · วัยหมดประจำเดือน · การดูแลหลังคลอด',
    'dr.tanaka.title':'แพทย์การกีฬา TCM · ผู้เชี่ยวชาญการครอบแก้ว',
    'dr.tanaka.bio':'อดีตแพทย์ TCM ประจำทีมกรีฑาภูมิภาค ดร.ทานากะนำความเชี่ยวชาญด้านการแพทย์กีฬาระดับสูงมาสู่ผู้ป่วยทั่วไป เขาบูรณาการการครอบแก้ว ทุยหน่า และอิเล็กโทรอะคิวพังเจอร์เพื่อการฟื้นฟูระบบกล้ามเนื้อกระดูกอย่างรวดเร็ว',
    'dr.tanaka.specialties':'การบาดเจ็บจากกีฬา · ออฟฟิศซินโดรม · ต่อต้านวัย · สุขภาพผิว',

    'testi.tag':'เรื่องราวผู้ป่วย','testi.title':'ผู้คนจริง<br>การรักษาจริง',
    'testi.verified':'ผู้ป่วยที่ได้รับการยืนยัน','testi.based':'จาก 312 รีวิว','testi.allReviews':'อ่านรีวิวทั้งหมด',
    'testi.role.patient1':'ผู้ป่วยปวดหลังเรื้อรัง','testi.role.patient2':'โปรแกรมเพิ่มโอกาสมีบุตร',
    'testi.role.patient3':'นักวิ่งมาราธอน อายุ 34 ปี','testi.role.patient4':'วิศวกรซอฟต์แวร์ อายุ 29 ปี',
    'testi.role.patient5':'ผู้บริหาร อายุ 48 ปี',
    'testi.tx1':'การฝังเข็ม · แพ็กเกจ 6 ครั้ง','testi.tx2':'โปรแกรมเพิ่มโอกาสมีบุตร',
    'testi.tx3':'การครอบแก้ว · ฟื้นฟูนักกีฬา','testi.tx4':'โปรแกรมออฟฟิศซินโดรม','testi.tx5':'โปรแกรมต่อต้านวัย',

    'book.tag':'นัดหมาย','book.title':'จองการปรึกษา<br>ของคุณ',
    'book.desc':'การเดินทางสู่การหายของคุณเริ่มต้นด้วยการปรึกษาครั้งแรก 45 นาที ซึ่งเราจะประเมินสรีระ ประวัติสุขภาพ และเป้าหมายของคุณ',
    'book.f1title':'การประเมินส่วนบุคคล','book.f1sub':'รวมการวินิจฉัยชีพจรและลิ้น',
    'book.f2title':'แผนการรักษา','book.f2sub':'แผนที่ปรับแต่งสำหรับอาการของคุณ',
    'book.f3title':'ตารางเวลาที่ยืดหยุ่น','book.f3sub':'จันทร์–เสาร์ 9.00–19.00 น. · มีช่องว่างฉุกเฉิน',
    'book.prefer':'ต้องการพูดคุยกับเราก่อนหรือไม่?','book.formTitle':'ขอนัดหมาย',
    'book.firstName':'ชื่อ *','book.lastName':'นามสกุล *',
    'book.phone':'โทรศัพท์ / WhatsApp *','book.email':'อีเมล',
    'book.service':'บริการที่สนใจ *','book.selectService':'เลือกบริการ…',
    'book.individual':'การรักษาเดี่ยว','book.programs':'โปรแกรมพิเศษ',
    'book.date':'วันที่ต้องการ *','book.time':'เวลาที่ต้องการ *','book.selectTime':'เลือกเวลา…',
    'book.notes':'ปัญหาสุขภาพ / หมายเหตุ','book.notesPlaceholder':'อธิบายปัญหาสุขภาพหลักหรือคำถามของคุณโดยสังเขป…',
    'book.newPatient':'ฉันเป็นผู้ป่วยใหม่','book.submitBtn':'ยืนยันการขอนัดหมาย',
    'book.privacyNote':'ข้อมูลของคุณเป็นความลับและปลอดภัย เราจะยืนยันภายใน 24 ชั่วโมง',
    'book.successTitle':'ขอนัดหมายสำเร็จ!','book.successGreet':'ขอบคุณ,',
    'book.successMsg':'ทีมงานของเราจะติดต่อคุณภายในไม่กี่ชั่วโมงเพื่อยืนยันนัดหมาย ตรวจสอบ WhatsApp หรืออีเมลของคุณ',
    'book.backBtn':'สำรวจบริการของเรา',
    'book.firstName.ph':'ชื่อของคุณ','book.lastName.ph':'นามสกุลของคุณ',
    'book.phone.ph':'091-745-8589','book.email.ph':'อีเมลของคุณ',
    'opt.acupuncture':'การฝังเข็ม','opt.cupping':'การครอบแก้ว','opt.herbal':'ยาสมุนไพรจีน',
    'opt.moxibustion':'การรมยา (Moxibustion)','opt.tuina':'การนวดทุยหน่า','opt.guasha':'การขูดกัวซา',
    'opt.office':'โปรแกรมออฟฟิศซินโดรม','opt.fertility':'โปรแกรมเพิ่มโอกาสมีบุตร',
    'opt.antiaging':'โปรแกรมต่อต้านวัย','opt.consult':'การปรึกษาทั่วไป (ยังไม่แน่ใจ)',

    'blog.tag':'ศูนย์ความรู้ TCM','blog.title':'เรียนรู้และ<br>ทำความเข้าใจ',
    'blog.subtitle':'บทความและวิดีโอที่อ้างอิงหลักฐานเพื่อเพิ่มพูนความเข้าใจเกี่ยวกับการแพทย์แผนจีนแบบดั้งเดิม',
    'blog.searchPh':'ค้นหา: นอนไม่หลับ มีบุตร ครอบแก้ว ความเครียด…','blog.searchBtn':'ค้นหา',
    'blog.new':'ใหม่','blog.filterAll':'ทั้งหมด','blog.filterAcu':'การฝังเข็ม',
    'blog.filterHerbs':'ยาสมุนไพร','blog.filterWellness':'สุขภาพ','blog.filterResearch':'งานวิจัย',
    'blog.readMore':'อ่านบทความ','blog.viewAll':'ดูบทความทั้งหมด','blog.subscribe':'สมัครรับจดหมายข่าว',
    'blog.a1.title':'การฝังเข็มปรับวงจรความเจ็บปวดในสมองอย่างไร',
    'blog.a1.desc':'การศึกษาด้วยการถ่ายภาพระบบประสาทแสดงให้เห็นว่าการฝังเข็มปรับเปลี่ยน Default Mode Network และลดความไวต่อความเจ็บปวดเรื้อรังในระดับระบบประสาท',
    'blog.a2.title':'TCM สำหรับอาการนอนไม่หลับ: มากกว่าแค่นับแกะ',
    'blog.a2.desc':'ค้นพบว่าความไม่สมดุลระหว่างหัวใจและไต — รูปแบบ TCM หลัก — สอดคล้องกับวิทยาศาสตร์การนอนหลับสมัยใหม่อย่างไร',
    'blog.a3.title':'การวิเคราะห์อภิมาน 2025: การฝังเข็ม vs. ยาแก้ปวด',
    'blog.a3.desc':'การทบทวนงานวิจัย 54 RCTs ในผู้ป่วย 13,000 คน ยืนยันความเหนือกว่าของการฝังเข็มสำหรับอาการปวดกล้ามเนื้อกระดูกเรื้อรังพร้อมผลข้างเคียงที่น้อยกว่าอย่างมีนัยสำคัญ',
    'blog.a4.title':'สมุนไพรปรับตัวใน TCM: อัชวะคันธา vs. หวงฉี สำหรับความเครียด',
    'blog.a4.desc':'ทั้งสองชนิดเป็นสมุนไพรปรับตัวที่มีชื่อเสียง แต่กลไกของพวกมันแตกต่างกันอย่างมาก การเข้าใจว่าอะไรเหมาะกับสรีระของคุณสามารถสร้างความแตกต่างได้',
    'blog.a5.title':'TCM และ IVF: วิธีเพิ่มอัตราความสำเร็จในการย้ายตัวอ่อน',
    'blog.a5.desc':'ข้อมูลคลินิกของเราแสดงให้เห็นการปรับปรุงอัตราการฝังตัวของตัวอ่อน IVF ถึง 38% เมื่อผู้ป่วยทำตามโปรโตคอล TCM ที่มีโครงสร้างในช่วง 3 เดือนก่อนการเก็บไข่',
    'blog.a6.title':'อิเล็กโทรอะคิวพังเจอร์สำหรับอาการปวดระบบประสาท: คู่มือผู้ป่วย',
    'blog.a6.desc':'การผสมผสานการฝังเข็มแบบดั้งเดิมกับการกระตุ้นด้วยกระแสไฟฟ้าขนาดเล็กช่วยเพิ่มประสิทธิผลการรักษาสำหรับอาการปวดระบบประสาทจากเบาหวาน เส้นประสาทหลังงอก',

    'contact.tag':'ค้นหาเรา','contact.title':'เยี่ยมชมคลินิกของเรา',
    'contact.address':'123 สุขุมวิท ซอย 31<br>วัฒนา กรุงเทพฯ 10110<br>ประเทศไทย',
    'contact.hoursLabel':'เวลาทำการ',
    'contact.hours':'จันทร์ – ศุกร์: 9.00 – 19.00 น.<br>เสาร์: 9.00 – 17.00 น.<br>อาทิตย์: ปิด',
    'contact.phoneLabel':'โทรศัพท์และ WhatsApp','contact.emailLabel':'อีเมล',
    'contact.transport':'การเดินทาง',
    'contact.bts':'<strong>BTS:</strong> สถานีพร้อมพงษ์ (ทางออก 3 เดินประมาณ 5 นาที)',
    'contact.parking':'<strong>ที่จอดรถ:</strong> ที่จอดรถฟรีในอาคาร',
    'contact.directions':'รับเส้นทาง',

    'footer.desc':'หยั่งรากในภูมิปัญญาโบราณ นำทางด้วยวิทยาศาสตร์สมัยใหม่ การรักษาด้วยความเมตตาสำหรับมนุษย์ทั้งคน',
    'footer.treatments':'การรักษา','footer.clinic':'คลินิก','footer.quickbook':'จองด่วน',
    'footer.hours':'จันทร์–ศุกร์: 9.00–19.00 น.<br>เสาร์: 9.00–17.00 น.',
    'footer.cert':'ได้รับใบอนุญาตจากกระทรวงสาธารณสุข',
    'footer.disclaimer':'สำหรับเหตุฉุกเฉินทางการแพทย์ โปรดโทร 1669 หรือไปยังโรงพยาบาลที่ใกล้ที่สุด',
    'footer.rights':'© 2025 ZenRoot TCM Clinic สงวนลิขสิทธิ์',
    'footer.privacy':'นโยบายความเป็นส่วนตัว','footer.terms':'ข้อกำหนดการให้บริการ','footer.cookies':'นโยบายคุกกี้',
    'footer.acupuncture':'การฝังเข็ม','footer.cupping':'การครอบแก้ว','footer.herbal':'ยาสมุนไพรจีน',
    'footer.office':'ออฟฟิศซินโดรม','footer.fertility':'โปรแกรมเพิ่มโอกาสมีบุตร','footer.antiaging':'ต่อต้านวัย',
    'footer.doctors':'แพทย์ผู้เชี่ยวชาญ','footer.stories':'เรื่องราวผู้ป่วย','footer.education':'ศูนย์ความรู้',
    'footer.contactmap':'ติดต่อและแผนที่','footer.faq':'คำถามที่พบบ่อย','footer.insurance':'พันธมิตรประกันภัย',
    'footer.bookBtn':'จองนัดหมาย',
    'cookie.text':'เราใช้คุกกี้เพื่อปรับแต่งประสบการณ์ของคุณและวิเคราะห์การเข้าชมเว็บไซต์',
    'cookie.learn':'เรียนรู้เพิ่มเติม','cookie.accept':'ยอมรับ','cookie.decline':'ปฏิเสธ',
    'float.chat':'แชทกับเรา',
  },

  /* ─── CHINESE (SIMPLIFIED) ─── */
  zh: {
    'nav.services':'诊疗服务','nav.programs':'专项疗程','nav.doctors':'专家团队',
    'nav.stories':'患者故事','nav.education':'中医科普','nav.contact':'联系我们','nav.bookNow':'立即预约',

    'hero.tag':'传统 · 循证 · 仁心',
    'hero.title':'整体调理','hero.titleAccent':'适合现代生活',
    'hero.subtitle':'植根三千年智慧，以现代科学为引导<br>我们恢复平衡 — 身体、心灵与精神',
    'hero.bookBtn':'预约咨询','hero.exploreBtn':'探索疗法',
    'hero.stat1':'年临床经验','hero.stat2':'已治愈患者','hero.stat3':'满意度',
    'hero.scroll':'向下滚动了解更多',

    'trust.moh':'卫生部认证','trust.practitioners':'持牌中医师',
    'trust.insurance':'接受医疗保险','trust.gmp':'GMP认证草药房',
    'trust.rating':'Google评分 4.9 ★',

    'services.tag':'核心诊疗','services.title':'古老医术<br>现代精准',
    'services.subtitle':'每项治疗均根据您的独特体质量身定制，没有两位患者会接受完全相同的调理方案。',

    'acu.badge':'最受欢迎','acu.title':'针灸疗法','acu.meridianLabel':'经络穴位',
    'acu.lead':'通过经过科学验证的经络刺激恢复 <em>气</em>（生命能量）的流动——缓解疼痛，促进深层愈合。',
    'acu.h4a':'经络如何运作',
    'acu.p1':'您的身体有12条主要经络——连接脏腑、肌肉和组织的能量通道。当气滞时，疼痛和疾病便会出现。我们认证的医师将超细针精准刺入穴位，疏通阻滞，恢复平衡。',
    'acu.h4b':'我们治疗的症状',
    'acu.c1':'慢性腰背、颈部及关节疼痛','acu.c2':'偏头痛和紧张性头痛',
    'acu.c3':'焦虑、压力与失眠','acu.c4':'消化系统障碍与肠易激综合征',
    'acu.c5':'激素失衡','acu.c6':'术后康复',
    'acu.science':'<strong>循证依据：</strong>临床研究表明，针灸可使内啡肽分泌量增加高达27%，并调节自主神经系统，实现持久镇痛。',
    'acu.time':'45–60 分钟','acu.price':'起价 ฿1,200','acu.sessions':'可选6次疗程套餐','acu.btn':'预约针灸',

    'cup.title':'拔罐疗法',
    'cup.lead':'利用治疗性负压的力量加速排毒、松解筋膜，恢复肌肉最佳状态。',
    'cup.h4a':'排毒与恢复',
    'cup.p1':'我们的玻璃杯和硅胶杯产生负压，提升软组织，显著增加局部血液循环。这有助于从深层肌肉中清除代谢废物、乳酸和炎症标志物——提供按摩无法触及的深层缓解。',
    'cup.h4b':'肌肉恢复功效',
    'cup.c1':'深层肌筋膜松解','cup.c2':'减轻高强度训练后的肌肉酸痛',
    'cup.c3':'改善活动范围','cup.c4':'软化瘢痕组织','cup.c5':'促进淋巴引流',
    'cup.type1':'干罐','cup.type2':'湿罐','cup.type3':'火罐','cup.type4':'闪罐',
    'cup.time':'30–45 分钟','cup.price':'起价 ฿900','cup.note':'罐印7–10天后消退','cup.btn':'预约拔罐',

    'herb.title':'中草药医学',
    'herb.lead':'根据您的个人体质配制的定制草药处方——精准、有效，并经GMP认证，保证纯净与安全。',
    'herb.h4a':'个性化处方',
    'herb.p1':'经过全面的诊断会诊——脉诊、舌诊和健康病史——您的医生将从我们内部药房300多种优质草药中配制方剂。每个处方会随着您病情的改善而调整。',
    'herb.h4b':'浓缩颗粒的便利性',
    'herb.p2':'我们的浓缩颗粒剂可立即溶于温水——具备传统煎药的全部药效，无需长时间煎煮。经实验室检测，确认无重金属、农药残留和微生物污染。',
    'herb.f1':'汤药','herb.f1sub':'传统且效力最强',
    'herb.f2':'颗粒剂','herb.f2sub':'日常服用方便',
    'herb.f3':'中成药','herb.f3sub':'便携经典',
    'herb.time':'问诊：45 分钟','herb.price':'起价 ฿1,500 / 方','herb.btn':'预约草药问诊',

    'prog.tag':'专项疗程','prog.title':'精准康复<br>治疗方案',
    'prog.subtitle':'综合多模态疗程，结合针灸、草药和生活方式指导。',
    'prog.office.badge':'最受欢迎','prog.office.title':'办公室综合征',
    'prog.office.desc':'针对久坐办公人群的全面康复方案，适用于慢性颈痛、上背部紧张、腕管综合征、眼部疲劳及科技颈等问题。',
    'prog.office.f1':'触发点针灸','prog.office.f2':'拔罐胸廓松解',
    'prog.office.f3':'人体工学咨询','prog.office.f4':'气功运动处方',
    'prog.office.f5':'消炎草药方剂',
    'prog.office.duration':'8周疗程','prog.office.price':'起价 ฿8,500','prog.office.btn':'了解详情并预约',
    'prog.fertility.badge':'专科护理','prog.fertility.title':'助孕调理',
    'prog.fertility.desc':'支持自然受孕和试管婴儿成功的整体方案——平衡激素、改善子宫血流，并在整个助孕过程中减轻压力。',
    'prog.fertility.f1':'激素平衡针灸','prog.fertility.f2':'暖宫艾灸',
    'prog.fertility.f3':'精子质量草药调理','prog.fertility.f4':'IVF移植前后方案',
    'prog.fertility.f5':'中医营养指导','prog.fertility.f6':'心理支持疏导',
    'prog.fertility.duration':'3–6个月疗程','prog.fertility.price':'起价 ฿15,000','prog.fertility.btn':'开始调理之旅',
    'prog.aging.badge':'高端养生','prog.aging.title':'抗衰老疗程',
    'prog.aging.desc':'运用历经时间验证的精气培补技术，结合现代美容针灸，由内而外焕活肌肤，恢复生命活力。',
    'prog.aging.f1':'面部美容针灸','prog.aging.f2':'刮痧淋巴雕塑',
    'prog.aging.f3':'滋补肾精草药','prog.aging.f4':'胶原蛋白促进方案',
    'prog.aging.f5':'抗炎生活方式规划',
    'prog.aging.duration':'12次疗程','prog.aging.price':'起价 ฿18,000','prog.aging.btn':'预约咨询',

    'about.tag':'专家团队','about.title':'认识您的<br>康复团队',
    'about.subtitle':'我们的医生将传统中医培训与现代医学理解相结合，提供安全、有效、个性化的医疗护理。',
    'dr.specializes':'专长领域：','cert.pain':'疼痛管理专科证书',
    'dr.chen.title':'首席中医师 · 针灸专家',
    'dr.chen.bio':'陈医师拥有18年横跨北京、台湾和东南亚的临床经验，专攻疼痛管理和神经系统疾病。她的综合疗法将传统脉诊与循证方案相结合。',
    'dr.chen.specialties':'慢性疼痛 · 偏头痛 · 中风后康复 · 失眠',
    'dr.liang.title':'资深草药师 · 生殖与女性健康专家',
    'dr.liang.bio':'梁医师在生殖医学和女性健康领域享誉国际，已帮助数百对夫妇成功怀孕，并与区域内各大IVF诊所保持密切合作。',
    'dr.liang.specialties':'助孕 · 多囊卵巢综合征 · 子宫内膜异位症 · 更年期 · 产后调理',
    'dr.tanaka.title':'中医运动医学 · 拔罐专家',
    'dr.tanaka.bio':'田中医师曾任区域运动队驻队中医师，将精英运动医学专业知识带给普通患者。他综合运用拔罐、推拿和电针灸，实现快速的肌肉骨骼康复。',
    'dr.tanaka.specialties':'运动损伤 · 办公室综合征 · 抗衰老 · 皮肤健康',

    'testi.tag':'患者故事','testi.title':'真实患者<br>真实康复',
    'testi.verified':'认证患者','testi.based':'基于312条评价','testi.allReviews':'查看全部评价',
    'testi.role.patient1':'慢性腰痛患者','testi.role.patient2':'助孕疗程',
    'testi.role.patient3':'马拉松运动员，34岁','testi.role.patient4':'软件工程师，29岁',
    'testi.role.patient5':'企业高管，48岁',
    'testi.tx1':'针灸 · 6次疗程套餐','testi.tx2':'助孕调理疗程',
    'testi.tx3':'拔罐疗法 · 运动恢复','testi.tx4':'办公室综合征疗程','testi.tx5':'抗衰老疗程',

    'book.tag':'预约挂号','book.title':'预约您的<br>初诊咨询',
    'book.desc':'您的康复之旅从45分钟全面初诊开始，我们将评估您的体质、健康史和调理目标。',
    'book.f1title':'个性化评估','book.f1sub':'含脉诊与舌诊',
    'book.f2title':'治疗方案','book.f2sub':'针对您病情的定制路线图',
    'book.f3title':'灵活预约','book.f3sub':'周一至周六 9:00–19:00 · 提供急诊号',
    'book.prefer':'希望先与我们沟通？','book.formTitle':'预约申请',
    'book.firstName':'名字 *','book.lastName':'姓氏 *',
    'book.phone':'电话 / WhatsApp *','book.email':'电子邮件',
    'book.service':'感兴趣的服务 *','book.selectService':'请选择服务…',
    'book.individual':'单项治疗','book.programs':'专项疗程',
    'book.date':'首选日期 *','book.time':'首选时间 *','book.selectTime':'选择时间…',
    'book.notes':'健康问题 / 备注','book.notesPlaceholder':'简要描述您的主要健康问题或疑问…',
    'book.newPatient':'我是新患者','book.submitBtn':'确认预约申请',
    'book.privacyNote':'您的信息私密安全，我们将在24小时内确认。',
    'book.successTitle':'预约申请已提交！','book.successGreet':'感谢您，',
    'book.successMsg':'我们的团队将在数小时内与您联系确认预约，请查看您的WhatsApp或电子邮件。',
    'book.backBtn':'探索我们的服务',
    'book.firstName.ph':'您的名字','book.lastName.ph':'您的姓氏',
    'book.phone.ph':'+66 91-745-8589','book.email.ph':'您的邮箱',
    'opt.acupuncture':'针灸','opt.cupping':'拔罐疗法','opt.herbal':'中草药医学',
    'opt.moxibustion':'艾灸','opt.tuina':'推拿按摩','opt.guasha':'刮痧',
    'opt.office':'办公室综合征疗程','opt.fertility':'助孕调理疗程',
    'opt.antiaging':'抗衰老疗程','opt.consult':'一般咨询（尚未确定）',

    'blog.tag':'中医科普中心','blog.title':'学习与<br>理解中医',
    'blog.subtitle':'循证文章与视频，深化您对传统中医学的了解。',
    'blog.searchPh':'搜索：失眠、助孕、拔罐、压力…','blog.searchBtn':'搜索',
    'blog.new':'最新','blog.filterAll':'全部','blog.filterAcu':'针灸',
    'blog.filterHerbs':'草药','blog.filterWellness':'健康','blog.filterResearch':'研究',
    'blog.readMore':'阅读文章','blog.viewAll':'查看所有文章','blog.subscribe':'订阅电子报',
    'blog.a1.title':'针灸如何重塑大脑的疼痛反应',
    'blog.a1.desc':'神经影像学研究揭示了针灸如何调节默认模式网络，并在神经层面降低慢性疼痛敏感性。',
    'blog.a2.title':'中医治失眠：不只是数羊那么简单',
    'blog.a2.desc':'探索心肾不交——核心中医证型——如何与现代睡眠科学相映射，以及哪些穴位和草药能恢复深度睡眠。',
    'blog.a3.title':'2025年荟萃分析：针灸与药物镇痛的比较',
    'blog.a3.desc':'对54项随机对照试验、13,000名患者的里程碑式综述证实，针灸在慢性肌肉骨骼疼痛方面优于药物，且不良反应显著更少。',
    'blog.a4.title':'中医中的适应原：南非醉茄与黄芪抗压比较',
    'blog.a4.desc':'两者都是著名的抗压适应原，但其作用机制存在显著差异。了解哪种更适合您的体质至关重要。',
    'blog.a5.title':'中医与试管婴儿：如何提高移植成功率',
    'blog.a5.desc':'我们的临床数据显示，当患者在取卵前3个月遵循结构化的中医方案时，IVF着床率提高了38%。',
    'blog.a6.title':'电针治疗神经性疼痛：患者指南',
    'blog.a6.desc':'将传统针刺与微电流刺激相结合，可增强对糖尿病周围神经病变、坐骨神经痛和带状疱疹后神经痛的治疗效果。',

    'contact.tag':'诊所位置','contact.title':'欢迎到访我们的诊所',
    'contact.address':'123 素坤逸31巷<br>瓦他那区 曼谷 10110<br>泰国',
    'contact.hoursLabel':'营业时间',
    'contact.hours':'周一至周五：上午9:00 – 晚上7:00<br>周六：上午9:00 – 下午5:00<br>周日：休息',
    'contact.phoneLabel':'电话与WhatsApp','contact.emailLabel':'电子邮件',
    'contact.transport':'交通指南',
    'contact.bts':'<strong>BTS轻轨：</strong>澎蓬站（3号出口，步行约5分钟）',
    'contact.parking':'<strong>停车：</strong>大楼内提供免费停车',
    'contact.directions':'获取路线',

    'footer.desc':'植根古老智慧，以现代科学为引导。以仁心守护整个生命。',
    'footer.treatments':'诊疗项目','footer.clinic':'诊所信息','footer.quickbook':'快速预约',
    'footer.hours':'周一至周五：9:00–19:00<br>周六：9:00–17:00',
    'footer.cert':'卫生部许可诊所',
    'footer.disclaimer':'如遇医疗紧急情况，请拨打1669或前往最近的医院。',
    'footer.rights':'© 2025 ZenRoot TCM Clinic 版权所有',
    'footer.privacy':'隐私政策','footer.terms':'服务条款','footer.cookies':'Cookie政策',
    'footer.acupuncture':'针灸疗法','footer.cupping':'拔罐疗法','footer.herbal':'中草药医学',
    'footer.office':'办公室综合征','footer.fertility':'助孕调理','footer.antiaging':'抗衰老疗程',
    'footer.doctors':'专家团队','footer.stories':'患者故事','footer.education':'科普中心',
    'footer.contactmap':'联系与地图','footer.faq':'常见问题','footer.insurance':'合作保险',
    'footer.bookBtn':'立即预约',
    'cookie.text':'我们使用Cookie来个性化您的体验并分析网站流量。',
    'cookie.learn':'了解更多','cookie.accept':'接受','cookie.decline':'拒绝',
    'float.chat':'联系我们',
  }
};

/* ═══════════════════════════════════════════════════════
   I18N ENGINE
═══════════════════════════════════════════════════════ */
const LANG_CONFIG = {
  en: { htmlLang: 'en',    bodyFont: "'Inter', system-ui, sans-serif",       lineHeight: '1.7' },
  th: { htmlLang: 'th',    bodyFont: "'Sarabun', 'Inter', sans-serif",        lineHeight: '1.85' },
  zh: { htmlLang: 'zh-CN', bodyFont: "'Noto Sans SC', 'Inter', sans-serif",   lineHeight: '1.75' },
};

let currentLang = localStorage.getItem('tcmLang') || 'en';

function applyLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('tcmLang', lang);

  const t = translations[lang];
  const cfg = LANG_CONFIG[lang];

  /* 1. <html> lang attribute */
  document.documentElement.lang = cfg.htmlLang;

  /* 2. Body font & line-height */
  document.body.style.fontFamily = cfg.bodyFont;
  document.body.style.lineHeight = cfg.lineHeight;

  /* 3. Text content */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  /* 4. HTML content (headings with <br>, paragraphs with <em>/<strong>) */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  /* 5. Placeholders */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  /* 6. <optgroup> labels */
  document.querySelectorAll('[data-i18n-label]').forEach(el => {
    const key = el.dataset.i18nLabel;
    if (t[key] !== undefined) el.label = t[key];
  });

  /* 7. Language switcher active state */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* 8. Page title */
  const titles = {
    en: 'ZenRoot TCM Clinic | Holistic Healing for Modern Life',
    th: 'คลินิก ZenRoot TCM | การรักษาแบบองค์รวมสำหรับชีวิตยุคใหม่',
    zh: 'ZenRoot 中医诊所 | 整体调理，适合现代生活',
  };
  document.title = titles[lang] || titles.en;
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
  applyLanguage(currentLang);
}

/* ═══════════════════════════════════════════════════════
   DOM READY
═══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initNavbar();
  initHeroParticles();
  initScrollReveal();
  initTestimonialSlider();
  initBookingForm();
  initBlogFilter();
  initBlogSearch();
  initBackToTop();
  initCookieBanner();
  initDateConstraints();
  initCounters();
});

/* ═══════════════════════════
   NAVBAR
═══════════════════════════ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        const active = navLinks.querySelector(`a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
}

/* ═══════════════════════════
   HERO PARTICLES
═══════════════════════════ */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = window.innerWidth < 600 ? 18 : 35;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px;animation-duration:${6+Math.random()*10}s;animation-delay:${Math.random()*8}s;opacity:${0.2+Math.random()*0.5}`;
    container.appendChild(p);
  }
}

/* ═══════════════════════════
   SCROLL REVEAL
═══════════════════════════ */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.service-block,.program-card,.doctor-card,.blog-card,.booking-feature,.contact-detail,.trust-item,.section-header'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  targets.forEach(el => io.observe(el));
}

/* ═══════════════════════════
   ANIMATED COUNTERS
═══════════════════════════ */
function initCounters() {
  const stats = document.querySelectorAll('.stat strong');
  let fired = false;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      stats.forEach(stat => {
        const raw = stat.textContent.trim();
        const numStr = raw.replace(/[^0-9]/g, '');
        const suffix = raw.replace(/[0-9]/g, '');
        const target = parseInt(numStr, 10);
        if (isNaN(target)) return;
        const start = performance.now();
        const tick = now => {
          const p = Math.min((now - start) / 1800, 1);
          stat.textContent = Math.round((1 - Math.pow(1-p, 3)) * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
  }, { threshold: 0.5 });
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) io.observe(heroStats);
}

/* ═══════════════════════════
   TESTIMONIAL SLIDER
═══════════════════════════ */
function initTestimonialSlider() {
  const track  = document.getElementById('testimonialTrack');
  const prev   = document.getElementById('testimonialPrev');
  const next   = document.getElementById('testimonialNext');
  const dotsEl = document.getElementById('sliderDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0, autoplay;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot-indicator' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsEl.querySelectorAll('.dot-indicator').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  const startAuto = () => { autoplay = setInterval(() => goTo(current + 1), 6000); };
  const stopAuto  = () => clearInterval(autoplay);

  prev.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  next.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) { stopAuto(); goTo(current + (delta < 0 ? 1 : -1)); startAuto(); }
  });
  startAuto();
}

/* ═══════════════════════════
   BOOKING FORM
═══════════════════════════ */
function initBookingForm() {
  const form    = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const nameOut = document.getElementById('successName');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm(form)) return;
    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.querySelector('span').textContent = '...';
    setTimeout(() => {
      if (nameOut) nameOut.textContent = form.querySelector('#firstName').value.trim();
      form.hidden   = true;
      success.hidden = false;
    }, 1600);
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    field.classList.remove('error');
    if (!field.value.trim()) { field.classList.add('error'); valid = false; }
  });
  const email = form.querySelector('#email');
  if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('error'); valid = false;
  }
  if (!valid) form.querySelector('.error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return valid;
}

/* ═══════════════════════════
   DATE CONSTRAINTS
═══════════════════════════ */
function initDateConstraints() {
  const d = document.getElementById('preferredDate');
  if (!d) return;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  d.min = tomorrow.toISOString().split('T')[0];
  const max = new Date(tomorrow);
  max.setDate(max.getDate() + 60);
  d.max = max.toISOString().split('T')[0];
}

/* ═══════════════════════════
   BLOG FILTER
═══════════════════════════ */
function initBlogFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.blog-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
    });
  });
}

/* ═══════════════════════════
   BLOG SEARCH
═══════════════════════════ */
function initBlogSearch() {
  const input  = document.getElementById('blogSearch');
  const btn    = document.getElementById('blogSearchBtn');
  const cards  = document.querySelectorAll('.blog-card');

  function doSearch() {
    const q = input.value.toLowerCase().trim();
    let any = false;
    cards.forEach(card => {
      const match = !q || card.textContent.toLowerCase().includes(q);
      card.classList.toggle('hidden', !match);
      if (match) any = true;
    });
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]')?.classList.add('active');
    let noRes = document.getElementById('blogNoResults');
    if (!any && q) {
      if (!noRes) {
        noRes = document.createElement('p');
        noRes.id = 'blogNoResults';
        noRes.style.cssText = 'text-align:center;color:var(--text-light);padding:32px 0;font-style:italic;grid-column:1/-1';
        document.getElementById('blogGrid').appendChild(noRes);
      }
      noRes.textContent = `No articles found for "${input.value}".`;
    } else if (noRes) noRes.remove();
  }

  btn?.addEventListener('click', doSearch);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  let timer;
  input?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(doSearch, 300); });
}

/* ═══════════════════════════
   BACK TO TOP
═══════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ═══════════════════════════
   COOKIE BANNER
═══════════════════════════ */
function initCookieBanner() {
  const banner  = document.getElementById('cookieBanner');
  if (!banner || localStorage.getItem('cookieConsent')) return;
  setTimeout(() => banner.classList.add('show'), 2000);
  const dismiss = v => { localStorage.setItem('cookieConsent', v); banner.classList.remove('show'); setTimeout(() => banner.remove(), 400); };
  document.getElementById('cookieAccept')?.addEventListener('click',  () => dismiss('accepted'));
  document.getElementById('cookieDecline')?.addEventListener('click', () => dismiss('declined'));
}

/* ═══════════════════════════
   SMOOTH ANCHOR SCROLLING
═══════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  });
});

/* ─── Active nav link style injection ─── */
(function() {
  const s = document.createElement('style');
  s.textContent = '.nav-links a.active{color:var(--sage-dark)!important;background:var(--sage-bg)!important}';
  document.head.appendChild(s);
})();
