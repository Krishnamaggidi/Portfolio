import type { Project, Experience } from '@/types';

/**
 * Personal profile information for the portfolio.
 * All data here is meant to be customized by the owner.
 */

export const PROFILE = {
  name: 'Krishna Maggidi',
  firstName: 'Krishna',
  lastName: 'Maggidi',
  email: 'maggidikrishna7@gmail.com',
  location: 'Hyderabad, India',
  phone: '+91 9390799258',
  availability: 'Open to opportunities',

  roles: ['DevSecOps Engineer', 'Cloud Engineer', 'Cloud Security Enthusiast'],

  headline:
    'Building Secure Cloud Infrastructure and Automated DevSecOps Platforms',

  tagline:
    'DevSecOps Engineer at Searxcloud Solutions with experience at HTC Global Services. I design, automate, and secure cloud platforms that ship faster without compromising safety.',

  summary: [
    'DevSecOps Engineer with hands-on experience building secure, scalable cloud infrastructure across AWS, Azure, and Google Cloud Platform.',
    'Passionate about automating everything — from infrastructure provisioning with Terraform to security scanning embedded in every CI/CD pipeline stage.',
    'I believe security is not a gate at the end of the pipeline; it is a culture, a mindset, and a set of automated guardrails woven into every commit.',
  ],

  socials: {
    github: 'https://github.com/krishnamaggidi',
    linkedin: 'https://www.linkedin.com/in/krishna-maggidi/',
    twitter: 'https://twitter.com/krishnamaggidi',
  },

  resumeUrl: '/resume.pdf',

  stats: {
    yearsExperience: 4,
    projectsCompleted: 10,
    certifications: 6,
    cloudPlatforms: 3,
  },
} as const;

export const SKILLS_DATA = [
  {
    category: 'Cloud',
    skills: [
      { name: 'AWS', level: 90, icon: 'SiAmazonwebservices' },
      { name: 'Azure', level: 85, icon: 'SiMicrosoftazure' },
      { name: 'GCP', level: 80, icon: 'SiGooglecloud' },
    ],
  },
  {
    category: 'DevOps',
    skills: [
      { name: 'Docker', level: 92, icon: 'SiDocker' },
      { name: 'Kubernetes', level: 85, icon: 'SiKubernetes' },
      { name: 'Terraform', level: 88, icon: 'SiTerraform' },
      { name: 'Jenkins', level: 90, icon: 'SiJenkins' },
      { name: 'Ansible', level: 82, icon: 'SiAnsible' },
      { name: 'GitLab CI', level: 86, icon: 'SiGitlab' },
    ],
  },
  {
    category: 'Security',
    skills: [
      { name: 'SonarQube', level: 88, icon: 'SiSonarqube' },
      { name: 'Snyk', level: 80, icon: 'SiSnyk' },
      { name: 'Trivy', level: 85, icon: 'SiTrivy' },
      { name: 'Prisma Cloud', level: 78, icon: 'SiPrisma' },
      { name: 'OWASP', level: 75, icon: 'SiOwasp' },
      { name: 'CloudWatch', level: 90, icon: 'SiAmazoncloudwatch' },
    ],
  },
  {
    category: 'Containers',
    skills: [
      { name: 'Docker', level: 92, icon: 'SiDocker' },
      { name: 'Kubernetes', level: 85, icon: 'SiKubernetes' },
      { name: 'Helm', level: 80, icon: 'SiHelm' },
      { name: 'ArgoCD', level: 82, icon: 'SiArgo' },
      { name: 'Istio', level: 75, icon: 'SiIstio' },
    ],
  },
  {
    category: 'Programming',
    skills: [
      { name: 'Python', level: 88, icon: 'SiPython' },
      { name: 'TypeScript', level: 85, icon: 'SiTypescript' },
      { name: 'Bash', level: 90, icon: 'SiGnubash' },
      { name: 'Go', level: 75, icon: 'SiGo' },
    ],
  },
  {
    category: 'Monitoring',
    skills: [
      { name: 'Prometheus', level: 85, icon: 'SiPrometheus' },
      { name: 'Grafana', level: 88, icon: 'SiGrafana' },
      { name: 'Datadog', level: 78, icon: 'SiDatadog' },
      { name: 'ELK Stack', level: 80, icon: 'SiElasticsearch' },
    ],
  },
] as const;

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'htc',
    company: 'HTC Global Services Private Limited',
    role: 'Cloud Engineer',
    period: 'Nov 2021 — Aug 2022',
    location: 'Bangalore, India',
    chapter: '01 · The Cloud Turn',
    tagline: 'Migrating legacy infrastructure to the cloud while optimizing performance and cost.',
    description:
      'Led the migration of on-premises applications to AWS and Azure, ensuring minimal downtime and seamless transition while optimizing performance and cost.',
    achievements: [
      'Led the migration of on-premises applications to AWS and Azure, ensuring minimal downtime and seamless transition.',
      'Conducted performance tuning and cost optimization, reducing cloud expenses by 40% while improving system efficiency.',
      'Designed and implemented automated scaling policies using Kubernetes, ensuring optimal resource utilization.',
      'Developed real-time monitoring dashboards with Grafana and Prometheus to track performance metrics and system health.',
      'Led a team of 4 engineers, collaborating across development, operations, and security teams to streamline cloud adoption.',
    ],
    metrics: [
      { label: 'Cost Savings', value: '-40%', delta: 'up' },
      { label: 'Team Led', value: '4' },
      { label: 'Uptime', value: '99.9%' },
    ],
    techStack: ['AWS', 'Azure', 'Kubernetes', 'Grafana', 'Prometheus', 'Docker'],
    highlights: [
      {
        title: 'Cloud Migration at Scale',
        body: 'Led the migration of on-premises applications to AWS and Azure, ensuring minimal downtime and seamless transition.',
      },
      {
        title: 'Cost Optimization',
        body: 'Conducted performance tuning and cost optimization, reducing cloud expenses by 40% while improving system efficiency.',
      },
    ],
    accent: 'blue',
    logo: 'HT',
  },
  {
    id: 'searxcloud',
    company: 'Searxcloud Solutions Private Limited',
    role: 'DevSecOps Engineer',
    period: 'Sep 2022 — Present',
    location: 'Hyderabad, India',
    chapter: '02 · Security by Default',
    tagline: 'Embedding security into every stage of the pipeline — shift-left, not step-left.',
    description:
      'Design and implement a secure CI/CD pipeline integrating security best practices to ensure automated vulnerability detection and compliance in cloud-native applications.',
    achievements: [
      'Architected and deployed a secure CI/CD pipeline using Jenkins, AWS CodePipeline, and Azure DevOps, embedding automated security checks.',
      'Integrated SonarQube, Twistlock, and AWS Inspector for static and dynamic security analysis, minimizing vulnerabilities.',
      'Implemented container security best practices with Docker and Kubernetes, ensuring compliance with industry standards.',
      'Enforced Infrastructure as Code (IaC) security policies using Terraform and AWS Config, reducing misconfigurations and enhancing cloud security posture.',
      'Optimized DevSecOps automation, reducing security vulnerabilities by 30% and improving deployment efficiency.',
    ],
    metrics: [
      { label: 'Vulnerabilities', value: '-30%', delta: 'down' },
      { label: 'Security Score', value: '92/100' },
      { label: 'Pipeline Success', value: '99.9%' },
    ],
    techStack: ['Jenkins', 'AWS', 'Azure', 'Terraform', 'Docker', 'Kubernetes', 'SonarQube', 'Twistlock'],
    highlights: [
      {
        title: 'Secure CI/CD Pipeline',
        body: 'Designed and deployed a secure CI/CD pipeline integrating security best practices to ensure automated vulnerability detection and compliance in cloud-native applications.',
      },
      {
        title: 'IaC Security Enforcement',
        body: 'Enforced Infrastructure as Code security policies using Terraform and AWS Config, reducing misconfigurations and enhancing cloud security posture.',
      },
    ],
    accent: 'orange',
    logo: 'SC',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'gcp-ace',
    name: 'GCP Associate Cloud Engineer',
    issuer: 'Google Cloud Platform',
    date: 'December 2024',
    credentialId: 'GCP-ACE',
    verificationUrl: 'https://www.credly.com/badges/7fd84ef9-f58a-42f4-820f-59c7599b1c3f/public_url',
    category: 'Cloud',
  },
  {
    id: 'azure-fund',
    name: 'AZ-900 Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'February 2023',
    credentialId: 'AZ-900',
    verificationUrl: 'https://learn.microsoft.com/en-in/users/maggidikrishna-8996/credentials/17c20740108d6e4b',
    category: 'Cloud',
  },
  {
    id: 'azure-data',
    name: 'DP-900 Azure Data Fundamentals',
    issuer: 'Microsoft',
    date: 'March 2023',
    credentialId: 'DP-900',
    verificationUrl: 'https://learn.microsoft.com/en-in/users/maggidikrishna-8996/credentials/f44ecde155c1f032',
    category: 'Cloud',
  },
  {
    id: 'aws-cp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'January 2023',
    credentialId: 'AWS-CP',
    verificationUrl: 'https://www.credly.com/badges/ab8dd6ab-a825-4038-8084-5baf2c905a3a/public_url',
    category: 'Cloud',
  },
  {
    id: 'oci-foundations',
    name: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle',
    date: 'July 2023',
    credentialId: 'OCI-F',
    verificationUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=EBA514926BCC45538DC1B435415DF4C54C2EEE08A53CF53C5A32B93E2019625C',
    category: 'Cloud',
  },
  {
    id: 'oci-devops',
    name: 'Oracle Cloud Infrastructure DevOps Professional',
    issuer: 'Oracle',
    date: 'August 2023',
    credentialId: 'OCI-DP',
    verificationUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=5A9B5686A956E833D9017656AEA4DBF845E7047B60586DFE59253057FEE65206',
    category: 'Cloud',
  },
] as const;

export const PROJECTS_DATA: Project[] = [
  {
    id: 'cloud-migration',
    title: 'Cloud Infrastructure Migration and Optimization',
    shortDescription:
      'Migrated legacy infrastructure to AWS and Azure with 40% cost reduction',
    fullDescription:
      'Led the migration of on-premises applications to AWS and Azure, ensuring minimal downtime and seamless transition while optimizing performance and cost.',
    problem:
      'Legacy on-premises infrastructure was expensive, slow to scale, and difficult to maintain.',
    solution:
      'Migrated workloads to AWS and Azure, implemented Kubernetes scaling, and built Grafana/Prometheus monitoring dashboards.',
    architecture: 'On-premises → AWS + Azure multi-cloud with Kubernetes orchestration.',
    infrastructure:
      'AWS (EC2, EKS, RDS, S3, VPC), Azure (VNet, AKS, SQL), Kubernetes, Docker, Terraform.',
    cicd: 'Automated CI/CD pipelines with GitHub Actions and Jenkins.',
    security: 'IAM roles, network security groups, container scanning, and compliance monitoring.',
    challenges: 'Ensuring minimal downtime during migration while maintaining data integrity across clouds.',
    results: 'Reduced cloud expenses by 40%, improved system efficiency, and led a team of 4 engineers.',
    metrics: [
      { label: 'Cost Savings', value: '-40%' },
      { label: 'Team Led', value: '4' },
      { label: 'Uptime', value: '99.9%' },
    ],
    techStack: ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Grafana', 'Prometheus', 'Terraform'],
    githubUrl: 'https://github.com/krishnamaggidi/cloud-migration',
    thumbnail: '',
    category: 'platform',
    tags: ['platform', 'devops', 'cloud'],
  },
  {
    id: 'secure-cicd-pipeline',
    title: 'Secure CI/CD Pipeline with Automated Security Checks',
    shortDescription:
      'End-to-end secure CI/CD pipeline with automated vulnerability detection',
    fullDescription:
      'Architected and deployed a secure CI/CD pipeline integrating security best practices to ensure automated vulnerability detection and compliance in cloud-native applications.',
    problem:
      'Manual security reviews and lack of automated checks led to vulnerabilities reaching production.',
    solution:
      'Integrated SonarQube, Twistlock, and AWS Inspector for automated security analysis with Jenkins and Azure DevOps.',
    architecture:
      'Jenkins + AWS CodePipeline + Azure DevOps → Security gates at every stage.',
    infrastructure:
      'Jenkins, AWS CodePipeline, Azure DevOps, Docker, Kubernetes, Terraform, AWS Config.',
    cicd:
      'Multi-stage pipeline: build → SAST → DAST → container scan → infrastructure scan → deploy.',
    security:
      'SonarQube, Twistlock, AWS Inspector, Terraform security policies, AWS Config compliance rules.',
    challenges:
      'Embedding security without slowing down development velocity.',
    results:
      'Reduced security vulnerabilities by 30% and improved deployment efficiency.',
    metrics: [
      { label: 'Vulnerabilities', value: '-30%' },
      { label: 'Deploy Efficiency', value: '+30%' },
      { label: 'Compliance', value: '100%' },
    ],
    techStack: ['Jenkins', 'AWS CodePipeline', 'Azure DevOps', 'Terraform', 'SonarQube', 'Twistlock', 'Docker', 'Kubernetes'],
    githubUrl: 'https://github.com/krishnamaggidi/secure-cicd-pipeline',
    thumbnail: '',
    category: 'devops',
    tags: ['devops', 'security', 'cloud'],
  },
  {
    id: 'gitops-devsecops',
    title: 'Automated GitOps DevSecOps Pipeline with Secret Management & Runtime Defense',
    shortDescription:
      'GitOps-driven DevSecOps ecosystem with secret management and runtime threat monitoring',
    fullDescription:
      'Architected and implemented a declarative, GitOps-driven DevSecOps ecosystem to automate continuous security validation, secret lifecycle management, and active runtime threat monitoring.',
    problem:
      'Hardcoded secrets, unmonitored runtime threats, and lack of automated IaC governance across cloud-native applications.',
    solution:
      'Implemented GitOps pipeline with Gitleaks, Snyk, Trivy, HashiCorp Vault, AWS Secrets Manager, Checkov, OPA, Aqua Security, and Falco.',
    architecture:
      'GitHub Actions + ArgoCD + GitLab CI/CD → Secret management → Runtime defense in Kubernetes.',
    infrastructure:
      'GitHub Actions, ArgoCD, GitLab CI/CD, HashiCorp Vault, AWS Secrets Manager, Kubernetes, Docker.',
    cicd:
      'Fully auditable GitOps deployment pipeline with automated security validation at every stage.',
    security:
      'Gitleaks for secrets, Snyk for dependencies, Trivy for containers, HashiCorp Vault for secrets management, Checkov + OPA for IaC governance, Aqua Security + Falco for runtime defense.',
    challenges:
      'Eliminating static credentials from source code while maintaining developer experience.',
    results:
      'Complete removal of static credentials from repositories with dynamic secret rotation and real-time threat monitoring.',
    metrics: [
      { label: 'Secrets Removed', value: '100%' },
      { label: 'Runtime Threats', value: 'Blocked' },
      { label: 'IaC Governance', value: 'Automated' },
    ],
    techStack: ['GitHub Actions', 'ArgoCD', 'GitLab CI', 'HashiCorp Vault', 'AWS Secrets Manager', 'Checkov', 'OPA', 'Aqua Security', 'Falco'],
    githubUrl: 'https://github.com/krishnamaggidi/gitops-devsecops',
    thumbnail: '',
    category: 'devops',
    tags: ['devops', 'security', 'cloud'],
  },
] as const;
