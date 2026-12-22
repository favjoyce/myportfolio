import { siJavascript, siTypescript, siReact, siNextdotjs, siExpo, siOpenjdk, siSpringboot, siNodedotjs, siDocker, siKubernetes, siApachekafka } from 'simple-icons'
import fver from '../assets/fver.webp'
import pexels from '../assets/pexel.webp'
import atla from '../assets/atla.webp'
import fstudy from '../assets/fstudy.webp'
import oldport from '../assets/oldport.webp'
import medum from '../assets/medum.webp'
import febase from '../assets/febase.webp'
import utva from '../assets/utva.webp'
import vica from '../assets/vica.webp'
import cover from '../assets/cover.webp'
import gracedSite from '../assets/graced-site.webp'
import sabiprop from '../assets/sabiprop.webp'
import watchmates from '../assets/watchmates.webp'
import ykff from '../assets/ykff.webp'
import evcars from '../assets/evcars.webp'
import olanrewaju from '../assets/olanrewaju.webp'
import meBurgundyDress from '../assets/me-burgundy-dress.jpg'
import meBurgundyCutout from '../assets/me-burgundy-cutout.webp'
import meGreenSuit from '../assets/me-green-suit.jpg'
import meNavySuit from '../assets/me-navy-suit.jpg'

export const PHOTOS = { meBurgundyDress, meBurgundyCutout, meGreenSuit, meNavySuit }
import medcore from '../assets/medcore.webp'
import esteem from '../assets/esteem.webp'
import esteemadmin from '../assets/esteemadmn.webp'
import mydonation from '../assets/mydonationn.webp'
import mindhaven from '../assets/mndhaven.jpeg'
import lnedln from '../assets/lnedln.jpeg'
import locaton from '../assets/locaton.jpeg'
import bank from '../assets/bank.jpeg'

export const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME ?? 'favjoyce'
const GH = `https://github.com/${GITHUB_USERNAME}`

/*
  How to add a project:
  - cat:      'client' or 'personal'
  - featured: true puts it in the top "Featured" row
  - image:    import a screenshot from src/assets at the top of this file
*/
export const PROJECTS = [
  // ── Featured ──
  { id: 'graced', featured: true, cat: 'personal', name: 'Graced', year: 2026, image: gracedSite,
    desc: 'A community where Christian professionals share and find opportunities, join events, get verified by their church and grow with an accountability partner. Members post referrals, gigs and roles, join groups by industry, city or church, and stand with each other on a prayer wall. Free for every member while it grows.',
    url: 'https://www.staygraced.com/', repo: null, tech: ['Next.js', 'TypeScript', 'Spring Boot', 'SQL'] },
  { id: 'sabiprop', featured: true, cat: 'personal', name: 'SabiProp', year: 2026, image: sabiprop,
    desc: 'Website, AI sales assistant and CRM for realtors, all in one login. Agents pick a template for their own site, an AI assistant learns their listings, answers buyers day and night and books inspections, and every enquiry lands in a CRM so no buyer gets forgotten.',
    url: 'https://www.sabiprop.com/', repo: null, tech: ['Next.js', 'AI assistant', 'CRM'] },
  { id: 'watchmates', featured: true, cat: 'client', name: 'MyWatchmates', year: 2026, image: watchmates,
    desc: 'Turns devotion, learning and long-form video into a shared habit for diasporas, couples and friends. Synced playback in one link per space, time-zone aware reminders, notes and chat beside the video, streaks, and a give button that detects QR codes or payment links on screen and settles gifts to the creator through Payaza.',
    url: 'https://www.mywatchmates.com/', repo: null, tech: ['React', 'Vite', 'Payaza'] },
  { id: 'evcars', featured: true, cat: 'client', name: 'Everything Electric Cars', year: 2026, image: evcars,
    desc: "Nigeria's verified EV marketplace: buy, service, charge and rent electric cars from one account. Listings show battery health and real-world range, with certified high-voltage garages, home and public charging, EV rentals in Lagos and Abuja, and factory-direct imports with landed cost in Naira.",
    url: 'https://www.everythingelectricars.com/', repo: null, tech: ['Next.js'] },
  { id: 'ykff', featured: true, cat: 'client', name: 'YKFF', year: 2026, image: ykff,
    desc: 'Website for the Young Kingdom Financiers Forum, a network helping young people in the Church learn, plan and prepare financially for 2030. Covers the forum story, masterclasses, a capital markets simulation, events and sign-ups for the founding cohort.',
    url: 'https://www.ykff.org/', repo: null, tech: ['Next.js'] },
  { id: 'olanrewaju', featured: true, cat: 'client', name: 'Gideon Olanrewaju', year: 2026, image: olanrewaju,
    desc: 'Official website for author and founder Gideon Olanrewaju. A bold editorial site that tells his story from Bariga, shares his writing, and sells his book "The War You Didn\'t See" through Selar with instant PDF and ePub delivery and payment in NGN, USD, GBP or KES.',
    url: 'https://www.thegideonolanrewaju.com/', repo: null, tech: ['Next.js', 'Selar'] },
  { id: 'medicore', cat: 'personal', name: 'MediCore HMS', year: 2026, image: medcore,
    desc: 'Hospital management system built as 11 Java/Spring Boot microservices with a React/TypeScript frontend, talking over REST and Kafka. Containerised with Docker, orchestrated on Kubernetes and deployed to AWS EKS. Patients book appointments and pay real invoices through Flutterwave and Payaza, and a Groq-powered AI symptom checker gives specialty and urgency triage.',
    url: 'http://a0dc9961a66e6413a9d486f227d6d961-1669577640.us-east-1.elb.amazonaws.com/',
    repo: null, tech: ['Spring Boot', 'Kubernetes', 'AWS EKS', 'Kafka', 'Groq AI'] },

  // ── Client ──
  { id: 'mydonation', cat: 'client', name: 'MyDonation', year: 2026, image: mydonation,
    desc: 'A transparent giving platform connecting believers to verified churches, missions and campaigns worldwide. On the frontend team I built the donor dashboard and giving flow: recurring and one-time gifts in Naira, USD and GBP, anonymous giving, and a full history with receipts.',
    url: 'https://mydonationn.com/', repo: null, tech: ['Next.js', 'React', 'TypeScript'] },
  { id: 'esteem', cat: 'client', name: 'Esteem Glorich Properties', year: 2026, image: esteem,
    desc: 'Real estate platform with property listings, search and filtering, and an AI virtual assistant built on Groq that answers visitor questions and helps them find listings in real time.',
    url: 'https://www.esteemglorichproperties.com/', repo: null, tech: ['React', 'Node.js', 'Groq AI'] },

  // ── Client ──
  { id: 'esteem-admin', cat: 'client', name: 'Esteem Glorich — Admin', year: 2026, image: esteemadmin,
    desc: 'Admin portal for managing property listings, inquiries and platform data, with secure authentication and encrypted-session sign-in.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_fullstackdeveloper-admindashboard-webdevelopment-activity-7467859188119920640-yrGC',
    repo: null, tech: ['React', 'Node.js'] },
  { id: 'vicas', cat: 'client', name: 'Vicas Couture', year: 2025, image: vica,
    desc: 'Fashion brand e-commerce site with product galleries, lookbook pages and a streamlined checkout flow.',
    url: 'https://www.vicascouture.com/', repo: null, tech: ['React', 'Spring Boot'] },
  { id: 'vicas-admin', cat: 'client', name: 'Vicas Couture — Dashboard', year: 2025, image: null,
    desc: 'Admin dashboard for the Vicas Couture brand: inventory, orders and analytics.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_fullstackdeveloper-springboot-nextjs-ugcPost-7409155900390715392-wPCK',
    repo: null, tech: ['Next.js', 'Tailwind CSS', 'Spring Boot'] },

  // ── Personal ──
  { id: 'bank', cat: 'personal', name: 'Online Banking App', year: 2025, image: bank,
    desc: 'An online banking application that works in real time.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_springboot-javadeveloper-backenddevelopment-ugcPost-7422187805818286080-x9IW',
    repo: null, tech: ['React', 'Spring Boot'] },
  { id: 'mindhaven', cat: 'personal', name: 'MindHaven', year: 2025, image: mindhaven,
    desc: 'A mental health and wellness app with resources, tools and a supportive community. Built with teammates.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_softwareengineering-fullstackdeveloper-reactjs-ugcPost-7444658297393135617-Etcj',
    repo: null, tech: ['React', 'Spring Boot'] },
  { id: 'groceries', cat: 'personal', name: 'Online Groceries App', year: 2025, image: cover,
    desc: 'A mobile shopping app built with React Native.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_reactnative-mobiledevelopment-javascript-activity-7374322277447852033-oUZ-',
    repo: null, tech: ['React Native'] },
  { id: 'linkedin-clone', cat: 'personal', name: 'LinkedIn Mobile Clone', year: 2025, image: lnedln,
    desc: 'A LinkedIn mobile app clone, built to sharpen React Native skills.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_reactnative-expo-mobiledevelopment-activity-7376909901756919809-DrPn',
    repo: null, tech: ['React Native'] },
  { id: 'location', cat: 'personal', name: 'Location Searcher', year: 2025, image: locaton,
    desc: 'A mobile app for finding the location of places, built with React Native.',
    url: 'https://www.linkedin.com/posts/anyia-favour-803842313_reactnative-expo-javascript-activity-7379411783796613120-1Z04',
    repo: null, tech: ['React Native'] },
  { id: 'utiva', cat: 'personal', name: 'Utiva Clone', year: 2025, image: utva,
    desc: 'Recreation of the Utiva landing page with smooth scroll animations and course showcases.',
    url: 'https://utiva.netlify.app/', repo: `${GH}/utivaClone`, tech: ['React', 'CSS3'] },
  { id: 'firebase', cat: 'personal', name: 'Firebase Clone', year: 2025, image: febase,
    desc: 'Firebase landing page clone with hero banner, feature sections and a responsive card grid.',
    url: 'https://firebaseclonesjoyce.netlify.app/', repo: `${GH}/Firebase`, tech: ['HTML', 'CSS3', 'JavaScript'] },
  { id: 'medium', cat: 'personal', name: 'Medium Clone', year: 2025, image: medum,
    desc: 'Reading platform with sidebar navigation, article cards and animated transitions.',
    url: 'https://mediumclonethacoder.netlify.app/', repo: `${GH}/MediumHomePage`, tech: ['React', 'CSS3'] },
  { id: 'fstudy', cat: 'personal', name: 'FStudy', year: 2025, image: fstudy,
    desc: 'Study platform clone with course listings, progress tracking and a student dashboard layout.',
    url: 'https://fistudythacoder.netlify.app/', repo: `${GH}/Fistudy`, tech: ['HTML', 'CSS3', 'JavaScript'] },
  { id: 'atlassian', cat: 'personal', name: 'Atlassian Clone', year: 2025, image: atla,
    desc: 'Landing page with animated gradient mesh, pricing cards and docs navigation.',
    url: 'https://atlasianjoyce.netlify.app/', repo: `${GH}/Atlasian`, tech: ['React', 'CSS3'] },
  { id: 'pexels', cat: 'personal', name: 'Pexels Clone', year: 2025, image: pexels,
    desc: 'Photo platform clone with masonry grid, search filters and an image detail view.',
    url: 'https://thacoderpexelsclone.netlify.app/', repo: null, tech: ['HTML', 'CSS3', 'JavaScript'] },
  { id: 'fiverr', cat: 'personal', name: 'Fiverr Clone', year: 2025, image: fver,
    desc: 'Freelance marketplace clone with gig listings, category browsing and seller profiles.',
    url: 'https://fiverrrrrrr.netlify.app/', repo: `${GH}/fiverr`, tech: ['HTML', 'CSS3', 'JavaScript'] },
  { id: 'old-portfolio', cat: 'personal', name: 'Old Portfolio', year: 2025, image: oldport,
    desc: 'My original personal portfolio site.',
    url: 'https://joyceanyia.netlify.app/', repo: `${GH}/NewPort`, tech: ['HTML', 'CSS3', 'JavaScript'] },
]

export const VISIBLE_PROJECTS = PROJECTS

// Real brand logos from Simple Icons (simpleicons.org). `path` is the 24×24 SVG logo.
// Groq has no Simple Icons logo, so the AI tile uses a plain sparkle icon.
const AI_SPARKLE = 'M12 0l2.6 8.2L23 11l-8.4 2.8L12 24l-2.6-10.2L1 11l8.4-2.8z'
export const SKILLS = [
  { name: 'JavaScript', path: siJavascript.path, color: '#F7DF1E', bg: '#111' },
  { name: 'TypeScript', path: siTypescript.path, color: '#3178C6' },
  { name: 'React', path: siReact.path, color: '#61DAFB', bg: '#20232A' },
  { name: 'Next.js', path: siNextdotjs.path, color: '#111' },
  { name: 'React Native (Expo)', path: siExpo.path, color: '#111' },
  { name: 'Java', path: siOpenjdk.path, color: '#111' },
  { name: 'Spring Boot', path: siSpringboot.path, color: '#6DB33F' },
  { name: 'Node.js', path: siNodedotjs.path, color: '#5FA04E' },
  { name: 'Docker', path: siDocker.path, color: '#2496ED' },
  { name: 'Kubernetes', path: siKubernetes.path, color: '#326CE5' },
  { name: 'Apache Kafka', path: siApachekafka.path, color: '#111' },
  { name: 'AI / LLMs (Groq)', path: AI_SPARKLE, color: '#fff', bg: '#E3261F' },
]

export const SERVICES = [
  { title: 'Web Development', desc: 'Fast, modern web apps with React and Next.js.',
    items: ['Single-page apps', 'Server-side rendering', 'API integration', 'Responsive design'] },
  { title: 'Mobile Apps', desc: 'Cross-platform iOS and Android apps with React Native.',
    items: ['iOS & Android', 'Offline support', 'Push notifications', 'Store deployment'] },
  { title: 'Backend & APIs', desc: 'Scalable Java and Spring Boot services with tested REST APIs.',
    items: ['Spring Boot APIs', 'Microservices', 'JUnit test suites', 'Database design'] },
  { title: 'AI Engineering', desc: 'Putting LLMs to work inside real products.',
    items: ['AI assistants & chatbots', 'LLM API integration (Groq)', 'AI triage & classification', 'Prompt & tool design'] },
  { title: 'DevOps & Cloud', desc: 'Containerised deployments and pipelines that ship.',
    items: ['Docker', 'Kubernetes / AWS EKS', 'CI/CD with Jenkins', 'Monitoring'] },
]

export const SOCIALS = [
  { name: 'GitHub', handle: GITHUB_USERNAME, href: GH },
  { name: 'LinkedIn', handle: 'anyia-favour', href: 'https://www.linkedin.com/in/anyia-favour-803842313/' },
  { name: 'X', handle: '@Tha_coder', href: 'https://x.com/Tha_coder' },
  { name: 'Instagram', handle: '@fave_software_engineer', href: 'https://www.instagram.com/fave_software_engineer/' },
  { name: 'YouTube', handle: 'Code with Joyce', href: 'https://www.youtube.com/@CodewithJoyce' },
]

export const EMAIL = 'anyiafavour15@gmail.com'
