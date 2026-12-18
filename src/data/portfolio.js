export const works = [
  {
    cat: 'team',
    link: 'https://agnimble.com/',
    img: '/work/agnimble.webp',
    title: 'AGnimble',
    desc: 'Digital infrastructure for the green coffee trade — traceability, quality and logistics from East African origin to buyers.',
  },
  {
    cat: 'team',
    link: 'https://kovolabs.io/',
    img: '/work/kovo-labs.webp',
    title: 'Kovo Labs',
    desc: 'Design and engineering studio building brands, products and digital systems for ambitious businesses.',
  },
  {
    cat: 'team',
    link: 'https://lightningworkgroup.com/',
    img: '/work/lightning-workgroup.webp',
    title: 'Lightning WorkGroup',
    desc: 'Creative technical solutions to complex business problems.',
  },
  {
    cat: 'team',
    link: 'https://thecareerbuddy.com/',
    img: 'https://c76c7bbc41.mjedge.net/wp-content/uploads/tc/2023/03/Logo-21@4x-100-1024x709.jpg',
    title: 'CareerBuddy HQ',
    desc: 'Hire & manage highly skilled talents across Africa for 80% less.',
  },
  {
    cat: 'team',
    link: 'http://hazontech.com/',
    img: 'https://hazonholdings.com/wp-content/uploads/2024/01/HAZON-HOLDINGS.png',
    title: 'Hazon Technologies',
    desc: 'Front-runner in tech innovations changing lifestyle in Africa.',
  },
  {
    cat: 'team',
    link: 'https://gbefunwa.com/',
    img: '/work/gbefunwa.webp',
    title: 'Gbefunwa',
    desc: 'Managed WordPress hosting company.',
  },
  // {
  //   cat: 'team',
  //   link: 'https://xiela.online/',
  //   img: 'https://miro.medium.com/v2/resize:fit:1400/1*z7smcoXEOrrwFLx15RujVQ.png',
  //   title: 'Xiela',
  //   desc: 'A management tool for smart schools.',
  // },
  {
    cat: 'team',
    link: 'https://middey.com/',
    img: '/work/middey.webp',
    title: 'Middey Technologies',
    desc: 'Modern era payments, payroll & accounting platform.',
  },
  {
    cat: 'team',
    link: 'https://travellab.ng/',
    img: 'https://saspecialist.southafrica.net/cache/ce_img_cache/local/ac929c3064c92948/2317A4DC-8782-4DA9-AF87-F5F17C263972_566_197_s.png',
    title: 'Travellab Ng',
    desc: 'Online and offline travel agency for businesses and leisure travellers.',
  },
  {
    cat: 'team',
    link: 'https://starthub.com.ng/',
    img: 'https://starthub.com.ng/wp-content/uploads/2021/01/starthubtech-e1656335867146.jpeg',
    title: 'Start Innovation Hub',
    desc: 'Opportunity centre for technical talents and local businesses.',
  },
  {
    cat: 'product',
    link: 'https://cuesessions.com/',
    img: '/work/cue-sessions.webp',
    title: 'Cue Sessions',
    desc: 'Virtual recording sessions with low-latency audio and video — a product built with the team at Kovo Labs.',
  },
  {
    cat: 'product',
    link: 'https://getmotf.vercel.app/',
    img: '/work/motf.webp',
    title: 'Motf',
    desc: 'A free desktop app that splits any audio file into clean stems — built with the team at Kovo Labs.',
  },
  {
    cat: 'personal',
    link: 'https://github.com/DanielMabadeje/nativephp-mobile-reorderable',
    img: '/work/oss-nativephp-mobile-reorderable.webp',
    title: 'NativePHP Mobile Reorderable',
    desc: 'Planning-stage NativePHP Mobile plugin for true hold-and-drag list reordering in EDGE UIs, with icon-based controls as an accessible fallback.',
  },
  {
    cat: 'personal',
    link: 'https://github.com/DanielMabadeje/php-solidity',
    img: '/work/oss-php-solidity.webp',
    title: 'PHP-Solidity',
    desc: 'A PHP-to-Solidity transpiler — write EVM smart contracts using familiar PHP 8 class syntax, attributes and a CLI.',
  },
  {
    cat: 'personal',
    link: 'https://github.com/DanielMabadeje/laravel-dao-generator',
    img: '/work/oss-laravel-dao-generator.webp',
    title: 'Laravel DAO Generator',
    desc: 'Generates the full Service → DAO → Repository stack, optional DTOs and container bindings with zero boilerplate.',
  },
  {
    cat: 'personal',
    link: 'https://github.com/DanielMabadeje/Batchmail',
    img: '/work/oss-batchmail.webp',
    title: 'Batchmail',
    desc: 'A Chrome extension and Laravel backend for sending paced batch email through your own Gmail account.',
  },
]

export const catLabels = {
  team: 'With Teams',
  product: 'Products',
  freelance: 'Freelance',
  personal: 'Personal / OSS',
}

export const packages = [
  {
    icon: '⛓',
    name: 'Batchmail',
    desc: "Send batch email through your own Gmail account, paced so you don't get throttled. Batchmail is a Chrome extension plus a small Laravel backend. There is no mail server and no third-party sending service — messages go out through the Gmail API using your own account, at your own sending reputation.",
    link: 'https://github.com/DanielMabadeje/Batchmail',
    tags: ['PHP 8', 'Batchmail', 'Chrome Extension'],
    status: 'published',
  },
  
  {
    icon: '⛓',
    name: 'danielmabadeje/php-solidity',
    desc: 'A PHP-to-Solidity transpiler. Write EVM smart contracts using PHP 8 class syntax, custom attributes, AST nodes, and a CLI.',
    link: 'https://packagist.org/packages/danielmabadeje/php-solidity',
    tags: ['PHP 8', 'Blockchain', 'Packagist'],
    status: 'published',
  },

  {
    icon: '⛓',
    name: 'danielmabadeje/laravel-dao-generator',
    desc: 'Manually scaffolding the Service → DAO → Repository pattern for every model is repetitive and easy to get inconsistent across a team. This package generates the full stack (interface, repository, DAO, service, optional DTO) and wires up the container binding automatically, so the pattern stays consistent with zero boilerplate.',
    link: 'https://packagist.org/packages/danielmabadeje/laravel-dao-generator',
    tags: ['PHP 8', 'Daos', 'Packagist'],
    status: 'published',
  },
  // {
  //   icon: '🖥',
  //   name: 'Fermata — Virtual Studio',
  //   desc: 'Desktop virtual recording studio built with NativePHP (Electron) + Laravel 12 + LiveKit + Livewire 4. WebRTC audio/video, screen sharing, chat, and DAW routing.',
  //   link: 'https://github.com/DanielMabadeje',
  //   tags: ['NativePHP', 'LiveKit', 'WebRTC'],
  //   status: 'wip',
  // },
  {
    icon: '🏗',
    name: 'MVC Framework',
    desc: 'A lightweight, hand-rolled MVC framework in PHP — built as a learning resource and functional micro-framework for small applications.',
    link: 'https://github.com/DanielMabadeje/Mvc-Framework',
    tags: ['PHP', 'MVC', 'GitHub'],
    status: 'published',
  },

  {
    icon: '🔌',
    name: 'NativePHP Mobile Reorderable',
    desc: 'This plugin adds a keyed vertical reorderable list to NativePHP Mobile on iOS (SwiftUI) and Android (Jetpack Compose). Rows can contain ordinary NativePHP content. Reordering emits one event on drop containing the complete ordered list of stable keys; your PHP app remains the source of truth.',
    link: 'https://github.com/DanielMabadeje/nativephp-mobile-reorderable',
    tags: ['PHP', 'NativePHP', 'GitHub'],
    status: 'published',
  },
  // {
  //   icon: '🔌',
  //   name: 'Rimplenet Plugin',
  //   desc: 'A WordPress/PHP plugin for the Rimplenet ecosystem, extending functionality for community and business workflows.',
  //   link: 'https://github.com/DanielMabadeje',
  //   tags: ['WordPress', 'PHP', 'Plugin'],
  //   status: 'wip',
  // },
]

export const projects = [
  {
    icon: '🏗',
    name: 'Motf',
    desc: 'A desktop application that enables producers to split audio files into clean parts',
    link: 'https://getmotf.vercel.app/',
    tags: ['Producer tool', 'Desktop App', 'NativePHP'],
    status: 'published',
  },
]

export const speakingEvents = [
  {
    date: 'Oct 3, 2026',
    title: "PHPConnect 2026 (Livestream) - AI and the Engineer ",
    desc: "Hosted our first PHPConnect Online global conferance tagged AI and the engineer",
    link: 'https://www.youtube.com/watch?v=-OwKO_-bHEc&t=12259s',
    linkLabel: "Watch live on Youtube",
  },
  
  {
    date: 'May 23, 2026',
    title: "AWS Uniuyo - Student Community Day ",
    desc: 'Was part of the panel session at the AWS event talking about building for the real world, what works and what does not work',
    link: 'https://www.instagram.com/p/DYjkjBhso8k/',
    linkLabel: "view Post",
  },

  {
    date: 'September 28, 2025',
    title: "PHPConnect 2025 - The Builder's Edition",
    desc: "Hosted the Builder's edition of PHPConnect by PHPtalks",
    link: 'https://x.com/PhpTalks/status/1971850336584503340/photo/1',
    linkLabel: 'PHPTalks Socials',
  },

  {
    date: 'April 27, 2025',
    title: "PHPTalks - Modular Monolith Architecture With Laravel",
    desc: 'Had a hands on session explaining the benefits of the Modular monolith architecture, also built an application in real time showing opinionated standards and also gotchas',
    link: 'https://x.com/PhpTalks/status/1910431530197147972/photo/1',
    linkLabel: 'PHPTalks Socials',
  },

  {
    date: 'October 12, 2024',
    title: 'GDG On Campus (Tech Ignite) — Best Practices in Software Engineering',
    desc: 'Spoke at Google Developers Group On Campus, Uniuyo Chapter — covering frontend auditing, backend best practices, and performance measurement in real-world apps.',
    link: null,
    linkLabel: null,
  },

  {
    date: 'September 28, 2024',
    title: 'PHPConnect 2024 - Mastering The Craft',
    desc: 'Hosted the 2024 edition of PHPConnect by PHPTalks ',
    link: 'https://x.com/PhpTalks/status/1839903701638545613/photo/1',
    linkLabel: 'PHPTalks Socials',
  },

  {
    date: 'June 20, 2024',
    title: 'ACES Integrate — Finding Your Way in Tech (Breaking In)',
    desc: 'Shared my personal journey and practical strategies for accelerating your entry into tech at this Association of Computer Engineering Students event.',
    link: null,
    linkLabel: null,
  },
  {
    date: 'December 13, 2023',
    title: 'ACES Tech N Campus — Striking the Balance: School and Career',
    desc: 'Virtual talk on navigating a tech career while studying — drawing from my own experience building client products as a student.',
    link: 'https://web.facebook.com/photo/?fbid=2144071335763587&set=a.395972213906850',
    linkLabel: 'View details',
  },
  {
    date: 'November 23, 2023',
    title: 'Ubuntu Africa — Acknowledgement & Benefits of Open Source',
    desc: 'Spoke on behalf of mentor Elisha Ukpong — covered the impact of open source in Africa and metrics on its adoption in Nigeria.',
    link: 'https://www.youtube.com/watch?app=desktop&v=NNBHvOidGDw',
    linkLabel: 'Watch video',
  },
  {
    date: 'November 11, 2023',
    title: 'Google Developers Festival Ikot Ekpene — The Power of Community',
    desc: 'Made the case for developer communities and how they compound your technical and soft skills over time.',
    link: 'https://x.com/GdgIkotEkpene/status/1723368645391180121',
    linkLabel: 'See post',
  },
  {
    date: 'October 29, 2023',
    title: 'PHPTalks — Data Structures & Algorithms: Sorting',
    desc: 'Deep dive into sorting algorithms and their implementations in PHP, with practical performance analysis.',
    link: null,
    linkLabel: null,
  },
  {
    date: 'September 2, 2023',
    title: "PHPConnect'23 — Why PHP?",
    desc: 'Inaugural edition. Argued the case for PHP in 2023 — its evolution, modern features, and continued dominance on the web.',
    link: 'https://youtu.be/wgZYZP-2LVk?t=5',
    linkLabel: 'Watch video',
  },
  {
    date: 'August 6, 2023',
    title: 'PHPTalks — Singleton Design Pattern',
    desc: 'Deep dive into the Singleton pattern in PHP with live coding examples and real-world use cases.',
    link: 'https://x.com/PhpTalks/status/1688177921117040640/photo/1',
    linkLabel: 'See post',
  },
  {
    date: 'June 22, 2023',
    title: 'Figma Config Watch Party Uyo — Responsive Web Design & Mobile Optimization',
    desc: 'Spoke on implementing responsive web designs for better user experience, with Lighthouse audit walkthroughs.',
    link: null,
    linkLabel: null,
  },
  {
    date: 'October 16, 2022',
    title: 'PHPTalks — Abstraction in PHP',
    desc: 'Live coding session on one of OOP\'s most important pillars — abstraction — with practical PHP examples.',
    link: null,
    linkLabel: null,
  },
  {
    date: 'October 16, 2022',
    title: 'PHPTalks — Introduction to OOP (Inheritance)',
    desc: 'Part of the OOP series — covered inheritance in PHP, its mechanics and real-world applications.',
    link: null,
    linkLabel: null,
  },
]
