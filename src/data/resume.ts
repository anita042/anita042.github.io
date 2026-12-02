export interface WorkEntry {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  /** Path to a logo image in /public, or empty to show `icon` instead. */
  logoUrl: string;
  /** Icon name from src/lib/icons-map.tsx, used when there is no logo. */
  icon?: string;
  start: string;
  end: string;
  description: string;
}

export interface EducationEntry {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  icon?: string;
  start: string;
  end: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  href: string;
  date: string;
  description: string;
  logoUrl?: string;
  icon?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ResumeData {
  personal: {
    name: string;
    nameHindi: string;
    initials: string;
    description: string;
    summary: string;
    avatar: string;
    location: string;
    locationUrl: string;
  };
  skills: {
    name: string;
    icon: string;
  }[];
  languages: string[];
  navbar: {
    href: string;
    icon: string;
    label: string;
  }[];
  contact: {
    email: string;
    social: Record<string, SocialLink>;
  };
  work: WorkEntry[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
}

export const resume: ResumeData = {
  personal: {
    name: "Anita Kumari",
    nameHindi: "अनिता कुमारी",
    initials: "AK",
    description:
      "Head Teacher of a government primary school in Muzaffarpur, Bihar. Teaching young children to read, write and count since 2013.",
    summary:
      "I am the Head Teacher (Pradhan Shikshak) of [P.S. Sain Chapra Dewanand](/#work), a government primary school in Kanti block of Muzaffarpur district. I was selected for the post through the Bihar Public Service Commission and took charge in July 2025.\n\nBefore that I spent almost twelve years as a Block Teacher at the government middle school in Basatpur Sherna, also in Kanti, teaching Classes 1 to 5.\n\nI did my schooling and Intermediate (Science) in Motihari, passing both in First Division, and then completed a B.A. (Honours) in History from B.R.A. Bihar University. Years later, while teaching, I went back to History and earned my M.A. in First Division from L.N. Mithila University. I qualified the Bihar Elementary Teacher Eligibility Test (BETET) for both primary and upper-primary levels in 2012, joined government service the next year, and completed my [D.El.Ed.](/#education) in First Division while teaching full time.\n\nThe part of teaching I care about most is the foundation: a child reading their first sentence, solving their first sum, and feeling at home in a classroom.",
    avatar: "/me.jpg",
    location: "Muzaffarpur, Bihar, India",
    locationUrl: "https://www.google.com/maps/place/Muzaffarpur,+Bihar",
  },
  skills: [
    { name: "School Leadership & Administration", icon: "leadership" },
    { name: "Primary Teaching (Classes 1–5)", icon: "school" },
    { name: "Child Development & Psychology", icon: "child" },
    { name: "Classroom Management", icon: "users" },
    { name: "Hindi", icon: "book" },
    { name: "English", icon: "languages" },
    { name: "Mathematics", icon: "math" },
    { name: "Social Science & EVS", icon: "globe" },
    { name: "ICT in Education", icon: "computer" },
    { name: "Yoga & Health Education", icon: "health" },
  ],
  languages: ["Hindi", "English"],
  navbar: [{ href: "/", icon: "home", label: "Home" }],
  contact: {
    email: "anitagupta9973468001@gmail.com",
    social: {
      linkedin: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anitakumari042/",
        icon: "linkedin",
      },
      x: {
        name: "X",
        url: "https://x.com/anitakumari42",
        icon: "x",
      },
      github: {
        name: "GitHub",
        url: "https://github.com/anita042",
        icon: "github",
      },
      email: {
        name: "Send Email",
        url: "mailto:anitagupta9973468001@gmail.com",
        icon: "email",
      },
    },
  },
  work: [
    {
      company: "P.S. Sain Chapra Dewanand (Hindi)",
      href: "https://state.bihar.gov.in/educationbihar/",
      badges: ["BPSC", "Govt. of Bihar"],
      location: "Kanti, Muzaffarpur, Bihar",
      title: "Head Teacher (Pradhan Shikshak)",
      logoUrl: "/logos/bihar.png",
      icon: "school",
      start: "Jul 2025",
      end: "Present",
      description:
        "I lead a government primary school (Classes 1–5, founded in 1956) in Kanti block, Muzaffarpur, responsible for its day-to-day running, its teachers and its students.\n\nI was selected through the Bihar Public Service Commission's Head Teacher (Pradhan Shikshak) recruitment exam, written in June 2024 with results in November 2024, as part of the state's first batch of about 35,000 BPSC-selected head teachers for primary schools. I joined on 21 July 2025.",
    },
    {
      company: "Govt. Middle School, Basatpur Sherna",
      href: "https://state.bihar.gov.in/educationbihar/",
      badges: ["Govt. of Bihar"],
      location: "Sherna, Kanti, Muzaffarpur, Bihar",
      title: "Block Teacher (Prakhand Shikshika) · Classes 1–5",
      logoUrl: "/logos/bihar.png",
      icon: "school",
      start: "Aug 2013",
      end: "Jul 2025",
      description:
        "For almost twelve years I taught all general subjects to Classes 1 to 5 at Rajkiya Madhya Vidyalaya, Basatpur Sherna, a government school for Classes 1–8 founded in 1950.\n\nI was appointed in 2013 through the third elementary teacher recruitment round (2012–13) under the Bihar Elementary Teacher (Employment and Service Conditions) Rules, 2012, selected on BETET merit by the Block Employment Committee, Kanti. In March 2024 the District Education Office, Muzaffarpur certified more than 8 years of continuous service, which made me eligible to apply for the Head Teacher post.",
    },
  ],
  education: [
    {
      school: "Lalit Narayan Mithila University, Darbhanga",
      href: "https://en.wikipedia.org/wiki/Lalit_Narayan_Mithila_University",
      degree:
        "M.A. History · Directorate of Distance Education · First Division",
      logoUrl: "/logos/lnmu.png",
      icon: "education",
      start: "2018",
      end: "2020",
    },
    {
      school: "Bihar School Examination Board, Patna",
      href: "https://biharboardonline.com/",
      degree: "Diploma in Elementary Education (D.El.Ed.) · First Division",
      logoUrl: "/logos/bseb.png",
      icon: "education",
      start: "2015",
      end: "2017",
    },
    {
      school: "Shyamnandan Sahay (S.N.S.) College, Muzaffarpur",
      href: "http://snsmahavidyalaya.com/",
      degree:
        "B.A. (Honours) History, B.R.A. Bihar University · Subsidiary: Political Science, Psychology",
      logoUrl: "/logos/sns-college.png",
      icon: "education",
      start: "1994",
      end: "2000",
    },
    {
      school: "Dr. S.K. Sinha Women's College, Motihari",
      href: "https://www.drskswcollege.com/",
      degree:
        "Intermediate (Science) · Bihar Intermediate Education Council · First Division",
      logoUrl: "/logos/dr-sks-womens-college.png",
      icon: "book",
      start: "1992",
      end: "1994",
    },
    {
      school: "Prabhawati Gupta Girls High School, Motihari",
      href: "",
      degree:
        "Matriculation (Class 10) · Bihar School Examination Board · First Division",
      logoUrl: "/logos/bseb.png",
      icon: "book",
      start: "",
      end: "1992",
    },
  ],
  certifications: [
    {
      title: "BPSC Head Teacher (Pradhan Shikshak) Recruitment",
      issuer: "Bihar Public Service Commission",
      href: "https://bpsc.bihar.gov.in/",
      date: "Nov 2024",
      description:
        "Selected for the post of Head Teacher for government primary schools in Bihar.",
      logoUrl: "/logos/bihar.png",
      icon: "certificate",
    },
    {
      title: "Bihar Elementary Teacher Eligibility Test (BETET) 2011",
      issuer: "Bihar School Examination Board, Patna",
      href: "https://biharboardonline.com/",
      date: "May 2012",
      description:
        "Qualified both papers: Paper I for primary classes (1–5) and Paper II for upper-primary classes (6–8) in Social Science.",
      logoUrl: "/logos/bseb.png",
      icon: "certificate",
    },
  ],
};
