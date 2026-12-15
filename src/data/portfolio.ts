export interface PortfolioImage {
  file: string
  alt: string
  width: number
  height: number
  previewWidth?: number
  caption: string
  credit?: { label: string; url: string }
  license?: { label: string; url: string }
}

export interface Experience {
  role: string
  organization: string
  period: string
  location?: string
  details: string[]
  image?: PortfolioImage
  images?: PortfolioImage[]
  logo?: Pick<PortfolioImage, 'file' | 'alt' | 'width' | 'height'>
}

export interface Project {
  name: string
  summary?: string
  context: string
  period: string
  technologies: string[]
  details: string[]
  url?: string
  sections?: { title: string; paragraphs: string[] }[]
  galleryLayout?: 'aside' | 'below'
  images?: PortfolioImage[]
  diagrams?: PortfolioImage[]
  video?: { youtubeId: string; title: string; caption: string }
  showcase?: {
    title: string
    summary: string
    recognition: string
    credential?: { label: string; url: string }
    url: string
  }
}

export interface Portfolio {
  name: string
  initials: string
  location: string
  eyebrow: string
  headline: string[]
  introduction: string
  cv: { file: string; label: string }
  contacts: { label: string; value: string; href: string }[]
  projects: Project[]
  experience: Experience[]
  community: Experience[]
  education: {
    institution: string
    degree: string
    period: string
    location: string
    coursework: string[]
    image?: PortfolioImage
  }[]
  awards: {
    title: string
    date: string
    description: string
    credential?: { label: string; url: string }
    image?: PortfolioImage
  }[]
  skills: { category: string; items: string[] }[]
}

const stepsCredential = {
  label: 'View NUS credential',
  url: 'https://credentials.nus.edu.sg/7612aa48-3dad-4162-96ca-5380720c4575#acc.ZdPWiEwg',
}

// Sources: the supplied CV, user-provided project links and images, and credited campus photos.
export const portfolio: Portfolio = {
  name: 'That Li',
  initials: 'tl',
  location: 'Singapore',
  eyebrow: 'Computer science · National University of Singapore',
  headline: ['Building software.', 'Thinking about people.'],
  introduction:
    "I'm a Computer Science student at the National University of Singapore. I contribute to educational software, design interfaces, and help students build their programming foundations.",
  cv: { file: 'That-Li-CV.pdf', label: 'View CV' },
  contacts: [
    { label: 'Email', value: 'thatli3163@gmail.com', href: 'mailto:thatli3163@gmail.com' },
    { label: 'Phone', value: '+65-8902-0992', href: 'tel:+6589020992' },
    { label: 'LinkedIn', value: 'linkedin.com/in/that-li', href: 'https://www.linkedin.com/in/that-li/' },
    { label: 'GitHub', value: 'github.com/ThatLi', href: 'https://github.com/ThatLi' },
  ],
  projects: [
    {
      name: 'Source Academy',
      summary: 'An open-source educational programming platform used by 1,000+ NUS freshmen each year. My frontend work focused on student-informed UI/UX improvements and clearer program visualization in React and TypeScript.',
      context: 'CP3108 · Frontend development',
      period: 'January 2026 – May 2026',
      technologies: ['TypeScript', 'React'],
      url: 'https://github.com/source-academy/frontend',
      showcase: {
        title: 'CSE Environment Diagrams',
        summary: 'A team project making code execution easier to follow in Source Academy. The team addressed visual clutter through stable layouts, liveness highlighting, and clearer arrow routing.',
        recognition: 'Best Project – Platinum · 28th STePs',
        credential: stepsCredential,
        url: 'https://uvents.nus.edu.sg/event/28th-steps/module/CP3108/project/3',
      },
      images: [{
        file: 'images/source-academy-team.jpg',
        alt: 'CP3108 project team posing together beside the CSE Machine and other project posters at the STePs showcase.',
        width: 1280, height: 960,
        caption: 'CP3108 team · STePs project showcase',
      }],
      video: {
        youtubeId: 'kKRA6_Xpvvk',
        title: 'CSE Environment Diagrams project demo',
        caption: 'CSE Environment Diagrams · Project demo',
      },
      diagrams: [
        {
          file: 'images/source-academy-central-alignment.webp',
          alt: 'Environment diagram comparison: the default layout above and a centrally aligned layout below.',
          width: 1489, height: 2105,
          caption: 'Central alignment · Default and improved layouts',
          credit: { label: 'View original diagram (PDF)', url: 'diagrams/source-academy-central-alignment.pdf' },
        },
        {
          file: 'images/source-academy-overlap.webp',
          alt: 'Environment diagrams showing overlapping nodes and connections before the fix, followed by the corrected layout.',
          width: 1489, height: 2105,
          caption: 'Overlap fix · Before and after',
          credit: { label: 'View original diagram (PDF)', url: 'diagrams/source-academy-overlap.pdf' },
        },
      ],
      details: [
        'Implemented an alternative program visualization in React and TypeScript to improve readability for students.',
        'Collaborated across operational teams on feature development, in-depth documentation, and regression testing.',
      ],
    },
    {
      name: 'beans&beats Queue Management System',
      summary: 'A browser-based order and pickup queue application for the beans&beats charity coffee booth at Christmas Together 2026. The team built tools for counter orders, barista queues, guest QR tracking, and daily sales reporting.',
      context: 'Charity coffee booth · Project planning & team coordination',
      period: 'October 2026 – November 2026',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Codex'],
      url: 'https://github.com/bnb-qms/beans-beats-qms',
      video: {
        youtubeId: 'NWzN4y9Nonw',
        title: 'beans&beats Queue Management application demo',
        caption: 'beans&beats Queue Management · Application demo',
      },
      images: [{
        file: 'images/beans-beats-team.jpg',
        alt: 'beans&beats pickup scanner showing five teammates in the camera preview, beside a ready-for-pickup board with no orders ready.',
        width: 1280, height: 831,
        caption: 'beans&beats team · Pickup scanner screen',
      }],
      details: [
        'Focused primarily on project planning and organizing the team, with Codex used as the main tool for building the application.',
        'Contributed guest QR tracking with live order-status updates and accessible pickup alerts, allowing customers to follow their orders without creating an account.',
        'Contributed staff workspace access checks and session handling, and refined shared navigation, spacing, and controls across the application.',
      ],
    },
    {
      name: 'TuteeDex',
      context: 'CS2103T · Student management application',
      period: 'September 2026 – Present',
      technologies: ['Java', 'JavaFX', 'JUnit', 'Git'],
      url: 'https://github.com/AY2627S1-CS2103T-F13-2/tp',
      images: [
        {
          file: 'images/tuteedex-ui.webp',
          alt: 'TuteeDex desktop interface with student rows, total and paid summaries, and a command input.',
          width: 726, height: 593,
          caption: 'Application UI · Repository screenshot',
          credit: { label: 'TuteeDex', url: 'https://github.com/AY2627S1-CS2103T-F13-2/tp/blob/master/docs/images/Ui.png' },
        },
        {
          file: 'images/tuteedex-design.webp',
          alt: 'TuteeDex design board showing student-management and help-window mockups alongside visual references.',
          width: 1213, height: 968,
          caption: 'Interface design exploration · Supplied screenshot',
        },
      ],
      details: [
        'Collaborated in a five-person team to extend an existing Java application into a desktop application for private tutors to manage student profiles and schedule lessons.',
        'Designed JavaFX interfaces using Figma, implementing reusable student cards, summary feedback, command controls, and interactive help windows.',
        'Maintained user guides, developer documentation, and UML diagrams explaining application behaviour and implementation decisions.',
      ],
    },
    {
      name: 'Outlook Triage x SoCLaaS',
      context: 'Personal productivity · AI agent driven development',
      period: 'October 2026 – Present',
      technologies: ['Python', 'SoCLaaS LLM API', 'SQLite', 'Telegram Bot API', 'TypeScript', 'Cloudflare Workers and D1'],
      url: 'https://github.com/ThatLi/outlook-soclaas-triage',
      images: [{
        file: 'images/outlook-triage-telegram-brief.png',
        alt: 'Outlook triage daily brief in Telegram showing 25 open tasks grouped by urgency, upcoming deadlines, informational emails, recent activity, and news.',
        width: 726, height: 985,
        previewWidth: 320,
        caption: 'Outlook–SoCLaaS Triage · Telegram daily brief',
      }],
      details: [],
      sections: [
        {
          title: 'Exploring AI agent driven development through a personal productivity tool',
          paragraphs: [
            'I built this application to manage a busy Outlook inbox while experimenting with giving an AI coding agent broad autonomy over implementation. Previously, I had limited AI assistance mainly to navigating codebases and fixing bugs.',
            'The application integrates SoCLaaS’s LLM API to classify eligible Outlook emails and extract summaries, action items, urgency, and deadlines. Results are validated against a structured schema, stored in SQLite, and delivered as daily Telegram briefs. Telegram commands support task management, with an optional Cloudflare backend keeping published tasks accessible while my computer is offline.',
          ],
        },
        {
          title: 'Directing the agent',
          paragraphs: [
            'I used Codex as the primary coding agent, guiding implementation through detailed prompts and feedback. I retained responsibility for manual code review, pull request creation, service configuration, and testing the deployed application.',
            'One recurring challenge was preserving Telegram message cleanup. The agent repeatedly regressed behavior intended to remove temporary command-status messages. After discovering inconsistencies during everyday use, I directed it to establish a persistent behavior policy backed by lifecycle tests, making the requirement explicit and verifiable across future changes.',
          ],
        },
        {
          title: 'Outcome and lessons',
          paragraphs: [
            'I now use the application regularly to keep large numbers of Outlook emails manageable. The experience expanded my confidence in AI agents and taught me that effective direction requires more than an initial prompt: clear acceptance criteria, hands-on testing, and lasting checks are essential to maintaining the intended behavior.',
          ],
        },
      ],
    },
    {
      name: 'Mr. Krabs',
      galleryLayout: 'below',
      context: 'Telegram scheduling bot',
      period: 'April 2026 – April 2026',
      technologies: ['Python', 'Telegram Bot API', 'Agnes 1.5 Pro'],
      url: 'https://github.com/ThatLi/openclaw-hackathon',
      images: [{
        file: 'images/mr-krabs-telegram.png',
        alt: 'MrKrabs Telegram bot creating a chore from a group-chat request and confirming a completed task.',
        width: 625, height: 503,
        caption: 'Mr. Krabs · Telegram task creation and completion',
      }, {
        file: 'images/mr-krabs-event.webp',
        alt: 'Agnes OpenClaw hackathon participants gathered for a group photo in a lecture theatre.',
        width: 1800, height: 1020,
        caption: 'Agnes OpenClaw · Hackathon group photo',
      }],
      details: [],
      sections: [
        {
          title: 'Overview',
          paragraphs: [
            'MrKrabs is an AI-powered Telegram task management bot developed for the 2026 Agnes Hackathon. Designed for student club committees, it turns everyday chat messages into task assignments and completion updates, reducing manual spreadsheet entry. Built with Python, the Telegram Bot API, and Agnes 1.5 Pro through ZenMux, it stores task records in a lightweight CSV file.',
          ],
        },
      ],
    },
  ],
  experience: [
    {
      role: 'Teaching Assistant for NUS Computing: CS1101S',
      organization: 'NUS School of Computing',
      period: 'August 2026 – Present',
      location: 'Kent Ridge Crescent, Singapore',
      images: [
        {
          file: 'images/CS1101S-class-photo.jpg',
          alt: 'CS1101S students working together with laptops and robotics kits during a classroom session.',
          width: 1280, height: 960,
          caption: 'CS1101S · Classroom session',
        },
        {
          file: 'images/CS1101S-group-photo.jpg',
          alt: 'CS1101S tutorial group posing together in the classroom.',
          width: 1280, height: 960,
          caption: 'CS1101S · Tutorial group photo',
        },
      ],
      image: {
        file: 'images/nus-computing.webp',
        alt: 'The glass entrance of NUS School of Computing COM1, with the school name above the doors.',
        width: 1000, height: 750,
        caption: 'NUS Computing · COM1',
        credit: { label: 'Photo: Soccorpcomm', url: 'https://commons.wikimedia.org/wiki/File:NUS_School_of_Computing.JPG' },
        license: { label: 'CC BY-SA 3.0 · Resized to WebP', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      },
      details: [
        'Mentored 8 students through weekly tutorials on the Structure and Interpretation of Computer Programs (SICP) curriculum in Python.',
        'Strengthened foundational concepts of functional paradigms and computational models through personalized learning tailored to each student’s needs.',
      ],
    },
  ],
  community: [
    {
      role: 'Publicity Executive',
      organization: 'NUS: Product Club',
      logo: {
        file: 'images/nus-product-club-logo.png',
        alt: 'NUS Product Club logo',
        width: 461, height: 606,
      },
      period: 'April 2026 – Present',
      details: ['Designed audience-focused promotional graphics using established design principles while conveying brand identity.'],
    },
    {
      role: 'Publicity Director',
      organization: 'NUS: Game Development Group',
      logo: {
        file: 'images/nus-game-development-group-logo.png',
        alt: 'NUS Game Development Group logo',
        width: 1100, height: 1100,
      },
      period: 'September 2025 – Present',
      details: ['Collaborated with NUS Library as part of Discover Digital to host the NUS Library Collection Game Jam, raising awareness of Library resources through innovative games.'],
    },
  ],
  education: [
    {
      institution: 'National University of Singapore',
      degree: 'Bachelor of Computing in Computer Science',
      period: 'Aug. 2025 – May 2029',
      location: 'Singapore, Singapore',
      coursework: ['Technical Management and Leadership', 'Design Thinking', 'Communication for Computing Professionals', 'Software Engineering', 'Data Structures and Algorithms'],
      image: {
        file: 'images/nus-campus.webp',
        alt: 'NUS University Hall surrounded by trees on the Kent Ridge campus.',
        width: 1200, height: 900,
        caption: 'National University of Singapore · University Hall',
        credit: { label: 'Photo: Sengkang', url: 'https://commons.wikimedia.org/wiki/File:NUS,_University_Hall,_Nov_06.JPG' },
      },
    },
  ],
  awards: [
    {
      title: 'The 28th STePs: Best Project – Platinum',
      date: 'April 2026',
      description: 'Awarded 1st place for CSE Environment Diagrams at the NUS School of Computing project showcase.',
      credential: stepsCredential,
      image: {
        file: 'images/steps-platinum-certificate.png',
        alt: 'NUS School of Computing Best Project - Platinum certificate awarded to That Li for CSE Environment Diagrams at the 28th STePS in April 2026.',
        width: 1286, height: 909,
        caption: '28th STePS · Best Project - Platinum certificate',
      },
    },
    {
      title: 'NUS ASEAN Undergraduate Scholarship',
      date: 'June 2025',
      description: 'One of five recipients selected from Myanmar based on academic performance and scholarship selection.',
      image: {
        file: 'images/nus-asean-scholarship.png',
        alt: 'NUS Office of Admissions scholarship offer letter dated 19 June 2025, with address details redacted.',
        width: 1364, height: 1929,
        caption: 'NUS ASEAN Undergraduate Scholarship · Offer letter',
      },
    },
  ],
  skills: [
    { category: 'Languages', items: ['Java', 'Python', 'C', 'TypeScript', 'JavaScript', 'HTML/CSS'] },
    { category: 'Frameworks & libraries', items: ['React', 'Node.js', 'JavaFX', 'JUnit'] },
    { category: 'Developer tools', items: ['Docker', 'Git', 'Gradle', 'Yarn', 'Figma'] },
  ],
}
