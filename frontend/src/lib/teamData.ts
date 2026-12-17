// Team member interfaces
export interface Member {
  id: string
  name: string
  position: string
  roleDescription: string // Description of what this role does at BYTE
  profilePicUrl: string
  rank: number // Higher number = larger circle (President: 100, VP: 80, Director: 60, Manager: 50, Member: 40)
  categories: string[] // Categories this member belongs to (e.g., ['Leadership', 'Technical Team'])
  connections?: string[] // IDs of connected members for network visualization
  email?: string // Optional email address
  linkedInUrl?: string // Optional LinkedIn profile URL
  previousRole?: string // Advisors only: the role they held before becoming an advisor
}

export interface TeamCategory {
  categoryName: string
  members: Member[]
}

// Real team data from BYTE Executive Member List
// Note: Members are now defined once with multiple categories
// The data structure is then transformed to show members in all their categories
const allTeamMembers: Member[] = [
  // Leadership - President & COS
  {
    id: 'advisor-001',
    name: 'Meet Patadia',
    position: 'Advisor',
    roleDescription: 'Led BYTE as President, setting its vision and direction and growing a thriving tech community at TMU. Now guides the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Meet_Patadia.jpg',
    rank: 90,
    categories: ['Advisors'],
    previousRole: 'President',
    connections: ['cos-001', 'head-strat-001', 'head-tech-001', 'vp-tech-001', 'vp-events-001', 'vp-community-001', 'vp-marketing-001'],
    email: 'mpatadia@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/meet-patadia-958729282/'
  },

  // Heads - In both Leadership and their respective teams
  {
    id: 'advisor-002',
    name: 'Yeji Lee',
    position: 'Advisor',
    roleDescription: 'Co-led BYTE as President alongside Meet, steering the club\'s direction and the experiences it delivered for members. Now supports the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Yeji_Lee.jpeg',
    rank: 90,
    categories: ['Advisors'],
    previousRole: 'President',
    connections: ['pres-001', 'cos-001', 'vp-events-001', 'vp-community-001', 'vp-marketing-001'],
    email: 'yeji1.lee@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/yeji-lee3/'
  },
  {
    id: 'pres-001',
    name: 'Hetvi Modi',
    position: 'President',
    roleDescription: 'Leads BYTE\'s vision and overall direction, fostering a thriving tech community at TMU while ensuring our organization delivers impactful experiences for all members.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 100,
    categories: ['Leadership'],
    connections: ['pres-001', 'cos-001', 'vp-tech-001', 'proj-exp-lead-001'],
    email: 'hetvi.modi@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/hetvi-m-3a670025b/'
  },

  // VPs - In both Leadership and their respective teams
  {
    id: 'vp-events-001',
    name: 'Arshiya Das',
    position: 'Advisor',
    roleDescription: 'Planned and ran BYTE\'s signature events as VP of Events, bringing the TMU tech community together. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Arshiya_Das.jpeg',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Events',
    connections: ['pres-001', 'head-strat-001', 'events-assoc-002', 'events-assoc-004', 'events-assoc-005', 'events-assoc-006'],
    email: 'arshiya.das@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/arshiya-das-b97209331/'
  },
  {
    id: 'vp-finance-001',
    name: 'Vashisht Pawa',
    position: 'Advisor',
    roleDescription: 'Managed BYTE\'s budget and financial strategy as VP of Finance, keeping resources aligned with our events, projects, and growth. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/vashisht_pawa.png',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Finance',
    connections: ['pres-001', 'head-strat-001', 'finance-assoc-001', 'finance-assoc-002', 'finance-assoc-003'],
    email: 'vpawa@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/vpawa/'
  },
  {
    id: 'vp-operations-001',
    name: 'Parth Pawa',
    position: 'Advisor',
    roleDescription: 'Kept BYTE running smoothly as VP of Operations, managing logistics, internal processes, and team coordination. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Parth Pawa_7.JPG',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Operations',
    connections: ['pres-001', 'head-strat-001', 'operations-assoc-002', 'operations-assoc-003', 'operations-assoc-004'],
    email: 'parth.pawa@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/parth-pawa-7ab14a222/'
  },
  {
    id: 'vp-growth-001',
    name: 'Areej Ubaid',
    position: 'Advisor',
    roleDescription: 'Oversaw BYTE\'s strategic initiatives across events, marketing, growth, and operations as Chief of Strategy. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/areej_ubaid.png',
    rank: 85,
    categories: ['Advisors'],
    previousRole: 'Chief of Strategy',
    connections: ['pres-001', 'head-strat-001', 'growth-assoc-001', 'growth-assoc-002', 'community-assoc-001'],
    email: 'areej.ubaid@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/areej-ubaid/'
  },
  {
    id: 'vp-marketing-001',
    name: 'Naetri Niranjan',
    position: 'Advisor',
    roleDescription: 'Shaped BYTE\'s brand and voice as VP of Marketing, crafting content and campaigns across all platforms. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Naetri_Niranjan.png',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Marketing',
    connections: ['pres-001', 'head-strat-001', 'marketing-assoc-001', 'marketing-assoc-005', 'social-media-mgr-001', 'photographer-001', 'graphic-designer-001'],
    email: 'naetri.niranjan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/naetri-niranjan/'
  },
  {
    id: 'vp-tech-001',
    name: 'Jacob Mobin',
    position: 'Advisor',
    roleDescription: 'Provided senior technical leadership as Principal Engineer, guiding architecture decisions and mentoring engineers on BYTE\'s projects. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'Principal Engineer',
    connections: ['pres-001', 'head-tech-001', 'dir-frontend-001', 'dir-ai-001', 'dir-backend-001'],
    email: 'jacob.mobin@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/jacob-mobin/'
  },
  {
    id: 'vp-corp-rel-001',
    name: 'Venujan Suthakaran',
    position: 'VP of Corporate Relations',
    roleDescription: 'Builds and manages BYTE\'s relationships with industry partners and sponsors, securing opportunities and resources that benefit our community.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Venujan.jpg',
    rank: 80,
    categories: ['Strategic Team'],
    connections: ['pres-001', 'head-strat-001', 'corp-rel-assoc-002', 'corp-rel-assoc-003', 'corp-rel-assoc-004'],
    email: 'Vsuthakaran@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/venujan-s'
  },

  // Strategic Team Members (not in Leadership)
  {
    id: 'events-assoc-002',
    name: 'Areej Tariq',
    position: 'Advisor',
    roleDescription: 'Co-led BYTE\'s signature events as VP of Events, from workshops to networking nights. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Areej_Tariq.jpg',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Events',
    connections: ['vp-events-001'],
    email: 'areej1.tariq@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/-areejtariq-/'
  },
  {
    id: 'growth-assoc-001',
    name: 'Nyra Thakur',
    position: 'Growth Associate',
    roleDescription: 'Drives member acquisition and engagement strategies, helping BYTE grow its community and build lasting connections with students passionate about tech.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-growth-001'],
    email: 'nyra.thakur@torontomu.ca'
  },
  {
    id: 'growth-assoc-002',
    name: 'Abanshaji Lukose',
    position: 'Growth Associate',
    roleDescription: 'Drives member acquisition and engagement strategies, helping BYTE grow its community and build lasting connections with students passionate about tech.',
    profilePicUrl: '/images/BYTE Website - Member Photos/abanshaji_lukose.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-growth-001'],
    email: 'abanshaji.lukose@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/abanshaji/'
  },
  {
    id: 'finance-assoc-001',
    name: 'Umar Muhammad',
    position: 'VP of Finance',
    roleDescription: 'Manages BYTE\'s budget and financial strategy, ensuring resources are allocated effectively to support our events, projects, and growth initiatives.',
    profilePicUrl: '/images/BYTE Website - Member Photos/umar_muhammad.jpeg',
    rank: 80,
    categories: ['Strategic Team'],
    connections: ['pres-001'],
    email: 'u1muhammad@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/umarmoe/'
  },
  {
    id: 'finance-assoc-002',
    name: 'Angelina Tibayan',
    position: 'Finance Associate',
    roleDescription: 'Supports BYTE\'s financial operations, assisting with budgeting, expense tracking, and ensuring our resources are used effectively.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Angelina_Tibayan.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-finance-001'],
    email: 'angelina.tibayan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/angelina-tibayan/'
  },
  {
    id: 'operations-assoc-002',
    name: 'Sabesen Pathmanathan',
    position: 'Operations Associate',
    roleDescription: 'Keeps BYTE\'s internal operations running smoothly, managing logistics and administrative tasks that power our day-to-day activities.',
    profilePicUrl: '/images/BYTE Website - Member Photos/sabesen_pathmanathan.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-operations-001'],
    email: 'sabesen.pathmanathan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/sabesen-pathmanathan/'
  },
  {
    id: 'corp-rel-assoc-002',
    name: 'Aayan Areejo',
    position: 'Corporate Relations Associate',
    roleDescription: 'Builds partnerships with industry sponsors and companies, securing opportunities and resources that benefit BYTE members and our tech community.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Aayan_Areejo.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-finance-001'],
    email: 'aayan.areejo@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/aayanareejo/'
  },
  {
    id: 'digital-media-mgr-001',
    name: 'Karunya Purohit',
    position: 'VP of Marketing',
    roleDescription: 'Shapes BYTE\'s brand and voice, crafting compelling content and campaigns that showcase our events, projects, and community across all platforms.',
    profilePicUrl: '/images/BYTE Website - Member Photos/karunya.jpg',
    rank: 80,
    categories: ['Strategic Team'],
    connections: ['pres-001'],
    email: 'karunya.purohit@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/karunya-purohit-288540328/'
  },
  {
    id: 'hr-mgr-001',
    name: 'Chris Ahn',
    position: 'Advisor',
    roleDescription: 'Oversaw BYTE\'s human resources and team culture as HR Manager, managing recruitment and member relations. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Chris_Ahn.jpg',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'HR Manager',
    connections: ['vp-operations-001'],
    email: 'christopher.ahn@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/chris-ahn1/'
  },

  // Technical Team Members (not in Leadership)
  {
    id: 'proj-exp-lead-001',
    name: 'Rayan Roshan',
    position: 'Advisor',
    roleDescription: 'Led BYTE\'s engineering efforts as VP of Technology, guiding technical teams to build cutting-edge projects. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Rayan_Roshan.jpg',
    rank: 80,
    categories: ['Advisors'],
    previousRole: 'VP of Technology',
    connections: ['head-tech-001', 'vp-tech-001'],
    email: 'rayan.roshan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/rayan-roshan/'
  },
  {
    id: 'dir-frontend-001',
    name: 'Johan Philip',
    position: 'Advisor',
    roleDescription: 'Led BYTE\'s frontend development as Director of Frontend Engineering, building polished interfaces and mentoring engineers in modern web technologies. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/johan_philip.jpg',
    rank: 70,
    categories: ['Advisors'],
    previousRole: 'Director of Frontend Engineering',
    connections: ['dir-frontend-001'],
    email: 'johan.philip@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/johanbphilip/'
  },
  {
    id: 'frontend-eng-003',
    name: 'Stephen Nguyen',
    position: 'Frontend Engineer',
    roleDescription: 'Builds responsive and interactive web experiences for BYTE\'s projects, turning designs into polished, user-friendly interfaces.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 50,
    categories: ['Technical Team'],
    connections: ['dir-frontend-001'],
    email: 'stephen1.nguyen@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/stphenguy/'
  },
  {
    id: 'dir-aiml-001',
    name: 'Nancy Maliackel',
    position: 'Advisor',
    roleDescription: 'Led BYTE\'s AI and machine learning initiatives as Director of AI/ML Engineering, guiding projects that push the boundaries of innovation. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 70,
    categories: ['Advisors'],
    previousRole: 'Director of AI/ML Engineering',
    connections: ['dir-ai-001'],
    email: 'nancy.maliackel@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/nancy-maliackel/'
  },
  {
    id: 'backend-eng-001',
    name: 'Maha Baig',
    position: 'Backend Engineer',
    roleDescription: 'Builds robust server-side systems and APIs for BYTE\'s projects, ensuring our applications are fast, secure, and scalable.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 50,
    categories: ['Technical Team'],
    connections: ['dir-backend-001'],
    email: 'Maha1.baig@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/maha-baig-79752b292/'
  },
  {
    id: 'backend-eng-003',
    name: 'Srushti Patel',
    position: 'Backend Engineer',
    roleDescription: 'Builds robust server-side systems and APIs for BYTE\'s projects, ensuring our applications are fast, secure, and scalable.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 50,
    categories: ['Technical Team'],
    connections: ['dir-backend-001'],
    email: 'srushti.patel@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/srushti-patel1/'
  },
  {
    id: 'backend-eng-002',
    name: 'Elena Kim',
    position: 'Advisor',
    roleDescription: 'Led BYTE\'s backend development as Director of Backend Engineering, building robust server-side systems and mentoring engineers. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/elena_kim.JPG',
    rank: 70,
    categories: ['Advisors'],
    previousRole: 'Director of Backend Engineering',
    connections: ['dir-backend-001'],
    email: 'e15kim@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/elenanakim/'
  },
  
  // New hires
  {
    id: 'marketing-assoc-005',
    name: 'Bianca Tetcu',
    position: 'Marketing Associate',
    roleDescription: 'Creates engaging content and graphics that communicate BYTE\'s message, helping spread the word about our events and initiatives to the TMU community.',
    profilePicUrl: '/images/BYTE Website - Member Photos/bianca.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-marketing-001'],
    email: 'btetcu@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/biancatetcu/'
  },
  {
    id: 'social-media-mgr-001',
    name: 'Laboni Saha',
    position: 'Social Media Manager',
    roleDescription: 'Manages BYTE\'s social media presence, growing our online community and keeping members engaged with timely, on-brand content.',
    profilePicUrl: '/images/BYTE Website - Member Photos/laboni_saha.jpg',
    rank: 80,
    categories: ['Strategic Team'],
    connections: ['vp-marketing-001'],
    email: 'laboni.saha@torontomu.ca',
    linkedInUrl : 'https://www.linkedin.com/in/laboni-saha0721?utm_source=share_via&utm_content=profile&utm_medium=member_ios'
  },
  {
    id: 'operations-assoc-003',
    name: 'Sarah Khan',
    position: 'Operations Associate',
    roleDescription: 'Keeps BYTE\'s internal operations running smoothly, managing logistics and administrative tasks that power our day-to-day activities.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-operations-001'],
    email: 's71khan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/sarahkhan00/'
  },
  {
    id: 'events-assoc-004',
    name: 'Ronyth Buenaventura',
    position: 'Events Associate',
    roleDescription: 'Helps bring BYTE\'s events to life, handling logistics and coordination to ensure every workshop, hackathon, and networking session runs seamlessly.',
    profilePicUrl: '/images/BYTE Website - Member Photos/ronyth.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-events-001'],
    email: 'ronyth.buenaventura@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/ronythbuenaventura'
  },
  {
    id: 'exec-admin-001',
    name: 'Minnah Hussain',
    position: 'Advisor',
    roleDescription: 'Supported BYTE\'s leadership team as Executive Administrator, keeping executive operations organized and running smoothly. Now advises the current team as an advisor.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 85,
    categories: ['Advisors'],
    previousRole: 'Executive Administrator',
    connections: ['pres-001', 'cos-001'],
    email: 'minnah.hussain@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/minnah-hussain/'
  },
  {
    id: 'corp-rel-assoc-003',
    name: 'Yerin Kim',
    position: 'Corporate Relations Associate',
    roleDescription: 'Builds partnerships with industry sponsors and companies, securing opportunities and resources that benefit BYTE members and our tech community.',
    profilePicUrl: '/images/BYTE Website - Member Photos/yerin.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-finance-001'],
    email: 'yerin.kim@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/yerin-kim24/'
  },
  {
    id: 'frontend-eng-004',
    name: 'Rhea Braich',
    position: 'Director of AI/ML Engineering',
    roleDescription: 'Leads BYTE\'s AI and machine learning initiatives, exploring cutting-edge technologies and guiding projects that push the boundaries of innovation.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 70,
    categories: ['Technical Team'],
    connections: ['pres-001'],
    email: 'rhea.braich@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/rhea-braich06/'
  },
  {
    id: 'events-assoc-005',
    name: 'Evan Roy-DiClemente',
    position: 'Events Associate',
    roleDescription: 'Helps bring BYTE\'s events to life, handling logistics and coordination to ensure every workshop, hackathon, and networking session runs seamlessly.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-events-001'],
    email: 'eroydiclemente@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/evan-roy-diclemente/'
  },
  {
    id: 'events-assoc-006',
    name: 'Po Po Thit',
    position: 'VP of Events',
    roleDescription: 'Plans and executes BYTE\'s signature events, from workshops to networking nights, creating memorable experiences that bring the TMU tech community together.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Po_Po_Thit.jpg',
    rank: 80,
    categories: ['Strategic Team'],
    connections: ['pres-001'],
    email: 'pthit@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/popothit/'
  },
  {
    id: 'corp-rel-assoc-004',
    name: 'Aleena Zaidi',
    position: 'Corporate Relations Associate',
    roleDescription: 'Builds partnerships with industry sponsors and companies, securing opportunities and resources that benefit BYTE members and our tech community.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-corp-rel-001'],
    email: 'aleena.zaidi@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/aleena-zaidi-1449133a7/'
  },
  {
    id: 'aiml-eng-002',
    name: 'Shawn Truong',
    position: 'AI/ML Engineer',
    roleDescription: 'Develops machine learning models and AI solutions for BYTE\'s projects, applying data science techniques to solve real-world problems.',
    profilePicUrl: '/images/BYTE Website - Member Photos/technology_image_default.jpg',
    rank: 50,
    categories: ['Technical Team'],
    connections: ['dir-aiml-001'],
    email: 'shawn.truong@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/shawntruong/'
  },
  {
    id: 'operations-assoc-004',
    name: 'Hussein Barakat',
    position: 'Operations Associate',
    roleDescription: 'Keeps BYTE\'s internal operations running smoothly, managing logistics and administrative tasks that power our day-to-day activities.',
    profilePicUrl: '/images/BYTE Website - Member Photos/Hussein_Barakat.png',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-operations-001'],
    email: 'hbarakat@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/hussein-barakat-07a67a203/'
  },
  {
    id: 'photographer-001',
    name: 'Ajmain Hyder',
    position: 'Photographer',
    roleDescription: 'Captures BYTE\'s events and community on camera, building the visual archive that brings our workshops, hackathons, and socials to life long after they wrap.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-marketing-001'],
    email: 'ajmain.hyder@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/ajhdr'
  },
  {
    id: 'community-assoc-001',
    name: 'Ansugan Subramaniam',
    position: 'Community Associate',
    roleDescription: 'Builds and nurtures BYTE\'s member community, running the everyday touchpoints that keep students connected, welcomed, and coming back.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-growth-001'],
    email: 'ansugan.subramaniam@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/ansugan-subramaniam'
  },
  {
    id: 'graphic-designer-001',
    name: 'Ranjit Khela',
    position: 'Graphic Designer',
    roleDescription: 'Designs the visual identity behind BYTE\'s events and campaigns, turning ideas into the posters, graphics, and brand assets our community sees first.',
    profilePicUrl: '/images/BYTE Website - Member Photos/ranjit.jpeg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-marketing-001'],
    email: 'rkhela@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/ranjit-khela-a697292b1'
  },
  {
    id: 'finance-assoc-003',
    name: 'Hasti Inanlooyeganji',
    position: 'Finance Associate',
    roleDescription: 'Supports BYTE\'s financial operations, assisting with budgeting, expense tracking, and ensuring our resources are used effectively.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-finance-001'],
    email: 'Hasti.Inanlooyeganji@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/hasti-inanlooyeganji-a29962365'
  },
  {
    id: 'community-assoc-002',
    name: 'Asal Rajabzadeh',
    position: 'Community Associate',
    roleDescription: 'Builds and nurtures BYTE\'s member community, running the everyday touchpoints that keep students connected, welcomed, and coming back.',
    profilePicUrl: '/images/BYTE Website - Member Photos/strategy_image_default.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-growth-001'],
    email: 'asal.rajabzadeh@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/asal-rajabzadeh-a819202a7'
  },
  {
    id: 'backend-eng-004',
    name: 'Xena Patel',
    position: 'Director of Backend Engineering',
    roleDescription: 'Leads BYTE\'s backend development, building robust server-side systems and APIs while mentoring engineers to ensure our applications are fast, secure, and scalable.',
    profilePicUrl: '/images/BYTE Website - Member Photos/xena_patel.jpg',
    rank: 70,
    categories: ['Technical Team'],
    connections: ['pres-001'],
    email: 'xena.patel@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/xena-patel-b13a0533b'
  },
  {
    id: 'graphic-designer-002',
    name: 'Arwen Phan',
    position: 'Graphic Designer',
    roleDescription: 'Designs the visual identity behind BYTE\'s events and campaigns, turning ideas into the posters, graphics, and brand assets our community sees first.',
    profilePicUrl: '/images/BYTE Website - Member Photos/arwenphan-photo.jpg',
    rank: 60,
    categories: ['Strategic Team'],
    connections: ['vp-marketing-001'],
    email: 'phuong.phan@torontomu.ca',
    linkedInUrl: 'https://www.linkedin.com/in/arwen-phan-69aa02334'
  }
]

// Transform the flat member list into categorized structure
// This function groups members by their categories
function getMembersForCategory(categoryName: string): Member[] {
  return allTeamMembers
    .filter(member => member.categories.includes(categoryName))
    .sort((a, b) => b.rank - a.rank) // Sort by rank descending
}

// Export the categorized data structure for use in components
export const meetTheTeamData: TeamCategory[] = [
  {
    categoryName: 'Leadership',
    members: getMembersForCategory('Leadership')
  },
  {
    categoryName: 'Strategic Team',
    members: getMembersForCategory('Strategic Team')
  },
  {
    categoryName: 'Technical Team',
    members: getMembersForCategory('Technical Team')
  },
  {
    categoryName: 'Advisors',
    members: getMembersForCategory('Advisors')
  }
]

// export const projectContributorsData: TeamCategory[] = [
//   {
//     categoryName: 'Core Team',
//     members: [
//       {
//         id: 'core-001',
//         name: 'Alex Chen',
//         position: 'Lead Developer',
//         profilePicUrl: 'https://picsum.photos/200/200?random=15',
//         rank: 90,
//         categories: ['Core Team']
//       },
//       {
//         id: 'core-002',
//         name: 'Sarah Johnson',
//         position: 'Architecture Lead',
//         profilePicUrl: 'https://picsum.photos/200/200?random=16',
//         rank: 85,
//         categories: ['Core Team']
//       },
//       {
//         id: 'core-003',
//         name: 'Marcus Rodriguez',
//         position: 'Security Lead',
//         profilePicUrl: 'https://picsum.photos/200/200?random=17',
//         rank: 80,
//         categories: ['Core Team']
//       }
//     ]
//   },
//   {
//     categoryName: 'Inner Team',
//     members: [
//       {
//         id: 'inner-001',
//         name: 'Emily Zhang',
//         position: 'Backend Developer',
//         profilePicUrl: 'https://picsum.photos/200/200?random=18',
//         rank: 60,
//         categories: ['Inner Team']
//       },
//       {
//         id: 'inner-002',
//         name: 'David Park',
//         position: 'Frontend Developer',
//         profilePicUrl: 'https://picsum.photos/200/200?random=19',
//         rank: 60,
//         categories: ['Inner Team']
//       },
//       {
//         id: 'inner-003',
//         name: 'Lisa Wang',
//         position: 'AI Specialist',
//         profilePicUrl: 'https://picsum.photos/200/200?random=20',
//         rank: 55,
//         categories: ['Inner Team']
//       },
//       {
//         id: 'inner-004',
//         name: 'James Kim',
//         position: 'DevOps Engineer',
//         profilePicUrl: 'https://picsum.photos/200/200?random=21',
//         rank: 55,
//         categories: ['Inner Team']
//       }
//     ]
//   },
//   {
//     categoryName: 'Solo Developer',
//     members: [
//       {
//         id: 'solo-001',
//         name: 'Sophia Martinez',
//         position: 'Independent Contributor',
//         profilePicUrl: 'https://picsum.photos/200/200?random=22',
//         rank: 50,
//         categories: ['Solo Developer']
//       },
//       {
//         id: 'solo-002',
//         name: 'Ryan Thompson',
//         position: 'Open Source Contributor',
//         profilePicUrl: 'https://picsum.photos/200/200?random=23',
//         rank: 45,
//         categories: ['Solo Developer']
//       },
//       {
//         id: 'solo-003',
//         name: 'Anna Petrov',
//         position: 'Research Contributor',
//         profilePicUrl: 'https://picsum.photos/200/200?random=24',
//         rank: 45,
//         categories: ['Solo Developer']
//       }

//     ]
//   }
// ]
