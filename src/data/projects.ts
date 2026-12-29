export type ProjectRole = "Analytics & BI" | "ML & Statistics" | "SQL & Database";

export interface ProjectDemoLink {
  label: {
    en: string;
    id: string;
  };
  url: string;
}

export interface Project {
  id: string;
  slug: string;
  domain: string;
  period: string;
  roles: ProjectRole[];
  metrics: {
    en: string[];
    id: string[];
  };
  techTags: string[];
  githubUrl?: string;
  notionUrl?: string;
  demoLinks?: ProjectDemoLink[];
  image?: string;
  featured: boolean;
  title: {
    en: string;
    id: string;
  };
  shortDesc: {
    en: string;
    id: string;
  };
  objective: {
    en: string;
    id: string;
  };
  methodology: {
    en: string;
    id: string;
  };
  findings: {
    en: string[];
    id: string[];
  };
}

export const projects: Project[] = [
  {
    id: "global-ecommerce-sales",
    slug: "global-ecommerce-sales-profitability-analytics",
    domain: "E-Commerce · Profitability · BI",
    period: "Dec 2026",
    roles: ["Analytics & BI", "SQL & Database"],
    metrics: {
      en: ["51,257 rows", "25,026 orders", "2011-2014"],
      id: ["51.257 baris", "25.026 pesanan", "2011-2014"],
    },
    techTags: ["Excel", "MySQL", "Power BI", "Executive Report"],
    githubUrl: "https://github.com/Shafwanarkaa/global-ecommerce-sales-analytics",
    notionUrl:
      "https://app.notion.com/p/Global-E-Commerce-Sales-Profitability-Analytics-Primeor-Solutions-43d2ff5f9d2a80af9e05c309e9fd0f9d?pvs=25",
    featured: true,
    title: {
      en: "Global E-Commerce Sales & Profitability Analytics",
      id: "Global E-Commerce Sales & Profitability Analytics",
    },
    shortDesc: {
      en: "End-to-end profitability & sales analysis across 51,257 line items (25,026 unique orders, 2011-2014) covering data cleaning, SQL querying, Power BI dashboarding, and executive reporting.",
      id: "Analisis penjualan & profitabilitas end-to-end pada 51.257 baris transaksi (25.026 pesanan unik, 2011-2014) mencakup pembersihan data, query SQL, dashboard Power BI, dan laporan eksekutif.",
    },
    objective: {
      en: "Analyze multi-year global e-commerce sales and profitability across 51,257 line items to uncover revenue drivers, margin leaks, and actionable executive recommendations.",
      id: "Menganalisis penjualan dan profitabilitas e-commerce global selama 2011-2014 pada 51.257 baris data untuk mengidentifikasi pendorong pendapatan, kebocoran margin, dan rekomendasi eksekutif.",
    },
    methodology: {
      en: "Cleaned and standardized raw transaction data in Excel, executed analytical querying in MySQL covering 25,026 unique orders, built interactive Power BI dashboards, and summarized findings in an executive report.",
      id: "Membersihkan dan menstandarisasi data transaksi di Excel, menjalankan query analitik di MySQL pada 25.026 pesanan unik, membangun dashboard interaktif di Power BI, dan menyusun laporan eksekutif.",
    },
    findings: {
      en: [
        "Processed 51,257 line items spanning 25,026 unique orders (2011-2014).",
        "Delivered integrated MySQL analysis, Power BI dashboarding, and executive reporting.",
      ],
      id: [
        "Mengolah 51.257 baris transaksi dari 25.026 pesanan unik (2011-2014).",
        "Menghasilkan analisis MySQL, dashboard Power BI, dan laporan eksekutif terpadu.",
      ],
    },
  },
  {
    id: "bi-pipeline",
    slug: "business-intelligence-pipeline",
    domain: "Retail · E-Commerce · F&B",
    period: "Jul 2026",
    roles: ["Analytics & BI", "SQL & Database"],
    metrics: {
      en: ["3 domains", "4-table ERD"],
      id: ["3 domain", "ERD 4 tabel"],
    },
    techTags: ["Excel", "SQLite", "SQL", "Looker Studio"],
    notionUrl:
      "https://app.notion.com/p/Business-Intelligence-Pipeline-Retail-E-Commerce-F-B-39e2ff5f9d2a8052aac4de96b238e6cf?source=copy_link",
    demoLinks: [
      {
        label: {
          en: "Retail Dashboard",
          id: "Dashboard Ritel",
        },
        url: "https://datastudio.google.com/reporting/1c2293c4-7595-456c-9fdf-c7c969ed75a1",
      },
      {
        label: {
          en: "E-Commerce & F&B Dashboard",
          id: "Dashboard E-Commerce & F&B",
        },
        url: "https://datastudio.google.com/reporting/2d699564-40f0-48ee-9593-20796478fadd",
      },
    ],
    image: "/images/business.jpg",
    featured: true,
    title: {
      en: "Business Intelligence Pipeline: Retail, E-Commerce & F&B",
      id: "Business Intelligence Pipeline: Retail, E-Commerce & F&B",
    },
    shortDesc: {
      en: "End-to-end BI pipeline with 4-table ERD schema, SQLite data modeling, and automated Looker Studio dashboards across three business domains.",
      id: "Pipeline BI end-to-end dengan skema ERD 4 tabel, pemodelan data SQLite, dan dashboard Looker Studio otomatis di tiga domain bisnis.",
    },
    objective: {
      en: "Build an end-to-end analytical pipeline across retail, e-commerce, and F&B datasets — from raw data cleaning and relational modeling to interactive Looker Studio dashboards.",
      id: "Membangun pipeline analitik end-to-end pada dataset ritel, e-commerce, dan F&B — dari pembersihan data dan pemodelan relasional hingga dashboard Looker Studio interaktif.",
    },
    methodology: {
      en: "Data was cleaned in Excel, modeled into a 4-table relational schema in SQLite using JOINs, CTEs, and window functions, and connected to automated Looker Studio dashboards for KPI tracking.",
      id: "Data dibersihkan di Excel, dimodelkan ke dalam skema relasional 4 tabel di SQLite menggunakan JOIN, CTE, dan window function, lalu dihubungkan ke dashboard Looker Studio otomatis.",
    },
    findings: {
      en: [
        "Built a 4-table ERD schema supporting cross-domain SQLite data modeling.",
        "Delivered automated Looker Studio dashboards across retail, e-commerce, and F&B domains.",
      ],
      id: [
        "Membangun skema ERD 4 tabel untuk pemodelan data SQLite lintas domain.",
        "Menghasilkan dashboard Looker Studio otomatis di domain ritel, e-commerce, dan F&B.",
      ],
    },
  },
  {
    id: "mu-performance-analysis",
    slug: "manchester-united-performance-analysis",
    domain: "Sports Analytics · Clustering",
    period: "Dec 2026",
    roles: ["Analytics & BI", "ML & Statistics"],
    metrics: {
      en: ["240 rows", "42 columns", "K-Means"],
      id: ["240 baris", "42 kolom", "K-Means"],
    },
    techTags: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/Shafwanarkaa/manchesterunited-siralex-era",
    featured: true,
    title: {
      en: "Manchester United Performance Analysis: SAF vs Mourinho Era",
      id: "Manchester United Performance Analysis: Era SAF vs Mourinho",
    },
    shortDesc: {
      en: "Python analysis of Premier League performance (2006-2018) across 240 rows and 42 columns with K-Means playing-style clustering and 5-dimension radar chart comparisons.",
      id: "Analisis Python performa Premier League (2006-2018) pada 240 baris dan 42 kolom dengan klasterisasi gaya bermain K-Means dan perbandingan radar chart 5 dimensi.",
    },
    objective: {
      en: "Compare Manchester United's Premier League performance between the Sir Alex Ferguson and José Mourinho eras using statistical analysis, K-Means clustering, and visual comparisons.",
      id: "Membandingkan performa Premier League Manchester United antara era Sir Alex Ferguson dan José Mourinho menggunakan analisis statistik, klasterisasi K-Means, dan visualisasi.",
    },
    methodology: {
      en: "Explored 240 rows and 42 columns of 2006-2018 Premier League data in Jupyter using Python and Pandas. Applied K-Means clustering with Scikit-learn to segment playing styles and generated 5-dimension radar charts.",
      id: "Mengeksplorasi 240 baris dan 42 kolom data Premier League 2006-2018 di Jupyter menggunakan Python dan Pandas. Menerapkan klasterisasi K-Means dengan Scikit-learn dan radar chart 5 dimensi.",
    },
    findings: {
      en: [
        "Analyzed 12 Premier League seasons (2006-2018) across 240 rows and 42 performance columns.",
        "Segmented team playing styles with K-Means clustering and 5-dimension radar comparisons.",
      ],
      id: [
        "Menganalisis 12 musim Premier League (2006-2018) pada 240 baris dan 42 kolom performa.",
        "Mengelompokkan gaya bermain dengan klasterisasi K-Means dan perbandingan radar chart 5 dimensi.",
      ],
    },
  },
  {
    id: "healthone-db-design",
    slug: "healthone-medical-system-database-design",
    domain: "Healthcare · Database Architecture",
    period: "2024",
    roles: ["SQL & Database"],
    metrics: {
      en: ["Normalized Schema", "Subtype/Supertype", "Oracle SQL"],
      id: ["Skema Ternormalisasi", "Subtype/Supertype", "Oracle SQL"],
    },
    techTags: ["Oracle Database", "SQL", "ERD Modeling", "Data Normalization"],
    featured: true,
    title: {
      en: "Healthone Medical System Database Design",
      id: "Healthone Medical System Database Design",
    },
    shortDesc: {
      en: "Relational database architecture for patient insurance tracking and medical records, covering conceptual-to-physical modeling, subtype/supertype entities, and normalization.",
      id: "Arsitektur database relasional untuk pelacakan asuransi pasien dan rekam medis, mencakup pemodelan konseptual hingga fisik, entitas subtype/supertype, dan normalisasi.",
    },
    objective: {
      en: "Design a robust, normalized relational database schema to manage patient insurance tracking and medical records reliably.",
      id: "Merancang skema database relasional yang ternormalisasi untuk mengelola pelacakan asuransi pasien dan rekam medis secara akurat.",
    },
    methodology: {
      en: "Developed conceptual, logical, and physical ERD models in Oracle Database, applying subtype/supertype entity structures, relational constraints, and data normalization rules.",
      id: "Menyusun model ERD konseptual, logis, dan fisik di Oracle Database dengan menerapkan struktur entitas subtype/supertype, constraint relasional, dan aturan normalisasi data.",
    },
    findings: {
      en: [
        "Delivered a normalized schema spanning conceptual-to-physical database models.",
        "Modeled subtype/supertype entities in Oracle SQL for patient insurance and medical records.",
      ],
      id: [
        "Menghasilkan skema ternormalisasi dari pemodelan konseptual hingga fisik.",
        "Memodelkan entitas subtype/supertype di Oracle SQL untuk asuransi pasien dan rekam medis.",
      ],
    },
  },
  {
    id: "jakarta-air-quality",
    slug: "jakarta-air-quality-analysis-classification",
    domain: "Environment · Machine Learning",
    period: "2010–2025 Data",
    roles: ["ML & Statistics"],
    metrics: {
      en: ["5,500+ rows", "99.78% RF Acc", "15 yrs data"],
      id: ["5.500+ baris", "99,78% Akurasi RF", "15 thn data"],
    },
    techTags: ["RapidMiner", "Random Forest", "Decision Tree"],
    featured: true,
    title: {
      en: "Jakarta Air Quality Analysis & Classification (RapidMiner)",
      id: "Analisis & Klasifikasi Kualitas Udara Jakarta (RapidMiner)",
    },
    shortDesc: {
      en: "Classification of 5,500+ historical Jakarta air quality records (2010-2025) comparing Random Forest and Decision Tree models, identifying Ozone (O3) as a key driver of unhealthy status.",
      id: "Klasifikasi 5.500+ data historis kualitas udara Jakarta (2010-2025) dengan membandingkan model Random Forest dan Decision Tree, mengidentifikasi Ozon (O3) sebagai pemicu utama status tidak sehat.",
    },
    objective: {
      en: "Classify historical Jakarta air quality levels across 15 years of data and identify the pollutant features most associated with unhealthy air quality.",
      id: "Mengklasifikasikan tingkat kualitas udara historis Jakarta selama 15 tahun dan mengidentifikasi polutan utama yang paling berpengaruh terhadap status tidak sehat.",
    },
    methodology: {
      en: "Preprocessed 5,500+ historical records (2010-2025) in RapidMiner, trained and compared Random Forest and Decision Tree classifiers, and evaluated feature importance.",
      id: "Memproses 5.500+ data historis (2010-2025) di RapidMiner, melatih dan membandingkan model Random Forest dan Decision Tree, serta mengevaluasi tingkat kepentingan fitur.",
    },
    findings: {
      en: [
        "Random Forest achieved 99.78% classification accuracy across 5,500+ historical records.",
        "Identified Ozone (O3) as a key driver of unhealthy air quality status.",
      ],
      id: [
        "Model Random Forest mencapai akurasi klasifikasi 99,78% pada 5.500+ data historis.",
        "Mengidentifikasi Ozon (O3) sebagai pemicu utama status kualitas udara tidak sehat.",
      ],
    },
  },
  {
    id: "dss-bahan-baku",
    slug: "sistem-pendukung-keputusan-pengadaan-bahan-baku",
    domain: "Decision Support · Procurement",
    period: "Apr 2026",
    roles: ["Analytics & BI"],
    metrics: {
      en: ["98 raw materials", "SAW Method"],
      id: ["98 bahan baku", "Metode SAW"],
    },
    techTags: ["Laravel", "Excel", "SAW Method", "Trello"],
    githubUrl: "https://github.com/Shafwanarkaa/smart-inventoryRK",
    notionUrl:
      "https://app.notion.com/p/Decision-Support-System-for-Raw-Material-Procurement-4092ff5f9d2a83a3804d01410b6c923e?pvs=25",
    image: "/images/remajakuring.jpg",
    featured: true,
    title: {
      en: "Raw Material Procurement Decision Support System",
      id: "Sistem Pendukung Keputusan Pengadaan Bahan Baku",
    },
    shortDesc: {
      en: "Multi-criteria decision support system optimizing daily procurement priorities across 98 restaurant raw materials using the Simple Additive Weighting (SAW) method.",
      id: "Sistem pendukung keputusan multi-kriteria yang mengoptimalkan prioritas pengadaan harian untuk 98 bahan baku restoran menggunakan metode Simple Additive Weighting (SAW).",
    },
    objective: {
      en: "Optimize daily restaurant raw material procurement priorities by structuring ingredient data and applying a transparent multi-criteria weighting model.",
      id: "Mengoptimalkan prioritas pengadaan bahan baku restoran harian dengan menata data bahan baku dan menerapkan model pembobotan multi-kriteria yang terstruktur.",
    },
    methodology: {
      en: "Preprocessed and categorized 98 raw material records in Excel, applied Simple Additive Weighting (SAW) scoring, coordinated delivery with Trello, and implemented the system in Laravel.",
      id: "Memproses dan mengkategorikan 98 data bahan baku di Excel, menerapkan metode Simple Additive Weighting (SAW), mengkoordinasikan proyek via Trello, dan mengimplementasikan sistem dengan Laravel.",
    },
    findings: {
      en: [
        "Standardized and prioritized 98 restaurant raw materials using the SAW method.",
        "Translated procurement criteria into a working Laravel-based decision support system.",
      ],
      id: [
        "Menstandarisasi dan memprioritaskan 98 bahan baku restoran menggunakan metode SAW.",
        "Menerjemahkan kriteria pengadaan ke dalam sistem pendukung keputusan berbasis Laravel.",
      ],
    },
  },
  {
    id: "dashboard-ritel",
    slug: "dashboard-analisis-penjualan-ritel",
    domain: "Retail Analytics · Business Intelligence",
    period: "Nov 2025",
    roles: ["Analytics & BI"],
    metrics: {
      en: ["10,000+ orders", "Rp935M revenue", "4,500 customers"],
      id: ["10.000+ pesanan", "Rp935 jt omzet", "4.500 pelanggan"],
    },
    techTags: ["Looker Studio", "Google Sheets"],
    notionUrl:
      "https://app.notion.com/p/Sales-Performance-Dashboard-Stationery-Store-cee2ff5f9d2a83cb930e013b3b2ce0f0?source=copy_link",
    demoLinks: [
      {
        label: {
          en: "Live Dashboard",
          id: "Dashboard Langsung",
        },
        url: "https://datastudio.google.com/reporting/1c2293c4-7595-456c-9fdf-c7c969ed75a1",
      },
    ],
    image: "/images/salesdashboard.jpg",
    featured: true,
    title: {
      en: "Retail Sales Analysis Dashboard",
      id: "Dashboard Analisis Penjualan Ritel",
    },
    shortDesc: {
      en: "Interactive Looker Studio KPI dashboard tracking retail sales performance, brand market share, and top-selling products.",
      id: "Dashboard KPI Looker Studio interaktif untuk melacak performa penjualan ritel, pangsa pasar merek, dan produk terlaris.",
    },
    objective: {
      en: "Build an interactive KPI dashboard for monitoring retail sales performance, customer activity, brand market share, and top-selling products.",
      id: "Membangun dashboard KPI interaktif untuk memantau performa penjualan ritel, aktivitas pelanggan, pangsa pasar merek, dan produk terlaris.",
    },
    methodology: {
      en: "Structured and cleaned retail sales records in Google Sheets before building interactive KPI cards, trend views, and filterable market-share charts in Looker Studio.",
      id: "Menstrukturisasi dan membersihkan data penjualan ritel di Google Sheets sebelum membangun kartu KPI interaktif, grafik tren, dan visualisasi pangsa pasar di Looker Studio.",
    },
    findings: {
      en: [
        "Tracked 10,000+ orders totaling Rp935M in revenue across 4,500 customers.",
        "Highlighted brand market share and top-performing product contributions.",
      ],
      id: [
        "Melacak 10.000+ pesanan senilai Rp935 juta dari 4.500 pelanggan.",
        "Menampilkan pangsa pasar merek dan kontribusi produk terlaris.",
      ],
    },
  },
  {
    id: "klaster-wisata-bali",
    slug: "analisis-klastering-destinasi-wisata-bali",
    domain: "Tourism · Clustering · EDA",
    period: "Dec 2024",
    roles: ["ML & Statistics"],
    metrics: {
      en: ["34 destinations", "3 clusters"],
      id: ["34 destinasi", "3 klaster"],
    },
    techTags: ["Python", "Pandas", "Scikit-learn", "K-Means"],
    githubUrl:
      "https://github.com/Shafwanarkaa/Analisis-Klastering-Destinasi-Wisata-Berdasarkan-Rating-Google-dan-Jumlah-Review-di-Pulau-Bali",
    notionUrl:
      "https://app.notion.com/p/Bali-Tourism-Destination-Clustering-Analysis-39e2ff5f9d2a80169b49f8d89d42e026?pvs=25",
    image: "/images/balibusiness.jpg",
    featured: true,
    title: {
      en: "Bali Tourist Destination Clustering Analysis",
      id: "Analisis Klastering Destinasi Wisata Bali",
    },
    shortDesc: {
      en: "K-Means segmentation of 34 Bali tourist destinations into 3 clusters (Highly Popular, Hidden Gems, Low Popularity) based on Google ratings and review volume.",
      id: "Segmentasi K-Means terhadap 34 destinasi wisata Bali menjadi 3 klaster (Sangat Populer, Hidden Gems, Popularitas Rendah) berdasarkan rating Google dan jumlah ulasan.",
    },
    objective: {
      en: "Segment Bali tourist destinations into distinct popularity and quality groups using Google ratings and review volume.",
      id: "Mengelompokkan destinasi wisata Bali berdasarkan popularitas dan kualitas menggunakan rating Google dan jumlah ulasan.",
    },
    methodology: {
      en: "Conducted EDA and preprocessing in Python using Pandas, then applied K-Means clustering via Scikit-learn to segment 34 destinations into three clusters.",
      id: "Melakukan EDA dan preprocessing di Python menggunakan Pandas, lalu menerapkan klasterisasi K-Means melalui Scikit-learn untuk mengelompokkan 34 destinasi ke dalam tiga klaster.",
    },
    findings: {
      en: [
        "Segmented 34 Bali tourist destinations into 3 clusters: Highly Popular, Hidden Gems, and Low Popularity.",
        "Surfaced destination visibility gaps based on rating vs. review volume.",
      ],
      id: [
        "Mengelompokkan 34 destinasi wisata Bali menjadi 3 klaster: Sangat Populer, Hidden Gems, dan Popularitas Rendah.",
        "Mengungkap kesenjangan visibilitas destinasi berdasarkan rating dan jumlah ulasan.",
      ],
    },
  },
  {
    id: "video-game-sales-powerbi",
    slug: "video-game-sales-dashboard-powerbi-workshop",
    domain: "Gaming · Workshop · Data Storytelling",
    period: "Power BI Workshop",
    roles: ["Analytics & BI"],
    metrics: {
      en: ["2,434M EU Sales", "Tech Facilitator"],
      id: ["2.434 jt EU Sales", "Fasilitator Teknis"],
    },
    techTags: ["Power BI", "Data Storytelling"],
    featured: true,
    title: {
      en: "Video Game Sales Dashboard & Power BI Workshop",
      id: "Dashboard Penjualan Video Game & Workshop Power BI",
    },
    shortDesc: {
      en: "Interactive Power BI European video game sales dashboard built and delivered live as a Technical Facilitator guiding SMKS Letris 2 Pamulang students.",
      id: "Dashboard Power BI interaktif penjualan video game Eropa yang dibangun dan dibawakan secara langsung sebagai Fasilitator Teknis bagi siswa SMKS Letris 2 Pamulang.",
    },
    objective: {
      en: "Demonstrate practical data visualization and storytelling in Power BI while guiding students through building an interactive dashboard.",
      id: "Mendemonstrasikan visualisasi data dan storytelling praktis di Power BI sekaligus membimbing siswa membangun dashboard interaktif.",
    },
    methodology: {
      en: "Designed an interactive European video game sales dashboard in Power BI covering 2,434M EU Sales and facilitated live hands-on learning sessions for SMKS Letris 2 Pamulang students.",
      id: "Merancang dashboard penjualan video game Eropa interaktif di Power BI mencakup 2.434M EU Sales dan memfasilitasi sesi praktik langsung untuk siswa SMKS Letris 2 Pamulang.",
    },
    findings: {
      en: [
        "Visualized 2,434M in European video game sales in an interactive Power BI dashboard.",
        "Guided SMKS Letris 2 Pamulang students hands-on as Technical Facilitator.",
      ],
      id: [
        "Memvisualisasikan 2.434M penjualan video game Eropa dalam dashboard Power BI interaktif.",
        "Membimbing siswa SMKS Letris 2 Pamulang secara langsung sebagai Fasilitator Teknis.",
      ],
    },
  },
  {
    id: "spss-statistical-analysis",
    slug: "statistical-analysis-hypothesis-testing-spss",
    domain: "Statistics · Survey Research",
    period: "SPSS Research",
    roles: ["Analytics & BI", "ML & Statistics"],
    metrics: {
      en: ["111 respondents", "F = 31.709", "p < 0.001"],
      id: ["111 responden", "F = 31,709", "p < 0,001"],
    },
    techTags: ["SPSS", "Pearson", "Cronbach's Alpha", "ANOVA"],
    featured: true,
    title: {
      en: "Statistical Analysis & Hypothesis Testing (SPSS)",
      id: "Analisis Statistik & Pengujian Hipotesis (SPSS)",
    },
    shortDesc: {
      en: "Survey instrument validation and regression analysis across 111 respondents using Pearson validity, Cronbach's Alpha reliability (0.639 / 0.663), and ANOVA testing.",
      id: "Validasi instrumen survei dan analisis regresi pada 111 responden menggunakan validitas Pearson, reliabilitas Cronbach's Alpha (0,639 / 0,663), dan uji ANOVA.",
    },
    objective: {
      en: "Validate survey instrument quality and evaluate regression hypotheses statistically across 111 respondents.",
      id: "Memvalidasi kualitas instrumen survei dan menguji hipotesis regresi secara statistik pada 111 responden.",
    },
    methodology: {
      en: "Executed Pearson validity testing, Cronbach's Alpha reliability checks (0.639 / 0.663), and ANOVA regression testing in SPSS.",
      id: "Melakukan uji validitas Pearson, uji reliabilitas Cronbach's Alpha (0,639 / 0,663), serta uji regresi ANOVA menggunakan SPSS.",
    },
    findings: {
      en: [
        "Validated survey instrument reliability with Cronbach's Alpha scores of 0.639 and 0.663.",
        "ANOVA regression test yielded F = 31.709 (p < 0.001) across 111 respondents.",
      ],
      id: [
        "Memvalidasi reliabilitas instrumen survei dengan nilai Cronbach's Alpha 0,639 dan 0,663.",
        "Uji regresi ANOVA menghasilkan F = 31,709 (p < 0,001) pada 111 responden.",
      ],
    },
  },
];
