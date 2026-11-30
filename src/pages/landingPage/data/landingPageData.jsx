import {
  CompanyIcon,
  MatchingIcon,
  StudentIcon,
  UniversityIcon,
} from "../../../components/landing/LandingIcons";

export const navigationLinks = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How It Works" },
  { id: "universities", label: "For Universities" },
  { id: "companies", label: "For Companies" },
  { id: "faq", label: "FAQ" },
];

export const statsCards = [
  {
    number: "2,847",
    label: "Active Internships",
    dotColor: "#2563EB",
    rotation: "2.5deg",
  },
  {
    number: "412",
    label: "Partner Companies",
    dotColor: "#F97316",
    rotation: "0deg",
  },
  {
    number: "94%",
    label: "Completion Rate",
    dotColor: "#10B981",
    rotation: "-2.5deg",
  },
];

export const floatingNotifications = [
  {
    title: "New Internship",
    iconPath:
      "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    position: "-top-4 left-6",
    rotation: "rotate-3",
    animation: "animate-float",
  },
  {
    title: "New Task",
    iconPath:
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    position: "top-2 left-[320px] hidden md:flex",
    rotation: "-rotate-2",
    animation: "animate-float-reverse",
  },
  {
    title: "New Notification",
    iconPath:
      "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    position: "-bottom-4 right-16",
    rotation: "rotate-2",
    animation: "animate-float-slow",
  },
  {
    title: "New Message",
    iconPath:
      "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    position: "-top-3 right-6",
    rotation: "-rotate-3",
    animation: "animate-float",
  },
];

export const overviewCards = [
  {
    id: "students",
    icon: StudentIcon,
    title: "For Students",
    description:
      "Discover internships, track applications, and build verified training records — all from one dashboard.",
    delay: 0,
  },
  {
    id: "universities",
    icon: UniversityIcon,
    title: "For Universities",
    description:
      "Monitor student placements, validate training hours, and ensure curriculum compliance in real time.",
    delay: 120,
  },
  {
    id: "companies",
    icon: CompanyIcon,
    title: "For Companies",
    description:
      "Post openings, review qualified candidates, and manage interns through a streamlined hiring funnel.",
    delay: 240,
  },
];

export const features = [
  {
    icon: <MatchingIcon className="w-12 h-12" />,
    title: "Smart Internship Matching",
    description:
      "AI-assisted matching connects students to the most relevant openings based on skills and specialization.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#EBF8F3] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#1D936C]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
    ),
    title: "Real-Time Application Tracking",
    description:
      "Students and supervisors follow every step of the application — from submitted to approved.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#F1ECF4] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#A019D6]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      </div>
    ),
    title: "Digital Verification",
    description:
      "Upload and verify university ID and student documents securely, with instant validation feedback.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFF3E9] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#F89516]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 00-2 2h2a2 2 0 00-2-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      </div>
    ),
    title: "Progress Analytics",
    description:
      "Universities and companies get dashboards showing placement rates, hours logged, and outcomes.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFEFEC] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#EF3939]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
      </div>
    ),
    title: "Automated Notifications",
    description:
      "Stay informed with smart alerts for deadlines, approvals, and status changes — no manual follow-up.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#EBF8F5] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#0077E6]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      </div>
    ),
    title: "Certification & Reporting",
    description:
      "Generate official completion certificates and exportable reports for academic credit requirements.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#EAF4FF] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#1430CF]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      </div>
    ),
    title: "Data Security & Privacy",
    description:
      "Enterprise-grade encryption and strict access controls keep every student, university, and company record private and protected.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#F4EDFF] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#A019D6]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      </div>
    ),
    title: "AI-Powered Recommendations",
    description:
      "Smart, AI-driven suggestions guide students toward the internships and companies that best fit their profile.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFFECE] rounded-2xl flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#F3D300]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>
    ),
    title: "Built-In Chat, Ratings & Activity Feed",
    description:
      "Message supervisors directly, rate completed tasks, and follow a live activity feed for every internship in progress.",
  },
];

export const steps = [
  {
    number: 1,
    title: "Sign Up",
    description: "Create your account as a student, university, or company.",
  },
  {
    number: 2,
    title: "Set Up Profile",
    description: "Complete your profile with skills, interests, and documents.",
  },
  {
    number: 3,
    title: "Get Matched",
    description: "Receive AI-powered recommendations and apply to internships.",
  },
  {
    number: 4,
    title: "Track & Graduate",
    description: "Monitor progress, get feedback, and earn your certificate.",
  },
];

export const faqs = [
  {
    question: "Is Tadreeby free for students?",
    answer:
      "Yes, completely free. Students can create an account, browse internships, and apply without any cost.",
  },
  {
    question: "Which universities are currently partnered with Tadreeby?",
    answer:
      "We are partnered with 9 universities across Palestine, including Al-Quds University, Birzeit University, and An-Najah National University.",
  },
  {
    question: "How long does account verification take?",
    answer: "Most accounts are verified within 24 hours during business days.",
  },
  {
    question: "Can companies post multiple internship openings at once?",
    answer:
      "Yes, companies can post unlimited openings and manage them from a single dashboard.",
  },
  {
    question: "What happens after I complete my internship?",
    answer:
      "You receive a verified digital certificate and a detailed performance report, shareable on your professional profile.",
  },
  {
    question:
      "What documents do universities and companies need to join Tadreeby?",
    answer:
      "Universities need an official accreditation letter, a signed partnership agreement, and the contact details of a designated training coordinator. Companies need a valid commercial registration, a signed MOU with Tadreeby, and at least one assigned supervisor account to manage incoming interns.",
  },
];

export const benefitsCards = [
  {
    id: "universities",
    icon: UniversityIcon,
    title: "For Universities",
    borderColor: "border-blue-200",
    iconColor: "text-[#1677FF]",
    checkColor: "text-blue-600",
    delay: 0,
    features: [
      "Streamline internship coordination across departments",
      "Real-time tracking of student progress and hours",
      "Automated compliance reporting for accreditation",
      "Customizable training plans aligned with your curriculum",
    ],
  },
  {
    id: "companies",
    icon: CompanyIcon,
    title: "For Companies",
    borderColor: "border-orange-200",
    iconColor: "text-[#F97316]",
    checkColor: "text-orange-500",
    delay: 100,
    features: [
      "Post unlimited internship openings with ease",
      "Access a curated pool of qualified student talent",
      "Manage applications, interviews, and onboarding",
      "Track intern performance and provide feedback",
    ],
  },
];
