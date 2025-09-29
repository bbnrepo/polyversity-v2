export enum ROLE {

   SUPER_ADMIN = 'super-admin',
   INNOVATOR = 'partner-admin-innovator',
   INCUBATOR = "partner-admin-incubator", // Also referred to as "Incubator Admin" in the metrics
   INCUBATOR_MANAGER = 'incubator-manager',
   INCUBATOR_ADMIN = 'partner-admin-incubator',
   MENTOR = 'mentor',
   INVESTOR = 'investor',
   TEAM_MEMBER = 'team-member',
}


export const permissions = {
   // Dashboard permissions
   'dashboard.view': Object.values(ROLE),

   // User management
   'users.view': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR, ],
   'users.invite': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR ],
   'users.manage_all': [ ROLE.SUPER_ADMIN ],
   'users.manage_org': [ ROLE.INCUBATOR ],

   // Incubator management
   'incubator.manage_all': [ ROLE.SUPER_ADMIN ],
   'incubator.manage_own': [ ROLE.INCUBATOR ],

   // Innovation programs
   'innovation_programs.view': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR, ROLE.INNOVATOR, ROLE.MENTOR, ROLE.INVESTOR ],
   'innovation_programs.create': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR ],
   'innovation_programs.edit': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR ],
   'innovation_programs.manage': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER ],
   'innovation_programs.shortlist': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER ],

   // Program Application
   'applications.view': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR, ROLE.INCUBATOR_MANAGER ],
   'applications.review': [ ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR ],
   'applications.shortlist': [ ROLE.INCUBATOR_MANAGER ],

   // Mentor management
   'mentors.view': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR, ROLE.INCUBATOR_MANAGER, ROLE.INNOVATOR ],
   'mentors.invite': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR ],
   'mentors.assign': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR, ROLE.INCUBATOR_MANAGER ],
   'mentors.public_directory_view': Object.values(ROLE),

   // Mentorship 
   'mentorship.request': [ ROLE.INNOVATOR ],
   'mentorship.accept_reject': [ ROLE.MENTOR ],
   'mentorship.view_assigned': [ ROLE.INCUBATOR_MANAGER, ROLE.MENTOR ],

   // Innovators
   'innovators.view': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR ],
   'innovators.details': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR ],
   'innovators.manage': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ],
   'innovators.invite': Object.values(ROLE),

   // Team management (for innovators)
   'team.view': [ ROLE.INNOVATOR ],
   'team.invite': [ ROLE.INNOVATOR ],
   'team.manage': [ ROLE.INNOVATOR ],

   // Profile
   'profile.view': [ ROLE.INNOVATOR, ROLE.MENTOR, ROLE.INCUBATOR, ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.TEAM_MEMBER, ROLE.INVESTOR ],
   'profile.edit': [ ROLE.INNOVATOR, ROLE.MENTOR, ROLE.SUPER_ADMIN, ROLE.INCUBATOR_MANAGER, ROLE.INCUBATOR, ROLE.TEAM_MEMBER ],
   'profile-startup.edit': [ ROLE.INNOVATOR ],

   // Projects
   'projects.view': [ ROLE.SUPER_ADMIN, ROLE.INNOVATOR, ROLE.MENTOR, ROLE.INCUBATOR, ROLE.INCUBATOR_MANAGER, ROLE.INVESTOR ],
   'projects.create': [ ROLE.SUPER_ADMIN, ROLE.INNOVATOR ],
   'projects.edit': [ ROLE.SUPER_ADMIN, ROLE.INNOVATOR ],
   'projects.assignVc': [ ROLE.SUPER_ADMIN, ROLE.INCUBATOR ],
   // Investor features
   "investor-innovator.request": [ ROLE.INVESTOR, ROLE.MENTOR ],
   'investor.view_dashboard': [ ROLE.SUPER_ADMIN, ROLE.INVESTOR ],
   'investor.view_projects': [ ROLE.SUPER_ADMIN, ROLE.INVESTOR ],
   'investor.request_info': [ ROLE.SUPER_ADMIN, ROLE.INVESTOR ],

   // Mentored Innovators
   'mentored_innovators.view': [ ROLE.MENTOR, ROLE.INCUBATOR ],

   // Knowledge Base
   'knowledge_base.view': Object.values(ROLE),
   'knowledge_base.create': [ ROLE.SUPER_ADMIN, ROLE.MENTOR ],
   'knowledge_base.update': [ ROLE.SUPER_ADMIN, ROLE.MENTOR ],
   'knowledge_base.approve': [ ROLE.SUPER_ADMIN ],

   // Problem Box
   'problem_box.view': Object.values(ROLE),
   'problem_box.create': Object.values(ROLE),
   'problem_box.pick': [ ROLE.INNOVATOR ],

   // Reports & Analytics
   'reports.view_all': [ ROLE.SUPER_ADMIN ],
   'reports.view_own': [ ROLE.INCUBATOR, ROLE.INCUBATOR_MANAGER ],

   // Audit
   'audit.view': [ ROLE.SUPER_ADMIN ],

   // Content Moderation
   'content.moderate': [ ROLE.SUPER_ADMIN ],

   // Credentials
   'credentials.view': [ ROLE.INNOVATOR, ROLE.MENTOR, ROLE.SUPER_ADMIN, ROLE.TEAM_MEMBER, ROLE.INVESTOR ],
   'credentials.create': [ ROLE.SUPER_ADMIN ],
   'credentials.update': [ ROLE.SUPER_ADMIN ],
   'credentials.delete': [ ROLE.SUPER_ADMIN ],

   // Apps
   'apps.view': Object.values(ROLE),

   // Jobs
   'jobs.view': Object.values(ROLE),
};

export const routes = {
   HOME: '/',
   LOGIN: '/login',
   REGISTER: '/register',
   DASHBOARD: '/dashboard',
   USERS: '/dashboard/users',
   INNOVATION_PROGRAMS: '/dashboard/programs',
   INNOVATORS: '/dashboard/innovators',
   TEAM: '/dashboard/team',
   PROFILE: '/dashboard/account',
   PROJECTS: '/dashboard/projects',
   INVESTERINNOVATOR: "/dashboard/invester-innovator",
   MENTORS: '/dashboard/mentors',
   KNOWLEDGE_BASE: '/dashboard/knowledge-base',
   KNOWLEDGE_BASE_PUBLIC: '/knowledge-base',
   PROBLEM_BOX: '/problem-box',
   REPORTS: '/dashboard/reports',
   AUDIT: '/dashboard/audit',
   CREDENTIALS: '/dashboard/credentials',
   APPS: '/dashboard/apps',
   JOBS: '/jobs',
};

export const rolesNamesMapping = {
   [ ROLE.SUPER_ADMIN ]: 'Super Admin',
   [ ROLE.INCUBATOR_MANAGER ]: 'Incubator Manager',
   [ ROLE.MENTOR ]: 'Mentor',
   [ ROLE.INCUBATOR ]: 'Incubator Admin',
   [ ROLE.INNOVATOR ]: 'Innovator',
   [ ROLE.INVESTOR ]: 'Investor',
   [ ROLE.TEAM_MEMBER ]: 'Team Member',
};

export type PermissionName = keyof typeof permissions;
