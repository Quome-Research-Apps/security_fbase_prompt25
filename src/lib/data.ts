export type User = {
  id: string;
  name: string;
  headline: string;
  avatarId: string;
  connections: number;
  profileViews: number;
  about: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  companyId: string;
  duration: string;
  description: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  duration: string;
};

export type Skill = {
  id: string;
  name: string;
  endorsements: number;
};

export type Post = {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  imageId?: string;
};

export type Job = {
    id: string;
    title: string;
    company: string;
    companyId: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract';
    postedAt: string;
    description: string;
    applicants: number;
};

export type Company = {
    id: string;
    name: string;
    tagline: string;
    logoId: string;
    about: string;
    website: string;
    industry: string;
    companySize: string;
    headquarters: string;
    founded: number;
    employees: string[];
};


export const currentUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  headline: 'Full Stack Engineer at TechCorp',
  avatarId: 'user-1',
  connections: 580,
  profileViews: 120,
  about: "Passionate Full Stack Engineer with 5+ years of experience in building scalable web applications. Proficient in React, Node.js, and cloud technologies. Always eager to learn and collaborate on exciting projects.",
  experience: [
    { id: 'exp-1', title: 'Full Stack Engineer', company: 'TechCorp', companyId: 'company-1', duration: 'Jan 2022 - Present', description: 'Developing and maintaining web applications using React and Node.js.' },
    { id: 'exp-2', title: 'Frontend Developer', company: 'Innovate LLC', companyId: 'company-2', duration: 'Jun 2019 - Dec 2021', description: 'Built responsive user interfaces for various clients.' },
  ],
  education: [
    { id: 'edu-1', institution: 'State University', degree: 'Bachelor of Science in Computer Science', duration: '2015 - 2019' },
  ],
  skills: [
    { id: 'skill-1', name: 'React', endorsements: 42 },
    { id: 'skill-2', name: 'Node.js', endorsements: 35 },
    { id: 'skill-3', name: 'TypeScript', endorsements: 28 },
    { id: 'skill-4', name: 'GraphQL', endorsements: 19 },
  ]
};

export const suggestions: Omit<User, 'connections' | 'profileViews' | 'about' | 'experience' | 'education' | 'skills'>[] = [
  { id: 'user-2', name: 'Jane Smith', headline: 'Product Manager at Webify', avatarId: 'user-2' },
  { id: 'user-3', name: 'Sam Wilson', headline: 'UX Designer at CreativeMinds', avatarId: 'user-3' },
  { id: 'user-4', name: 'Chris Lee', headline: 'Data Scientist at DataDriven Inc.', avatarId: 'user-4' },
  { id: 'user-5', name: 'Patricia Williams', headline: 'Marketing Director at Growth Co.', avatarId: 'user-5' },
];

export const connectionRequests = [
    { id: 'user-2', name: 'Jane Smith', headline: 'Product Manager at Webify', avatarId: 'user-2' },
    { id: 'user-3', name: 'Sam Wilson', headline: 'UX Designer at CreativeMinds', avatarId: 'user-3' },
];

export const posts: Post[] = [
  {
    id: 'post-1',
    authorId: 'user-2',
    content: "Excited to share that we've launched a new feature at Webify that will revolutionize how users interact with our platform. Huge thanks to the entire team for their hard work!",
    timestamp: '2h ago',
    likes: 128,
    comments: 15,
    imageId: 'post-1',
  },
  {
    id: 'post-2',
    authorId: 'user-3',
    content: "Just published an article on 'The Principles of User-Centric Design'. Would love to hear your thoughts and feedback. #UX #DesignThinking",
    timestamp: '1d ago',
    likes: 256,
    comments: 42,
    imageId: 'post-2',
  },
];

export const jobs: Job[] = [
    {
        id: 'job-1',
        title: 'Senior Frontend Developer',
        company: 'TechCorp',
        companyId: 'company-1',
        location: 'San Francisco, CA',
        type: 'Full-time',
        postedAt: '2d ago',
        applicants: 42,
        description: 'We are looking for an experienced Frontend Developer to join our team. Responsibilities include developing new user-facing features, building reusable components, and optimizing applications for maximum speed and scalability.'
    },
    {
        id: 'job-2',
        title: 'Backend Engineer',
        company: 'Innovate LLC',
        companyId: 'company-2',
        location: 'New York, NY (Remote)',
        type: 'Full-time',
        postedAt: '5d ago',
        applicants: 78,
        description: 'Innovate LLC is seeking a Backend Engineer to design and implement server-side logic. You will work with our team to build robust APIs and manage our database infrastructure.'
    },
    {
        id: 'job-3',
        title: 'UI/UX Designer',
        company: 'CreativeMinds',
        companyId: 'company-3',
        location: 'Austin, TX',
        type: 'Contract',
        postedAt: '1w ago',
        applicants: 15,
        description: 'Join CreativeMinds as a UI/UX Designer to create engaging and intuitive user experiences. You will be responsible for the entire design process, from user research to final visual design.'
    },
];
