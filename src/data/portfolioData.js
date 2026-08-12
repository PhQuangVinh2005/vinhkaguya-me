export const siteMetadata = {
  siteName: "Pham Vinh Portfolio",
  ownerName: "Pham Quang Vinh",
  ownerNameVi: "Phạm Quang Vinh",
  siteUrl: "https://vinhkaguya.me",
  supportedLocales: ["vi", "en"],
  email: "vinhqpham25@gmail.com",
  phone: "+84 38 302 8518",
  linkedin: "https://www.linkedin.com/in/vinhqpham25/",
  github: "https://github.com/PhQuangVinh2005",
  ogImage: "/assets/portfolio/og-image.png",
  twitterImage: "/assets/portfolio/og-image.png"
};

export const assetMapping = {
  logo: "logo-pv.png",
  heroBanner: "banner-hero.png",
  heroPlanet: "hero-planet.png",
  identityScan: "identity-scan.png",
  skillsOrbit: "skills-astronaut-orbit.png",
  contactSatellite: "contact-satellite-dish.png",
  projects: {
    fx: "project-1.jpg",
    spot: "project-2.jpg",
    config: "project-3.jpg",
    competition: "project-4.jpg"
  },
  certifications: {
    pspo: "cert-pspo.png",
    generativeAi: "cert-generative-ai-overview.png",
    codeGeneration: "cert-ai-code-generation.png",
    projectManagement: "cert-project-management.png"
  }
};

export const seoContent = {
  vi: {
    title: "Phạm Quang Vinh | AI Engineer",
    description: "Portfolio cá nhân của Phạm Quang Vinh - AI Engineer chuyên về LLM & Agentic RAG, Multi-Agent Systems, Speech AI & Computer Vision.",
    keywords: ["Phạm Quang Vinh", "Pham Quang Vinh", "AI Engineer", "Data Scientist", "Agentic RAG", "LangGraph", "Langfuse", "LLM", "Speech ASR", "USTH", "Hanoi Vietnam"],
    ogTitle: "Phạm Quang Vinh | AI Engineer",
    ogDescription: "Khám phá portfolio của Phạm Quang Vinh: Kỹ sư AI phát triển hệ thống Agentic RAG, Multi-Agent Systems, Speech ASR và Computer Vision.",
    locale: "vi_VN",
    languageName: "Vietnamese",
    skipLinkLabel: "Bỏ qua đến nội dung chính"
  },
  en: {
    title: "Pham Quang Vinh | AI Engineer",
    description: "Portfolio of Pham Quang Vinh, an AI Engineer specializing in LLM & Agentic RAG, Multi-Agent Orchestration, Speech AI & Computer Vision.",
    keywords: ["Pham Quang Vinh", "AI Engineer", "Data Scientist", "Agentic RAG", "LangGraph", "Langfuse", "LLM", "Speech ASR", "USTH", "Hanoi Vietnam"],
    ogTitle: "Pham Quang Vinh | AI Engineer",
    ogDescription: "Explore Pham Quang Vinh's portfolio: AI Engineer building Agentic RAG pipelines, Multi-Agent systems, Speech ASR, and Computer Vision solutions.",
    locale: "en_US",
    languageName: "English",
    skipLinkLabel: "Skip to main content"
  }
};

export const portfolioContent = {
  vi: {
    header: {
      brandName: "PHAM VINH",
      downloadCvLabel: "Tải CV"
    },
    navItems: [
      { label: "Trang chủ", href: "#home" },
      { label: "Giới thiệu", href: "#about" },
      { label: "Hành trình", href: "#journey" },
      { label: "Dự án", href: "#projects" },
      { label: "Kỹ năng", href: "#skills" },
      { label: "Thành tựu", href: "#certifications" },
      { label: "Liên hệ", href: "#contact" }
    ],
    missionSteps: [
      { number: "1", label: "Trung tâm điều khiển", icon: "target", href: "#home" },
      { number: "2", label: "Hồ sơ kỹ sư", icon: "user", href: "#about" },
      { number: "3", label: "Dòng thời gian", icon: "orbit", href: "#journey" },
      { number: "4", label: "Dự án AI tiêu biểu", icon: "database", href: "#projects" },
      { number: "5", label: "Kho công nghệ", icon: "ai", href: "#skills" },
      { number: "6", label: "Học vấn & Giải thưởng", icon: "trophy", href: "#certifications" },
      { number: "7", label: "Kênh kết nối", icon: "satellite", href: "#contact" }
    ],
    hero: {
      label: "TRUNG TÂM ĐIỀU KHIỂN",
      title: "Hi, tôi là Phạm Vinh",
      subtitle: "AI Engineer",
      domain: "LLM & Agentic RAG | Multi-Agent Systems | Speech & Vision AI",
      description: "Tôi thiết kế và phát triển các hệ thống AI tiên tiến: từ pipeline Agentic RAG tự cải thiện tri thức, Multi-Agent Orchestration với LangGraph, hệ thống điểm danh chống giả mạo khuôn mặt đến mô hình nhận dạng giọng nói phiên họp.",
      primaryCta: "Xem dự án AI",
      secondaryCta: "Liên hệ",
      scrollText: "Cuộn để khám phá",
      status: {
        onlineLabel: "TRẠNG THÁI",
        onlineValue: "ĐANG HOẠT ĐỘNG",
        locationLabel: "VỊ TRÍ",
        locationValue: "HÀ NỘI, VIỆT NAM",
        gmtLabel: "GMT (+7)",
        gmtValue: "04:12:30"
      }
    },
    about: {
      title: "GIỚI THIỆU HỒ SƠ",
      description: "Tốt nghiệp cử nhân Khoa học Dữ liệu (Loại Giỏi) tại Trường Đại học Khoa học và Công nghệ Hà Nội (USTH). Tôi có kinh nghiệm thực chiến tại MISA (AI Engineer) và ALICE (Data Engineer), làm chủ các giải pháp Agentic RAG, LangGraph multi-agent orchestration, observability với Langfuse, PySpark ETL và mô hình Deep Learning tiên tiến.",
      metrics: [
        { value: "03+", label: "Năm học tập & Làm việc", icon: "user" },
        { value: "01+", label: "Năm kinh nghiệm thực chiến", icon: "team" },
        { value: "Top 30", label: "AI Challenge 2026", icon: "trophy" },
        { value: "03", label: "Lĩnh vực AI cốt lõi", icon: "target" }
      ],
      badges: ["Agentic RAG", "LangGraph", "PyTorch", "Spark (PySpark)", "Elasticsearch", "Kafka", "Computer Vision"],
      locationText: "Sống và làm việc tại Hà Nội, Việt Nam",
      availabilityText: "Sẵn sàng cho các vị trí AI Engineer",
      resumeCta: "Xem CV chi tiết"
    },
    journeyTitle: "HÀNH TRÌNH SỰ NGHIỆP",
    journey: [
      {
        period: "2023 - 2026",
        title: "Bệ phóng tri thức",
        role: "Cử nhân Khoa học Dữ liệu (Loại Giỏi)",
        company: "Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)",
        description: "Học bổng Khuyến khích học tập 2023 - 2026.\nKhóa luận tốt nghiệp: 'Reducing Hallucinations in Clinical Summarization'.",
        icon: "rocket"
      },
      {
        period: "06/2025 - 12/2025",
        title: "Dữ liệu & Nền tảng RAG",
        role: "Data Engineer",
        company: "ALICE — Trust & Safety Intelligence Platform",
        description: "Xây dựng ETL notebook jobs trên Databricks (PySpark) & AWS S3 cho RAG chatbot. Đánh giá chất lượng RAG bằng RAGAS & Top-k@5 đạt 87% completeness và 95% faithfulness.",
        icon: "orbit"
      },
      {
        period: "01/2026 - 08/2026",
        title: "Phát triển Hệ thống AI nâng cao",
        role: "AI Engineer",
        company: "MISA — AgentWork Platform & AICore Team",
        description: "Xây dựng Agentic RAG pipeline cải thiện 15% chất lượng truy xuất; Hệ thống Multi-Agent LangGraph; Nhận diện khuôn mặt chống giả mạo (FAR 0.5%, FRR 0.3%, 99.2% Acc); Pipeline băm nhỏ văn bản & Speech ASR (WER 8%).",
        icon: "satellite"
      }
    ],
    projectsTitle: "DỰ ÁN AI TIÊU BIỂU",
    projects: [
      {
        title: "Agentic RAG & Multi-Agent Orchestration",
        description: "Pipeline Agentic RAG với bước reflection tự điều chỉnh tri thức (tăng 15% chất lượng truy xuất), tích hợp Function Calling, Tool Routing & Langfuse Observability trên LangGraph.",
        tags: ["LangGraph", "Langfuse", "Elasticsearch", "Kafka", "Python"],
        visual: "fx",
        banner: "fx-trading-platform",
        cta: "Xem chi tiết"
      },
      {
        title: "Face Anti-Spoofing & Speech ASR Pipeline",
        description: "Mô hình chống giả mạo khuôn mặt (ConvNeXt, DINOv3, YOLO) đạt 99.2% độ chính xác; Fine-tune NVIDIA Nemotron Speech ASR cho gỡ băng cuộc họp đạt 8% WER.",
        tags: ["PyTorch", "NVIDIA NeMo", "YOLO", "DINOv3", "ASR"],
        visual: "spot",
        banner: "spot-futures-system",
        cta: "Xem chi tiết"
      },
      {
        title: "Automated Manga Translation System (Lucile)",
        description: "Hệ thống dịch truyện tự động tích hợp YOLOv8 segmentation (mAP50 0.993), MangaOCR (ViT + BERT) và MarianMT. Xây dựng ứng dụng desktop PySide6.",
        tags: ["PySide6", "YOLOv8", "Transformers", "OpenCV", "OCR"],
        visual: "config",
        banner: "market-config-console",
        cta: "Xem chi tiết"
      },
      {
        title: "Career Orientation AI Engine",
        description: "Dự án Top 30 Vietnam AI Innovation Challenge 2026: Thu thập dữ liệu thị trường tuyển dụng, trích xuất từ khóa bằng LLM và tư vấn lộ trình nghề nghiệp cá nhân hóa.",
        tags: ["LLM", "Web Scraping", "Career AI", "Python"],
        visual: "competition",
        banner: "trading-competition",
        cta: "Xem chi tiết"
      }
    ],
    skills: {
      title: "KỸ NĂNG & CÔNG NGHỆ",
      orbitSkills: ["Project Management", "Generative AI", "Python", "AI Code Generation", "LangGraph", "Product Strategy", "Business Analysis"],
      sideSkills: [
        { title: "Agentic RAG Systems", icon: "ai" },
        { title: "Computer Vision & Face Anti-Spoofing", icon: "shield" },
        { title: "Speech ASR & Transcription", icon: "rocket" },
        { title: "Databricks & AWS Infrastructure", icon: "infrastructure" }
      ]
    },
    certificationsTitle: "HỌC VẤN & GIẢI THƯỞNG",
    certifications: [
      {
        title: "Tốt nghiệp Cử nhân Khoa học Dữ liệu (Loại Giỏi)",
        subtitle: "Học bổng Khuyến khích học tập 2023 - 2026",
        source: "Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)",
        year: "2023 - 2026",
        icon: "trophy",
        tone: "gold",
        assetKey: "projectManagement"
      },
      {
        title: "Top 30 - Vietnam AI Innovation Challenge 2026",
        subtitle: "Hệ thống AI Tư vấn định hướng nghề nghiệp",
        source: "Vietnam AI Challenge",
        year: "2026",
        icon: "ai",
        tone: "purple",
        assetKey: "codeGeneration"
      },
      {
        title: "Trình độ Ngoại ngữ",
        subtitle: "Tiếng Anh (B2) | Tiếng Pháp (A2 - TCF) | Tiếng Nhật (N3)",
        source: "Chứng chỉ Ngoại ngữ",
        year: "2026",
        icon: "code",
        tone: "blue",
        assetKey: "generativeAi"
      }
    ],
    contact: {
      title: "KẾT NỐI VỚI TÔI",
      form: {
        namePlaceholder: "Tên của bạn",
        emailPlaceholder: "Email của bạn",
        subjectPlaceholder: "Chủ đề công việc",
        messagePlaceholder: "Nội dung tin nhắn",
        submitLabel: "Gửi tin nhắn",
        successMessage: "Cảm ơn bạn đã liên hệ! Mã tin nhắn đã mở ứng dụng email của bạn để gửi trực tiếp tới vinhqpham25@gmail.com."
      },
      info: {
        email: "vinhqpham25@gmail.com",
        phone: "+84 38 302 8518",
        location: "Hà Nội, Việt Nam",
        linkedin: "linkedin.com/in/vinhqpham25/",
        availability: "Sẵn sàng cho các vị trí AI Engineer"
      }
    },
    footer: {
      brandDescription: "AI Engineer — Xây dựng các hệ thống Agentic RAG, Multi-Agent Systems và mô hình AI tiên tiến.",
      quickLinksTitle: "LIÊN KẾT NHANH",
      missionStatusTitle: "TRẠNG THÁI HOẠT ĐỘNG",
      missionProgressLabel: "TIẾN ĐỘ HỌC TẬP & PHÁT TRIỂN",
      missionProgressValue: "100%",
      missionDescription: "Liên tục học hỏi và phát triển các công nghệ AI tiên phong.",
      copyright: "© 2026 Phạm Quang Vinh. Bảo lưu mọi quyền."
    }
  },
  en: {
    header: {
      brandName: "PHAM VINH",
      downloadCvLabel: "Download CV"
    },
    navItems: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Journey", href: "#journey" },
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Achievements", href: "#certifications" },
      { label: "Contact", href: "#contact" }
    ],
    missionSteps: [
      { number: "1", label: "Mission Control", icon: "target", href: "#home" },
      { number: "2", label: "Engineer Profile", icon: "user", href: "#about" },
      { number: "3", label: "Career Timeline", icon: "orbit", href: "#journey" },
      { number: "4", label: "Featured AI Projects", icon: "database", href: "#projects" },
      { number: "5", label: "Tech Stack Orbit", icon: "ai", href: "#skills" },
      { number: "6", label: "Education & Honors", icon: "trophy", href: "#certifications" },
      { number: "7", label: "Connect Channel", icon: "satellite", href: "#contact" }
    ],
    hero: {
      label: "MISSION CONTROL",
      title: "Hi, I’m Pham Vinh",
      subtitle: "AI Engineer",
      domain: "LLM & Agentic RAG | Multi-Agent Systems | Speech & Vision AI",
      description: "I design and build state-of-the-art AI systems: from self-correcting Agentic RAG pipelines, LangGraph multi-agent orchestration, and face anti-spoofing vision models to meeting-minutes speech transcription pipelines.",
      primaryCta: "Explore AI Projects",
      secondaryCta: "Get in Touch",
      scrollText: "Scroll to Explore",
      status: {
        onlineLabel: "STATUS",
        onlineValue: "AVAILABLE",
        locationLabel: "LOCATION",
        locationValue: "HANOI, VIETNAM",
        gmtLabel: "GMT (+7)",
        gmtValue: "04:12:30"
      }
    },
    about: {
      title: "ABOUT ME",
      description: "Graduated with a Very Good Bachelor's degree in Data Science from University of Science and Technology of Hanoi (USTH). Experienced as an AI Engineer at MISA and Data Engineer at ALICE, specializing in Agentic RAG, LangGraph multi-agent orchestration, Langfuse observability, PySpark ETL pipelines, and Deep Learning models.",
      metrics: [
        { value: "03+", label: "Years in AI & Data", icon: "user" },
        { value: "01+", label: "Years of Experience", icon: "team" },
        { value: "Top 30", label: "AI Challenge 2026", icon: "trophy" },
        { value: "03", label: "Core AI Domains", icon: "target" }
      ],
      badges: ["Agentic RAG", "LangGraph", "PyTorch", "Spark (PySpark)", "Elasticsearch", "Kafka", "Computer Vision"],
      locationText: "Based in Hanoi, Vietnam",
      availabilityText: "Available for AI Engineer roles",
      resumeCta: "View Detailed CV"
    },
    journeyTitle: "CAREER JOURNEY",
    journey: [
      {
        period: "2023 - 2026",
        title: "Academic Foundation",
        role: "B.S. in Data Science (Very Good)",
        company: "University of Science and Technology of Hanoi (USTH)",
        description: "Merit Scholarship 2023 - 2026.\nThesis: 'Reducing Hallucinations in Clinical Summarization'.",
        icon: "rocket"
      },
      {
        period: "Jun 2025 - Dec 2025",
        title: "Data & RAG Engineering",
        role: "Data Engineer",
        company: "ALICE — Trust & Safety Intelligence Platform",
        description: "Built PySpark ETL notebook jobs on Databricks & AWS S3 for internal RAG chatbot. Achieved 87% Top-k@5 completeness and 95% RAGAS faithfulness.",
        icon: "orbit"
      },
      {
        period: "Jan 2026 - Aug 2026",
        title: "Advanced AI Systems Engineering",
        role: "AI Engineer",
        company: "MISA — AgentWork Platform & AICore Team",
        description: "Built Agentic RAG (+15% retrieval quality); LangGraph Multi-Agent Orchestration; Face Anti-Spoofing (FAR 0.5%, FRR 0.3%, 99.2% Acc); Kafka ingestion queue & Speech ASR (8% WER).",
        icon: "satellite"
      }
    ],
    projectsTitle: "FEATURED AI PROJECTS",
    projects: [
      {
        title: "Agentic RAG & Multi-Agent Orchestration",
        description: "Agentic RAG pipeline with reflection step (+15% retrieval performance), Function Calling, Tool Routing, and Langfuse Observability on LangGraph.",
        tags: ["LangGraph", "Langfuse", "Elasticsearch", "Kafka", "Python"],
        visual: "fx",
        banner: "fx-trading-platform",
        cta: "View Details"
      },
      {
        title: "Face Anti-Spoofing & Speech ASR Pipeline",
        description: "End-to-end face anti-spoofing models (ConvNeXt, DINOv3, YOLO) achieving 99.2% accuracy; Fine-tuned NVIDIA Nemotron Speech ASR achieving 8% WER.",
        tags: ["PyTorch", "NVIDIA NeMo", "YOLO", "DINOv3", "ASR"],
        visual: "spot",
        banner: "spot-futures-system",
        cta: "View Details"
      },
      {
        title: "Automated Manga Translation System (Lucile)",
        description: "End-to-end AI pipeline integrating YOLOv8 segmentation (0.993 mAP50), MangaOCR (ViT + BERT), MarianMT, and PySide6 desktop app.",
        tags: ["PySide6", "YOLOv8", "Transformers", "OpenCV", "OCR"],
        visual: "config",
        banner: "market-config-console",
        cta: "View Details"
      },
      {
        title: "Career Orientation AI Engine",
        description: "Top 30 Vietnam AI Innovation Challenge 2026: LLM-powered labor market scraper, keyword extraction, and personalized career recommendations.",
        tags: ["LLM", "Web Scraping", "Career AI", "Python"],
        visual: "competition",
        banner: "trading-competition",
        cta: "View Details"
      }
    ],
    skills: {
      title: "KỸ NĂNG & CÔNG NGHỆ",
      orbitSkills: ["Project Management", "Generative AI", "Python", "AI Code Generation", "LangGraph", "Product Strategy", "Business Analysis"],
      sideSkills: [
        { title: "Agentic RAG Systems", icon: "ai" },
        { title: "Computer Vision & Face Anti-Spoofing", icon: "shield" },
        { title: "Speech ASR & Transcription", icon: "rocket" },
        { title: "Databricks & AWS Infrastructure", icon: "infrastructure" }
      ]
    },
    certificationsTitle: "EDUCATION & HONORS",
    certifications: [
      {
        title: "B.S. in Data Science (Very Good)",
        subtitle: "Merit Scholarship 2023 - 2026",
        source: "University of Science and Technology of Hanoi (USTH)",
        year: "2023 - 2026",
        icon: "trophy",
        tone: "gold",
        assetKey: "projectManagement"
      },
      {
        title: "Top 30 - Vietnam AI Innovation Challenge 2026",
        subtitle: "LLM Career Orientation System",
        source: "Vietnam AI Challenge",
        year: "2026",
        icon: "ai",
        tone: "purple",
        assetKey: "codeGeneration"
      },
      {
        title: "Language Proficiency",
        subtitle: "English (B2) | French (A2 - TCF) | Japanese (N3)",
        source: "Certificates",
        year: "2026",
        icon: "code",
        tone: "blue",
        assetKey: "generativeAi"
      }
    ],
    contact: {
      title: "LET'S CONNECT",
      form: {
        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        subjectPlaceholder: "Subject",
        messagePlaceholder: "Message",
        submitLabel: "Send Message",
        successMessage: "Thank you! The contact form has pre-filled your email message directly to vinhqpham25@gmail.com."
      },
      info: {
        email: "vinhqpham25@gmail.com",
        phone: "+84 38 302 8518",
        location: "Hanoi, Vietnam",
        linkedin: "linkedin.com/in/vinhqpham25/",
        availability: "Available for AI Engineer roles"
      }
    },
    footer: {
      brandDescription: "AI Engineer — Building Agentic RAG systems, Multi-Agent Orchestration, and advanced AI models.",
      quickLinksTitle: "QUICK LINKS",
      missionStatusTitle: "MISSION STATUS",
      missionProgressLabel: "LEARNING & GROWTH PROGRESS",
      missionProgressValue: "100%",
      missionDescription: "Continuously learning and innovating with cutting-edge AI technologies.",
      copyright: "© 2026 Pham Quang Vinh. All rights reserved."
    }
  }
};
