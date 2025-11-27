import excelidrawImg from "../assets/Excelidraw.png";
import wonderlustImg from "../assets/wandarlust.png";

export const personalInfo = {
    name: "Akhil Saxena",
    role: "Full Stack Developer",
    tagline: "Building scalable applications with React, Next.js, and Node.js",
    bio: "Full Stack Developer specializing in React, Next.js, and Node.js with proven ability to build and deploy production-grade applications. Successfully delivered 4+ projects featuring real-time collaboration, secure authentication systems, and optimized performance (40% load time reduction, 99% uptime). Proficient in modern DevOps practices including Docker containerization and CI/CD automation. Currently pursuing MCA while actively developing scalable web solutions.",
    email: "aksaxena0333@gmail.com",
    github: "https://github.com/aksaxena03",
    linkedin: "https://linkedin.com/in/aksaxena03",
    location: "Pauri Garhwal, Uttarakhand",
    resume: "/resume.pdf",
    metrics: [
        { label: "Projects Built", value: "15+" },
        { label: "Uptime", value: "99%" },
    ],
    competencies: [
        "Full Stack Development",
        "Web Application Architecture",
        "Responsive Design",
        "Project Management",
        "Problem Solving"
    ]
};

export const skills = {
    languages: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
    frontend: ["React.js", "Next.js", "Material-UI", "Tailwind CSS", "Bootstrap", "Vite", "Responsive Web Design", "SSR"],
    backend: ["Node.js", "Express.js", "RESTful API Design", "WebSockets", "JWT Authentication", "OAuth2", "Passport.js", "API Integration"],
    security: ["Bcrypt", "SQL Injection Prevention", "CORS", "Zod Validation"],
    database: ["PostgreSQL (Prisma)", "MySQL", "MongoDB (Mongoose)"],
    devops: ["Docker", "CI/CD Pipelines", "AWS EC2", "GCP", "Vercel", "Netlify", "Deployment Automation"],
    tools: ["Git", "GitHub", "Version Control", "Git Workflows", "VS Code", "PyCharm", "IntelliJ IDEA"]
};

export const projects = [
    {
        title: "Excelidraw",
        description: "Collaborative whiteboard application supporting 10+ concurrent users with real-time synchronization under 100ms latency using WebSockets. Implemented JWT-based authentication with Zod validation, achieving 95% security score and protecting user data with bcrypt encryption. Deployed with Docker containerization and automated CI/CD pipeline, reducing deployment time by 60%.",
        techStack: ["Next.js", "Prisma", "Turborepo", "JWT", "Bcrypt", "CI/CD", "Docker"],
        liveUrl: "http://98.89.30.231:3000",
        repoUrl: "https://github.com/aksaxena03/draw-app",
        image: excelidrawImg
    },
    {
        title: "Second Brain",
        description: "Built Second Brain application managing 500+ notes with full-text search and tag-based organization. Developed a RESTful API with Express.js, handling authentication, CRUD operations, and secure routing.",
        techStack: ["React", "Git", "MongoDB", "Tailwind", "Typescript", "Node.js", "Eslint"],
        liveUrl: "http://98.89.30.231:4173",
        repoUrl: "https://github.com/aksaxena03/second-brain",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Whiteboard",
        description: "Optimized Canvas rendering to handle 1000+ drawing elements with 60fps performance. Reduced initial load time by 40% using Next.js code splitting and lazy loading.",
        techStack: ["HTML5 Canvas", "Next.js", "Tailwind", "Typescript", "Node.js", "Eslint"],
        liveUrl: "https://whiteboard-eta-dusky.vercel.app",
        repoUrl: "https://github.com/aksaxena03/whiteboard",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Wonderlust",
        description: "Built RESTful API handling 100+ concurrent requests with 99% uptime. Implemented secure authentication system protecting 30+ user accounts.",
        techStack: ["HTML", "CSS", "Js", "Node.js", "Express", "MongoDB", "EJS"],
        liveUrl: "https://wanderlust-6o7q.onrender.com",
        repoUrl: "https://github.com/aksaxena03/wonderlust",
        image: wonderlustImg
    }
];

export const experience = [
    {
        role: "Masters of Computer Applications (MCA)",
        company: "Maharaja Agrasen Himalayan Garhwal University (MAHGU)",
        duration: "05/2024 - 06/2026",
        description: [
            "Pursuing Master's degree in Computer Applications.",
            "Pokhra, Pauri Garhwal, Uttarakhand, India"
        ]
    },
    {
        role: "Bachelor of Computer Applications",
        company: "Swami Rama Himalayan University",
        duration: "07/2021 - 05/2024",
        description: [
            "Completed Bachelor's degree in Computer Applications.",
            "Dehradun, Uttarakhand, India"
        ]
    },
    {
        role: "Diploma in Computer Science & Engineering",
        company: "Swami Rama Himalayan University",
        duration: "05/2019 - 07/2021",
        description: [
            "Completed Diploma in Computer Science & Engineering.",
            "Dehradun, Uttarakhand, India"
        ]
    },
    {
        role: "Senior Secondary",
        company: "TCG Public School",
        duration: "08/2017 - 05/2019",
        description: [
            "Completed Senior Secondary education.",
            "Kotdwar Pauri Garhwal Uttarakhand, India"
        ]
    },
    {
        role: "Higher Secondary",
        company: "TCG Public School",
        duration: "05/2016 - 08/2017",
        description: [
            "Completed Higher Secondary education.",
            "Kotdwar Pauri Garhwal Uttarakhand, India"
        ]
    }
];
