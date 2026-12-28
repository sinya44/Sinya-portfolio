// Saara content yahan hai. Links aapke original folder (index.html + CV) se liye gaye hain.
export const profile = {
  name: "Sinya Lohana",
  email: "sinyananik@gmail.com", // CV wala email. Folder ki HTML mein sinyananak tha: sahi wala yahan rakho.
  phone: "+92 337 3591269",
  location: "Hyderabad, Sindh, Pakistan",
  linkedin: "https://www.linkedin.com/in/sinya-lohana-68027036b/",
  github: "https://github.com/sinya44",
  facebook: "https://www.facebook.com/share/1F7xJQ7sMN/",
  instagram: "https://www.instagram.com/sinyalohana?igsh=MTE0Mnh0czk2OGFqag==&utm_source=ig_contact_invite",
  whatsapp: "https://wa.me/923373591269",
  cv: "/Sinya_Lohana_CV.pdf",
  photo: "/profile.jpg",
};

export const nav = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];

export const skills = [
  { title: "Programming Languages", icon: "code", items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "Web Development", icon: "globe", items: ["HTML", "CSS", "React.js", "FastAPI"] },
  { title: "Data Analytics", icon: "chart", items: ["Pandas", "Jupyter Notebook", "Data Visualization", "Excel"] },
  { title: "Database & Tools", icon: "database", items: ["MySQL", "Git & GitHub", "VS Code", "NetBeans"] },
];

// image: public/projects/ mein file. github/demo: sirf asli URL, warna button nahi dikhta.
export const projects = [
  { title: "Student Performance Analytics System", icon: "chart", demo: null,
    image: "/projects/student-performance.svg", imageNote: "Notebook-style cover (asli screenshot se badal sakte ho)",
    github: "https://github.com/sinya44/student_performance_analytics",
    text: "A Jupyter Notebook project that analyzes student academic performance, processes CSV datasets, and generates reports and visualizations.",
    tech: ["Python", "Pandas", "Jupyter Notebook"] },
  { title: "Automated Backup & Recovery System", icon: "cog", demo: null,
    image: "/projects/automated-backup.jpg",
    github: "https://github.com/sinya44/Automated_Backup_system",
    text: "A desktop application that automates file backup and recovery, with history, logs and reports.",
    tech: ["Python", "Tkinter", "SQLite"] },
  { title: "Smart Invoice Processing System", icon: "receipt", demo: null,
    image: "/projects/smart-invoice.jpg",
    github: "https://github.com/sinya44/smart_Invoice_processing_system",
    text: "A desktop application that automates invoice data extraction and financial reporting.",
    tech: ["Python", "CustomTkinter", "PDFPlumber", "SQLite", "Pandas"] },
  { title: "ERP Data Analytics", icon: "line", demo: null,
    image: "/projects/erp-dashboard.jpg",
    github: "https://github.com/sinya44/ERP-Data-Analytics",
    text: "Analyzed ERP data covering sales, inventory, and finance, and built a Power BI dashboard that turns business records into clear, actionable insights.",
    tech: ["SQL", "Power BI", "Python", "Pandas"] },
];

// Descriptions aapki CV se hain.
export const experience = [
  { role: "Data Analytics Intern", org: "MSN Academy × Novik Edge", period: "Jul – Sep 2026",
    text: "Internship Program 2.0: cleaned and analyzed datasets, developed interactive dashboards, and supported data-driven decision-making through daily Scrum meetings and weekly training sessions." },
  { role: "Operations Intern", org: "MCB Bank Limited", period: "Jun – Aug 2026",
    text: "Worked alongside the Operations Manager and Clearing Desk, gaining practical experience in banking operations and cheque-clearing procedures." },
  { role: "Python Developer Intern", org: "TEYZIX CORE", period: "Jun – Jul 2026",
    text: "Worked on Python programming and development tasks, gaining hands-on experience in coding and problem-solving." },
  { role: "Graphic Designer Intern", org: "Pakistan Hindu Council", period: "Dec 2025 – Feb 2026",
    text: "Designed social media posts, banners, and promotional materials, gaining hands-on experience in creative design and marketing." },
  { role: "Marketing Officer", org: "IEEE SZABIST Hyderabad Student Branch", period: "",
    text: "Created logos, banners and social media content, and promoted IEEE events through campaigns that increased student engagement." },
];

export const education = [
  { degree: "Bachelor of Science in Computer Science (BSCS)", school: "SZABIST University, Hyderabad Campus", period: "2023 – 2027" },
  { degree: "Intermediate (Pre-Medical)", school: "Sindh Public HSC, Umerkot", period: "2020 – 2022" },
  // Matric: school, saal aur board ki details milne par yahan add karo, jaise:
  // { degree: "Matriculation", school: "School ka naam, shehar", period: "20XX – 20XX" },
];

// image: file public/certs/ mein rakho (na mile to icon dikhta hai). link: Coursera/Google verify URL, ho to daalo.
// link: certificate ka asli URL (Coursera/Google/Microsoft ya LinkedIn "Show credential").
// image: public/certs/ mein file rakho, phir "/certs/naam.jpg" likho. Dono optional hain.
// link: certificate ka asli URL. image: public/certs/ mein file. Dono optional.
export const certs = [
  { title: "Python for Data Science & AI", issuer: "IBM · Coursera", date: "Jul 2025", link: null, image: "/certs/ibm-python.jpg" },
  { title: "Google AI Essentials", issuer: "Google · Coursera", date: "Oct 2025",
    link: "https://coursera.org/verify/specialization/W8YRWGC61FD1", image: "/certs/google-ai-essentials.jpg" },
  { title: "Google Prompting Essentials", issuer: "Google · Coursera", date: "Oct 2025",
    link: "https://coursera.org/verify/specialization/WB5EOWB56KLI", image: "/certs/google-prompting-essentials.jpg" },
  { title: "Microsoft AI Skills Fest 2026", issuer: "Microsoft", date: "2026", link: null, image: "/certs/microsoft-ai-skills-fest.jpg" },
];

export const about = [
  "I'm a Computer Science student at SZABIST University, Hyderabad, with a strong interest in Python development and data analytics. I enjoy solving problems, exploring data and turning ideas into practical software.",
  "I've worked on academic and practical projects, from data analytics and automation tools to an AI-powered research platform, and gained hands-on experience through internships. I'm also keen on artificial intelligence and the technology shaping it.",
];

// About ke neeche chhota note (certificates par naam ka farq samjhane ke liye)
export const aboutNote = "Note: Some of my certificates are issued under the name Sinya Nanik, which is the name linked to my email address.";
