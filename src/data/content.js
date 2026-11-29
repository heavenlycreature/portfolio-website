import avatar from '../assets/profile/avatar.jpg'
import appleAcademyLogo from '../assets/companies/apple-academy.png'
import bangkitLogo from '../assets/companies/bangkit-academy.png'
import coiLogo from '../assets/companies/color-of-indonesia.png'
import signature from '../assets/brand/signature.png'

export const profile = {
  name: 'Olifian Lepin',
  greeting: `Halo, I'm`,
  role: 'Software Engineer',
  tagline: 'Building across mobile, backend, cloud, and IoT - from idea to production',
  avatar,
  signature,
  bookCallUrl: 'mailto:lepiinnn@gmail.com',
  email: 'lepiinnn@gmail.com',
  footerNote: 'Focused on building products that solve real-world problems.',
  footerName: 'olifian lepin',
  socials: [
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/olifian-lepin' },
    { label: 'Github', icon: 'github', url: 'https://github.com/heavenlycreature' },
  ],
}

export const about = [
  'I’m a Computer Science graduate from Pakuan University with software engineering experience spanning mobile (iOS/Swift), backend microservices, cloud infrastructure, and embedded IoT across logistics, and enterprise web domains.',
  'I’ve designed resilient RESTful APIs, built real-time sensor data pipelines for cold-chain logistics, and deployed containerized services on Google Cloud. Through Apple Developer Academy and Bangkit Academy’s Cloud Computing path, I’ve learned to take products from architectural design all the way to deployment — with a research-driven, iterative approach and a focus on the people who use them.',
]

export const techIcons = {
  HTML: 'html5',
  CSS: 'css',
  JavaScript: 'javascript',
  PHP: 'php',
  Python: 'python',
  Swift: 'swift',
  SwiftUI: 'swift',
  React: 'react',
  Tailwind: 'tailwindcss',
  Bootstrap: 'bootstrap',
  Laravel: 'laravel',
  'Node.js': 'nodedotjs',
  MySQL: 'mysql',
  PostgreSQL: 'postgresql',
  'Google Cloud': 'googlecloud',
  Figma: 'figma',
  Git: 'git',
  GitHub: 'github',
  ESP32: 'espressif',
  MQTT: 'mqtt',
  cPanel: 'cpanel',
  Android: 'android',
}

export const stacks = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'Python',
  'Swift',
  'React',
  'Tailwind',
  'Bootstrap',
  'Laravel',
  'Node.js',
  'MySQL',
  'PostgreSQL',
  'Google Cloud',
  'Figma',
  'Git',
  'GitHub',
]

export const experience = [
  {
    period: 'Mar 2026 – Present',
    role: 'Junior iOS Engineer Intern',
    company: 'Apple Developer Academy',
    logo: appleAcademyLogo,
    points: [
      'Independently designed and built TypeTAP, a macOS focus-training app that introduces controlled distractions during typing tasks and measures speed, accuracy, and consistency under pressure — my first solo Swift project, taken from idea to working app.',
      'Co-led ideation and hardware assembly for ChainGo, an IoT monitoring system built with logistics partner BIKI Indonesia to protect mango shipments via real-time temperature, humidity, and ethylene tracking.',
      'Owned the embedded implementation for ChainGo, building a reliable real-time pipeline feeding both a macOS (logistics) and iOS (driver) companion app.',
      'Built Wush, an AR-based interactive experience using RealityKit, Apple’s Vision framework for body-pose detection, and AVFoundation for audio-triggered interaction.',
    ],
    stack: ['Swift', 'SwiftUI', 'ESP32', 'MQTT', 'RealityKit'],
  },
  {
    period: 'Jul 2025 – Nov 2025',
    role: 'Fullstack Developer Intern',
    company: 'Color Of Indonesia',
    logo: coiLogo,
    points: [
      'Designed and built two full-stack web applications (Laravel, MySQL), including a CMS for company/product profiling with CRUD-based admin dashboards, translating stakeholder requirements into technical specs.',
      'Led coordination with another developer to align implementation with project requirements, and integrated internal form systems via webhooks to automate data flow.',
      'Deployed and maintained production applications on cPanel, ensuring server stability, accessibility, and uptime.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'cPanel'],
  },
  {
    period: 'Sep 2024 – Dec 2024',
    role: 'Cloud Computing Graduate',
    company: 'Bangkit Academy',
    logo: bangkitLogo,
    points: [
      'Represented the Cloud Computing cohort in the EzMoney capstone team, an Android money tracker with ML-powered financial insights.',
      'Led the design and implementation of the entire back-end — system architecture, API integration with the mobile app, and database structure.',
      'Owned the deployment strategy and production monitoring of the back-end services on Google Cloud.',
      'Coordinated remotely across cloud, mobile, and machine learning teams to keep the project aligned and on track.',
    ],
    stack: ['Google Cloud', 'Node.js'],
  },
]

export const projects = [
  {
    slug: 'chaingo',
    title: 'ChainGo – IoT Cold-Chain Monitoring',
    summary: 'An IoT system that tracks temperature, humidity, ethylene, and GPS for mango shipments in real time.',
    period: '2026',
    type: 'IoT · iOS & macOS',
    live: false,
    url: 'https://lnkd.in/p/gvUEZQrp',
    linkLabel: 'View on LinkedIn',
    image: '/projects/chaingo.jpg',
    gallery: '/projects/chaingo-gallery.jpg',
    stack: ['Swift', 'ESP32', 'MQTT'],
    role: 'Backend Engineer',
    team: [
      { role: 'Front-end Engineer', members: ['Danniel', 'Syaharani Alicia A.'] },
      { role: 'Embedded System Engineer', members: ['Liecardo Antonio'] },
      { role: 'UI/UX Designer', members: ['Rahmandhika Putra P. W.', 'Irene Kresentia'] },
    ],
    details: [
      'ChainGo is an IoT-powered monitoring system developed during a challenge at Apple Developer Academy Indonesia in collaboration with BIKI Indonesia’s logistics team. It addresses a real-world logistics problem: maintaining suitable conditions for mango shipments as they travel from the packaging house to retail stores.',
      'The system monitors temperature, humidity, ethylene gas levels, and GPS location inside refrigerated delivery trucks. When conditions move outside the desired range, ChainGo sends alerts to a macOS app used by the logistics team and an iOS app used by the driver, so they can respond before shipment quality is affected.',
      'I contributed to the early ideation and hardware assembly before taking ownership of the embedded implementation. I developed the sensor-to-application data pipeline using Embedded Swift on ESP32, reading real-time sensor data and publishing it through MQTT — connecting every layer into a continuous flow: sensors → microcontroller → MQTT → backend → iOS & macOS apps.',
      'It was my first hands-on experience building an IoT system end to end, working with embedded constraints such as memory, timing, sensor calibration, and hardware communication — and understanding how they affect the reliability of a larger software system.',
    ],
  },
  {
    slug: 'typetap',
    title: 'TypeTAP – Focus Training App',
    summary: 'A gamified macOS typing app that adds controlled distractions to train focus under pressure.',
    period: '2026',
    type: 'macOS App',
    live: false,
    url: 'https://www.linkedin.com/posts/olifian-lepin_swift-appdevelopment-longlifelearner-activity-7471592475510460416-v29K',
    linkLabel: 'View on LinkedIn',
    image: '/projects/typetap.jpg',
    gallery: '/projects/typetap-gallery.jpg',
    stack: ['Swift', 'SwiftUI'],
    role: 'Developer & Product Designer — concept development, interaction design, and application development',
    team: [],
    details: [
      'TypeTAP is a self-initiated macOS application that explores how people maintain focus when faced with distractions. The idea came from observing how doomscrolling and constant digital interruptions make it increasingly difficult to sustain attention.',
      'Instead of removing distractions like conventional productivity tools, TypeTAP deliberately introduces controlled visual, auditory, and interactive distractions while users complete typing tasks, measuring typing speed, accuracy, and consistency under pressure.',
      'It was my first application built with Swift and SwiftUI, and my first experience incorporating gamified features. It taught me that meaningful progress can begin simply by being willing to start — learning by building, and turning an initial idea into a working product.',
    ],
  },
  {
    slug: 'color-of-indonesia',
    title: 'Color of Indonesia – Company CMS',
    summary: 'A content management system and company profile platform for a cultural event organizer.',
    period: 'Jul 2025 – Nov 2025',
    type: 'Website',
    live: true,
    url: 'https://colorofindonesia.com',
    linkLabel: 'Visit live site',
    image: '/projects/color-of-indonesia.jpg',
    gallery: '/projects/color-of-indonesia-gallery.jpg',
    stack: ['Laravel', 'PHP', 'MySQL', 'cPanel'],
    role: 'Fullstack Developer',
    team: [
      { role: 'Front-end Developer', members: ['Willy Yoga Yudhistira'] },
      { role: 'UI/UX Designer', members: ['Vincent Krisnawan S.P'] },
    ],
    details: [
      'Color of Indonesia is a digital transformation initiative for Yayasan Warna Budaya Indonesia (YWBI), an event organizer focused on cultural and creative industry activities. The goal was to modernize company operations and strengthen its digital presence with production-ready web applications, including a CMS for company and product profiling.',
      'As a Full Stack Developer Intern, I contributed end to end: gathering stakeholder requirements, translating business needs into technical solutions, selecting the technology stack, and developing the system using Laravel and MySQL.',
      'I built and maintained CRUD-based admin dashboards, integrated internal form systems using webhooks to automate data processing, collaborated with another developer to keep features aligned with stakeholder expectations, and handled deployment on cPanel while ensuring stability and maintainability.',
    ],
  },
  {
    slug: 'ezmoney',
    title: 'EzMoney – Money Tracker App',
    summary: 'An Android app for budgeting and expense tracking with ML-powered financial insights.',
    period: 'Sep 2024 – Dec 2024',
    type: 'Android App',
    live: false,
    url: 'https://youtu.be/G7uejl3r_B4?si=W98VnWxm78nTfwGv',
    linkLabel: 'Watch demo',
    image: '/projects/ezmoney.jpg',
    gallery: '/projects/ezmoney-gallery.jpg',
    stack: ['Google Cloud', 'Android'],
    role: 'Cloud Computing (Back-end)',
    team: [
      { role: 'Cloud Computing', members: ['Fauzan Hidayat'] },
      { role: 'Mobile Developer', members: ['Alfian Febriansyah', 'Retno Wahyuni'] },
      { role: 'Machine Learning', members: ['M. Caesar Arifan P.', 'Fikri Khoiruddin', 'Intan Fadhillah'] },
    ],
    details: [
      'EzMoney is an Android application developed as a group capstone project for Bangkit Academy, aimed at transforming how users approach financial planning and management.',
      'As the Cloud Computing cohort representative, I led the design and implementation of the entire back-end system — from system architecture and app integration to database structure, deployment strategy, and production monitoring.',
      'Working entirely remotely with teammates we had never met in person, I proactively maintained communication across roles to keep everyone aligned. The final app featured user-friendly navigation, AI-powered financial insights, and clear monthly graphs and metrics that users found easy to use and informative.',
    ],
  },
  {
    slug: 'react-tools',
    title: 'React Tools App',
    summary: 'Productivity tools and mini games you can try in just one website.',
    period: '2024',
    type: 'Website',
    live: true,
    url: 'https://introduction-cra.vercel.app/',
    linkLabel: 'Visit live site',
    image: '/projects/react-tools.jpg',
    gallery: '/projects/react-tools-gallery.jpg',
    stack: ['React', 'JavaScript', 'CSS'],
    role: 'Front End Developer & UI Design',
    team: [],
    details: [
      'A self-initiated project to apply my front-end knowledge by building a web application with React, with the user interface designed from scratch. It started as a personal learning exercise, but sparked curiosity among my peers — many of whom were motivated to build their own mini web projects after seeing it.',
      'I learned that while users often notice small visual or interactive flaws, building a seamless, interactive, and scalable application requires deep attention to both detail and structure — a developer should make a website truly interactive and its code reusable, not just slice the UI.',
    ],
  },
]

export const testimonials = [
  {
    quote: 'Olifian termasuk tipe developer yang enak diajak diskusi, terutama buat kami yang berlatar belakang operasional dan event. Waktu di Color of Indonesia, dia bantu beresin kebutuhan digital kami dari awal mulai dari dengerin requirement, bangun CMS dan dashboard admin, sampai otomatisasi alur form biar kerjaan tim enggak manual lagi. Waktu proses deploy sampai maintenance pun dia kawal dengan baik. Anak yang punya inisiatif tinggi dan bisa dipercaya.',
    name: 'Harry Saputra',
    role: 'Secretary, Color of Indonesia',
  },
  {
    quote: 'Bekerja dengan Lepin sebagai rekan satu tim di Apple Developer Academy selalu memberi rasa tenang dari sisi eksekusi teknis. Di proyek ChainGo, ia sukses menghubungkan seluruh lapisan sistem dari hardware sensor, pemrograman embedded via MQTT, hingga menyambungkannya ke backend dan aplikasi iOS/macOS. Lepin membuktikan kemampuannya mengubah ide yang masih abstrak menjadi produk nyata yang stabil dan tepat waktu.',
    name: 'Syaharani Alicia',
    role: 'Project Manager ChainGo, Apple Developer Academy @BINUS',
  },
]
