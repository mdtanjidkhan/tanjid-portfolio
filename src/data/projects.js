export const projects = [
  {
    "id": 1,
    "slug": "devpilot-ai",
    "title": "DevPilot AI",
    "shortDescription": "AI-powered software planning platform that transforms project ideas into complete development blueprints.",
    "description": "DevPilot AI helps developers turn software ideas into structured project plans. It generates features, user roles, database schema, REST APIs, folder structure, UI pages, development roadmap, deployment checklist, and README documentation using AI.",
    "coverImage": "https://i.ibb.co.com/xSFNhG3W/Screenshot-2026-07-26-202812.png",
    "gallery": [
      
    ],
    "category": "AI SaaS",
    "status": "Completed",
    "duration": "2 Months",
    "team": "Solo Project",
    "role": "Full Stack Developer",
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Gemini AI"
    ],
    "features": [
      "AI Software Planning",
      "Project Blueprint Generator",
      "Database Schema Generator",
      "REST API Generator",
      "Folder Structure Generator",
      "README Generator",
      "Project History",
      "Dashboard Analytics",
      "Project Search",
      "Stripe Premium"
    ],
   "challenges": [
  "Getting the AI to return a consistent, structured project plan instead of free text",
  "Generating a clear frontend and backend structure for each project idea",
  "Handling long AI responses and keeping past plans available",
  "Securing user accounts and plan history"
],
"solutions": [
  "Prompted Gemini to return structured JSON that is parsed and rendered as separate sections (features, schema, APIs, roadmap)",
  "Split the output into dedicated frontend and backend structure blocks (folders, pages, endpoints) so the plan is ready to build from",
  "Saved every generated plan in MongoDB so users can reopen it from their history",
  "Protected routes with Better Auth and JWT"
],
    "futureImprovements": [
      "PDF Export",
      "DOCX Export",
      "AI Project Review",
      "Team Collaboration",
      "Multiple AI Models"
    ],
    "live": "https://devpilot-ai-eta.vercel.app/",
    "client": "https://github.com/mdtanjidkhan/devpilot-ai",
    "server": "https://github.com/mdtanjidkhan/devpilot-ai-server"
  },
  {
    "id": 2,
    "slug": "startupforge",
    "title": "StartupForge",
    "shortDescription": "Startup collaboration platform connecting founders with talented developers and professionals.",
    "description": "StartupForge enables founders to create startup profiles, publish opportunities, and recruit collaborators. Developers can browse startups, apply for roles, and track application status from a modern dashboard.",
    "coverImage": "https://i.ibb.co.com/wNj1DyhY/Screenshot-2026-07-17-002235.png",
    "gallery": [
     
    ],
    "category": "Team Collaboration",
    "status": "Completed",
    "duration": "3 Weeks",
    "team": "Solo Project",
    "role": "Full Stack Developer",
    "technologies": [
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "JWT"
    ],
    "features": [
      "Role-Based Dashboard",
      "Founder & Collaborator",
      "Startup Management",
      "Opportunity Management",
      "Applications",
      "Stripe Premium",
      "Dashboard Charts",
      "Search & Filter",
      "Pagination",
      "Admin Panel"
    ],
    "challenges": [
  "Giving Founders, Collaborators and Admins separate dashboards and permissions",
  "Integrating payments for premium features",
  "Managing the application flow between founders and collaborators"
],
"solutions": [
  "Implemented RBAC with role-based dashboards and JWT-protected APIs",
  "Integrated Stripe Checkout to unlock premium access after a successful payment",
  "Built an application workflow where collaborators apply and founders review, with status visible in the dashboard"
],
    "futureImprovements": [
      "Real-time Chat",
      "Notifications",
      "Interview Scheduling"
    ],
    "live": "https://startupforge-client-omega.vercel.app",
    "client": "https://github.com/mdtanjidkhan/startupforge",
    "server": "https://github.com/mdtanjidkhan/startupforge_server"
  },
 
{
  "id": 3,
  "slug": "edu-manage",
  "title": "EduManage",
  "shortDescription": "A full-stack school management system for managing students, teachers, attendance, results, fees, and academic activities.",
  "description": "EduManage is a school management platform with role-based dashboards for administrators, teachers, and students. It streamlines academic and administrative workflows through student management, attendance tracking, marks management, class routines, fee management, notices, and online admission applications.",
  "coverImage": "https://i.ibb.co.com/WWwBm16p/Edu-Manage-School-Dashboard-Showcase.png",
  "gallery": [
    
  ],
  "category": "Education Management",
  "status": "Completed",
  "duration": "Personal Project",
  "team": "Solo Project",
  "role": "Full Stack Developer",
  "technologies": [
    "Next.js",
    "React",
    "Tailwind CSS",
    "DaisyUI",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Better Auth",
    "JWT"
  ],
  "features": [
    "Role-Based Dashboards",
    "Authentication & Authorization",
    "Student & Teacher Management",
    "Attendance Management",
    "Marks & Results Management",
    "Class Routine Management",
    "Fee Management",
    "Notices & Announcements",
    "Online Admission Applications",
    "Responsive UI"
  ],
  "challenges": [
  "Giving Admin, Teacher and Student different access to the same API",
  "Building a secure forgot-password and password reset flow",
  "Notifying students when new results or marks are published",
  "Keeping sessions secure across a separate Next.js client and Express server"
],
"solutions": [
  "Added role-based access control so each endpoint and dashboard serves only permitted roles",
  "Implemented a token-based password reset flow so account recovery works without exposing user data",
  "Built a notification system that alerts students as soon as a teacher publishes results or marks",
  "Used Better Auth with JWT-protected routes between the client and server"
],
  "futureImprovements": [
    "Online Payment Integration with bKash",
    "Advanced Reports and Analytics",
    "Enhanced Notification System"
  ],
  "live": "https://edu-manage-bay.vercel.app/",
  "client": "https://github.com/mdtanjidkhan/edu-manage",
  "server": "https://github.com/mdtanjidkhan/edu-manage-server"
}

]