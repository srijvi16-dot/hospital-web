document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const departments = [
    ["Cardiology","fa-heart-pulse","Comprehensive heart care","Cardiology"],["Neurology","fa-brain","Brain and nerve care","Neurology"],["Orthopedics","fa-bone","Bone and joint treatment","Orthopedics"],["Pediatrics","fa-child-reaching","Care for infants and children","Pediatrics"],["Dermatology","fa-hand-dots","Skin and hair health","Dermatology"],["Dentistry","fa-tooth","Dental and oral care","Dentistry"],["Gynecology","fa-person-pregnant","Women's health support","Gynecology"],["Ophthalmology","fa-eye","Vision and eye care","Ophthalmology"],["Oncology","fa-ribbon","Cancer diagnosis and care","Oncology"],["Gastroenterology","fa-stomach","Digestive system care","Gastroenterology"],["Psychiatry","fa-head-side-virus","Mental health support","Psychiatry"],["General Medicine","fa-stethoscope","Whole-person primary care","General Medicine"]
  ];

  const doctors = [
    {id:1,name:"Dr. Farzana Rahman",department:"Cardiology",specialty:"Interventional Cardiology",qual:"MBBS, FCPS (Cardiology)",exp:14,fee:1200,rating:4.9,image:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample cardiologist focused on preventive heart care and evidence-led diagnosis.",days:"Sun, Tue, Thu",times:["09:00 AM","11:30 AM","04:00 PM"],expertise:["Heart disease prevention","ECG and echocardiography","Cardiac risk assessment"]},
    {id:2,name:"Dr. Nabil Hasan",department:"Neurology",specialty:"Clinical Neurology",qual:"MBBS, MD (Neurology)",exp:12,fee:1500,rating:4.8,image:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample neurologist providing structured assessment for neurological symptoms.",days:"Sat, Mon, Wed",times:["10:00 AM","01:00 PM","05:00 PM"],expertise:["Headache disorders","Seizure evaluation","Movement disorders"]},
    {id:3,name:"Dr. Mahmudul Karim",department:"Orthopedics",specialty:"Orthopedic Surgery",qual:"MBBS, MS (Orthopedics)",exp:16,fee:1300,rating:4.9,image:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample orthopedic specialist with experience in bone, joint and sports injuries.",days:"Sun, Tue, Thu",times:["09:30 AM","12:30 PM","03:30 PM"],expertise:["Joint pain","Sports injuries","Fracture care"]},
    {id:4,name:"Dr. Samira Islam",department:"Pediatrics",specialty:"General Pediatrics",qual:"MBBS, DCH",exp:11,fee:900,rating:4.8,image:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample pediatrician providing child-focused routine and acute care.",days:"Sat, Mon, Thu",times:["08:30 AM","11:00 AM","03:00 PM"],expertise:["Child development","Nutrition","Common infections"]},
    {id:5,name:"Dr. Tanvir Ahmed",department:"Dermatology",specialty:"Clinical Dermatology",qual:"MBBS, DDV",exp:9,fee:800,rating:4.7,image:"https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample dermatologist focused on skin, hair and nail conditions.",days:"Sat, Tue, Fri",times:["10:30 AM","02:00 PM","05:30 PM"],expertise:["Acne","Hair loss","Eczema"]},
    {id:6,name:"Dr. Nusrat Jahan",department:"Dentistry",specialty:"Restorative Dentistry",qual:"BDS, FCPS (Dental Surgery)",exp:10,fee:700,rating:4.8,image:"https://images.unsplash.com/photo-1659353887226-32f77e4cb4ea?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample dentist providing restorative and preventive oral care.",days:"Sun, Wed, Fri",times:["09:00 AM","12:00 PM","04:30 PM"],expertise:["Dental restoration","Preventive care","Root canal planning"]},
    {id:7,name:"Dr. Rehana Chowdhury",department:"Gynecology",specialty:"Gynecology & Obstetrics",qual:"MBBS, FCPS (Obstetrics)",exp:18,fee:1400,rating:5.0,image:"https://images.unsplash.com/photo-1666887361002-7d7c5cf7f8a9?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample obstetric and gynecology specialist supporting women's health.",days:"Sat, Sun, Thu",times:["09:30 AM","01:30 PM","06:00 PM"],expertise:["Maternal health","Gynecologic care","Preventive screening"]},
    {id:8,name:"Dr. Arif Bin Yusuf",department:"Ophthalmology",specialty:"Medical Ophthalmology",qual:"MBBS, DO",exp:13,fee:1000,rating:4.7,image:"https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample ophthalmologist providing comprehensive vision and eye care.",days:"Mon, Wed, Fri",times:["08:45 AM","12:15 PM","04:15 PM"],expertise:["Vision assessment","Cataract evaluation","Diabetic eye screening"]},
    {id:9,name:"Dr. Faria Noor",department:"Oncology",specialty:"Medical Oncology",qual:"MBBS, MD (Oncology)",exp:15,fee:1600,rating:4.9,image:"https://images.unsplash.com/photo-1618498082410-b4aa22193b5e?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample oncologist coordinating diagnosis and treatment planning.",days:"Sun, Tue, Thu",times:["10:00 AM","02:30 PM","05:00 PM"],expertise:["Cancer assessment","Treatment planning","Follow-up care"]},
    {id:10,name:"Dr. Sakib Mahmud",department:"Gastroenterology",specialty:"Digestive Health",qual:"MBBS, FCPS (Medicine)",exp:12,fee:1100,rating:4.8,image:"https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample gastroenterology specialist assessing digestive and liver concerns.",days:"Sat, Mon, Wed",times:["09:15 AM","01:15 PM","04:45 PM"],expertise:["Digestive symptoms","Liver health","Endoscopy planning"]},
    {id:11,name:"Dr. Tahmina Akter",department:"Psychiatry",specialty:"Adult Psychiatry",qual:"MBBS, MD (Psychiatry)",exp:10,fee:950,rating:4.9,image:"https://images.unsplash.com/photo-1598302936625-9d3b9e5e6ec4?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample psychiatrist offering confidential, structured mental health support.",days:"Sun, Tue, Fri",times:["10:45 AM","03:15 PM","06:15 PM"],expertise:["Anxiety","Mood disorders","Sleep health"]},
    {id:12,name:"Dr. Imran Kabir",department:"General Medicine",specialty:"Internal Medicine",qual:"MBBS, MD (Internal Medicine)",exp:17,fee:850,rating:4.8,image:"https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=700&q=85",bio:"A fictional sample general physician coordinating diagnosis and preventive care.",days:"Daily",times:["08:30 AM","11:30 AM","03:30 PM","07:00 PM"],expertise:["Routine consultation","Diabetes care","Complex symptom assessment"]}
  ];

  const translations = {
    en:{
      skip:"Skip to content",brandTag:"Hospital & Healthcare",home:"Home",about:"About Us",departments:"Departments",doctors:"Doctors",services:"Services",appointment:"Appointment",contact:"Contact",bookAppointment:"Book Appointment",eyebrow:"Trusted healthcare in Bangladesh",heroTitle:"Your Health, Our Priority.",heroText:"Compassionate multidisciplinary care, advanced medical technology, and experienced professionals supporting every step of your health journey.",exploreDoctors:"Explore Our Doctors",trustedBy:"Trusted by families",careStandards:"Modern care standards",experiencedDoctors:"Experienced Doctors",dedicatedTeam:"Dedicated team",emergencyServices:"Emergency Services",rapidResponse:"Rapid response",advancedTechnology:"Advanced Technology",modernCare:"Modern care",experiencedDoctorsCount:"Experienced Doctors",medicalDepartmentsCount:"Medical Departments",happyPatientsCount:"Happy Patients",experienceCount:"Years of Experience",aboutUs:"About Our Hospital",aboutTitle:"Healthcare built around people",aboutText:"SkyCare is a fictional, patient-centered healthcare organization concept designed to demonstrate modern hospital services, coordinated care, and accessible appointment management.",mission:"Our Mission",missionText:"Deliver respectful, safe and coordinated care.",vision:"Our Vision",visionText:"Make quality healthcare easier to access.",learnMore:"Learn More",specialities:"Our Specialities",departmentTitle:"Medical Departments",departmentText:"Specialist teams providing coordinated care across essential medical services.",ourDoctors:"Our Medical Team",expertDoctors:"Meet Our Expert Doctors",searchDoctors:"Search doctor name",sortDefault:"Recommended",sortExperience:"Most experienced",sortFeeLow:"Lowest fee",appointmentTitle:"Request an appointment",appointmentNote:"This frontend demonstration stores data locally. It does not create a real hospital booking or send patient data to a server.",emergencyLine:"Emergency line",patientName:"Patient Full Name *",phoneNumber:"Phone Number *",emailAddress:"Email Address *",age:"Age *",gender:"Gender *",selectGender:"Select gender",female:"Female",male:"Male",other:"Other",department:"Department *",doctor:"Doctor *",appointmentDate:"Appointment Date *",timeSlot:"Available Time Slot *",reason:"Reason for Appointment *",additionalMessage:"Additional Message",requestAppointment:"Request Appointment",healthcareServices:"Healthcare Services",medicalServices:"Our Medical Services",whyChoose:"Why Choose Us",careDifference:"The SkyCare difference",patientStories:"Patient Stories",testimonialTitle:"What Our Patients Say",hospitalGallery:"Hospital Gallery",insideSkyCare:"Inside SkyCare",healthJournal:"Health Journal",healthTips:"Health Tips & Medical Insights",medicalDisclaimer:"Educational content only. It does not replace professional medical advice, diagnosis or treatment.",checkups:"Preventive Care",healthPackages:"Health Checkup Packages",samplePricing:"Sample package prices in BDT. Confirm with the hospital before purchase.",faq:"FAQ",commonQuestions:"Common Questions",faqText:"Find quick answers about appointments, visits and hospital services.",contactUs:"Contact Us",contactTitle:"We are here to help",address:"Address",phone:"Phone",emergency:"Emergency",mapPlaceholder:"Map integration area",yourName:"Your Name *",subject:"Subject *",message:"Message *",sendMessage:"Send Message",newsletter:"Newsletter",newsletterTitle:"Health updates in your inbox",subscribe:"Subscribe",footerIntro:"A fictional healthcare organization concept for modern, coordinated and accessible hospital services.",quickLinks:"Quick Links",rightsReserved:"All rights reserved.",privacy:"Privacy Policy",terms:"Terms & Conditions",searchEmpty:"No doctors match your search.",viewProfile:"View Profile",bookNow:"Book Now",years:"years",fee:"Fee",available:"Available",availableSlots:"Available times",qualification:"Qualification",experience:"Experience",aboutDoctor:"About",expertise:"Areas of expertise",patientReviews:"Patient reviews",close:"Close",print:"Print Confirmation",appointmentReference:"Appointment Reference",notConfirmed:"Demo request submitted. This is not a confirmed hospital appointment.",successRequest:"Appointment request prepared successfully.",formError:"Please complete all required fields correctly.",emailError:"Please enter a valid email address.",phoneError:"Please enter a valid phone number.",newsletterSuccess:"Thank you. Your subscription has been saved for this demo.",newsletterError:"Please enter a valid email address.",contactSuccess:"Your message has been received in this frontend demo.",bookPackage:"Book Package",learnMoreLink:"Learn More"
    },
    bn:{
      skip:"মূল বিষয়বস্তুতে যান",brandTag:"হাসপাতাল ও স্বাস্থ্যসেবা",home:"হোম",about:"আমাদের সম্পর্কে",departments:"বিভাগসমূহ",doctors:"ডাক্তারবৃন্দ",services:"সেবাসমূহ",appointment:"অ্যাপয়েন্টমেন্ট",contact:"যোগাযোগ",bookAppointment:"অ্যাপয়েন্টমেন্ট নিন",eyebrow:"বাংলাদেশের বিশ্বস্ত স্বাস্থ্যসেবা",heroTitle:"আপনার স্বাস্থ্য, আমাদের অগ্রাধিকার।",heroText:"সহানুভূতিশীল বহুবিষয়ক সেবা, আধুনিক চিকিৎসা প্রযুক্তি এবং অভিজ্ঞ বিশেষজ্ঞদের সহায়তা — আপনার সুস্থতার প্রতিটি ধাপে।",exploreDoctors:"ডাক্তার দেখুন",trustedBy:"পরিবারগুলোর আস্থা",careStandards:"আধুনিক সেবার মান",experiencedDoctors:"অভিজ্ঞ ডাক্তার",dedicatedTeam:"নির্ভরযোগ্য দল",emergencyServices:"জরুরি সেবা",rapidResponse:"দ্রুত সাড়া",advancedTechnology:"উন্নত প্রযুক্তি",modernCare:"আধুনিক চিকিৎসা",experiencedDoctorsCount:"অভিজ্ঞ ডাক্তার",medicalDepartmentsCount:"চিকিৎসা বিভাগ",happyPatientsCount:"সন্তুষ্ট রোগী",experienceCount:"বছরের অভিজ্ঞতা",aboutUs:"হাসপাতাল পরিচিতি",aboutTitle:"মানুষকেন্দ্রিক স্বাস্থ্যসেবা",aboutText:"স্কাইকের একটি কাল্পনিক, রোগীকেন্দ্রিক হাসপাতাল ধারণা। আধুনিক সেবা, সমন্বিত চিকিৎসা এবং সহজ অ্যাপয়েন্টমেন্ট ব্যবস্থাপনা প্রদর্শনের উদ্দেশ্যে তৈরি।",mission:"আমাদের লক্ষ্য",missionText:"সুরক্ষিত ও সম্মানজনক সমন্বিত সেবা প্রদান।",vision:"আমাদের দৃষ্টিভঙ্গি",visionText:"মানসম্মত স্বাস্থ্যসেবা সহজলভ্য করা।",learnMore:"আরও জানুন",specialities:"আমাদের বিশেষায়ন",departmentTitle:"চিকিৎসা বিভাগসমূহ",departmentText:"প্রয়োজনীয় চিকিৎসা সেবায় বিশেষজ্ঞ দলের সমন্বিত যত্ন।",ourDoctors:"আমাদের চিকিৎসক দল",expertDoctors:"বিশেষজ্ঞ ডাক্তারদের পরিচিতি",searchDoctors:"ডাক্তারের নাম খুঁজুন",sortDefault:"প্রস্তাবিত",sortExperience:"অভিজ্ঞতার ক্রমে",sortFeeLow:"কম ফি",appointmentTitle:"অ্যাপয়েন্টমেন্টের অনুরোধ",appointmentNote:"এই ফ্রন্টএন্ড ডেমো তথ্য স্থানীয়ভাবে সংরক্ষণ করে। এটি বাস্তব হাসপাতালের সময় নিশ্চিত করে না বা রোগীর তথ্য সার্ভারে পাঠায় না।",emergencyLine:"জরুরি যোগাযোগ",patientName:"রোগীর পূর্ণ নাম *",phoneNumber:"ফোন নম্বর *",emailAddress:"ইমেইল ঠিকানা *",age:"বয়স *",gender:"লিঙ্গ *",selectGender:"লিঙ্গ নির্বাচন করুন",female:"নারী",male:"পুরুষ",other:"অন্যান্য",department:"বিভাগ *",doctor:"ডাক্তার *",appointmentDate:"অ্যাপয়েন্টমেন্টের তারিখ *",timeSlot:"উপলব্ধ সময় *",reason:"অ্যাপয়েন্টমেন্টের কারণ *",additionalMessage:"অতিরিক্ত বার্তা",requestAppointment:"অনুরোধ জমা দিন",healthcareServices:"স্বাস্থ্যসেবাসমূহ",medicalServices:"আমাদের চিকিৎসা সেবা",whyChoose:"কেন আমাদের বেছে নেবেন",careDifference:"স্কাইকের বিশেষত্ব",patientStories:"রোগীর গল্প",testimonialTitle:"রোগীরা যা বলেন",hospitalGallery:"হাসপাতাল গ্যালারি",insideSkyCare:"স্কাইকের ভেতরে",healthJournal:"স্বাস্থ্য জার্নাল",healthTips:"স্বাস্থ্য টিপস ও চিকিৎসা তথ্য",medicalDisclaimer:"শিক্ষামূলক তথ্য মাত্র। এটি পেশাদার চিকিৎসা পরামর্শ, রোগনির্ণয় বা চিকিৎসার বিকল্প নয়।",checkups:"প্রতিরোধমূলক যত্ন",healthPackages:"স্বাস্থ্য পরীক্ষা প্যাকেজ",samplePricing:"নমুনা মূল্য বাংলাদেশি টাকায়। কেনার আগে হাসপাতালের সাথে নিশ্চিত করুন।",faq:"সচরাচর প্রশ্ন",commonQuestions:"প্রায়শই জিজ্ঞাসিত",faqText:"অ্যাপয়েন্টমেন্ট, ভিজিট ও হাসপাতালের সেবা সম্পর্কে উত্তর দেখুন।",contactUs:"যোগাযোগ করুন",contactTitle:"আমরা সাহায্যের জন্য প্রস্তুত",address:"ঠিকানা",phone:"ফোন",emergency:"জরুরি",mapPlaceholder:"ম্যাপ সংযোগের ক্ষেত্র",yourName:"আপনার নাম *",subject:"বিষয় *",message:"বার্তা *",sendMessage:"বার্তা পাঠান",newsletter:"নিউজলেটার",newsletterTitle:"স্বাস্থ্যসংবাদ আপনার ইনবক্সে",subscribe:"সাবস্ক্রাইব",footerIntro:"আধুনিক, সমন্বিত ও সহজলভ্য হাসপাতাল সেবার একটি কাল্পনিক স্বাস্থ্যসেবা ধারণা।",quickLinks:"দ্রুত সংযোগ",rightsReserved:"সর্বস্বত্ব সংরক্ষিত।",privacy:"গোপনীয়তা নীতি",terms:"শর্তাবলি",searchEmpty:"আপনার অনুসন্ধানের কোনো ডাক্তার পাওয়া যায়নি।",viewProfile:"প্রোফাইল দেখুন",bookNow:"এখনই বুক করুন",years:"বছর",fee:"ফি",available:"উপলব্ধ",availableSlots:"উপলব্ধ সময়",qualification:"যোগ্যতা",experience:"অভিজ্ঞতা",aboutDoctor:"পরিচিতি",expertise:"দক্ষতার ক্ষেত্র",patientReviews:"রোগীর অভিজ্ঞতা",close:"বন্ধ",print:"কনফার্মেশন প্রিন্ট",appointmentReference:"অ্যাপয়েন্টমেন্ট রেফারেন্স",notConfirmed:"ডেমো অনুরোধ জমা হয়েছে। এটি নিশ্চিত হাসপাতাল অ্যাপয়েন্টমেন্ট নয়।",successRequest:"অ্যাপয়েন্টমেন্ট অনুরোধ সফলভাবে প্রস্তুত হয়েছে।",formError:"প্রয়োজনীয় তথ্যগুলো সঠিকভাবে পূরণ করুন।",emailError:"সঠিক ইমেইল ঠিকানা লিখুন।",phoneError:"সঠিক ফোন নম্বর লিখুন।",newsletterSuccess:"ধন্যবাদ। ডেমোর জন্য আপনার সাবস্ক্রিপশন সংরক্ষিত হয়েছে।",newsletterError:"সঠিক ইমেইল ঠিকানা লিখুন।",contactSuccess:"ফ্রন্টএন্ড ডেমোতে আপনার বার্তা গ্রহণ করা হয়েছে।",bookPackage:"প্যাকেজ বুক করুন",learnMoreLink:"আরও জানুন"
    }
  };
  let currentLang = localStorage.getItem("skycare-lang") || "en";

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("skycare-lang", lang);
    root.lang = lang;
    document.body.classList.toggle("bn", lang === "bn");
    $(".lang-toggle span").textContent = lang === "en" ? "EN" : "বাংলা";
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (translations[lang][key]) el.placeholder = translations[lang][key];
    });
    if ($("#doctor-grid")) {
      setupDoctorFilters();
      renderDoctors();
    }
    if ($("#faq-list")) renderFaq();
    if ($("#appointment-department")) setupAppointment();
  }

  $(".lang-toggle").addEventListener("click", () => setLanguage(currentLang === "en" ? "bn" : "en"));

  const savedTheme = localStorage.getItem("skycare-theme");
  if (savedTheme === "dark") root.dataset.theme = "dark";
  updateThemeIcon();
  $(".theme-toggle").addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
    localStorage.setItem("skycare-theme", dark ? "dark" : "light");
    updateThemeIcon();
  });
  function updateThemeIcon() {
    const icon = $(".theme-toggle i");
    icon.className = root.dataset.theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  const menuToggle = $(".menu-toggle");
  const navMenu = $(".nav-menu");
  menuToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$(".nav-menu a").forEach((link) => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  function renderDepartments() {
    $("#department-grid").innerHTML = departments.map(([name, icon, description]) => `
      <article class="department-card reveal"><i class="fa-solid ${icon}"></i><h3>${name}</h3><p>${description}</p><button type="button" data-department="${name}">${translations[currentLang].learnMoreLink || "View Doctors"} <i class="fa-solid fa-arrow-right"></i></button></article>
    `).join("");
    observeReveal();
  }

  function doctorCard(doctor) {
    return `<article class="doctor-card" data-id="${doctor.id}">
      <div class="doctor-card-image" role="button" tabindex="0" data-profile="${doctor.id}"><img src="${doctor.image}" alt="${doctor.name}, ${doctor.department} specialist" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=700&q=85'"><span class="availability">${translations[currentLang].available}</span></div>
      <div class="doctor-card-body"><h3 role="button" tabindex="0" data-profile="${doctor.id}">${doctor.name}</h3><div class="specialty">${doctor.specialty}</div><p class="qualifications">${doctor.qual}</p><div class="doctor-meta"><span><strong>${doctor.exp}+</strong> ${translations[currentLang].years}</span><span><strong>৳${doctor.fee}</strong> ${translations[currentLang].fee}</span><span class="rating">★ ${doctor.rating}</span></div><div class="doctor-actions"><button class="profile-button" type="button" data-profile="${doctor.id}">${translations[currentLang].viewProfile}</button><button class="btn btn-primary" type="button" data-book="${doctor.id}">${translations[currentLang].bookNow}</button></div></div>
    </article>`;
  }

  function renderDoctors() {
    const query = $("#doctor-search").value.trim().toLowerCase();
    const department = $("#department-filter").value;
    const specialization = $("#specialization-filter").value;
    const sort = $("#doctor-sort").value;
    let filtered = doctors.filter((doctor) =>
      (!query || doctor.name.toLowerCase().includes(query) || doctor.specialty.toLowerCase().includes(query)) &&
      (!department || doctor.department === department) &&
      (!specialization || doctor.specialty === specialization)
    );
    if (sort === "experience") filtered.sort((a,b) => b.exp - a.exp);
    if (sort === "fee-low") filtered.sort((a,b) => a.fee - b.fee);
    $("#doctor-grid").innerHTML = filtered.length ? filtered.map(doctorCard).join("") : `<div class="empty-state">${translations[currentLang].searchEmpty}</div>`;
  }

  function setupDoctorFilters() {
    const departmentSelect = $("#department-filter");
    departmentSelect.innerHTML = `<option value="">${translations[currentLang].departments}</option>` + departments.map(([name]) => `<option value="${name}">${name}</option>`).join("");
    const specializationSelect = $("#specialization-filter");
    specializationSelect.innerHTML = `<option value="">${translations[currentLang].specialities}</option>` + [...new Set(doctors.map((d) => d.specialty))].sort().map((name) => `<option value="${name}">${name}</option>`).join("");
  }

  $("#doctor-search").addEventListener("input", renderDoctors);
  $("#department-filter").addEventListener("change", renderDoctors);
  $("#specialization-filter").addEventListener("change", renderDoctors);
  $("#doctor-sort").addEventListener("change", renderDoctors);

  function openDoctorProfile(id) {
    const doctor = doctors.find((item) => item.id === Number(id));
    if (!doctor) return;
    $("#doctor-modal-content").innerHTML = `<div class="doctor-profile"><div class="doctor-profile-image"><img src="${doctor.image}" alt="${doctor.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=700&q=85'"></div><div class="doctor-profile-content"><div class="section-kicker">${doctor.department}</div><h2>${doctor.name}</h2><div class="specialty">${doctor.specialty}</div><p>${doctor.bio}</p><div class="profile-details"><div><small>${translations[currentLang].qualification}</small><strong>${doctor.qual}</strong></div><div><small>${translations[currentLang].experience}</small><strong>${doctor.exp} ${translations[currentLang].years}</strong></div><div><small>${translations[currentLang].available}</small><strong>${doctor.days}</strong></div><div><small>${translations[currentLang].availableSlots}</small><strong>${doctor.times.join(", ")}</strong></div><div><small>${translations[currentLang].fee}</small><strong>৳${doctor.fee}</strong></div><div><small>${translations[currentLang].patientReviews}</small><strong class="rating">★ ${doctor.rating}</strong></div></div><h3>${translations[currentLang].expertise}</h3><p>${doctor.expertise.map((item) => `• ${item}`).join("<br>")}</p><button class="btn btn-primary" type="button" data-book="${doctor.id}">${translations[currentLang].bookAppointment}</button></div></div>`;
    $("#doctor-modal").showModal();
  }

  document.addEventListener("click", (event) => {
    const departmentButton = event.target.closest("[data-department]");
    if (departmentButton) {
      const department = departmentButton.dataset.department;
      $("#department-filter").value = department;
      renderDoctors();
      $("#doctors").scrollIntoView({behavior:"smooth"});
    }
    const profileButton = event.target.closest("[data-profile]");
    if (profileButton) openDoctorProfile(profileButton.dataset.profile);
    const bookButton = event.target.closest("[data-book]");
    if (bookButton) selectDoctorForBooking(bookButton.dataset.book);
  });
  document.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-profile]")) {
      event.preventDefault();
      openDoctorProfile(event.target.dataset.profile);
    }
  });

  function setupAppointment() {
    const departmentSelect = $("#appointment-department");
    departmentSelect.innerHTML = `<option value="">${translations[currentLang].department}</option>` +
      departments.map(([name]) => `<option value="${name}">${name}</option>`).join("");
    updateAppointmentDoctors();
    $("#appointment-date").min = new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().split("T")[0];
  }

  function updateAppointmentDoctors() {
    const department = $("#appointment-department").value;
    const eligible = department ? doctors.filter((doctor) => doctor.department === department) : doctors;
    $("#appointment-doctor").innerHTML = `<option value="">${translations[currentLang].doctor}</option>` +
      eligible.map((doctor) => `<option value="${doctor.id}">${doctor.name} — ৳${doctor.fee}</option>`).join("");
    updateAppointmentTimes();
  }

  function updateAppointmentTimes() {
    const id = $("#appointment-doctor").value;
    const doctor = doctors.find((item) => item.id === Number(id));
    const times = doctor ? doctor.times : ["09:00 AM","11:30 AM","02:30 PM","05:00 PM"];
    $("#appointment-time").innerHTML = `<option value="">${translations[currentLang].timeSlot}</option>` +
      times.map((time) => `<option value="${time}">${time}</option>`).join("");
  }

  function selectDoctorForBooking(id) {
    const doctor = doctors.find((item) => item.id === Number(id));
    if (!doctor) return;
    $("#appointment-department").value = doctor.department;
    updateAppointmentDoctors();
    $("#appointment-doctor").value = String(doctor.id);
    updateAppointmentTimes();
    $$(".modal[open]").forEach((modal) => modal.close());
    $("#appointment").scrollIntoView({behavior:"smooth"});
  }

  $("#appointment-department").addEventListener("change", updateAppointmentDoctors);
  $("#appointment-doctor").addEventListener("change", updateAppointmentTimes);

  $("#appointment-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const required = [...form.querySelectorAll("[required]")];
    let invalid = null;
    required.forEach((field) => {
      field.classList.remove("invalid");
      if (!field.value.trim()) {
        field.classList.add("invalid");
        if (!invalid) invalid = field;
      }
    });
    const email = form.elements.email;
    if (email.value && !email.checkValidity()) {
      email.classList.add("invalid");
      if (!invalid) invalid = email;
    }
    const phone = form.elements.phone;
    if (phone.value && phone.value.replace(/\D/g,"").length < 8) {
      phone.classList.add("invalid");
      if (!invalid) invalid = phone;
    }
    if (invalid) {
      toast(translations[currentLang].formError,"error");
      invalid.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const doctor = doctors.find((item) => item.id === Number(data.doctor));
    const reference = `SC-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
    data.reference = reference;
    data.doctorName = doctor ? doctor.name : "";
    data.createdAt = new Date().toISOString();
    const stored = JSON.parse(localStorage.getItem("skycare-demo-appointments") || "[]");
    stored.push(data);
    localStorage.setItem("skycare-demo-appointments", JSON.stringify(stored));
    showAppointmentConfirmation(data);
    form.reset();
    updateAppointmentDoctors();
  });

  function showAppointmentConfirmation(data) {
    $("#appointment-modal-content").innerHTML = `<div class="confirmation"><div class="confirmation-icon"><i class="fa-solid fa-check"></i></div><h2>${translations[currentLang].successRequest}</h2><p>${translations[currentLang].notConfirmed}</p><div class="confirmation-grid"><div><small>${translations[currentLang].appointmentReference}</small><strong>${data.reference}</strong></div><div><small>${translations[currentLang].patientName}</small><strong>${escapeHtml(data.patientName)}</strong></div><div><small>${translations[currentLang].doctor}</small><strong>${escapeHtml(data.doctorName)}</strong></div><div><small>${translations[currentLang].appointmentDate}</small><strong>${data.date}</strong></div><div><small>${translations[currentLang].timeSlot}</small><strong>${data.time}</strong></div><div><small>${translations[currentLang].department}</small><strong>${data.department}</strong></div></div><div class="confirmation-actions"><button class="btn btn-primary" type="button" onclick="window.print()"><i class="fa-solid fa-print"></i> ${translations[currentLang].print}</button><button class="btn btn-secondary" type="button" data-close-modal>${translations[currentLang].close}</button></div></div>`;
    $("#appointment-modal").showModal();
  }

  function escapeHtml(value) {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
  }

  function toast(message, type = "success") {
    const item = document.createElement("div");
    item.className = `toast ${type}`;
    item.textContent = message;
    $("#toast-region").appendChild(item);
    setTimeout(() => item.remove(), 4200);
  }

  const services = [
    ["fa-truck-medical","24/7 Emergency Care","Immediate emergency assessment and rapid care coordination."],
    ["fa-ambulance","Ambulance Services","Fictional ambulance support for planned and urgent patient transfers."],
    ["fa-vial-circle-check","Diagnostic Laboratory","Laboratory services for routine and specialized investigations."],
    ["fa-x-ray","Medical Imaging","Modern imaging including X-ray and ultrasound support."],
    ["fa-prescription-bottle-medical","Pharmacy","Sample pharmacy services for prescribed medicines."],
    ["fa-bed-pulse","ICU Facilities","Dedicated intensive care with continuous clinical monitoring."],
    ["fa-droplet","Blood Bank","Structured blood storage and transfusion support concept."],
    ["fa-video","Telemedicine","Remote consultations using secure future platform integration."],
    ["fa-kit-medical","Health Checkup Packages","Preventive health screening for different age groups."],
    ["fa-scalpel","Surgical Services","Multidisciplinary operating services for planned procedures."]
  ];
  $("#services-grid").innerHTML = services.map(([icon,title,description]) => `<article class="service-card reveal"><i class="fa-solid ${icon}"></i><h3>${title}</h3><p>${description}</p><button type="button" data-toast="${title}">${translations[currentLang].learnMoreLink} <i class="fa-solid fa-arrow-right"></i></button></article>`).join("");

  const advantages = [
    ["fa-user-nurse","Experienced Medical Professionals","Qualified sample teams across essential specialties."],
    ["fa-microscope","Modern Medical Equipment","Technology-led facilities supporting accurate assessment."],
    ["fa-hand-holding-heart","Patient-Centered Care","Respectful communication and individualized support."],
    ["fa-wallet","Affordable Treatment","Transparent package options and care planning."],
    ["fa-headset","24/7 Emergency Support","Clear emergency pathways and rapid coordination."],
    ["fa-sparkles","Clean Environment","Comfortable, hygienic and safe facility standards."],
    ["fa-laptop-medical","Advanced Diagnostics","Integrated laboratory and imaging services."],
    ["fa-calendar-check","Easy Online Booking","Simple appointment requests for patient convenience."]
  ];
  $("#why-grid").innerHTML = advantages.map(([icon,title,description]) => `<article class="why-card reveal"><i class="fa-solid ${icon}"></i><h3>${title}</h3><p>${description}</p></article>`).join("");

  const testimonials = [
    ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85","Nadia Karim","General Medicine","The fictional sample team explained every step calmly and clearly."],
    ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85","Shahriar Hossain","Cardiology","The visit felt organized, respectful and easy to follow."],
    ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85","Tania Rahman","Pediatrics","The sample pediatric service was supportive for our family."],
    ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85","Mahin Ahmed","Orthopedics","Clear guidance helped us understand the next care options."]
  ];
  function renderTestimonials() {
    $("#testimonial-track").innerHTML = testimonials.map(([image,name,department,text]) => `<article class="testimonial-card"><div class="testimonial-person"><img src="${image}" alt="${name}"><div><strong>${name}</strong><small>${department}</small></div></div><p>“${text}”</p><div class="rating">★★★★★</div></article>`).join("");
  }
  let testimonialIndex = 0;
  function moveTestimonials(direction) {
    testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length;
    const track = $("#testimonial-track");
    const cardWidth = track.firstElementChild?.getBoundingClientRect().width || 300;
    if (window.innerWidth <= 580) track.style.transform = `translateX(-${testimonialIndex * (cardWidth + 12)}px)`;
    else if (window.innerWidth <= 860) track.style.transform = `translateX(-${testimonialIndex * (cardWidth + 18)}px)`;
    else track.style.transform = `translateX(-${testimonialIndex * (cardWidth + 18)}px)`;
  }
  $(".testimonial-prev").addEventListener("click", () => moveTestimonials(-1));
  $(".testimonial-next").addEventListener("click", () => moveTestimonials(1));
  setInterval(() => moveTestimonials(1), 6000);

  const galleryImages = [
    ["https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85","Hospital exterior"],
    ["https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=85","Reception area"],
    ["https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=85","Patient room"],
    ["https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=85","Operation theater"],
    ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=85","Medical laboratory"],
    ["https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=85","ICU"],
    ["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=85","Consultation room"],
    ["https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=85","Medical staff"]
  ];
  let lightboxIndex = 0;
  $("#gallery-grid").innerHTML = galleryImages.map(([src,alt],index) => `<button class="gallery-item" type="button" data-gallery="${index}" aria-label="Open ${alt}"><img src="${src}" alt="${alt}"></button>`).join("");
  function openLightbox(index) {
    lightboxIndex = Number(index);
    updateLightbox();
    $("#lightbox").showModal();
  }
  function updateLightbox() {
    const [src,alt] = galleryImages[lightboxIndex];
    $("#lightbox-image").src = src;
    $("#lightbox-image").alt = alt;
  }
  document.addEventListener("click",(event) => {
    const gallery = event.target.closest("[data-gallery]");
    if (gallery) openLightbox(gallery.dataset.gallery);
  });
  $(".lightbox-prev").addEventListener("click", () => {lightboxIndex=(lightboxIndex-1+galleryImages.length)%galleryImages.length;updateLightbox();});
  $(".lightbox-next").addEventListener("click", () => {lightboxIndex=(lightboxIndex+1)%galleryImages.length;updateLightbox();});

  const articles = [
    ["https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=85","10 Tips for a Healthy Heart","Simple habits that support cardiovascular wellbeing.","December 2, 2026","Small steps such as regular movement, balanced meals and routine health checks can support heart health. Individual risk and symptoms should always be discussed with a qualified clinician."],
    ["https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=85","Importance of Regular Health Checkups","Why preventive visits and screening matter.","November 25, 2026","Regular health checks can help identify changes early and support conversations about lifestyle, medicines and appropriate screening. Follow your clinician's recommendations."],
    ["https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=85","Healthy Eating Habits","Build balanced meals that are realistic and sustainable.","November 18, 2026","A varied diet with vegetables, fruits, whole grains and appropriate protein supports general wellbeing. Specific dietary needs may require individualized advice."],
    ["https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?auto=format&fit=crop&w=800&q=85","Mental Health Awareness","Recognize stress and find appropriate support.","November 10, 2026","Mental wellbeing matters throughout life. Persistent anxiety, sadness or distress can be discussed confidentially with a qualified mental health professional."],
    ["https://images.unsplash.com/photo-1455642305367-68834a1e1dc1?auto=format&fit=crop&w=800&q=85","Tips for Better Sleep","Create a calmer and more consistent evening routine.","November 2, 2026","Regular bedtimes, less evening screen exposure and a comfortable sleep environment can support rest. Seek medical advice for persistent sleep problems."],
    ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=85","Children's Health and Nutrition","Age-appropriate nutrition and healthy routines.","October 28, 2026","Children need balanced meals, appropriate activity and routine developmental checks. Feeding or growth concerns should be discussed with a pediatric clinician."]
  ];
  $("#blog-grid").innerHTML = articles.slice(0,3).map(([image,title,description,date,body],index) => `<article class="blog-card reveal"><img src="${image}" alt="${title}" onerror="this.style.display='none'"><div class="blog-card-body"><small>${date}</small><h3>${title}</h3><p>${description}</p><button type="button" data-article="${index}">${translations[currentLang].learnMoreLink} <i class="fa-solid fa-arrow-right"></i></button></div></article>`).join("");
  document.addEventListener("click",(event)=>{
    const articleButton=event.target.closest("[data-article]");
    if(articleButton){
      const [image,title,description,date,body]=articles[Number(articleButton.dataset.article)];
      $("#article-modal-content").innerHTML=`<article class="article-detail"><img src="${image}" alt="${title}"><small>${date}</small><h2>${title}</h2><p>${description}</p><p>${body}</p><p class="medical-disclaimer">${translations[currentLang].medicalDisclaimer}</p></article>`;
      $("#article-modal").showModal();
    }
  });

  const packages = [
    ["Basic Health Checkup",2500,"Blood count, blood glucose, urine test","General screening for adults",false],
    ["Full Body Checkup",6500,"CBC, liver profile, kidney profile, lipid profile, ECG","A broad sample preventive assessment",true],
    ["Heart Health Package",4800,"ECG, echocardiogram, lipid profile, cardiac consultation","Sample heart-focused screening",false],
    ["Women's Health Package",5200,"General screening, breast check, pelvic ultrasound","Sample preventive package for women",false],
    ["Senior Citizen Package",7500,"Consultation, blood tests, ECG, bone health, vision","Sample screening package for older adults",false]
  ];
  $("#package-grid").innerHTML=packages.map(([name,price,tests,description,featured])=>`<article class="package-card ${featured?"featured":""}"><h3>${name}</h3><div class="package-price">৳${price.toLocaleString("en-BD")}</div><p>${description}</p><ul>${tests.split(", ").map(test=>`<li>${test}</li>`).join("")}</ul><button type="button" data-package="${name}">${translations[currentLang].bookPackage}</button></article>`).join("");
  document.addEventListener("click",(event)=>{
    const packageButton=event.target.closest("[data-package]");
    if(packageButton){
      $("#appointment").scrollIntoView({behavior:"smooth"});
      $("#appointment-form").elements.reason.value=`Book package: ${packageButton.dataset.package}`;
    }
  });

  const faqs = [
    ["How can I book an appointment?","কীভাবে অ্যাপয়েন্টমেন্ট বুক করব?","Use the appointment form or call the fictional hospital number. This demo stores requests locally.","অ্যাপয়েন্টমেন্ট ফর্ম পূরণ করুন বা নম্বরে কল করুন। ডেমো অনুরোধ স্থানীয়ভাবে সংরক্ষণ করবে।"],
    ["Can I choose a specific doctor?","নির্দিষ্ট ডাক্তার বেছে নিতে পারব?","Yes. Select a department and then choose from the available doctors.","হ্যাঁ। বিভাগ নির্বাচন করে উপলব্ধ ডাক্তারবৃন্দের মধ্য থেকে বেছে নিতে পারেন।"],
    ["What are the hospital visiting hours?","হাসপাতালের ভিজিটিং সময় কত?","Visiting hours should be confirmed directly with the hospital before travel.","ভ্রমণের আগে সরাসরি হাসপাতালের ভিজিটিং সময় নিশ্চিত করুন।"],
    ["Do you provide emergency services?","জরুরি সেবা আছে কি?","Emergency support is a key service concept, but real emergencies require the nearest hospital or emergency number.","জরুরি সেবা একটি প্রধান ধারণা হলেও বাস্তব জরুরি অবস্থায় নিকটস্থ হাসপাতাল বা জরুরি নম্বরে যোগাযোগ করুন।"],
    ["Can I cancel an appointment?","অ্যাপয়েন্টমেন্ট বাতিল করা যাবে?","A future backend may support cancellation. This demo stores an appointment summary only.","ভবিষ্যৎ ব্যাকএন্ডে বাতিলের সুবিধা রাখা যাবে। এই ডেমো শুধু সংক্ষিপ্ত তথ্য সংরক্ষণ করে।"],
    ["Do you offer online consultations?","অনলাইন পরামর্শ পাওয়া যায় কি?","Telemedicine is shown as a future service and requires a secure consultation platform.","টেলিমেডিসিন ভবিষ্যৎ সেবার অংশ এবং নিরাপদ পরামর্শ প্ল্যাটফর্ম প্রয়োজন।"],
    ["What payment methods are accepted?","কোন পেমেন্ট মাধ্যম গ্রহণযোগ্য?","Payment methods are not implemented in this frontend demo. Add verified options after backend integration.","এই ফ্রন্টএন্ড ডেমোতে পেমেন্ট কার্যকর নেই। ব্যাকএন্ড সংযোগের পর যাচাই করা মাধ্যম যোগ করুন।"]
  ];
  function renderFaq() {
    $("#faq-list").innerHTML=faqs.map(([qBn,q,bn,en],index)=>`<article class="faq-item"><button type="button" aria-expanded="false"><span>${currentLang==="bn"?qBn:q}</span><i class="fa-solid fa-plus"></i></button><div class="faq-answer"><p>${currentLang==="bn"?bn:en}</p></div></article>`).join("");
  }
  $("#faq-list").addEventListener("click",(event)=>{
    const button=event.target.closest("button");
    if(!button)return;
    const item=button.closest(".faq-item");
    const open=item.classList.toggle("open");
    button.setAttribute("aria-expanded",String(open));
  });

  $("#contact-form").addEventListener("submit",(event)=>{
    event.preventDefault();
    const form=event.currentTarget;
    const required=[...form.querySelectorAll("[required]")];
    let invalid=required.find(field=>!field.value.trim());
    if(!invalid){
      const email=form.elements.email;
      if(!email.checkValidity())invalid=email;
    }
    if(invalid){invalid.classList.add("invalid");invalid.focus();toast(translations[currentLang].formError,"error");return;}
    toast(translations[currentLang].contactSuccess,"success");
    form.reset();
  });
  $("#newsletter-form").addEventListener("submit",(event)=>{
    event.preventDefault();
    const email=$("#newsletter-email");
    if(!email.checkValidity()){toast(translations[currentLang].newsletterError,"error");email.focus();return;}
    localStorage.setItem("skycare-newsletter-email",email.value);
    toast(translations[currentLang].newsletterSuccess,"success");
    email.value="";
  });

  $$(".modal").forEach((modal) => {
    modal.addEventListener("click",(event)=>{
      if(event.target===modal)modal.close();
    });
  });
  $$(".modal-close").forEach((button)=>button.addEventListener("click",()=>button.closest("dialog").close()));
  document.addEventListener("click",(event)=>{
    if(event.target.closest("[data-close-modal]"))event.target.closest("dialog").close();
  });
  document.addEventListener("click",(event)=>{
    const service=event.target.closest("[data-toast]");
    if(service)toast(`${service.dataset.toast}: ${translations[currentLang].learnMoreLink}`,"success");
  });

  function observeReveal(){
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
    },{threshold:.12});
    $$(".reveal").forEach((element)=>observer.observe(element));
  }

  const statsObserver=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(!entry.isIntersecting)return;
      $$(".counter",entry.target).forEach((counter)=>{
        const target=Number(counter.dataset.count);
        const start=performance.now();
        const duration=1300;
        const animate=(now)=>{
          const progress=Math.min((now-start)/duration,1);
          const value=Math.floor(target*progress);
          counter.textContent=value.toLocaleString("en-BD")+(target>=50&&target<20?"+":"+");
          if(target===15000)counter.textContent=value.toLocaleString("en-BD")+"+";
          if(progress<1)requestAnimationFrame(animate);
          else counter.textContent=(target===15000?target.toLocaleString("en-BD"):target)+(target===15000||target>0?"+":"");
        };
        requestAnimationFrame(animate);
      });
      statsObserver.unobserve(entry.target);
    });
  },{threshold:.35});
  statsObserver.observe($("#stats"));

  window.addEventListener("scroll",()=>{
    $(".back-to-top").classList.toggle("visible",window.scrollY>500);
  },{passive:true});
  $(".back-to-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

  const navObserver=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(!entry.isIntersecting)return;
      $$(".nav-menu a").forEach((link)=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
    });
  },{rootMargin:"-35% 0px -55%",threshold:0});
  $$("main section[id]").forEach((section)=>navObserver.observe(section));

  const originalSetLanguage=setLanguage;
  $(".lang-toggle").removeEventListener?.("click",()=>{});

  setLanguage(currentLang);
  setupDoctorFilters();
  renderDepartments();
  renderDoctors();
  setupAppointment();
  renderTestimonials();
  renderFaq();
  observeReveal();
  $("#year").textContent=new Date().getFullYear();

  setTimeout(()=>$("#loader").classList.add("hidden"),650);
});
