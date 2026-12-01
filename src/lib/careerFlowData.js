export const HERO_TRENDING = [
  "Product Designer",
  "AI Systems Engineer",
  "DevOps Architect",
  "Staff Frontend Dev",
];

export const PLATFORM_STATS = [
  {
    id: "jobs",
    value: "50K+",
    label: "Active Jobs",
    delta: "+14% this month",
    icon: "briefcase",
  },
  {
    id: "companies",
    value: "12K+",
    label: "Verified Companies",
    delta: "100% vetted employers",
    icon: "buildings",
  },
  {
    id: "seekers",
    value: "2.4M",
    label: "Job Seekers",
    delta: "Across 140+ countries",
    icon: "persons",
  },
  {
    id: "satisfaction",
    value: "97%",
    label: "Satisfaction Rate",
    delta: "4.9/5 candidate score",
    icon: "star",
  },
];

export const FEATURED_JOBS = [
  {
    id: "job-01",
    title: "Senior Frontend Engineer",
    company: "Vercelis Cloud",
    companyInitials: "VC",
    accentColor: "#6366F1",
    summary:
      "Architect next-generation edge deployment interfaces and sub-50ms interactive developer workflows.",
    location: "San Francisco, USA",
    workMode: "Hybrid",
    jobType: "Full-time",
    category: "Engineering",
    salary: "$165K – $210K/yr",
    postedAt: "2h ago",
    tags: ["Next.js", "TypeScript", "Motion"],
  },
  {
    id: "job-02",
    title: "Lead AI Product Designer",
    company: "Lumina Labs",
    companyInitials: "LL",
    accentColor: "#8B5CF6",
    summary:
      "Shape human-centered multimodal interfaces and design systems for autonomous research assistants.",
    location: "Remote, Global",
    workMode: "Remote",
    jobType: "Full-time",
    category: "Design",
    salary: "$150K – $185K/yr",
    postedAt: "5h ago",
    tags: ["Design Systems", "Figma", "AI UX"],
  },
  {
    id: "job-03",
    title: "Principal DevOps Architect",
    company: "StrataScale",
    companyInitials: "SS",
    accentColor: "#10B981",
    summary:
      "Lead multi-region Kubernetes orchestration, zero-downtime CI/CD pipelines, and FinOps automation.",
    location: "London, UK",
    workMode: "Hybrid",
    jobType: "Full-time",
    category: "Infrastructure",
    salary: "£120K – £155K/yr",
    postedAt: "1d ago",
    tags: ["Kubernetes", "Terraform", "AWS"],
  },
  {
    id: "job-04",
    title: "Full-Stack Product Engineer",
    company: "PayPulse Fintech",
    companyInitials: "PP",
    accentColor: "#3B82F6",
    summary:
      "Build instant cross-border treasury dashboards and real-time ledger reconciliation APIs.",
    location: "New York, USA",
    workMode: "Hybrid",
    jobType: "Full-time",
    category: "Fintech",
    salary: "$160K – $195K/yr",
    postedAt: "1d ago",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "job-05",
    title: "Applied ML Research Engineer",
    company: "NexaMind AI",
    companyInitials: "NM",
    accentColor: "#EC4899",
    summary:
      "Optimize low-latency inference engines and fine-tune domain-specific reasoning models at scale.",
    location: "Remote, US/EU",
    workMode: "Remote",
    jobType: "Full-time",
    category: "AI & Data",
    salary: "$190K – $240K/yr",
    postedAt: "2d ago",
    tags: ["PyTorch", "CUDA", "vLLM"],
  },
  {
    id: "job-06",
    title: "Developer Experience Advocate",
    company: "Rayforge DevTools",
    companyInitials: "RF",
    accentColor: "#F59E0B",
    summary:
      "Craft interactive SDK starters, technical deep-dives, and community workflows for 400K+ builders.",
    location: "Berlin, Germany",
    workMode: "Remote",
    jobType: "Contract",
    category: "Developer Tools",
    salary: "€85 – €110/hour",
    postedAt: "3d ago",
    tags: ["SDKs", "Docs", "Open Source"],
  },
];

export const PLATFORM_FEATURES = [
  {
    title: "Smart Search",
    description:
      "Filter by verified salary bands, remote policy, tech stack, and role seniority in milliseconds.",
    icon: "magnifier",
  },
  {
    title: "Salary Insights",
    description:
      "Benchmark real-time compensation percentiles across roles and regions to negotiate confidently.",
    icon: "chartLine",
  },
  {
    title: "Top Companies",
    description:
      "Apply directly to admin-verified engineering teams and high-growth startups actively hiring.",
    icon: "buildings",
  },
  {
    title: "Saved Jobs",
    description:
      "Bookmark high-fit opportunities and organize your shortlist cleanly inside your personal hub.",
    icon: "bookmark",
  },
  {
    title: "One-Click Apply",
    description:
      "Submit your verified CareerFlow profile and tailored cover note without repetitive forms.",
    icon: "thunderbolt",
  },
  {
    title: "Resume Builder",
    description:
      "Upload PDF resumes or polish structured skill highlights built to pass modern recruiter screens.",
    icon: "fileText",
  },
  {
    title: "Skill-Based Matching",
    description:
      "Surface roles aligned with your exact stack, domain experience, and preferred work cadence.",
    icon: "target",
  },
  {
    title: "Career Growth Insights",
    description:
      "Track live application stages from review to shortlist and stay ahead with instant alerts.",
    icon: "rocket",
  },
];

export const PRICING_PLANS = {
  seeker: [
    {
      id: "seeker-free",
      name: "Starter",
      badge: "Free Forever",
      monthlyPrice: 0,
      yearlyPrice: 0,
      tagline: "Essential tools to explore verified roles and start applying.",
      featured: false,
      icon: "crown",
      features: [
        "Browse & save up to 10 jobs",
        "Apply to up to 3 jobs per month",
        "Standard CareerFlow seeker profile",
        "Instant email job alerts",
      ],
      ctaText: "Choose Starter Plan",
    },
    {
      id: "seeker-pro",
      name: "Pro",
      badge: "Most Popular",
      monthlyPrice: 19,
      yearlyPrice: 14,
      tagline: "Built for active job hunters maximizing interview conversion.",
      featured: true,
      icon: "chartBar",
      features: [
        "Apply to up to 30 jobs per month",
        "Unlimited saved jobs & shortlists",
        "Live stage-by-stage application tracking",
        "Verified salary benchmark insights",
      ],
      ctaText: "Choose Pro Plan",
    },
    {
      id: "seeker-premium",
      name: "Premium",
      badge: "Maximum Leverage",
      monthlyPrice: 39,
      yearlyPrice: 29,
      tagline: "Priority visibility and unlimited applications for top talent.",
      featured: false,
      icon: "thunderbolt",
      features: [
        "Everything in Pro + unlimited applications",
        "Featured profile boost to top recruiters",
        "24-hour early access to newly posted roles",
        "Dedicated priority candidate support",
      ],
      ctaText: "Choose Premium Plan",
    },
  ],
  recruiter: [
    {
      id: "recruiter-free",
      name: "Starter",
      badge: "First Year Free",
      monthlyPrice: 0,
      yearlyPrice: 0,
      tagline: "Ideal for early-stage teams making their foundational hires.",
      featured: false,
      icon: "crown",
      features: [
        "Up to 3 active job posts at once",
        "Basic applicant pipeline management",
        "Verified company public profile",
        "Standard marketplace listing visibility",
      ],
      ctaText: "Start Hiring Free",
    },
    {
      id: "recruiter-growth",
      name: "Growth",
      badge: "Most Popular",
      monthlyPrice: 49,
      yearlyPrice: 37,
      tagline:
        "Scale your engineering and product teams with structured tracking.",
      featured: true,
      icon: "chartBar",
      features: [
        "Up to 10 active job posts at once",
        "Full applicant status workflow & alerts",
        "30-day job post performance analytics",
        "Priority email recruiter support",
      ],
      ctaText: "Choose Growth Plan",
    },
    {
      id: "recruiter-enterprise",
      name: "Enterprise",
      badge: "High-Volume Hiring",
      monthlyPrice: 149,
      yearlyPrice: 112,
      tagline:
        "Complete talent acquisition suite for fast-scaling organizations.",
      featured: false,
      icon: "thunderbolt",
      features: [
        "Up to 50 active job posts at once",
        "Advanced funnel & conversion analytics",
        "Featured job placement & custom branding",
        "Team collaboration & priority SLA support",
      ],
      ctaText: "Choose Enterprise Plan",
    },
  ],
};
