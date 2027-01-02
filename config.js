// ==========================================
// SENDEVOPS - BUSINESS CONFIGURATION
// Edit your details here
// ==========================================

const BUSINESS_NAME = "SenDevOps";
const CONTACT_EMAIL = "support@sendevops.com";

const HERO = {
  eyebrow: "CLOUD • DEVOPS • AUTOMATION",
  title: "Build. Deploy. Scale. Secure.",
  description: "Launch applications faster, automate deployments and build reliable cloud infrastructure — with practical, hands-on engineering from planning to production.",
  terminalTitle: "deployment.sh"
};

const SERVICES = [
  {
    name: "AWS Cloud Infrastructure",
    price: "₹2,000",
    description: "Cloud server setup, configuration, networking and infrastructure management.",
    icon: "☁️"
  },
  {
    name: "CI/CD Pipeline Setup",
    price: "₹3,000",
    description: "Automate application build, testing and deployment workflows.",
    icon: "⚙️"
  },
  {
    name: "Docker & Containers",
    price: "₹1,500",
    description: "Dockerfile creation, containerization and Docker Compose configuration.",
    icon: "📦"
  },
  {
    name: "Website Deployment",
    price: "₹3,000",
    description: "Frontend and backend deployment on cloud or Linux servers.",
    icon: "🚀"
  },
  {
    name: "Nginx, SSL & Domain",
    price: "₹1,500",
    description: "Reverse proxy, HTTPS certificates, DNS and domain configuration.",
    icon: "🔒"
  },
  {
    name: "Database Configuration",
    price: "₹2,500",
    description: "MongoDB, PostgreSQL and Redis setup and connectivity.",
    icon: "🗄️"
  },
  {
    name: "AWS S3 & IAM",
    price: "₹2,000",
    description: "Object storage, access policies, IAM roles and permissions.",
    icon: "🪣"
  },
  {
    name: "Monitoring & Troubleshooting",
    price: "₹3,500",
    description: "Infrastructure monitoring, logs, issue investigation and optimization.",
    icon: "📊"
  },
  {
    name: "Kubernetes Setup",
    price: "₹8,000",
    description: "Container orchestration setup and deployment configuration.",
    icon: "☸️"
  },
  {
    name: "Multi-Cloud Migration",
    price: "₹8,000",
    description: "Migration planning and validation for AWS to Azure, AWS to GCP, Azure to AWS, Emergent to AWS and other cloud workloads.",
    icon: "🌐"
  },
  {
    name: "Infrastructure as Code (Terraform)",
    price: "₹4,000",
    description: "Terraform configuration, reusable infrastructure modules and automated cloud provisioning.",
    icon: "🏗️"
  },
  {
    name: "DevSecOps & Security",
    price: "₹3,500",
    description: "Security scanning, Trivy, SonarQube, IAM review and deployment security checks.",
    icon: "🛡️"
  },
  {
    name: "Backup & Disaster Recovery",
    price: "₹3,500",
    description: "Backup configuration, recovery planning, restore testing and disaster recovery workflows.",
    icon: "💾"
  },
  {
    name: "Cloud Cost Optimization",
    price: "₹2,500",
    description: "AWS, GCP and Azure resource review, unused resource identification and cost optimization.",
    icon: "💰"
  },
  {
    name: "GitOps & Deployment Automation",
    price: "₹5,000",
    description: "ArgoCD, Git-based deployment workflows, environment synchronization and automated releases.",
    icon: "🔄"
  },
  {
    name: "Monthly DevOps Support",
    price: "₹5,000/mo",
    description: "Ongoing deployment assistance, infrastructure troubleshooting, maintenance and operational support.",
    icon: "🤝"
  }
];

const PACKAGES = [
  {
    name: "Starter Deployment",
    price: "₹4,999",
    label: "For small projects",
    description: "Get your application deployed and accessible online.",
    includes: [
      "Linux server configuration",
      "Application deployment",
      "Nginx reverse proxy",
      "SSL configuration",
      "Basic deployment handover"
    ],
    message: "Hi! I am interested in the Starter Deployment package."
  },
  {
    name: "DevOps Automation",
    price: "₹9,999",
    label: "Popular choice",
    description: "Automate your application delivery workflow.",
    includes: [
      "Everything in Starter",
      "Docker configuration",
      "CI/CD pipeline setup",
      "GitHub integration",
      "Deployment documentation"
    ],
    message: "Hi! I am interested in the DevOps Automation package."
  },
  {
    name: "Cloud Infrastructure",
    price: "Custom",
    label: "Business solutions",
    description: "Infrastructure designed around your application needs.",
    includes: [
      "AWS infrastructure setup",
      "S3 and IAM configuration",
      "Database integration",
      "Security configuration",
      "Monitoring and handover"
    ],
    message: "Hi! I would like a quotation for Cloud Infrastructure."
  },
  {
    name: "Cloud Infrastructure Setup",
    price: "₹10,000+",
    label: "Cloud foundation",
    description: "Plan and configure cloud infrastructure for your application.",
    includes: [
      "AWS, GCP or Azure infrastructure setup",
      "Networking and IAM configuration",
      "Storage and database integration",
      "Security and access configuration",
      "Deployment documentation and handover"
    ],
    message: "Hi! I am interested in the Cloud Infrastructure Setup package."
  },
  {
    name: "Complete DevOps Implementation",
    price: "₹15,000+",
    label: "End-to-end automation",
    description: "Build an automated application delivery and deployment workflow.",
    includes: [
      "Docker containerization",
      "CI/CD pipeline implementation",
      "Infrastructure automation",
      "Monitoring and logging setup",
      "Security checks and documentation"
    ],
    message: "Hi! I am interested in the Complete DevOps Implementation package."
  },
  {
    name: "Cloud Migration & Deployment",
    price: "₹20,000+",
    label: "Migration solution",
    description: "Plan and execute cloud migration, including AWS to Azure, AWS to GCP, Emergent to AWS and other workloads.",
    includes: [
      "Existing infrastructure assessment",
      "Cloud service mapping and migration plan",
      "Application and data migration support",
      "Networking, IAM and security configuration",
      "Deployment validation and handover"
    ],
    message: "Hi! I am interested in the Cloud Migration & Deployment package."
  }
];

// Professional experience aligned with Sudheer Sen's resume.
const EXPERIENCE = [
  {
    company: "Goognu Data Services Pvt. Ltd.",
    role: "DevOps Engineer",
    period: "Nov 2024 – Present",
    location: "Gurugram, Haryana",
    description: "Multi-cloud infrastructure automation, Kubernetes delivery and production operations.",
    points: [
      "Automated multi-cloud infrastructure provisioning on AWS and GCP using Terraform, reducing provisioning time by 60%.",
      "Built and maintained Jenkins and GitHub Actions CI/CD pipelines for microservice deployments on Kubernetes.",
      "Managed scalable Kubernetes clusters with Helm and Argo CD, enabling blue-green deployments.",
      "Implemented Prometheus and Grafana monitoring and alerting to improve uptime visibility; supported production troubleshooting and root-cause analysis."
    ],
    tags: ["AWS", "GCP", "Terraform", "Kubernetes", "Jenkins", "GitHub Actions", "Helm", "Argo CD"]
  },
  {
    company: "VaST ITES Pvt. Ltd.",
    role: "Junior DevOps Engineer",
    period: "Dec 2023 – Nov 2024",
    location: "Ahmedabad, Gujarat",
    description: "Infrastructure provisioning, automated releases, container workloads and observability.",
    points: [
      "Automated environment provisioning and deployments with Ansible and Terraform, improving release cycles by 40%.",
      "Managed Docker and Kubernetes workloads supporting high-availability systems and AWS deployments.",
      "Configured CI/CD pipelines using Jenkins, GitLab CI/CD and GitHub Actions; automated routine tasks with Bash and Python.",
      "Enhanced observability with ELK/EFK and integrated security checks using Trivy and SonarQube."
    ],
    tags: ["Terraform", "Ansible", "Docker", "Kubernetes", "AWS", "ELK/EFK", "Trivy", "SonarQube"]
  },
  {
    company: "Lotus Work Solution",
    role: "Information Security Associate",
    period: "May 2022 – Dec 2023",
    location: "Gurugram, Haryana",
    description: "Cloud operations and security.",
    points: [
      "Supported AWS and GCP cloud infrastructure operations, resource provisioning and infrastructure monitoring.",
      "Supported cloud security and networking configurations, including IAM roles, security groups, firewalls, encryption and access controls.",
      "Assisted with Linux administration and CI/CD workflows for cloud-based environments."
    ],
    tags: ["AWS", "GCP", "IAM", "Networking", "Linux", "Cloud Security"]
  }
];

const PROJECTS = [
{
    name: "Cloud Application Deployment",
    category: "Cloud Infrastructure",
    description: "Staging environment implementation with frontend and backend deployment, MongoDB Atlas integration, AWS S3 storage, IAM permissions, Nginx reverse proxy and HTTPS.",
    tags: ["AWS", "MongoDB Atlas", "S3", "IAM", "Nginx", "SSL"]
  },
{
    name: "Containerized Application Delivery",
    category: "Deployment Automation",
    description: "Docker-based application deployment workflows with environment configuration, service management and deployment validation.",
    tags: ["Docker", "Linux", "CI/CD", "Git"]
  },
{
    name: "Secure Web Hosting",
    category: "Web Infrastructure",
    description: "Linux web server configuration with Nginx, domain routing, HTTPS certificates and reverse proxy setup.",
    tags: ["Linux", "Nginx", "DNS", "HTTPS"]
  },
{
    name: "Quick Forex – Cloud Migration & Staging Deployment",
    category: "Cloud Migration",
    period: "December 2026",
    description: "Implemented the Quick Forex staging environment and prepared its cloud deployment infrastructure.",
    points: [
      "Deployed the React frontend and FastAPI backend in the staging environment.",
      "Integrated MongoDB Atlas for managed database services.",
      "Configured AWS S3 storage and IAM permissions.",
      "Configured Nginx reverse proxy, domain routing and HTTPS.",
      "Validated frontend, backend, database connectivity and deployment workflows."
    ],
    tags: ["AWS", "React", "FastAPI", "MongoDB Atlas", "S3", "IAM", "Nginx", "HTTPS"]
  },
{
    name: "StrangerTalk.space – Real-Time Chat Platform",
    category: "Full-Stack Platform Development & DevOps",
    period: "2026 – Present",
    description: "Built and deployed an anonymous real-time chat platform with messaging, media sharing and premium capabilities.",
    points: [
      "Worked on Next.js frontend and NestJS backend architecture.",
      "Implemented real-time communication using Socket.IO, Redis and PostgreSQL.",
      "Containerized application services using Docker and configured Nginx with HTTPS.",
      "Implemented real-time image sharing and video calling.",
      "Integrated Razorpay payment workflows for premium subscriptions.",
      "Configured production services, health checks and deployment troubleshooting."
    ],
    tags: ["Next.js", "NestJS", "Socket.IO", "PostgreSQL", "Redis", "Docker", "Nginx", "Razorpay"]
  }

];

const TECHNOLOGIES = [
  "AWS", "GCP", "Azure", "EC2", "S3", "RDS", "VPC", "IAM",
  "Linux", "Ubuntu", "CentOS", "Docker", "Kubernetes", "Helm",
  "ECS", "EKS", "Jenkins", "GitLab CI/CD", "GitHub Actions",
  "Terraform", "Ansible", "ArgoCD", "Nginx", "Apache",
  "Prometheus", "Grafana", "CloudWatch", "ELK Stack", "Datadog",
  "Bash", "Python", "PowerShell", "MongoDB", "MySQL",
  "PostgreSQL", "Redis", "Git", "GitHub", "GitOps",
  "Trivy", "SonarQube"
];

const ABOUT = {
  title: "Making infrastructure simple and reliable.",
  description: "SenDevOps is focused on practical cloud engineering and DevOps solutions. I’m Sudheer Sen, a DevOps Engineer with 3+ years of dedicated DevOps experience and 4+ years across cloud infrastructure, cloud operations and security. I work with AWS, GCP, Azure, Terraform, Kubernetes, Docker, CI/CD and GitOps. My approach is simple: understand the requirement, implement a reliable solution, test it properly and provide clear technical handover."
};

const CONTACT = {
  whatsapp: "917566544041",
  title: "Have a project in mind?",
  description: "Tell me about your application, infrastructure or deployment requirements. I'll review the scope and share an estimated cost and timeline."
};

// Categories power the optional service filters; original service entries and prices are retained.
const SERVICE_CATEGORIES = [
  "Cloud", "Automation", "Containers", "Deployment",
  "Deployment", "Cloud", "Cloud", "Operations",
  "Containers", "Cloud", "Automation", "Security",
  "Operations", "Cloud", "Automation", "Operations"
];

const PROFILE = {
  name: "Sudheer Sen", role: "DevOps Engineer", location: "Gurugram, India",
  linkedin: "https://www.linkedin.com/in/sudheer-sen",
  github: "https://github.com/Fir3eye",
  education: "Bachelor of Computer Science · IPS College, Indore (2021); Diploma in Cybersecurity (2021)",
  training: ["AWS Cloud Quest: Cloud Practitioner (AWS, 2023)", "Docker Training Course for the Absolute Beginner (KodeKloud, 2026)", "Certified Ethical Hacker (Craw Security, 2022)", "Ethical Hacking Essentials (EC-Council, 2022)"]
};
