import {
  CompanyIcon,
  MatchingIcon,
  StudentIcon,
  UniversityIcon,
  ClockIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  BellIcon,
  ShieldCheckBlueIcon,
  LockIcon,
  LightbulbIcon,
  ChatIcon,
  BuildingIcon,
  ClipboardIcon,
  BellBlueIcon,
  ChatBlueIcon,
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
    Icon: BuildingIcon,
    position: "-top-4 left-6",
    rotation: "rotate-3",
    animation: "animate-float",
  },
  {
    title: "New Task",
    Icon: ClipboardIcon,
    position: "top-2 left-[320px] hidden md:flex",
    rotation: "-rotate-2",
    animation: "animate-float-reverse",
  },
  {
    title: "New Notification",
    Icon: BellBlueIcon,
    position: "-bottom-4 right-16",
    rotation: "rotate-2",
    animation: "animate-float-slow",
  },
  {
    title: "New Message",
    Icon: ChatBlueIcon,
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
        <ClockIcon className="w-6 h-6 text-[#1D936C]" />
      </div>
    ),
    title: "Real-Time Application Tracking",
    description:
      "Students and supervisors follow every step of the application — from submitted to approved.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#F1ECF4] rounded-2xl flex items-center justify-center">
        <ShieldCheckIcon className="w-6 h-6 text-[#A019D6]" />
      </div>
    ),
    title: "Digital Verification",
    description:
      "Upload and verify university ID and student documents securely, with instant validation feedback.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFF3E9] rounded-2xl flex items-center justify-center">
        <ChartBarIcon className="w-6 h-6 text-[#F89516]" />
      </div>
    ),
    title: "Progress Analytics",
    description:
      "Universities and companies get dashboards showing placement rates, hours logged, and outcomes.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFEFEC] rounded-2xl flex items-center justify-center">
        <BellIcon className="w-6 h-6 text-[#EF3939]" />
      </div>
    ),
    title: "Automated Notifications",
    description:
      "Stay informed with smart alerts for deadlines, approvals, and status changes — no manual follow-up.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#EBF8F5] rounded-2xl flex items-center justify-center">
        <ShieldCheckBlueIcon className="w-6 h-6 text-[#0077E6]" />
      </div>
    ),
    title: "Certification & Reporting",
    description:
      "Generate official completion certificates and exportable reports for academic credit requirements.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#EAF4FF] rounded-2xl flex items-center justify-center">
        <LockIcon className="w-6 h-6 text-[#1430CF]" />
      </div>
    ),
    title: "Data Security & Privacy",
    description:
      "Enterprise-grade encryption and strict access controls keep every student, university, and company record private and protected.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#F4EDFF] rounded-2xl flex items-center justify-center">
        <LightbulbIcon className="w-6 h-6 text-[#A019D6]" />
      </div>
    ),
    title: "AI-Powered Recommendations",
    description:
      "Smart, AI-driven suggestions guide students toward the internships and companies that best fit their profile.",
  },
  {
    icon: (
      <div className="w-12 h-12 bg-[#FFFECE] rounded-2xl flex items-center justify-center">
        <ChatIcon className="w-6 h-6 text-[#F3D300]" />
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
