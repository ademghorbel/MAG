/**
 * MAG Portfolio — THE MODEL (data.js)
 * Mohamed Adam Ghorbel — all content decoupled from HTML.
 */

const MAG_DATA = {

  profile: {
    name: "Mohamed Adam Ghorbel", initials: "MAG",
    role: "Data Engineering Student & Graphic Designer",
    location: "Sfax, Tunisia", availability: "Open to internships & remote work",
    email: "mohamedadamghorbel@gmail.com",
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/mohamed-adam-ghorbel/", icon: "↗" },
      { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61583802896687", icon: "↗" },
      { label: "Github", url: "https://github.com/ademghorbel/", icon: "↗" },
    ],
    headline_line1: "Mohamed", headline_line2: "Adam", headline_accent: "Ghorbel.",
    eyebrow: "Data Eng. Student · Graphic Designer · Sfax, TN",
    profileImage: "assets/images/profile/MohamedAdamGhorbel.webp",
  },

  education: [
    {
      school: "ENET'Com Sfax", degree: "Data Engineering & Decision-making Systems (IDSD)",
      period: "Sep 2024 – Present", color: "blue",
      logo: "assets/images/logos/enetcom.webp",
      detail: "National School of Electronics and Telecommunications of Sfax."
    },
    {
      school: "IPEIS Sfax", degree: "Preparatory Cycle · Mathematics & Physics",
      period: "Sep 2022 – 2024", color: "orange",
      logo: "assets/images/logos/ipeis.webp",
      detail: "Sfax Preparatory Engineering Institute."
    },
  ],

  // Hero orbit: tools circling the portrait. Add/remove entries here; icons are white SVGs in assets/images/tools/
  heroTools: [
    { name: "Photoshop", icon: "assets/images/tools/adobephotoshop.svg" },
    { name: "Python", icon: "assets/images/tools/python.svg" },
    { name: "Illustrator", icon: "assets/images/tools/adobeillustrator.svg" },
    { name: "LangChain", icon: "assets/images/tools/langchain.svg" },
    { name: "After Effects", icon: "assets/images/tools/adobeaftereffects.svg" },
    { name: "n8n", icon: "assets/images/tools/n8n.svg" },
    { name: "Premiere Pro", icon: "assets/images/tools/adobepremierepro.svg" }
  ],

  experience: [
    {
      company: "OliveSoft", role: "AI Automation Intern", type: "Internship", statusColor: "blue",
      date: "Jun 2026 – Aug 2026",
      logo: "assets/images/logos/OliveSoft.webp",
      description: "Built a daily n8n monitoring automation covering 22 Boomi integration flows for a live client, cutting manual review by up to two hours per day. Pulled 27,897 execution records across 34 processes through the Boomi API, and traced recurring failures to three processes hitting one shared SFTP host in the same second. Automatic HTML/PDF reports validated against six ground-truth checks.",
      stack: ["n8n", "Boomi", "Make", "REST APIs", "SFTP", "Outlook", "Workflow Automation", "Integration Monitoring"]
    },
    {
      company: "TALAN Tunisia", role: "Agentic AI Engineering Intern", type: "Internship", statusColor: "blue",
      date: "Jul 2025 – Aug 2025",
      logo: "assets/images/logos/TALAN.webp",
      description: "Built the structured code analyser and module aggregation agents of a LangChain and LangGraph multi-agent pipeline that reverse-engineers legacy COBOL, VB6 and Fortran code for modernisation, and co-built the team's agent-to-agent (A2A) communication.",
      stack: ["Python", "LangChain", "LangGraph", "Multi-Agent AI", "Selenium", "BeautifulSoup"]
    },
    {
      company: "Dksoft · Itech University / ForsaTaw", role: "UI/UX Design Intern", type: "Internship", statusColor: "orange",
      date: "Jun 2025 – Jul 2025",
      logo: "assets/images/logos/DKSoft.webp",
      description: "Executed a full visual identity redesign for the ForsaTaw mobile application and the Itech University web portal. Delivered Figma UI kits and complete brand guidelines.",
      stack: ["Figma", "Adobe Photoshop", "Illustrator", "UI/UX Design", "Branding"]
    },
    {
      company: "Starwaves", role: "Part-time Media Manager", type: "Commercial", statusColor: "blue",
      date: "Ongoing",
      logo: "assets/images/logos/STARWAVES.webp",
      description: "Managing Starwaves' media: planning and designing brand-consistent social media content, posters and promotional graphics as part of an ongoing commercial engagement.",
      stack: ["Adobe Photoshop", "Illustrator", "After Effects"]
    },
    {
      company: "IEEE ENETCOM SB", role: "Graphic Designer · Media & Communication", type: "Volunteering", statusColor: "orange",
      date: "Jan 2026 – Present",
      logo: "assets/images/logos/Logo ENET_Com SB Color@4x.webp",
      description: "Spearheaded visual communication and brand identity for major events and congresses. Designed comprehensive digital campaigns, print materials, and social media assets to elevate the student branch's professional image and engagement.",
      stack: ["Photoshop", "Illustrator", "Figma", "Event Design"]
    },
    {
      company: "IEEE IES-PES ENET'Com SB Joint Chapter", role: "Webmaster", type: "Volunteering", statusColor: "orange",
      date: "Ongoing",
      logo: "assets/images/logos/Logo IES-PES ENET_Com SBJC.webp",
      description: "Managing the web presence of the IES-PES ENET'Com Student Branch Joint Chapter.",
      stack: ["Web", "Content Management"]
    },
  ],

  designSkills: ["Adobe Photoshop", "Adobe Illustrator", "Premiere Pro", "After Effects", "Figma",
    "Visual Identity & Branding", "Event Design & Collateral", "Social Media Graphics",
    "Motion Graphics & Video", "Print Design", "UI/UX Design"],

  techSkills: ["Python", "LangChain / LangGraph", "Multi-Agent AI", "Data Vault 2.0", "ETL Pipelines",
    "Medallion Architecture", "XGBoost / ML", "SQL", "Streamlit", "Selenium / BeautifulSoup", "API Integration"],

  designWork: [
  {
    id: "vesuvio",
    title: "Vesuvio Caffè Brand Identity",
    client: "Vesuvio Caffè",
    sections: [
      { label: "Logo", images: ["assets/images/work/vesuvio/logo.webp", "assets/images/work/vesuvio/profile.webp"] },
      { label: "Colours", images: ["assets/images/work/vesuvio/colours.webp"] },
      { label: "Elements", images: ["assets/images/work/vesuvio/elements.webp"] },
      { label: "Social media", images: ["assets/images/work/vesuvio/cover.webp", "assets/images/work/vesuvio/teaser-1.webp", "assets/images/work/vesuvio/teaser-2.webp"] }
    ],
    logo: "assets/images/logos/Vesuvio.webp",
    description: "Identity for an espresso brand linking Naples and Tunisia: a volcano mark, a warm dark palette, brand guidelines and launch visuals.",
    tags: ["Brand Identity", "Logo Design", "Brand Guidelines", "Social Media"],
    link: "#",
    images: [
      "assets/images/work/vesuvio/logo.webp",
      "assets/images/work/vesuvio/colours.webp",
      "assets/images/work/vesuvio/elements.webp",
      "assets/images/work/vesuvio/cover.webp",
      "assets/images/work/vesuvio/teaser-1.webp",
      "assets/images/work/vesuvio/teaser-2.webp",
      "assets/images/work/vesuvio/profile.webp"
    ]
  },
  {
    id: "carthage",
    title: "Carthage Caffè Brand Identity",
    client: "Carthage Caffè",
    logo: "assets/images/logos/Carthage.webp",
    sections: [
      { label: "Logo", images: ["assets/images/work/carthage/concept.webp", "assets/images/work/carthage/lockups.webp", "assets/images/work/carthage/profile.webp"] },
      { label: "Colours", images: ["assets/images/work/carthage/colours.webp"] },
      { label: "Elements", images: ["assets/images/work/carthage/heritage.webp", "assets/images/work/carthage/patterns.webp"] },
      { label: "Social media", images: ["assets/images/work/carthage/cover.webp", "assets/images/work/carthage/launch.webp"] }
    ],
    description: "Identity for a Tunisian coffee brand rooted in Punic heritage: a mark built on the sign of Tanit, Arabic and French lockups, brand guidelines and launch visuals.",
    tags: ["Brand Identity", "Logo Design", "Brand Guidelines", "Social Media"],
    link: "#",
    images: [
      "assets/images/work/carthage/concept.webp",
      "assets/images/work/carthage/lockups.webp",
      "assets/images/work/carthage/colours.webp",
      "assets/images/work/carthage/heritage.webp",
      "assets/images/work/carthage/patterns.webp",
      "assets/images/work/carthage/cover.webp",
      "assets/images/work/carthage/launch.webp",
      "assets/images/work/carthage/profile.webp"
    ]
  },
    {
      id: "forsataw", title: "ForsaTaw", client: "Dksoft · UI/UX Internship",
      logo: "assets/images/logos/forsataw.webp",
      sections: [
        { label: "Identity", images: ["assets/images/work/forsataw/Visual Identity_updated.webp"] },
        { label: "Social media", images: ["assets/images/work/forsataw/pdc forsa taw final.webp", "assets/images/work/forsataw/first post.webp"] }
      ],
      description: "Full visual identity redesign for the ForsaTaw mobile application: Figma UI kits, brand guidelines, and component systems.",
      tags: ["Branding", "UI/UX", "Figma", "Mobile App"], link: "https://forsataw.tn/",
      images: [
        "assets/images/work/forsataw/Visual Identity_updated.webp",
        "assets/images/work/forsataw/pdc forsa taw final.webp",
        "assets/images/work/forsataw/first post.webp"
      ]
    },
  ],

  techProjects: [
    {
      id: "bitcoin-gml", kind: "Academic", title: "Bitcoin GML", subtitle: "Illicit Transaction Detection with Graph ML",
      client: "Academic Project · ENET'Com Sfax · Team of two", period: "Nov 2026 to Dec 2026", category: "Graph ML", color: "blue",
      description: "Classifying illicit transactions on the Elliptic dataset (203,769 Bitcoin transactions, 49 time steps) with a strict time split: learn on the past, test on the future. Compared centralities, DeepWalk and node2vec, GCN, GraphSAGE and GAT, hybrids and label propagation. A Random Forest on neighbour-averaged features reaches an illicit F1 of 0.827, against 0.690 for the best GNN. Includes a study of the drop after a dark market shutdown and an interactive 3D view of the graph.",
      tags: ["PyTorch Geometric", "NetworkX", "scikit-learn", "Three.js", "Python"],
      github: "https://github.com/ademghorbel/bitcoin-gml"
    },
    {
      id: "fall-detection", kind: "Academic", title: "Fall Detection", subtitle: "Skeleton-Based Detection from Video",
      client: "Academic Project · ENET'Com Sfax · Team of two", period: "Nov 2026", category: "Computer Vision", color: "orange",
      description: "Detecting falls from MediaPipe skeletons. The team's final LSTM model, trained on 330 videos from three datasets, reaches 92% video accuracy: 143 of 159 falls caught in time, 13 false alarms on 171 daily activity videos. My part includes the rule-based baseline and the live version, which adds person tracking, a 3D posture check and a rotated-image retry around the model without retraining it.",
      tags: ["MediaPipe", "PyTorch", "LSTM", "OpenCV", "Python"],
      github: "https://github.com/MahranAmor/UR-Fall-Detection"
    },
    {
      id: "talentmatch-ai", kind: "Academic", status: "Under maintenance", statusTone: "warn", title: "TalentMatch AI", subtitle: "Recruitment Copilot",
      logo: "assets/images/logos/talentmatch.svg",
      client: "Academic Project · ENET'Com Sfax · Team of two", period: "Nov 2026 to present", category: "AI Engineering", color: "blue",
      description: "A two-sided recruitment copilot, currently under maintenance while the concepts are reworked. Done so far: the benchmark for the CV profiler, which extracts skills and links them to the ESCO taxonomy. On the SkillSpan test set, JobBERT (loose F1 0.798 over 3 seeds) matches DeBERTa-v3 (0.800) with a steadier score and a shorter training time.",
      tags: ["NLP", "Transformers", "ESCO", "Python"],
      github: "https://github.com/MahranAmor/Ai-Talent-Match"
    },
    {
      id: "docagent", kind: "Personal", status: "In progress · current version v4", statusTone: "live", title: "DocAgent", subtitle: "Agentic Multimodal RAG for Technical Manuals",
      logo: "assets/images/logos/docagent.webp",
      client: "Personal Project", period: "Oct 2026 to present", category: "AI Engineering", color: "orange",
      description: "When a machine raises an alert, DocAgent reads the equipment's manuals (text, tables and diagrams) and returns a sourced diagnosis with links to the exact pages, on open-weight models (Qwen2.5-VL-7B, 4-bit). Benchmarked against text RAG, direct VLM and ColQwen page-image RAG on 184 questions: 63.6% vs 59.2% for the best baseline, 78% on whole-corpus search over 27 manuals and 88% on in-house drive-manual questions. The demo answers known fault codes instantly from a 346-code catalog built from the manuals' fault tables.",
      tags: ["LangGraph", "ColQwen", "Qwen2.5-VL", "FAISS", "Gradio", "Python"],
      github: "https://github.com/ademghorbel/DocAgent",
      extraLinks: [{ label: "Live Demo", url: "https://huggingface.co/spaces/Adamghorbel/DocAgent" }]
    },
    {
      id: "smart-manager", kind: "Academic", title: "Smart Manager", subtitle: "Industrial Data Lakehouse Platform",
      client: "MOMSoft · End of Year Project (PFA)", period: "Nov 2025 – Apr 2026", category: "Data Engineering", color: "blue",
      logo: "assets/images/logos/Momsoft.webp",
      description: "Designed a Medallion Data Lakehouse (Bronze/Silver/Gold) integrating heterogeneous industrial sources: IoT, PLCs, ERP, HR. Implemented Data Vault 2.0 (Hubs, Links, Satellites) for full temporal traceability and auditability. The proof of concept went into production in 2026 with several industrial clients.",
      tags: ["Data Vault 2.0", "ETL", "Data Lakehouse", "SQL", "Python", "Figma"]
    },
    {
      id: "voltwise", kind: "Personal", title: "Voltwise", subtitle: "Photovoltaic Energy Prediction",
      client: "IEEE TSYP 13 · PES & YP & Spectra Challenge", period: "Oct 2025 – Dec 2025", category: "Machine Learning", color: "orange",
      logo: "assets/images/logos/voltwise.webp",
      description: "Trained an XGBoost model forecasting solar output from live weather API data (R² = 0.77, MAE = 0.26 kW). Added an LLM agent turning forecasts into CHARGE, DISCHARGE or MAINTAIN decisions, with a Streamlit dashboard. Ranked 4th at the IEEE TSYP 13 technical challenge.",
      tags: ["Python", "Machine Learning", "XGBoost", "Streamlit", "API Integration"],
      github: "https://github.com/ademghorbel/VoltWise"
    },
    {
      id: "olivesoft-monitoring", kind: "Internship", title: "Integration Flow Monitoring", subtitle: "Boomi Daily Check Report with n8n",
      client: "OliveSoft · AI Automation Internship", period: "Jun 2026 to Aug 2026", category: "Automation", icon: "data", color: "orange",
      logo: "assets/images/logos/OliveSoft.webp",
      description: "A daily n8n automation that monitors 22 Boomi integration flows for a live client, cutting manual review by up to two hours per day. Pulled 27,897 execution records across 34 processes through the Boomi API and traced recurring failures to three processes hitting one shared SFTP host in the same second. Sends automatic HTML/PDF reports, validated against six ground-truth checks.",
      tags: ["n8n", "Boomi", "REST APIs", "SFTP", "Workflow Automation"],
      github: "https://github.com/ademghorbel/boomi-daily-monitoring"
    },
    {
      id: "talan-ai", kind: "Internship", title: "Legacy System Modernisation", subtitle: "Multi-Agent AI Pipeline",
      client: "TALAN Tunisia · AI Internship", period: "Jul 2025 – Aug 2025", category: "AI Engineering", color: "blue",
      logo: "assets/images/logos/TALAN.webp",
      description: "Team-built multi-agent pipeline that routes legacy code to COBOL, VB6, Fortran and generic agents. My part: the structured analyser and the module aggregation agent that groups files into business modules, plus shared work on agent-to-agent (A2A) communication. Continued as LegacyLens, adding Mermaid architecture and class diagrams, a code chatbot and a Streamlit UI.",
      tags: ["LangChain", "LangGraph", "Multi-Agent AI", "A2A", "Python"],
      github: "https://github.com/ademghorbel/LegacyLens"
    },
    {
      id: "enetcomdocs", kind: "Personal", title: "ENETCOMDocs", subtitle: "UX/UI Designer",
      client: "ENETCOM Community", period: "Sep 2025", category: "UI/UX Design", color: "blue",
      logo: "assets/images/logos/enetdocs.webp",
      description: "UX/UI design for the ENETCOMDocs document management platform for the ENETCOM community: wireframes and final UI delivery.",
      tags: ["Figma", "UI/UX Design"],
      link: "https://enetcom-docs.vercel.app/"
    },
  ],

  events: [
    {
      id: "feee-11", title: "FEEE 11.0", subtext: "Forum ENET'Com Entreprises-Étudiants",
      role: "Brand Identity & Media Design", date: "2026", category: "Forum",
      logo: "assets/images/events/feee-11/logo.webp",
      banner: "assets/images/events/feee-11/logo.webp",
      heroBg: "assets/images/events/feee-11/logo.webp",
      link: "feee-11.html", index: "01",
      about: [
        "FEEE (Forum ENET'Com Entreprises-Étudiants) is the yearly forum where students of ENET'Com Sfax meet companies and institutions. The 11th edition focused on security and emerging technologies, under the theme \"Securing Intelligence, Connecting the Future\", with a day of talks, booths and networking.",
        "It took place on November 21, 2026 at Espace MARASSIM, Route de Téniour, Km 11, Sfax.",
        "I designed the visual identity and the campaign: the logo, the teaser, the location reveal, the profile picture and cover, the 5 m × 2.2 m banner and the roll-up.",
      ],
      details: {
        event: "FEEE 11.0", edition: "11th Edition",
        role: "Brand Identity & Media Design", organisation: "ENET'Com Sfax", type: "Volunteering · Media Design",
        date: "November 21, 2026", venue: "Espace MARASSIM, Sfax"
      }
    },
    {
      id: "xtreme-20", title: "IEEE Xtreme 20.0", subtext: "Global 24h Programming Competition",
      role: "Media & Communication Design", date: "2026", category: "International CP Competition",
      logo: "assets/images/events/xtreme-20/logo.webp",
      banner: "assets/images/events/xtreme-20/logo.webp",
      heroBg: "assets/images/events/xtreme-20/logo.webp",
      link: "xtreme-20.html", index: "02",
      about: [
        "IEEEXtreme is a global 24-hour programming competition where teams of IEEE student members solve a set of hard algorithmic problems, competing against hundreds of universities worldwide.",
        "For the 20th edition, the IEEE ENET'Com Student Branch and its Computer Society chapter hosted a local team space with a full program around the contest: opening ceremony, coding sessions, team building, a surprise game and a closing ceremony.",
        "I designed the campaign under the theme \"The Night Sky Is Calling\": the opener, the registration post, the infosession post and the two-slide planning carousel.",
      ],
      details: {
        event: "IEEE Xtreme 20.0", edition: "Global 24h Programming · 20th Edition",
        role: "Media & Communication Design", organisation: "IEEE ENET'Com SB · CS Chapter", type: "Volunteering · Media Design",
        period: "October 2026"
      }
    },
    {
      id: "ieee-day-2026", title: "IEEE Day 2026 Celebration", subtext: "IEEE ENET'Com Student Branch",
      role: "Media & Communication Design", date: "2026", category: "Local Celebration",
      logo: "assets/images/events/ieee-day-2026/logo.webp",
      banner: "assets/images/events/ieee-day-2026/Happy IEEE DAY.webp",
      link: "ieee-day-2026.html", index: "03",
      about: [
        "<strong>About IEEE Day</strong><br>IEEE Day is an annual global celebration held on the first Tuesday of October, commemorating the moment in 1884 when engineers worldwide first gathered to share their technical ideas. It celebrates the power of collaboration, innovation and technology to benefit humanity.",
        "<strong>Two weeks of celebration: October 4 to October 17</strong><br>Every year, IEEE Day spans two weeks, and this year it runs from October 4 to October 17. During this time, IEEE members and students around the world take part in workshops, talks and activities that promote learning, innovation and connection.",
        "<strong>Our IEEE ENET'Com SB celebration</strong><br>This year, the IEEE ENET'Com Student Branch, together with all its units (chapters and affinity group), presents a series of online sessions focused on soft skills: communication, leadership and teamwork. They help participants grow personally and professionally while discovering the opportunities IEEE offers.",
        "<strong>The grand in-person celebration</strong><br>To crown the occasion, we're hosting an in-person IEEE Day event on October 15 at the Centre de Camping & Formation Thyna: a day of energy, inspiration, networking and surprises, and the perfect moment to meet, connect and celebrate the spirit of IEEE together.",
        "Join us from October 4 to October 17 as we celebrate innovation, teamwork and the passion that drives us to build a better tomorrow.",
      ],
      details: {
        event: "IEEE Day 2026 Celebration", edition: "IEEE Day 2026",
        role: "Media & Communication Design", organisation: "IEEE ENET'Com SB", type: "Volunteering · Media Design",
        period: "Oct 4 – Oct 17, 2026", "in-person": "October 15, 2026 · Centre de Camping & Formation Thyna"
      }
    },
    {
      id: "summer-camp-1", title: "Summer Camp 1.0", subtext: "IEEE ENET'Com Student Branch",
      role: "Media & Communication Design", date: "2026", category: "Local Camp",
      logo: "assets/images/events/summer-camp-1/logo.webp",
      banner: "assets/images/events/summer-camp-1/Teaser.webp",
      link: "summer-camp-1.html", index: "04",
      about: [
        "Summer Camp 1.0 is a fun camp by the IEEE ENET'Com Student Branch: two days of fun activities and workshops, held on August 21 and 22, 2026 at the camping and summer centre in Bekalta.",
        "I designed the campaign posts for the camp: the teaser, the venue reveal and the fun fact.",
      ],
      details: {
        event: "Summer Camp 1.0", edition: "1st Edition",
        role: "Media & Communication Design", organisation: "IEEE ENET'Com SB", type: "Volunteering · Media Design",
        period: "Aug 21 – Aug 22, 2026", venue: "Camping and summer centre, Bekalta"
      }
    },
    {
      id: "steps-3", title: "ENET'Com S.T.E.P.S 3.0", subtext: "IEEE ENET'Com Student Branch",
      role: "Media & Communication Design", date: "2026", category: "Orientation Campaign",
      logo: "assets/images/events/steps-3/logo.webp",
      banner: "assets/images/events/steps-3/banner.webp",
      heroBg: "assets/images/events/steps-3/banner.webp",
      link: "steps-3.html", index: "05",
      about: [
        "Choosing a field is easy. Understanding what it actually looks like, the work, the opportunities, the people, is harder. That's why ENET'Com SB created S.T.E.P.S: a chance for new students to hear directly from the graduates who've already walked the path.",
        "S.T.E.P.S gives new students an in-depth look at their chosen fields and the opportunities that await at the National School of Electronics and Telecoms of Sfax. Led by accomplished graduates, each session delves into the core of a field while sharing insights and experiences.",
        "The 3rd edition started as a campaign that ran through July and August 2026, and introduced ENET'Commence, a platform that helps new students choose the path that best fits their goals.",
      ],
      details: {
        event: "ENET'Com S.T.E.P.S 3.0", edition: "3rd Edition",
        role: "Media & Communication Design", organisation: "IEEE ENET'Com SB", type: "Volunteering · Media Design",
        period: "Jul 2026 – Aug 2026"
      }
    },
    {
      id: "aesh", title: "AESH 2026", subtext: "AESS Sustainability Hackathon 2026",
      role: "Media Posts Design", date: "2026", category: "International Hackathon",
      logo: "assets/images/events/aesh/logo.webp",
      banner: "assets/images/events/aesh/website.webp",
      link: "aesh.html", index: "06",
      about: [
        "AESS Sustainability Hackathon (AESH) 2026 serves as a dynamic hub connecting electrical engineering students with industry professionals.",
        "I led the visual identity for their social media campaigns, designing high-impact posts that maintained brand consistency while driving engagement.",
        "This involved translating complex technical concepts into accessible, visually appealing graphics for community updates and event announcements.",
      ],
      details: {
        event: "AESH 2026", edition: "AESS Sustainability Hackathon 2026",
        role: "Media Posts Designer", organisation: "IEEE AESS Tunisia Section Chapter", type: "Volunteering · Social Media Design"
      }
    },
    {
      id: "cstam-3", title: "IEEE CSTAM 3.0", subtext: "Computer Society Tunisian Annual Meeting · 3rd Edition",
      role: "Media & Communication Design", date: "2026", category: "International Congress",
      logo: "assets/images/events/cstam-3/logo.webp",
      banner: "assets/images/events/cstam-3/reveal 1.webp",
      link: "cstam-3.html", index: "07",
      about: [
        "CSTAM 3.0, the Computer Society Tunisian Annual Meeting (3rd Edition), is a premier technical conference bridging the gap between academia and industry for engineering students.",
        "I spearheaded the comprehensive media and visual communication strategy, crafting an identity that resonated with both students and corporate sponsors.",
        "My contributions spanned promotional graphics, social media asset packages, and physical event branding materials.",
        "For the event itself I also made the LED stage screens, the animated Linko and Linka totems, and the participant, organizer, speaker and guest badges.",
      ],
      details: {
        event: "IEEE Computer Society Tunisian Annual Meeting · CSTAM 3.0", edition: "3rd Edition",
        role: "Media & Communication Design", organisation: "IEEE CS ENET'Com SBC", type: "Volunteering · Media Design",
        date: "November 14 and 15, 2026"
      }
    },
    {
      id: "eduvision", title: "EduVision", subtext: "IEEE Educational & Capacity Building Initiative",
      role: "Media & Communication Design Lead", date: "2026", category: "Local Initiative",
      logo: "assets/images/events/eduvision/logo.webp",
      banner: "assets/images/events/eduvision/TEASER.webp",
      link: "eduvision.html", index: "08",
      about: [
        "EduVision is an IEEE initiative focused on educational excellence and capacity building across emerging markets.",
        "As Media & Communication Design Lead, I crafted the complete visual strategy: establishing brand identity, designing promotional materials, and creating a cohesive multimedia presence.",
        "The initiative showcased keynote speakers from industry leaders, interactive workshops, and skill-building sessions.",
        "My design work spanned digital platforms (teaser videos, social content, gateway materials) and printed collateral, ensuring consistent messaging across all touchpoints.",
      ],
      details: {
        event: "EduVision", edition: "IEEE Educational Initiative",
        role: "Media & Communication Design Lead", organisation: "IEEE", type: "Volunteering · Design Leadership", period: "Jan 2025 – Present"
      }
    },
    {
      id: "cshize", title: "IEEE CS SYP HIZE", subtext: "Computer Society Students and Young Professionals High Impact Zonal Events",
      role: "Media Designer & Community Organizer", date: "2026", category: "Hacktahon and Chess Competition",
      logo: "assets/images/events/cshize/logo.webp",
      banner: "assets/images/events/cshize/hachathonnnn.webp",
      link: "cshize.html", index: "09",
      about: [
        "IEEE CS SYP HIZE, the Computer Society Students and Young Professionals High Impact Zonal Events, is a grassroots initiative designed to inspire youth in tech. The event features hackathons, technical workshops, and community engagement booths.",
        "I contributed as Media Designer & Community Organizer, creating all visual communication assets, managing booth presence, and coordinating event social media.",
        "The event attracted participants from local schools and universities, promoting awareness in cybersecurity careers and hands-on technical learning.",
        "My design work included competition posters, booth materials, social media content packs, and post-event documentation.",
      ],
      details: {
        event: "IEEE CS SYP HIZE", edition: "Computer Society Students and Young Professionals High Impact Zonal Events",
        role: "Media Designer & Community Organizer", organisation: "IEEE Computer Society", type: "Volunteering · Design & Community", period: "Feb 2025 – Mar 2025"
      }
    },
    {
      id: "trsyp-2", title: "IEEE TRSYP 2.0", subtext: "IEEE Tunisian RAS Student and Young Professional Congress · 2nd Edition",
      role: "Media Leader", date: "2025", category: "Internation Competition x Congress",
      logo: "assets/images/events/trsyp-2/logo.webp",
      banner: "assets/images/events/trsyp-2/Main.webp",
      link: "trsyp-2.html", index: "10",
      about: [
        "TRSYP 2.0, the IEEE Tunisian RAS Student and Young Professional Congress (2nd Edition), is a cornerstone event uniting student professionals across the IEEE Tunisia Section, marking a significant leap in regional collaboration.",
        "As Media Leader, I directed the full visual communication output. I managed a design pipeline from initial briefing to final delivery, ensuring every digital and print asset aligned with the congress's ambitious vision.",
        "This leadership role demanded strict adherence to brand guidelines while innovating across digital campaigns and onsite print collateral.",
      ],
      details: {
        event: "IEEE TRSYP 2.0", edition: "IEEE Tunisian RAS Student and Young Professional Congress · 2nd Edition",
        role: "Media Leader", organisation: "IEEE ENETCOM SB", type: "Volunteering · Media Lead", period: "Mar 2025 – Nov 2025"
      }
    },
    {
      id: "ies-syp-2", title: "IEEE IES SYP Congress 2.0", subtext: "IEEE Industrial Electronics Society Students and Young Professionals Congress · 2nd Edition",
      role: "Media & Communication Team member", date: "2025", category: "International Congress",
      logo: "assets/images/events/ies-syp-2/logo.webp",
      banner: "assets/images/events/ies-syp-2/Thumbnail.webp",
      link: "ies-syp-2.html", index: "11",
      about: [
        "IES SYP Congress 2.0, the IEEE Industrial Electronics Society Students and Young Professionals Congress (2nd Edition), provides an international platform for industrial electronics students and young professionals to network and share innovations.",
        "As a core member of the Media & Communication Team member, I designed dynamic promotional materials tailored to a highly technical audience.",
        "I developed reusable social media templates, event graphics, and digital collateral that reinforced the congress's prestige and professional character.",
      ],
      details: {
        event: "IEEE IES SYP Congress 2.0", edition: "IEEE Industrial Electronics Society Students and Young Professionals Congress · 2nd Edition",
        role: "Media & Communication Team member Member", organisation: "IEEE ENETCOM SB / IEEE IES Tunisia Section Chapter",
        type: "Volunteering · Media Design", period: "Apr 2025 – Aug 2025"
      }
    },
    {
      id: "sdc-3", title: "SDC 3.0 : IEEE Sight Day Congress", subtext: "Sight Day Congress · 3rd Edition",
      role: "Official Ambassador & Designer", date: "2025", category: "Local Congress",
      logo: "assets/images/events/sdc-3/logo.webp",
      link: "sdc-3.html", index: "12",
      about: [
        "Dive into a world of discovery at the SIGHT Day Congress 3rd Edition! Explore the wonders of marine life.",
        "I served a role as an ambassador, driving awareness campaigns and outreach initiatives.",
        "My videos directly supported the event's promotion through social media posts, active community representation and promoting the event .",
      ],
      details: {
        event: "SDC 3.0 : IEEE Sight Day Congress", edition: "Sight Day Congress · 3rd Edition",
        role: "IEEE ENET'Com SB Ambassador", organisation: "IEEE SIGHT Group - ISIMM Student Branch", type: "Volunteering · Ambassador"
      }
    },
    {
      id: "xtreme-19", title: "IEEE Xtreme 19.0", subtext: "Global 24h Programming Competition",
      role: "Media & Branding Lead", date: "2025", category: "International CP Competition",
      logo: "assets/images/events/xtreme-19/logo.webp",
      banner: "assets/images/events/xtreme-19/reg1.webp",
      link: "xtreme-19.html", index: "13",
      about: [
        "IEEEXtreme is a prestigious global 24-hour hackathon that challenges the best coding minds across hundreds of universities worldwide.",
        "I owned the complete media and branding lifecycle for the ENETCOM SB chapter, architecting the visual identity from the ground up.",
        "This comprehensive project spanned from the initial teaser campaigns to live event coverage and final recap materials, demanding stamina and creative consistency.",
      ],
      details: {
        event: "IEEE Xtreme 19.0", edition: "Global 24h Programming · 19th Edition",
        role: "Media & Branding Lead", organisation: "IEEE ENETCOM SB", type: "Volunteering · Full Media Design"
      }
    },
  ],

  // Hero stats: "count" can be a number or the name of a list in MAG_DATA to count
  heroStats: [
    { count: "events", label: "Event identities" },
    { count: "techProjects", label: "Tech projects" },
    { count: 3, label: "Internships" },
    { text: "2027", label: "Graduating" },
  ],

  overviewCards: [
    {
      icon: "study", color: "blue",
      label: "Currently Studying", title: "ENET'Com Sfax", sub: "Data Engineering & AI Systems",
      badge: "Final Year", badgeColor: "blue"
    },
    { icon: "media", color: "orange", label: "Part-time Role", title: "Starwaves", sub: "Media Manager", badge: "Active", badgeColor: "blue" },
    {
      icon: "community", color: "blue",
      label: "Volunteering", title: "IEEE ENETCOM SB", sub: "Graphic Designer · Media & Comm.",
      badge: "Volunteer", badgeColor: "orange"
    }
  ],

  artworks: [
    { image: "assets/images/artworks/Exemplary SB Award 2026.webp", title: "IEEE Regional Exemplary Student Branch Award 2026", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/SB Elections Infosession.webp", title: "SB Elections Infosession", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Darrel Chong Tech4Health.webp", title: "Darrel Chong Award: Tech4Health Bronze", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/IEEE Day Vote Now.webp", title: "IEEE Day 2026: Vote for Us", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/1st Session Benefits.webp", title: "1st Session Benefits", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/2nd Session Benefits.webp", title: "2nd Session Benefits", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/1st post IES DAY.webp", title: "IES DAY 1st Post", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/Achievement IES.webp", title: "IES Achievement", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/Achievement PES.webp", title: "PES Achievement", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/Happy IES DAY.webp", title: "Happy IES Day", year: "IEEE IES Tunisia Section Chapter-PES" },
    { image: "assets/images/artworks/Crescent Celebration.webp", title: "Crescent Celebration", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Discount Membership.webp", title: "Discount Membership", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/EID fitr.webp", title: "Eid al Fitr", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Eid al Adhha.webp", title: "Eid al Adhha", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/HAPPY NEW YEAR.webp", title: "Happy New Year", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Independence Day.webp", title: "Independence Day", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Labour Day.webp", title: "Labour Day", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Martyrs'Day.webp", title: "Martyrs' Day", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/ramadhan.webp", title: "Ramadan Celebration", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/HAPPY IEEE DAY 2025.webp", title: "Happy IEEE Day 2025", year: "Design Work" },
    { image: "assets/images/artworks/IES DAY Industrial Visit.webp", title: "IES DAY Industrial Visit", year: "Design Work" },
    { image: "assets/images/artworks/republic day.webp", title: "Happy Republic Day", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/uniexpo.webp", title: "UnivExpo Booth", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/1etencommence.webp", title: "Confusion Is Not Failure", year: "ENET'Commence" },
    { image: "assets/images/artworks/2etencommence.webp", title: "ENET'Commence Is Live", year: "ENET'Commence" },
    { image: "assets/images/artworks/1-templatewhatsnext.webp", title: "Hear Us on Radio Sfax", year: "IEEE ESPRIT & ENET'Com SB" },
    { image: "assets/images/artworks/resechedule.webp", title: "New Date for What's Next?", year: "IEEE ESPRIT & ENET'Com SB" },
    { image: "assets/images/artworks/Electrospark2ndComingsoon.webp", title: "Electrospark 2nd Edition Coming Soon", year: "IEEE IES-PES ENET'Com SBJC" },
    { image: "assets/images/artworks/NEXUSComingSoon.webp", title: "NEXUS Coming Soon", year: "NEXUS" },
    { image: "assets/images/artworks/social media.webp", title: "Follow Us on Social Media", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/dive into teaser.webp", title: "Dive Into: Online Workshops", year: "IEEE ENETCOM SB · Dive Into" },
    { image: "assets/images/artworks/cybersec.webp", title: "Dive Into: Cyber Security Workshop", year: "IEEE ENETCOM SB · Dive Into" },
    { image: "assets/images/artworks/web dev.webp", title: "Dive Into: Web Development Workshop", year: "IEEE ENETCOM SB · Dive Into" },
    { image: "assets/images/artworks/ahmed.webp", title: "Dive Into: Automotive Engineering Workshop", year: "IEEE ENETCOM SB · Dive Into" },
    { image: "assets/images/artworks/mejda.webp", title: "Dive Into: Artificial Intelligence Workshop", year: "IEEE ENETCOM SB · Dive Into" },
    { image: "assets/images/artworks/OPENING.webp", title: "Opening Ceremony", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/planning opening.webp", title: "Opening Ceremony Planning", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/team building.webp", title: "Team Building", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/ag.webp", title: "General Assembly", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/MemebershipDDL.webp", title: "Membership Deadline", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/Sponsorship Training.webp", title: "Sponsorship Training", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/recrutement.webp", title: "Recruitment Is Open", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/WAHBIBI final.webp", title: "1st Place: IAS-IPCSD Chapter Design Contest", year: "IEEE IAS ENET'Com SBC" },
    { image: "assets/images/artworks/Tunisian Evacuation Day.webp", title: "Tunisian Evacuation Day", year: "IEEE ENETCOM SB" },
    { image: "assets/images/artworks/WiePink Teaser.webp", title: "Get Ready for WiePink", year: "IEEE WIE ENET'Com SAG" },
    { image: "assets/images/artworks/WiePink Infosession.webp", title: "WiePink Infosession", year: "IEEE WIE ENET'Com SAG" }
  ],

  // Group photos band on the home page. Hidden while this list is empty.
  // One entry per photo: { src: "assets/images/crew/name.webp", alt: "CSTAM 3.0 media team" }
  crew: [
    { src: "assets/images/crew/teams-build-dreams-2026.webp", alt: "Teams Build Dreams 2026 group photo" },
    { src: "assets/images/crew/opening-ceremony-2026.webp", alt: "IEEE ENET'Com Opening Ceremony 2026 group photo" },
    { src: "assets/images/crew/ieee-day.webp", alt: "Happy IEEE Day group photo" },
    { src: "assets/images/crew/electrospark.webp", alt: "ElectroSpark group photo" },
    { src: "assets/images/crew/teams-build-dreams.webp", alt: "Teams Build Dreams group photo" },
    { src: "assets/images/crew/sb-birthday-13.webp", alt: "IEEE ENET'Com 13 Years of Legacy group photo" },
    { src: "assets/images/crew/education-week.webp", alt: "IEEE Education Week group photo" },
    { src: "assets/images/crew/ies-day.webp", alt: "IEEE IES Day group photo" },
  ],

  videos: [
    { url: "https://drive.google.com/file/d/1HaEgeL2boyOodpPa7EdSDP1DrHdbXhod/preview", thumb: "https://drive.google.com/thumbnail?id=1HaEgeL2boyOodpPa7EdSDP1DrHdbXhod&sz=w640", title: "TSYP Hype", client: "Promotional Video", tags: ["Promo", "Motion Design"] },
    { url: "https://drive.google.com/file/d/19bI_fEP78uOfF8ZzUeNVD6-9aiFQRr-n/preview", thumb: "https://drive.google.com/thumbnail?id=19bI_fEP78uOfF8ZzUeNVD6-9aiFQRr-n&sz=w640", title: "IEEE IES-PES ENET'Com SB Joint Chapter Activities 2026", client: "Promotional Video", tags: ["Promo", "Premiere Pro"] },
    { url: "https://drive.google.com/file/d/1w4mlsH_tajJ0PpowEAPxIudIpqVpmr9g/preview", thumb: "https://drive.google.com/thumbnail?id=1w4mlsH_tajJ0PpowEAPxIudIpqVpmr9g&sz=w640", title: "SDC Promo", client: "Promotional Video", tags: ["Promo", "Premiere Pro"] },
    { url: "https://drive.google.com/file/d/1ydgfbJj7zl5ZrQDiMbht0XobijWAmduV/preview", thumb: "https://drive.google.com/thumbnail?id=1ydgfbJj7zl5ZrQDiMbht0XobijWAmduV&sz=w640", title: "TECH4HEALTH Recap", client: "Event Recap", tags: ["Video Editing", "Premiere Pro"] },
    { url: "https://drive.google.com/file/d/1mxPif_JIER49Oa265Fdnqmo6K0nmuaVI/preview", thumb: "https://drive.google.com/thumbnail?id=1mxPif_JIER49Oa265Fdnqmo6K0nmuaVI&sz=w640", title: "IEEE PES TGM 8.0", client: "Event Proposal", tags: ["Proposal", "Motion Design"] },
    { url: "https://drive.google.com/file/d/1nVDewHvj6ix3MvxV9Jm38t9e90S4qd2u/preview", thumb: "https://drive.google.com/thumbnail?id=1nVDewHvj6ix3MvxV9Jm38t9e90S4qd2u&sz=w640", title: "IEEE IES DAY 2025", client: "Event Highlights", tags: ["Video Editing", "Motion Graphics"] },
    { url: "https://drive.google.com/file/d/1_oW45LDKr6ibnwyZWZ6V5LeGJ75KdBug/preview", thumb: "https://drive.google.com/thumbnail?id=1_oW45LDKr6ibnwyZWZ6V5LeGJ75KdBug&sz=w640", title: "IEEE IES-PES ENET'Com SB Joint Chapter Activities 2025", client: "Yearly Review", tags: ["Video Editing", "After Effects"] },
    { url: "https://drive.google.com/file/d/1D54u9l6M8chlNnSves7sFiaZx7yWZEKl/preview", thumb: "https://drive.google.com/thumbnail?id=1D54u9l6M8chlNnSves7sFiaZx7yWZEKl&sz=w640", title: "IEEE PES TGM 7.0", client: "Event Proposal", tags: ["Proposal", "Motion Design"] },
    { url: "https://drive.google.com/file/d/1ZZ2nkuSa535vvKDpBxhgFDn6yqL_uj6C/preview", thumb: "https://drive.google.com/thumbnail?id=1ZZ2nkuSa535vvKDpBxhgFDn6yqL_uj6C&sz=w640", title: "Palestine Support", client: "Awareness Campaign", tags: ["Awareness", "Motion Graphics"] }
  ]

};
