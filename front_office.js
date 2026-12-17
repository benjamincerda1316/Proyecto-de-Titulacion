/**
 * MXBoard — Front Office / Trading Onboarding Module
 * Dedicated Videos & Day-by-Day Calendar Experience (Weeks 1–2 FO Core + Weeks 3–6 Mandatory & MXLearn)
 */

const FRONT_OFFICE_USERS = [
  { id: "USR-FO-LAURA", name: "Laura Borrero", nombre: "Laura Borrero", email: "lborrero@murex.com", password: "admin", role: "admin", rol: "MANAGER", avatar_initials: "LB", stream_id: "front_office", sub_team: "TRADING" },
  { id: "USR-FO-FRANCISCO", name: "Francisco Aburto Brito", nombre: "Francisco Aburto Brito", email: "faburtobrito@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "FA", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-BENJAMIN", name: "Benjamin Albisu", nombre: "Benjamin Albisu", email: "balbisu@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "BA", stream_id: "front_office", sub_team: "BSM, SecFin, FI & IM" },
  { id: "USR-FO-FELIPE", name: "Felipe Araya", nombre: "Felipe Araya", email: "fearaya@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "FA", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-MAURICIO", name: "Mauricio Campos", nombre: "Mauricio Campos", email: "mcampos@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "MC", stream_id: "front_office", sub_team: "FXO & FX Cash" },
  { id: "USR-FO-NICOLE", name: "Nicole Andrea Camus Quiroz", nombre: "Nicole Andrea Camus Quiroz", email: "ncamus@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "NC", stream_id: "front_office", sub_team: "FXO & FX Cash" },
  { id: "USR-FO-SEBASTIAN", name: "Sebastian Cortinez Ruiz", nombre: "Sebastian Cortinez Ruiz", email: "scortinezruiz@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "SC", stream_id: "front_office", sub_team: "BSM, SecFin, FI & IM" },
  { id: "USR-FO-MARIAJOSE", name: "Maria Jose Del Rio Oyarzun", nombre: "Maria Jose Del Rio Oyarzun", email: "mdelrio@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "MD", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-VICENTE", name: "Vicente Fuentealba", nombre: "Vicente Fuentealba", email: "vfuentealba@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "VF", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-RICARDO", name: "Ricardo Gomez", nombre: "Ricardo Gomez", email: "rgomez@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "RG", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-JAIME", name: "Jaime Andres Henriquez Zerene", nombre: "Jaime Andres Henriquez Zerene", email: "jhenriquez@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "JH", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-LORETO", name: "Loreto Herrera", nombre: "Loreto Herrera", email: "lherrera@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "LH", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-NICOLAS-K", name: "Nicolas Klein", nombre: "Nicolas Klein", email: "nklein@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "NK", stream_id: "front_office", sub_team: "FXO & FX Cash" },
  { id: "USR-FO-ERNESTO", name: "Ernesto Michea", nombre: "Ernesto Michea", email: "emichea@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "EM", stream_id: "front_office", sub_team: "FXO & FX Cash" },
  { id: "USR-FO-RAUL", name: "Raul Obreque Navarrete", nombre: "Raul Obreque Navarrete", email: "robrequenavarrete@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "RO", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-DIEGO", name: "Diego Perales", nombre: "Diego Perales", email: "dperales@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "DP", stream_id: "front_office", sub_team: "FXO & FX Cash" },
  { id: "USR-FO-JOAQUIN", name: "Joaquin Rodrigo Pulgar Ampuero", nombre: "Joaquin Rodrigo Pulgar Ampuero", email: "jpulgar@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "JP", stream_id: "front_office", sub_team: "BSM, SecFin, FI & IM" },
  { id: "USR-FO-GABRIEL", name: "Gabriel Rojas", nombre: "Gabriel Rojas", email: "grojas@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "GR", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-LEONARDO", name: "Leonardo Souza", nombre: "Leonardo Souza", email: "lsouza@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "LS", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-PABLO", name: "Pablo Trujillo Uribe", nombre: "Pablo Trujillo Uribe", email: "ptrujillouribe@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "PT", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-RAFAELA", name: "Rafaela Vasquez", nombre: "Rafaela Vasquez", email: "rvasquez@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "RV", stream_id: "front_office", sub_team: "BSM, SecFin, FI & IM" },
  { id: "USR-FO-ALEXANDER", name: "Alexander Diego Vera Basualto", nombre: "Alexander Diego Vera Basualto", email: "avera@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "AV", stream_id: "front_office", sub_team: "RATES" },
  { id: "USR-FO-NICOLAS-V", name: "Nicolas Vizcaya", nombre: "Nicolas Vizcaya", email: "nvizcaya@murex.com", password: "password", role: "tutor", rol: "TUTOR", avatar_initials: "NV", stream_id: "front_office", sub_team: "EQD & COM" },
  { id: "USR-FO-INTERN", name: "Intern FO", nombre: "Intern FO", email: "InternFO@murex.com", password: "password", role: "consultant", rol: "JUNIOR", avatar_initials: "IF", current_week: 1, avg_score: 0, status: "on_track", entry_date: "2026-08-04", stream_id: "front_office", sub_team: "TRADING" }
];

// Phase 1 (Weeks 1-2): 10 Front Office Core E-Learnings with verified URLs from Excel
const FRONT_OFFICE_VIDEOS = [
  {
    id: "fo-vid-1",
    item: 1,
    title: "E-learning: Discover GOM (Global Operating Model)",
    shortTitle: "GOM (Global Operating Model)",
    duration: "20 min",
    day: 1,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/5ddbd5cdabdf727c023eae0d?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-2",
    item: 2,
    title: "Essentials of UNIX in MX.3",
    shortTitle: "UNIX in MX.3",
    duration: "45 min",
    day: 1,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/60460da7fb9083456abffb4a?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-3",
    item: 3,
    title: "Overview on SQL Basics",
    shortTitle: "SQL Basics",
    duration: "30 min",
    day: 2,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/64198a5fc96bd6a64dad4cb1?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-4",
    item: 4,
    title: "MX.3 Troubleshooting: Technical Errors",
    shortTitle: "Technical Troubleshooting",
    duration: "10 min",
    day: 3,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/5e3099219d4785488a78451b?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-5",
    item: 5,
    title: "Information Security Awareness",
    shortTitle: "Security Awareness",
    duration: "1 hour",
    day: 3,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/paths/647d99a1fc92802abeef5f92/home"
  },
  {
    id: "fo-vid-6",
    item: 6,
    title: "Get Started with Front-Office Core Modules",
    shortTitle: "FO Core Modules",
    duration: "3 hours",
    day: 4,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/paths/6012c79a69f0da64b7644af5/home"
  },
  {
    id: "fo-vid-7",
    item: 7,
    title: "All you need to know about reporting MX corrective maintenance issues",
    shortTitle: "Corrective Maintenance",
    duration: "30 min",
    day: 5,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/6128df9dab3bb74c44236ad3?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-8",
    item: 8,
    title: "Get Started with Back-Office Core Modules",
    shortTitle: "BO Core Modules",
    duration: "40 min",
    day: 5,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/paths/60056139c8a6637679738e24/home"
  },
  {
    id: "fo-vid-9",
    item: 9,
    title: "E-learning: Support Knowledge Practice",
    shortTitle: "Support Knowledge",
    duration: "40 min",
    day: 6,
    platform: "MXLearn",
    url: "https://mxlearn.360learning.com/course/play/62792003497790520fa357a5?pathSessionId=663cd90c43ca1ee2901c2165&preferredLang=en"
  },
  {
    id: "fo-vid-10",
    item: 10,
    title: "E-learning: Introduction to Fixed Income (LATAM Recording)",
    shortTitle: "Fixed Income (LATAM)",
    duration: "1 hr 30 min",
    day: 7,
    platform: "SharePoint Stream",
    url: "https://mymurex.sharepoint.com/sites/CS-AMER-TRADING/_layouts/15/stream.aspx?id=%2Fsites%2FCS-AMER-TRADING%2FShared+Documents%2FProduct%2FLATAM%2FTrainings%2FLATAM+FO+Trainings%2FIntroduction+to+Fixed+Income+LATAM-20230913_170814-Meeting+Recording.mp4&startedResponseCatch=true&referrer=StreamWebApp.Web&referrerScenario=AddressBarCopied.view.ead1e3ed-da52-4e71-b6dc-8819d7ae9cbf&isSPOFile=1&xsdata=MDV8MDJ8fDY2MjM0YzJhZTQwODQyZDg1OTE5MDhkZTk3MDg0YjYyfDlhODM5NzcwZTlmYzQ3Mzc5MDVjMzcwZjY1YjBlMjI0fDB8MHw2MzkxMTQyNTkwMTM0NTgyMDF8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T2pVMlpXVXlOVEJpTFdRd1kyUXROR0V5TnkwNU1XRTJMV0ppTWpsalptUXpNREpoTVY5a1pqVTJNVE00WXkxak56SXpMVFF6T0RjdE9HVTFNeTAxWWpaa01qRmhOVGc0TmpGQWRXNXhMbWRpYkM1emNHRmpaWE12YldWemMyRm5aWE12TVRjM05UZ3lPVEE1T1Rjek53PT18MDIyYWNmMWRlMGExNGJkMmY2N2YwOGRlOTcwODRiNWZ8Mjg5NGI4ZmYyN2YyNDQ2ZWIzZTc4ZjFkODBjM2RmNDQ%3D&sdata=S1I2aHB2c0Fjb0N0dnRkd2h1dnhUREozV0FSQlA5ZXZxNkFOeVBnUyt3TT0%3D&ovuser=9a839770-e9fc-4737-905c-370f65b0e224%2Cnvizcaya%40murex.com&web=1&OR=Teams-HL&CT=1775830075356&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNjAzMTIyMzAyMCJ9"
  }
];

// Day-by-Day Front Office Induction Schedule (Days 1 to 8 + Additional Sessions — NO fixed dates, ONLY Days)
const FRONT_OFFICE_DAY_SCHEDULE = [
  // DAY 1
  {
    id: "fo-sched-d1-1", day: 1, time_start: "10:30", time_end: "12:00", duration: "1 hr 30 min",
    type: "masterclass", title: "Get Access to the Training Environment",
    bullets: ["Training environment provisioning & credentials setup", "Initial sandbox access check"],
    tutor_id: "USR-FO-LORETO", tutor_label: "Loreto Herrera", sub_team: "RATES", difficulty: "Low"
  },
  {
    id: "fo-sched-d1-2", day: 1, time_start: "12:00", time_end: "12:30", duration: "20 min",
    type: "video", video_id: "fo-vid-1", title: "E-learning: Discover GOM (Global Operating Model)",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },
  {
    id: "fo-sched-d1-3", day: 1, time_start: "15:00", time_end: "16:00", duration: "1 hr",
    type: "masterclass", title: "Murex Knowledge Ecosystem & Tools",
    bullets: ["MXdoc", "ReWex", "KYC, MXwiki, Universal Search Tool & Pega"],
    tutor_id: "USR-FO-NICOLAS-K", tutor_label: "Nicolas Klein (with Vicente Fuentealba)", sub_team: "FXO & FX Cash", difficulty: "Low"
  },
  {
    id: "fo-sched-d1-4", day: 1, time_start: "17:00", time_end: "18:00", duration: "45 min",
    type: "video", video_id: "fo-vid-2", title: "Essentials of UNIX in MX.3",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },

  // DAY 2
  {
    id: "fo-sched-d2-1", day: 2, time_start: "10:30", time_end: "12:00", duration: "1 hr 30 min",
    type: "masterclass", title: "First Login in Murex & E-Tradepad Fundamentals",
    bullets: ["First login in Murex", "User vs. Group", "E-Tradepad and Trade Query", "Insert my first trade and cancel it after"],
    tutor_id: "USR-FO-NICOLAS-V", tutor_label: "Nicolas Vizcaya", sub_team: "EQD & COM", difficulty: "Low"
  },
  {
    id: "fo-sched-d2-2", day: 2, time_start: "15:00", time_end: "16:00", duration: "1 hr",
    type: "masterclass", title: "AMER Clients Overview & OneNote Best Practices",
    bullets: ["AMER Clients overview (sell side vs buy side, relevant names, etc.)", "OneNote: the importance of taking good notes at Murex"],
    tutor_id: "USR-FO-LAURA", tutor_label: "Laura Borrero", sub_team: "TRADING", difficulty: "Low"
  },
  {
    id: "fo-sched-d2-3", day: 2, time_start: "16:30", time_end: "17:00", duration: "30 min",
    type: "video", video_id: "fo-vid-3", title: "Overview on SQL Basics",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },

  // DAY 3
  {
    id: "fo-sched-d3-1", day: 3, time_start: "10:00", time_end: "11:00", duration: "1 hr",
    type: "masterclass", title: "Basic Unix (ERM Chile + Trading Newcomers)",
    bullets: ["Basic Unix fundamentals for MX.3 environments"],
    tutor_id: null, tutor_label: "External", sub_team: "ERM / TRADING", difficulty: "Low"
  },
  {
    id: "fo-sched-d3-2", day: 3, time_start: "11:30", time_end: "12:30", duration: "1 hr",
    type: "masterclass", title: "MXEM & Environment Databases",
    bullets: ["MXEM navigation", "How to start / stop environments", "Databases for each environment (FIN, REP, MLC)"],
    tutor_id: "USR-FO-GABRIEL", tutor_label: "Gabriel Rojas", sub_team: "RATES", difficulty: "Low"
  },
  {
    id: "fo-sched-d3-3", day: 3, time_start: "12:30", time_end: "13:00", duration: "10 min",
    type: "video", video_id: "fo-vid-4", title: "MX.3 Troubleshooting: Technical Errors",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },
  {
    id: "fo-sched-d3-4", day: 3, time_start: "16:30", time_end: "17:30", duration: "1 hour",
    type: "video", video_id: "fo-vid-5", title: "Information Security Awareness",
    bullets: ["Self-paced MXLearn path"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },

  // DAY 4
  {
    id: "fo-sched-d4-1", day: 4, time_start: "09:30", time_end: "11:00", duration: "1 hr 30 min (Block 1/3)",
    type: "video", video_id: "fo-vid-6", title: "Get Started with Front-Office Core Modules (Part 1)",
    bullets: ["Front-Office Core Modules MXLearn learning path (3 hrs total)"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "FRONT OFFICE", difficulty: "Low"
  },
  {
    id: "fo-sched-d4-2", day: 4, time_start: "12:00", time_end: "13:00", duration: "1 hr (Block 2/3)",
    type: "video", video_id: "fo-vid-6", title: "Get Started with Front-Office Core Modules (Part 2)",
    bullets: ["Continuation of Front-Office Core Modules learning path"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "FRONT OFFICE", difficulty: "Low"
  },
  {
    id: "fo-sched-d4-3", day: 4, time_start: "15:00", time_end: "16:00", duration: "1 hr",
    type: "masterclass", title: "Most Relevant Market Data",
    bullets: ["Published Spots", "Revaluation rate curves", "Curve assignments & market data setup"],
    tutor_id: "USR-FO-JOAQUIN", tutor_label: "Joaquin Rodrigo Pulgar Ampuero", sub_team: "BSM, SecFin, FI & IM", difficulty: "Low"
  },
  {
    id: "fo-sched-d4-4", day: 4, time_start: "16:30", time_end: "18:00", duration: "1 hr 30 min (Block 3/3)",
    type: "video", video_id: "fo-vid-6", title: "Get Started with Front-Office Core Modules (Part 3)",
    bullets: ["Completion of Front-Office Core Modules learning path"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "FRONT OFFICE", difficulty: "Low"
  },

  // DAY 5
  {
    id: "fo-sched-d5-1", day: 5, time_start: "10:00", time_end: "10:30", duration: "30 min",
    type: "masterclass", title: "Explanation of Homework Assignment",
    bullets: ["Briefing and expectations for the practical homework assignment (due Day 6 EOD)"],
    tutor_id: "USR-FO-NICOLAS-V", tutor_label: "Nicolas Vizcaya", sub_team: "EQD & COM", difficulty: "Low"
  },
  {
    id: "fo-sched-d5-2", day: 5, time_start: "11:00", time_end: "11:30", duration: "30 min",
    type: "video", video_id: "fo-vid-7", title: "All you need to know about reporting MX corrective maintenance issues",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },
  {
    id: "fo-sched-d5-3", day: 5, time_start: "14:00", time_end: "15:30", duration: "1 hr 30 min",
    type: "masterclass", title: "How to Contact BPCs and PDD Teams",
    bullets: ["Escalation matrix & working with BPCs and PDD teams"],
    tutor_id: "USR-FO-RICARDO", tutor_label: "Ricardo Gomez", sub_team: "RATES", difficulty: "Low",
    note: "Verify availability / reassign tutor if OOO"
  },
  {
    id: "fo-sched-d5-4", day: 5, time_start: "15:30", time_end: "16:30", duration: "40 min",
    type: "video", video_id: "fo-vid-8", title: "Get Started with Back-Office Core Modules",
    bullets: ["Self-paced MXLearn path"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },

  // DAY 6
  {
    id: "fo-sched-d6-2", day: 6, time_start: "14:00", time_end: "15:30", duration: "1 hr 30 min",
    type: "masterclass", title: "Bond Generator & Swap Generator",
    bullets: ["Bond Generator configuration", "Swap Generator parameterization"],
    tutor_id: "USR-FO-SEBASTIAN", tutor_label: "Sebastian Cortinez Ruiz & Rafaela Vasquez", sub_team: "BSM, SecFin, FI & IM", difficulty: "Medium"
  },
  {
    id: "fo-sched-d6-3", day: 6, time_start: "15:30", time_end: "16:30", duration: "40 min",
    type: "video", video_id: "fo-vid-9", title: "E-learning: Support Knowledge Practice",
    bullets: ["Self-paced MXLearn module"], tutor_id: null, tutor_label: "MXLearn Self-Paced", sub_team: "CORE", difficulty: "Low"
  },
  {
    id: "fo-sched-d6-4", day: 6, time_start: "16:30", time_end: "17:00", duration: "30 min",
    type: "masterclass", title: "Timesheet Registration",
    bullets: ["Charging codes and semi-monthly registration guide"],
    tutor_id: "USR-FO-ALEXANDER", tutor_label: "Alexander Diego Vera Basualto", sub_team: "RATES", difficulty: "Low"
  },

  // DAY 7
  {
    id: "fo-sched-d7-1", day: 7, time_start: "10:00", time_end: "11:30", duration: "1 hr 30 min",
    type: "masterclass", title: "High Level Pre-Trade Sequence & Formula Debugger",
    bullets: ["High level pre-trade sequence walkthrough", "Using Formula Debugger in MX.3"],
    tutor_id: "USR-FO-ERNESTO", tutor_label: "Ernesto Michea", sub_team: "FXO & FX Cash", difficulty: "Medium"
  },
  {
    id: "fo-sched-d7-2", day: 7, time_start: "14:30", time_end: "16:00", duration: "1 hr 30 min",
    type: "video", video_id: "fo-vid-10", title: "E-learning: Introduction to Fixed Income (LATAM)",
    bullets: ["LATAM FO Trainings recorded session (SharePoint Stream)"], tutor_id: null, tutor_label: "SharePoint Stream Recording", sub_team: "FIXED INCOME", difficulty: "Low"
  },
  {
    id: "fo-sched-d7-3", day: 7, time_start: "17:30", time_end: "18:00", duration: "30 min",
    type: "masterclass", title: "Wrap Up FO Training Week",
    bullets: ["Q&A, feedback review and transition to Weeks 3–6 Mandatory & MXLearn modules"],
    tutor_id: "USR-FO-LAURA", tutor_label: "Laura Borrero", sub_team: "TRADING", difficulty: "Low"
  },

  // DAY 8
  {
    id: "fo-sched-d8-1", day: 8, time_start: "11:00", time_end: "12:00", duration: "1 hr",
    type: "masterclass", title: "Simulation Module",
    bullets: ["Simulation views, portfolios and risk sensitivities walkthrough"],
    tutor_id: "USR-FO-FRANCISCO", tutor_label: "Francisco Aburto Brito", sub_team: "EQD & COM", difficulty: "Low"
  },

  // ADDITIONAL SESSIONS (TO SCHEDULE — from Lessons sheet)
  {
    id: "fo-sched-extra-1", day: 0, time_start: "TBD", time_end: "TBD", duration: "1 hr",
    type: "masterclass", title: "EQ/COM Training",
    bullets: ["Equity Derivatives & Commodities desk fundamentals"],
    tutor_id: "USR-FO-MARIAJOSE", tutor_label: "Maria Jose Del Rio Oyarzun", sub_team: "EQD & COM", difficulty: "Low",
    note: "Assign to a day when scheduling cohort"
  },
  {
    id: "fo-sched-extra-2", day: 0, time_start: "TBD", time_end: "TBD", duration: "45 min",
    type: "masterclass", title: "Rates Training",
    bullets: ["Interest Rates desk fundamentals & MX.3 workflows"],
    tutor_id: "USR-FO-FELIPE", tutor_label: "Felipe Araya", sub_team: "RATES", difficulty: "Low",
    note: "Assign to a day when scheduling cohort"
  }
];

(function attachFrontOfficeToApp() {
  if (typeof app === 'undefined') return;

  // Front Office UI State
  app.state.foActiveTab = 'videos';
  app.state.foVideoPhase = 'videos'; // 'videos' (10 FO E-Learnings) | 'masterclasses' (Days 1-8) | 'mandatory' (W3-W6)
  app.state.foMxLearnFolder = 'financial_markets';
  app.state.foMxLearnSubfolder = 'fit_for_banking';
  app.state.foCalendarSubtab = 'days'; // 'days' | 'monthly' | 'request'
  app.state.foDayFilter = '1'; // '1'..'8' | '0' | 'all'
  app.state.foAdminActiveTab = 'tracking'; // 'tracking' | 'calendar' | 'team'
  app.state.foAdminCalendarSubtab = 'days'; // 'days' | 'monthly' | 'schedule' | 'pending'
  app.state.foAdminDayFilter = '1';
  app.state.foAdminMySessionsOnly = false;
  app.state.foInspectedUser = null;
  app.state.foInspectTab = 'fo_videos'; // 'fo_videos' | 'sessions' | 'mandatory' | 'mxlearn'
  app.state.foInspectMxLearnFolder = 'financial_markets';
  app.state.foInspectMxLearnSubfolder = 'fit_for_banking';

  // Helper: Stream Detection
  app.getUserStream = function(user) {
    if (!user) return 'finance';
    return user.stream_id || 'finance';
  };

  app.isFrontOfficeUser = function(user) {
    return this.getUserStream(user || this.state.activeUser) === 'front_office';
  };

  app.getStreamUsers = function(streamId) {
    const target = streamId || this.getUserStream(this.state.activeUser);
    return (this.state.db && this.state.db.users ? this.state.db.users : []).filter(
      u => this.getUserStream(u) === target
    );
  };

  // Auto-ensure all 23 Front Office members + InternFO@murex.com exist in state.db
  app.autoMigrateFrontOffice = function() {
    if (!this.state.db || !this.state.db.users) return;
    let changed = false;

    // Default existing users without stream_id to 'finance'
    this.state.db.users.forEach(u => {
      if (!u.stream_id) {
        u.stream_id = 'finance';
        changed = true;
      }
    });

    FRONT_OFFICE_USERS.forEach(fu => {
      const existing = this.state.db.users.find(
        u => u.id === fu.id || (u.email && u.email.toLowerCase() === fu.email.toLowerCase())
      );
      if (!existing) {
        this.state.db.users.push({
          ...fu,
          progreso_mallas: []
        });
        changed = true;
      } else {
        if (existing.stream_id !== 'front_office') {
          existing.stream_id = 'front_office';
          changed = true;
        }
        if (!existing.sub_team && fu.sub_team) {
          existing.sub_team = fu.sub_team;
          changed = true;
        }
      }
    });

    if (!this.state.db.tutor_junior_mapping) this.state.db.tutor_junior_mapping = {};
    if (!this.state.db.tutor_junior_mapping['USR-FO-INTERN']) {
      this.state.db.tutor_junior_mapping['USR-FO-INTERN'] = 'USR-FO-NICOLAS-V';
      changed = true;
    }

    if (!this.state.db.consultant_progress) this.state.db.consultant_progress = {};
    if (!this.state.db.consultant_progress['USR-FO-INTERN']) {
      this.state.db.consultant_progress['USR-FO-INTERN'] = {
        completed_weeks: [],
        checklist_states: {},
        test_scores: {},
        test_attempts: {},
        test_times: {},
        deliverables: {},
        comments: {},
        game_scores: {},
        quiz_spent: {}
      };
      changed = true;
    }

    if (!this.state.db.onboarding_progress) this.state.db.onboarding_progress = {};
    if (!this.state.db.onboarding_progress['USR-FO-INTERN']) {
      this.state.db.onboarding_progress['USR-FO-INTERN'] = {};
    }

    if (changed) {
      this.saveDatabase();
    }
  };

  // Helper: format duration string from HH:MM start & end
  app.formatFoDuration = function(startStr, endStr, fallback) {
    if (!startStr || !endStr || startStr === 'TBD' || endStr === 'TBD') return fallback || '';
    const [sh, sm] = startStr.split(':').map(Number);
    const [eh, em] = endStr.split(':').map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) return fallback || '';
    const diff = (eh * 60 + em) - (sh * 60 + sm);
    if (diff <= 0) return fallback || '';
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    if (hrs > 0 && mins > 0) return `${hrs} hr${hrs > 1 ? 's' : ''} ${mins} min`;
    if (hrs > 0) return `${hrs} hr${hrs > 1 ? 's' : ''}`;
    return `${mins} min`;
  };

  // Business-day helpers (Monday–Friday only; Day 1 = next workday AFTER entry_date)
  app.parseFoIsoDate = function(dateStr) {
    if (!dateStr || typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) return null;
    const [y, m, d] = dateStr.trim().split('-').map(Number);
    return new Date(y, m - 1, d);
  };

  app.formatFoIsoDate = function(dateObj) {
    if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) return null;
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
  };

  app.isFoWorkday = function(dateStr) {
    const dt = this.parseFoIsoDate(dateStr);
    if (!dt) return false;
    const dow = dt.getDay();
    return dow >= 1 && dow <= 5;
  };

  app.addFoBusinessDays = function(entryDateStr, businessDayNumber) {
    const start = this.parseFoIsoDate(entryDateStr);
    const offset = parseInt(businessDayNumber, 10);
    if (!start || isNaN(offset) || offset < 1) return null;
    const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    let added = 0;
    while (added < offset) {
      cur.setDate(cur.getDate() + 1);
      const dow = cur.getDay();
      if (dow !== 0 && dow !== 6) added++;
    }
    return this.formatFoIsoDate(cur);
  };

  app.formatFoShortDate = function(dateStr) {
    const dt = this.parseFoIsoDate(dateStr);
    if (!dt) return '';
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[dt.getDay()]}, ${months[dt.getMonth()]} ${dt.getDate()}`;
  };

  app.getFoSessionDateForJunior = function(session, junior) {
    if (!session || !junior) return null;
    const prog = (this.state.db && this.state.db.onboarding_progress && this.state.db.onboarding_progress[junior.id]) || {};
    const customDate = prog[`FO_DATE_${session.id}`];
    if (customDate && this.isFoWorkday(customDate)) {
      return customDate;
    }
    const dayNum = parseInt(session.day, 10);
    if (dayNum >= 1 && junior.entry_date) {
      return this.addFoBusinessDays(junior.entry_date, dayNum);
    }
    return null;
  };

  app.setFoSessionDateForJunior = function(juniorId, sessionId, dateStr, silentToast = false) {
    const r = this.state.activeUser ? this.state.activeUser.role : '';
    if (!this.state.activeUser || (r !== 'admin' && r !== 'tutor' && r !== 'senior')) {
      this.showToast('Only Front Office Tutors or Admin can reschedule classes.', 'danger');
      return false;
    }
    if (!juniorId || !sessionId) return false;

    if (dateStr && !this.isFoWorkday(dateStr)) {
      this.showToast('Only Monday–Friday workdays are allowed. Weekends cannot be scheduled.', 'warning');
      return false;
    }

    if (!this.state.db.onboarding_progress) this.state.db.onboarding_progress = {};
    if (!this.state.db.onboarding_progress[juniorId]) this.state.db.onboarding_progress[juniorId] = {};

    const key = `FO_DATE_${sessionId}`;
    if (dateStr) {
      this.state.db.onboarding_progress[juniorId][key] = dateStr;
    } else {
      delete this.state.db.onboarding_progress[juniorId][key];
    }

    this.saveDatabase();
    if (!silentToast) {
      this.showToast(dateStr ? `Class moved to ${this.formatFoShortDate(dateStr)}.` : 'Class date reset to default workday.');
    }
    this.renderFoAdminScheduleBoard();
    if (this.state.foAdminCalendarSubtab === 'monthly') {
      const isAdmin = this.state.activeUser.role === 'admin';
      this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', isAdmin ? 'manager' : 'expert');
    }
    if (this.state.foInspectedUser) {
      this.renderFoInspectorBody();
    }
    return true;
  };

  app.buildFoCalendarEvents = function(mode, selectedJuniorId) {
    const activeUser = this.state.activeUser;
    if (!activeUser) return [];
    const foUsers = this.getStreamUsers('front_office');
    const foJuniors = foUsers.filter(u => u.role === 'consultant');
    const scheduleMc = this.getFoScheduleItems().filter(s => s.type === 'masterclass');

    let targetJuniors = [];
    if (mode === 'junior') {
      targetJuniors = [activeUser];
    } else if (mode === 'manager') {
      const target = foJuniors.find(j => j.id === selectedJuniorId) || foJuniors[0];
      targetJuniors = target ? [target] : [];
    } else {
      // Tutor / Expert view: show FO masterclasses assigned to this tutor across all FO juniors
      targetJuniors = foJuniors;
    }

    const events = [];
    targetJuniors.forEach(junior => {
      scheduleMc.forEach(s => {
        if ((mode === 'expert' || mode === 'tutor') && s.tutor_id !== activeUser.id) return;
        const dateStr = this.getFoSessionDateForJunior(s, junior);
        if (!dateStr) return;

        const isDone = !!this.getOnboardingCheckState(junior.id, `FO_SESS_${s.id}`);
        const hasTimes = s.time_start && s.time_start !== 'TBD';
        const timeStart = hasTimes ? s.time_start : '09:00';
        const timeEnd = (s.time_end && s.time_end !== 'TBD') ? s.time_end : '10:00';

        events.push({
          id: `fo-cal-mc-${junior.id}-${s.id}`,
          title: s.day > 0 ? `D${s.day} · ${s.title}` : s.title,
          type: 'masterclass',
          junior_id: junior.id,
          expert_id: s.tutor_id || 'EXTERNAL',
          block_day: dateStr,
          time_start: timeStart,
          time_end: timeEnd,
          planned_minutes: 60,
          executed_minutes: isDone ? 60 : null,
          status: isDone ? 'ejecutada' : 'aprobada',
          block_reason: (s.bullets || []).join(' · ') || s.title,
          week_number: s.day > 5 ? 2 : 1,
          organizador_id: 'USR-FO-LAURA',
          estado_confirmacion: 'FIXED',
          bloqueado_edicion: false,
          is_fo_masterclass: true,
          fo_session_id: s.id,
          fo_tutor_label: s.tutor_label || 'External',
          fo_desk: s.sub_team || 'TRADING',
          fo_done: isDone
        });
      });
    });

    return events;
  };

  // Schedule overrides persisted cleanly inside onboarding_progress['__FO_SCHEDULE_OVERRIDES__']
  app.getFoScheduleItems = function() {
    const overrides = (this.state.db && this.state.db.onboarding_progress && this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__']) || {};
    return FRONT_OFFICE_DAY_SCHEDULE.map(item => {
      const ov = overrides[item.id] || {};
      const resolvedTutorId = ov.tutor_id !== undefined ? ov.tutor_id : item.tutor_id;
      let tutorLabel = ov.tutor_id === null ? 'External' : item.tutor_label;
      let subTeam = item.sub_team;
      if (resolvedTutorId && this.state.db && this.state.db.users) {
        const tutorObj = this.state.db.users.find(u => u.id === resolvedTutorId);
        if (tutorObj) {
          tutorLabel = tutorObj.name;
          subTeam = tutorObj.sub_team || subTeam;
        }
      }
      const timeStart = ov.time_start !== undefined ? ov.time_start : item.time_start;
      const timeEnd = ov.time_end !== undefined ? ov.time_end : item.time_end;
      const duration = (ov.time_start !== undefined || ov.time_end !== undefined)
        ? this.formatFoDuration(timeStart, timeEnd, item.duration)
        : item.duration;
      return {
        ...item,
        day: ov.day !== undefined ? parseInt(ov.day, 10) : item.day,
        time_start: timeStart,
        time_end: timeEnd,
        duration: duration,
        tutor_id: resolvedTutorId,
        tutor_label: tutorLabel,
        sub_team: subTeam
      };
    });
  };

  app.updateFoScheduleOverride = function(itemId, patch) {
    const r = this.state.activeUser ? this.state.activeUser.role : '';
    if (!this.state.activeUser || (r !== 'admin' && r !== 'tutor' && r !== 'senior')) {
      this.showToast('Only Front Office Tutors or Admin can modify class assignments.', 'danger');
      return;
    }
    if (!this.state.db.onboarding_progress) this.state.db.onboarding_progress = {};
    if (!this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__']) {
      this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'] = {};
    }
    const prev = this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'][itemId] || {};
    this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'][itemId] = { ...prev, ...patch };

    // If Day N was explicitly reassigned, clear custom date override for the targeted junior so it snaps to the new workday
    if (patch.day !== undefined && this.state.foScheduleTargetJuniorId) {
      const jrProg = this.state.db.onboarding_progress[this.state.foScheduleTargetJuniorId];
      if (jrProg && jrProg[`FO_DATE_${itemId}`]) {
        delete jrProg[`FO_DATE_${itemId}`];
      }
    }

    this.saveDatabase();
    this.showToast('Session instructor / schedule updated.');
    this.renderFoAdminScheduleBoard();
    if (this.state.foAdminCalendarSubtab === 'monthly') {
      const isAdmin = this.state.activeUser.role === 'admin';
      this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', isAdmin ? 'manager' : 'expert');
    }
    if (this.state.foInspectedUser) {
      this.renderFoInspectorBody();
    }
  };

  app.setFoScheduleTargetJunior = function(juniorId) {
    this.state.foScheduleTargetJuniorId = juniorId;
    this.renderFoAdminScheduleBoard();
  };

  app.toggleFoSessionForJunior = function(juniorId, sessionId, checked) {
    const r = this.state.activeUser ? this.state.activeUser.role : '';
    if (!this.state.activeUser || (r !== 'admin' && r !== 'tutor' && r !== 'senior')) {
      this.showToast('Only Front Office Tutors or Admin can mark classes as completed.', 'danger');
      return;
    }
    if (!juniorId) return;
    this.setOnboardingCheckState(juniorId, `FO_SESS_${sessionId}`, checked);
    this.showToast(checked ? 'Session marked as completed.' : 'Session marked as pending.');
    this.renderFoAdminTracking();
    this.renderFoAdminScheduleBoard();
  };

  // Compute Front Office overall progress metrics for any FO junior
  app.getFoProgressStats = function(userId) {
    // 1. FO Core Videos (10)
    const foVideosTotal = FRONT_OFFICE_VIDEOS.length;
    let foVideosDone = 0;
    FRONT_OFFICE_VIDEOS.forEach(v => {
      if (this.getOnboardingCheckState(userId, `FO_VID_${v.id}`)) foVideosDone++;
    });

    // 2. FO Masterclasses / Tutor Sessions (all masterclass items)
    const sessions = this.getFoScheduleItems().filter(s => s.type === 'masterclass');
    const sessionsTotal = sessions.length;
    let sessionsDone = 0;
    sessions.forEach(s => {
      if (this.getOnboardingCheckState(userId, `FO_SESS_${s.id}`)) sessionsDone++;
    });

    // 3. Murex Mandatory Onboarding (Weeks 3-6, 22 items)
    let mandatoryTotal = 0;
    let mandatoryDone = 0;
    tablasOnboardingGlobal.forEach(t => {
      t.items.forEach(item => {
        mandatoryTotal++;
        if (this.getOnboardingCheckState(userId, item.nombre)) mandatoryDone++;
      });
    });

    const totalItems = foVideosTotal + mandatoryTotal;
    const totalDone = foVideosDone + mandatoryDone;
    const overallPct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

    return {
      foVideosTotal, foVideosDone, foVideosPct: Math.round((foVideosDone / foVideosTotal) * 100),
      sessionsTotal, sessionsDone, sessionsPct: sessionsTotal > 0 ? Math.round((sessionsDone / sessionsTotal) * 100) : 0,
      mandatoryTotal, mandatoryDone, mandatoryPct: mandatoryTotal > 0 ? Math.round((mandatoryDone / mandatoryTotal) * 100) : 0,
      totalItems, totalDone, overallPct
    };
  };

  // ==========================================================================
  // FRONT OFFICE JUNIOR VIEW (InternFO@murex.com & FO Newcomers)
  // ==========================================================================
  app.renderFrontOfficeConsultantView = function() {
    const user = this.state.activeUser;
    if (!user) return;

    const stats = this.getFoProgressStats(user.id);
    const tutorId = (this.state.db.tutor_junior_mapping || {})[user.id];
    const tutor = (this.state.db.users || []).find(u => u.id === tutorId);

    const welcomeTitle = document.getElementById('fo-welcome-title');
    if (welcomeTitle) welcomeTitle.innerText = `Hello, ${user.name}`;

    const tutorBadge = document.getElementById('fo-assigned-tutor-label');
    if (tutorBadge) {
      tutorBadge.innerText = tutor ? `Assigned Tutor: ${tutor.name} (${tutor.sub_team || 'Front Office'})` : 'Front Office / Trading Onboarding';
    }

    const progText = document.getElementById('fo-progress-text');
    if (progText) {
      progText.innerText = `${stats.totalDone} of ${stats.totalItems} videos & onboarding items completed (${stats.overallPct}%)`;
    }
    const progFill = document.getElementById('fo-progress-fill');
    if (progFill) progFill.style.width = `${stats.overallPct}%`;

    const ringVal = document.getElementById('fo-ring-percent');
    if (ringVal) ringVal.innerText = `${stats.overallPct}%`;
    const ringCircle = document.getElementById('fo-score-ring');
    if (ringCircle) {
      const circumference = 2 * Math.PI * 50;
      ringCircle.style.strokeDashoffset = circumference - (stats.overallPct / 100) * circumference;
    }

    const pillVideos = document.getElementById('fo-stat-core-videos');
    const pillSessions = document.getElementById('fo-stat-sessions');
    const pillMand = document.getElementById('fo-stat-mandatory');
    if (pillVideos) pillVideos.innerText = `${stats.foVideosDone}/${stats.foVideosTotal}`;
    if (pillSessions) pillSessions.innerText = `${stats.sessionsDone}/${stats.sessionsTotal}`;
    if (pillMand) pillMand.innerText = `${stats.mandatoryDone}/${stats.mandatoryTotal}`;

    this.switchFoJuniorTab(this.state.foActiveTab || 'videos');
  };

  app.switchFoJuniorTab = function(tabName) {
    this.state.foActiveTab = tabName;
    const btnVideos = document.getElementById('fo-tab-videos');
    const btnCalendar = document.getElementById('fo-tab-calendar');
    const btnLinks = document.getElementById('fo-tab-links');
    const paneVideos = document.getElementById('fo-pane-videos');
    const paneCalendar = document.getElementById('fo-pane-calendar');
    const paneLinks = document.getElementById('fo-pane-links');

    if (btnVideos) btnVideos.classList.toggle('active', tabName === 'videos');
    if (btnCalendar) btnCalendar.classList.toggle('active', tabName === 'calendar');
    if (btnLinks) btnLinks.classList.toggle('active', tabName === 'links');
    if (paneVideos) paneVideos.classList.toggle('active', tabName === 'videos');
    if (paneCalendar) paneCalendar.classList.toggle('active', tabName === 'calendar');
    if (paneLinks) paneLinks.classList.toggle('active', tabName === 'links');

    if (tabName === 'videos') {
      this.switchFoVideoPhase(this.state.foVideoPhase || 'videos');
    } else if (tabName === 'calendar') {
      this.switchFoCalendarSubtab(this.state.foCalendarSubtab || 'days');
    } else if (tabName === 'links') {
      this.renderFoUsefulLinks();
    }
  };

  // Front Office Intern Useful Links Catalog (16 portals & references)
  const FRONT_OFFICE_USEFUL_LINKS = [
    // Knowledge & Docs
    {
      title: "Murex Documentation",
      category: "Knowledge & Docs",
      description: "Official MX.3 documentation portal and technical reference pages.",
      url: "https://docs.murex.com/pages/viewpage?pageId=311887839"
    },
    {
      title: "MXwiki",
      category: "Knowledge & Docs",
      description: "Internal Confluence knowledge base and popular Murex team spaces.",
      url: "https://mxwiki.murex.com/confluence/#popular"
    },
    {
      title: "UST (Universal Search Tool)",
      category: "Knowledge & Docs",
      description: "Unified search portal across Murex documentation, wiki and cases.",
      url: "https://mxportal.murex.com/apps/ust/"
    },
    {
      title: "New Universal Search Tool — Cheat Sheet",
      category: "Knowledge & Docs",
      description: "Cheat Sheet de búsqueda en UST (Client Services · MXWIKI).",
      url: "https://mxwiki.murex.com/confluence/spaces/CS/pages/404880150/New+Universal+Search+Tool"
    },
    {
      title: "Mxpert (Agent Chat)",
      category: "Knowledge & Docs",
      description: "Murex AI Agent Chat assistant for fast internal Q&A.",
      url: "https://mxagents.murex.com/"
    },

    // Support & Environments
    {
      title: "Pega CRM",
      category: "Support & Environments",
      description: "Client Services CRM portal for case handling and client requests.",
      url: "https://cscrm.murex.com/prweb/sso/cIpHYW72kkubZ_pxqR3eSA%5B%5B*/!STANDARD?pzPostData=1408482962"
    },
    {
      title: "Murex CRM",
      category: "Support & Environments",
      description: "PeopleSoft CRM Quick Access portal.",
      url: "http://psoftapp:8081/psp/crmprd/EMPLOYEE/CRM/h/?tab=QUICK_ACCESS"
    },
    {
      title: "MXJira",
      category: "Support & Environments",
      description: "Jira issue tracking and MXSUP support board.",
      url: "https://mxjira.murex.com/browse/MXSUP-8925?filter=-2"
    },
    {
      title: "Citrix Workspace",
      category: "Support & Environments",
      description: "Remote desktop and virtual applications workspace.",
      url: "https://citrix.murex.com/Citrix/MXCITRIXWeb/"
    },
    {
      title: "Kapla (Daily Environment)",
      category: "Support & Environments",
      description: "MX.3 Configuration Product Daily environment guide (Kapla · MXWIKI).",
      url: "https://mxwiki.murex.com/confluence/spaces/KAPL/pages/430186208/MX.3+Configuration+Product+Daily+environment"
    },

    // Corporate & Admin
    {
      title: "ServiceNow",
      category: "Corporate & Admin",
      description: "Employee Center for IT support, requests and corporate services.",
      url: "https://murex.service-now.com/esc"
    },
    {
      title: "Workday",
      category: "Corporate & Admin",
      description: "HR portal, employee profile, time off and administrative tasks.",
      url: "https://wd3.myworkday.com.mcas.ms/murex/d/home.htmld"
    },
    {
      title: "MxTime",
      category: "Corporate & Admin",
      description: "Semi-monthly timesheet and project hours booking.",
      url: "http://psoftfin:8082/psp/fdmprd/TIMEREPORT/ERP/h/?tab=DEFAULT"
    },
    {
      title: "Permiso MxTime",
      category: "Corporate & Admin",
      description: "Access to Project Code for External Consultants (Employee Center).",
      url: "https://murex.service-now.com/esc?id=sc_cat_item&sys_id=9ba15375db884c10075516f35b961971"
    },
    {
      title: "MxIntra",
      category: "Corporate & Admin",
      description: "Murex corporate intranet home page.",
      url: "https://mxintra/home"
    },
    {
      title: "Condeco",
      category: "Corporate & Admin",
      description: "Reservar PC / office desk and workstation booking.",
      url: "https://murex.condecosoftware.com/master.aspx"
    }
  ];

  app.setFoLinksCategory = function(cat) {
    this.state.foLinksCategory = cat || 'All';
    this.renderFoUsefulLinks();
  };

  app.setFoLinksSearch = function(query) {
    this.state.foLinksSearch = (query || '').trim();
    this.renderFoUsefulLinks();
  };

  app.renderFoUsefulLinks = function() {
    const container = document.getElementById('fo-useful-links-container');
    if (!container) return;

    const categories = ['All', ...new Set(FRONT_OFFICE_USEFUL_LINKS.map(l => l.category))];
    if (!this.state.foLinksCategory || !categories.includes(this.state.foLinksCategory)) {
      this.state.foLinksCategory = 'All';
    }
    const activeCat = this.state.foLinksCategory;
    const query = (this.state.foLinksSearch || '').toLowerCase();

    const toolbar = document.getElementById('fo-links-toolbar');
    if (toolbar) {
      toolbar.querySelectorAll('.fo-mc-chip-btn').forEach(b => b.remove());
      const spacer = toolbar.querySelector('.fo-mc-toolbar-spacer');
      categories.forEach(c => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fo-mc-chip-btn' + (c === activeCat ? ' active' : '');
        btn.textContent = c;
        btn.onclick = () => this.setFoLinksCategory(c);
        if (spacer) toolbar.insertBefore(btn, spacer);
        else toolbar.appendChild(btn);
      });
    }

    const filtered = FRONT_OFFICE_USEFUL_LINKS.filter(link => {
      const catMatch = activeCat === 'All' || link.category === activeCat;
      const qMatch = !query ||
        link.title.toLowerCase().includes(query) ||
        link.description.toLowerCase().includes(query) ||
        link.category.toLowerCase().includes(query);
      return catMatch && qMatch;
    });

    const countPill = document.getElementById('fo-links-count-pill');
    if (countPill) {
      countPill.textContent = `${filtered.length} of ${FRONT_OFFICE_USEFUL_LINKS.length} links`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `<div class="fo-mc-empty">No links match your search.</div>`;
      return;
    }

    const ICON_EXT = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

    // Group cleanly by category when showing All, or flat grid for a single category
    const groups = new Map();
    filtered.forEach(l => {
      if (!groups.has(l.category)) groups.set(l.category, []);
      groups.get(l.category).push(l);
    });

    let html = '';
    groups.forEach((items, catName) => {
      html += `
        <div class="fo-links-section">
          <div class="fo-links-section-head">
            <span class="fo-links-section-title">${catName}</span>
            <span class="fo-links-section-count">${items.length}</span>
          </div>
          <div class="fo-links-grid">
            ${items.map(l => `
              <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="fo-link-card">
                <div class="fo-link-card-body">
                  <div class="fo-link-card-title">${l.title}</div>
                  <div class="fo-link-card-desc">${l.description}</div>
                </div>
                <span class="fo-link-card-ext" aria-hidden="true">${ICON_EXT}</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  };

  app.switchFoVideoPhase = function(phaseKey) {
    if (phaseKey !== 'videos' && phaseKey !== 'masterclasses' && phaseKey !== 'mandatory') {
      phaseKey = 'videos';
    }
    this.state.foVideoPhase = phaseKey;
    ['videos', 'masterclasses', 'mandatory'].forEach(k => {
      const btn = document.getElementById(`fo-vphase-btn-${k}`);
      const pane = document.getElementById(`fo-vphase-pane-${k}`);
      if (btn) btn.classList.toggle('active', k === phaseKey);
      if (pane) pane.style.display = k === phaseKey ? 'block' : 'none';
    });

    if (phaseKey === 'videos') {
      this.renderFoCoreVideosList();
    } else if (phaseKey === 'masterclasses') {
      this.renderFoMasterclassesList();
    } else if (phaseKey === 'mandatory') {
      this.renderFoMandatoryTables();
    }
  };

  app.parseFoDurationToMinutes = function(text) {
    if (typeof text === 'number' && !isNaN(text)) return Math.max(0, Math.round(text));
    if (!text || typeof text !== 'string') return 0;
    let total = 0;
    const hrMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)\b/i);
    const minMatch = text.match(/(\d+)\s*(?:minutes?|mins?|m)\b/i);
    if (hrMatch) total += Math.round(parseFloat(hrMatch[1]) * 60);
    if (minMatch) total += parseInt(minMatch[1], 10);
    return total;
  };

  app.formatFoMinutes = function(m) {
    const mins = Math.max(0, Math.round(Number(m) || 0));
    const h = Math.floor(mins / 60);
    const r = mins % 60;
    if (h && r) {
      return `${h} h ${r < 10 ? '0' + r : r} min`;
    }
    if (h) return `${h} h`;
    if (r) return `${r} min`;
    return '0 min';
  };

  app.mapFoCoreElearnings = function(userId) {
    return FRONT_OFFICE_VIDEOS.map(v => ({
      id: v.id,
      day: Number(v.day) || 1,
      title: v.title,
      mins: this.parseFoDurationToMinutes(v.duration),
      url: v.url,
      done: !!this.getOnboardingCheckState(userId, `FO_VID_${v.id}`)
    }));
  };

  app.toggleFoVideoCheck = function(videoId, checked) {
    if (!this.state.activeUser) return;
    const userId = this.state.activeUser.id;
    const itemKey = `FO_VID_${videoId}`;
    const prevChecked = !!this.getOnboardingCheckState(userId, itemKey);

    // Optimistic update + immediate UI refresh
    const savePromise = this.setOnboardingCheckState(userId, itemKey, !!checked);
    this.renderFrontOfficeConsultantView();

    // Roll back if the Supabase write fails
    if (savePromise && typeof savePromise.then === 'function') {
      savePromise.then(ok => {
        if (ok === false) {
          const userKey = `murex_global_onb_check_${userId}_${itemKey.replace(/\s+/g, '_')}`;
          localStorage.setItem(userKey, prevChecked);
          if (this.state.db && this.state.db.onboarding_progress && this.state.db.onboarding_progress[userId]) {
            this.state.db.onboarding_progress[userId][itemKey.replace(/\s+/g, '_')] = prevChecked;
            localStorage.setItem('mxboard_db_v3', JSON.stringify(this.state.db));
          }
          this.renderFrontOfficeConsultantView();
          if (this.showToast) {
            this.showToast('Could not save progress to server. Change reverted.', 'danger');
          }
        }
      });
    }
  };

  app.toggleFoSessionCheck = function(sessionId, checked) {
    // Newcomers cannot mark masterclasses as completed; only FO Tutors / Admin can validate delivery
    const r = this.state.activeUser ? this.state.activeUser.role : '';
    if (r !== 'admin' && r !== 'tutor' && r !== 'senior') {
      this.showToast('Masterclasses are marked as completed by your Tutor once delivered.', 'warning');
      return;
    }
  };

  app.renderFoCoreVideosList = function() {
    const container = document.getElementById('fo-core-videos-container');
    if (!container || !this.state.activeUser) return;
    const userId = this.state.activeUser.id;

    const modules = this.mapFoCoreElearnings(userId);
    const total = modules.length;
    const doneCount = modules.filter(m => m.done).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const minsLeft = modules.filter(m => !m.done).reduce((sum, m) => sum + m.mins, 0);

    // Header progress block (shared visual language with Masterclasses)
    const progLabel = document.getElementById('fo-el-prog-label');
    const progPct = document.getElementById('fo-el-prog-pct');
    const progBar = document.getElementById('fo-el-prog-bar');
    const progSub = document.getElementById('fo-el-prog-sub');
    if (progLabel) progLabel.innerText = `${doneCount} of ${total} completed`;
    if (progPct) progPct.innerText = `${pct}%`;
    if (progBar) progBar.style.width = `${pct}%`;
    if (progSub) {
      progSub.innerText = doneCount < total
        ? `≈ ${this.formatFoMinutes(minsLeft)} of content left`
        : 'All modules completed 🎉';
    }

    const ICON_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const ICON_CLOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    const ICON_EXT   = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
    const ICON_PLAY  = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';

    // "Up next" card (first module with done === false)
    const ordered = [...modules].sort((a, b) => a.day - b.day);
    const nextMod = ordered.find(m => !m.done) || null;
    const nextEl = document.getElementById('fo-el-next');
    if (nextEl) {
      if (nextMod) {
        nextEl.className = 'fo-el-next';
        nextEl.innerHTML = `
          <div class="fo-el-next-icon" aria-hidden="true">${ICON_PLAY}</div>
          <div class="fo-el-next-txt">
            <div class="fo-el-next-kicker">Up next</div>
            <div class="fo-el-next-title" title="${nextMod.title}">${nextMod.title}</div>
            <div class="fo-el-next-meta">Day ${nextMod.day} · ${this.formatFoMinutes(nextMod.mins)}</div>
          </div>
          <a class="fo-el-continue-btn" href="${nextMod.url}" target="_blank" rel="noopener noreferrer">Continue ${ICON_EXT}</a>
        `;
      } else {
        nextEl.className = 'fo-el-next all-done';
        nextEl.innerHTML = `
          <div class="fo-el-next-icon" aria-hidden="true">${ICON_CHECK}</div>
          <div class="fo-el-next-txt">
            <div class="fo-el-next-kicker">All done</div>
            <div class="fo-el-next-title">You've completed every Front Office e-learning</div>
            <div class="fo-el-next-meta">Nice work — keep going with your masterclasses.</div>
          </div>
        `;
      }
    }

    // Group modules by day
    const byDay = new Map();
    ordered.forEach(m => {
      if (!byDay.has(m.day)) byDay.set(m.day, []);
      byDay.get(m.day).push(m);
    });

    const sortedDays = Array.from(byDay.keys()).sort((a, b) => a - b);

    // If rows are already mounted, update classes & counters in-place so CSS transitions animate smoothly
    const existingRows = container.querySelectorAll('.fo-el-row[data-vid]');
    if (existingRows.length === ordered.length) {
      const modById = new Map(ordered.map(m => [m.id, m]));
      existingRows.forEach(row => {
        const vid = row.getAttribute('data-vid');
        const m = modById.get(vid);
        if (!m) return;
        const isNext = !!(nextMod && nextMod.id === m.id);
        row.classList.toggle('done', m.done);
        row.classList.toggle('is-next', isNext);
        const btn = row.querySelector('.fo-el-check');
        if (btn) {
          btn.setAttribute('aria-pressed', m.done ? 'true' : 'false');
          btn.setAttribute('aria-label', `Mark ${m.title} as ${m.done ? 'not done' : 'done'}`);
        }
      });
      sortedDays.forEach(dayNum => {
        const sec = container.querySelector(`.fo-mc-day[data-el-day="${dayNum}"]`);
        if (!sec) return;
        const items = byDay.get(dayNum);
        const dayDone = items.filter(m => m.done).length;
        const dayMins = items.reduce((sum, m) => sum + m.mins, 0);
        const complete = dayDone === items.length;
        sec.classList.toggle('complete', complete);
        const lbl = sec.querySelector('.fo-mc-day-label .c');
        if (lbl) lbl.textContent = complete ? '✓ Complete' : `${dayDone}/${items.length} · ${this.formatFoMinutes(dayMins)}`;
      });
      return;
    }

    container.innerHTML = sortedDays.map(dayNum => {
      const items = byDay.get(dayNum);
      const dayDone = items.filter(m => m.done).length;
      const dayMins = items.reduce((sum, m) => sum + m.mins, 0);
      const complete = dayDone === items.length;

      return `
        <section class="fo-mc-day ${complete ? 'complete' : ''}" data-el-day="${dayNum}">
          <div class="fo-mc-day-label">
            <div class="n">Day</div>
            <div class="t">${dayNum}</div>
            <div class="c">${complete ? '✓ Complete' : `${dayDone}/${items.length} · ${this.formatFoMinutes(dayMins)}`}</div>
          </div>
          <div class="fo-el-list">
            ${items.map(m => {
              const isNext = nextMod && nextMod.id === m.id;
              return `
                <div class="fo-el-row ${m.done ? 'done' : ''} ${isNext ? 'is-next' : ''}" data-vid="${m.id}">
                  <button type="button" class="fo-el-check" data-vid="${m.id}" aria-pressed="${m.done ? 'true' : 'false'}" aria-label="Mark ${m.title} as ${m.done ? 'not done' : 'done'}">${ICON_CHECK}</button>
                  <div class="fo-el-title-wrap">
                    <div class="fo-el-title">${m.title}</div>
                  </div>
                  <div class="fo-el-dur">${ICON_CLOCK}<span>${this.formatFoMinutes(m.mins)}</span></div>
                  <a class="fo-el-open" href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="Open course: ${m.title}">${ICON_EXT}<span>Open course</span></a>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    container.querySelectorAll('.fo-el-check').forEach(btn => {
      btn.onclick = () => {
        const vid = btn.getAttribute('data-vid');
        const currentlyPressed = btn.getAttribute('aria-pressed') === 'true';
        this.toggleFoVideoCheck(vid, !currentlyPressed);
      };
    });
  };

  // Helpers for Masterclasses & Tutor Sessions view
  app.parseFoMcMinutes = function(timeStr) {
    if (!timeStr || typeof timeStr !== 'string' || !/^\d{1,2}:\d{2}$/.test(timeStr.trim())) return null;
    const [h, m] = timeStr.trim().split(':').map(Number);
    return h * 60 + m;
  };

  app.formatFoMcDuration = function(startStr, endStr, fallback) {
    const sMins = this.parseFoMcMinutes(startStr);
    const eMins = this.parseFoMcMinutes(endStr);
    if (sMins !== null && eMins !== null && eMins > sMins) {
      const d = eMins - sMins;
      const h = Math.floor(d / 60);
      const m = d % 60;
      return (h ? `${h} h` : '') + (h && m ? ' ' : '') + (m ? `${m} min` : '');
    }
    return fallback || '';
  };

  app.getFoTutorInitials = function(name) {
    return (name || 'EX')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase();
  };

  app.getFoCurrentOnboardingDay = function(user, allSessions) {
    if (user && user.entry_date && /^\d{4}-\d{2}-\d{2}$/.test(user.entry_date)) {
      const startDate = this.parseFoIsoDate(user.entry_date);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      // Day 1 = first business day AFTER entry_date (Mon-Fri)
      if (startDate && today > startDate) {
        let businessDays = 0;
        const cur = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        while (cur < today && businessDays <= 10) {
          cur.setDate(cur.getDate() + 1);
          const dow = cur.getDay();
          if (dow !== 0 && dow !== 6) businessDays++;
        }
        if (businessDays >= 1 && businessDays <= 8) {
          return businessDays;
        }
      }
    }
    const pendingDays = allSessions
      .filter(s => !s.done && s.day > 0)
      .map(s => s.day)
      .sort((a, b) => a - b);
    return pendingDays.length > 0 ? pendingDays[0] : null;
  };

  app.mapFoMasterclassSessions = function(userId) {
    const userObj = (this.state.db && this.state.db.users || []).find(u => u.id === userId) || this.state.activeUser;
    return this.getFoScheduleItems()
      .filter(s => s.type === 'masterclass')
      .map(s => {
        const defaultDate = (s.day > 0 && userObj && userObj.entry_date)
          ? this.addFoBusinessDays(userObj.entry_date, s.day)
          : null;
        const resolvedDate = userObj ? this.getFoSessionDateForJunior(s, userObj) : defaultDate;
        return {
          id: s.id,
          day: Number(s.day) || 0,
          title: s.title || '',
          desk: s.sub_team || 'TRADING',
          tutor: s.tutor_label || 'TBD',
          start: s.time_start && s.time_start !== 'TBD' ? s.time_start : 'TBD',
          end: s.time_end && s.time_end !== 'TBD' ? s.time_end : 'TBD',
          durationFallback: s.duration || '',
          topics: Array.isArray(s.bullets) ? s.bullets : [],
          done: !!this.getOnboardingCheckState(userId, `FO_SESS_${s.id}`),
          date: resolvedDate,
          isMovedDate: !!(resolvedDate && defaultDate && resolvedDate !== defaultDate)
        };
      });
  };

  app.setFoMcDeskFilter = function(desk) {
    this.state.foMcDeskFilter = desk || 'All';
    this.renderFoMasterclassesList();
  };

  app.toggleFoMcOnlyPending = function(checked) {
    this.state.foMcOnlyPending = !!checked;
    this.renderFoMasterclassesList();
  };

  app.renderFoMasterclassesList = function() {
    const mcContainer = document.getElementById('fo-phase1-masterclasses-summary');
    if (!mcContainer || !this.state.activeUser) return;
    const user = this.state.activeUser;
    const userId = user.id;

    const allSessions = this.mapFoMasterclassSessions(userId);
    const total = allSessions.length;
    const doneCount = allSessions.filter(s => s.done).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    // Header progress block (always computed from ALL sessions)
    const progLabel = document.getElementById('fo-mc-prog-label');
    const progPct = document.getElementById('fo-mc-prog-pct');
    const progBar = document.getElementById('fo-mc-prog-bar');
    if (progLabel) progLabel.innerText = `${doneCount} of ${total} attended`;
    if (progPct) progPct.innerText = `${pct}%`;
    if (progBar) progBar.style.width = `${pct}%`;

    // Desk filter chips & Pending-only toggle
    const desks = ['All', ...new Set(allSessions.map(s => s.desk))];
    if (!this.state.foMcDeskFilter || !desks.includes(this.state.foMcDeskFilter)) {
      this.state.foMcDeskFilter = 'All';
    }
    const deskFilter = this.state.foMcDeskFilter;
    const onlyPending = !!this.state.foMcOnlyPending;

    const toolbar = document.getElementById('fo-mc-toolbar');
    if (toolbar) {
      toolbar.querySelectorAll('.fo-mc-chip-btn').forEach(b => b.remove());
      const spacer = toolbar.querySelector('.fo-mc-toolbar-spacer');
      desks.forEach(d => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fo-mc-chip-btn' + (d === deskFilter ? ' active' : '');
        btn.textContent = d;
        btn.onclick = () => this.setFoMcDeskFilter(d);
        if (spacer) toolbar.insertBefore(btn, spacer);
        else toolbar.appendChild(btn);
      });
    }
    const pendingToggle = document.getElementById('fo-mc-only-pending');
    if (pendingToggle) pendingToggle.checked = onlyPending;

    // Sort all sessions chronologically (Days 1..8, then day 0 / TBD last; start time ascending)
    const sortSessions = (arr) => [...arr].sort((a, b) => {
      const da = a.day > 0 ? a.day : 999;
      const db = b.day > 0 ? b.day : 999;
      if (da !== db) return da - db;
      const ma = this.parseFoMcMinutes(a.start);
      const mb = this.parseFoMcMinutes(b.start);
      if (ma === null && mb === null) return 0;
      if (ma === null) return 1;
      if (mb === null) return -1;
      return ma - mb;
    });

    const orderedAll = sortSessions(allSessions);
    const nextUp = orderedAll.find(s => !s.done) || null;
    const currentDay = this.getFoCurrentOnboardingDay(user, orderedAll);

    // Filtered list
    const filtered = orderedAll.filter(s =>
      (deskFilter === 'All' || s.desk === deskFilter) && (!onlyPending || !s.done)
    );

    if (filtered.length === 0) {
      mcContainer.innerHTML = `<div class="fo-mc-empty">No sessions match these filters.</div>`;
      return;
    }

    // Group by day (1..8, then 0/TBD)
    const byDay = new Map();
    filtered.forEach(s => {
      if (!byDay.has(s.day)) byDay.set(s.day, []);
      byDay.get(s.day).push(s);
    });

    const sortedDays = Array.from(byDay.keys()).sort((a, b) => {
      const da = a > 0 ? a : 999;
      const db = b > 0 ? b : 999;
      return da - db;
    });

    const renderSessionHTML = (s, openByDefault) => {
      const durationStr = this.formatFoMcDuration(s.start, s.end, s.durationFallback);
      const initials = this.getFoTutorInitials(s.tutor);
      const topicsHtml = s.topics.length > 0
        ? s.topics.map(t => `<li>${t}</li>`).join('')
        : '<li>Session details to be shared by tutor</li>';
      const movedDateBadge = s.date && (s.isMovedDate || s.day === 0)
        ? `<span class="fo-mc-moved-date">${this.formatFoShortDate(s.date)}</span>`
        : '';

      return `
        <article class="fo-mc-session ${s.done ? 's-done' : ''} ${openByDefault ? 'open' : ''}">
          <button type="button" class="fo-mc-s-main" aria-expanded="${openByDefault ? 'true' : 'false'}">
            <div class="fo-mc-s-time">
              <div class="h">${s.start}</div>
              <div class="d">${durationStr}</div>
            </div>
            <div class="fo-mc-s-content">
              <h3 class="fo-mc-s-title">${s.title}</h3>
              <div class="fo-mc-s-meta">
                <span class="fo-mc-desk">${s.desk}</span>
                <span class="fo-mc-tutor">
                  <span class="fo-mc-avatar">${initials}</span>
                  <span>${s.tutor}</span>
                </span>
                ${movedDateBadge}
              </div>
            </div>
            <div class="fo-mc-s-right">
              <span class="fo-mc-status ${s.done ? 'done' : ''}"><span>${s.done ? 'Attended' : 'Pending'}</span></span>
              <span class="fo-mc-chev" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
              </span>
            </div>
          </button>
          <div class="fo-mc-s-body">
            <div>
              <ul class="fo-mc-topics">${topicsHtml}</ul>
            </div>
          </div>
        </article>
      `;
    };

    mcContainer.innerHTML = sortedDays.map(dayNum => {
      const items = byDay.get(dayNum);
      // Day counters always reflect ALL sessions for that day (unfiltered)
      const allForDay = allSessions.filter(s => s.day === dayNum);
      const dayDone = allForDay.filter(s => s.done).length;
      const isToday = dayNum > 0 && dayNum === currentDay;
      const dayTagTop = dayNum > 0 ? 'Day' : 'Schedule';
      const dayNumText = dayNum > 0 ? `${dayNum}` : 'TBD';
      const dayIsoDate = (dayNum > 0 && user && user.entry_date) ? this.addFoBusinessDays(user.entry_date, dayNum) : null;
      const dayDateSub = dayIsoDate ? `<div class="fo-mc-day-date">${this.formatFoShortDate(dayIsoDate)}</div>` : '';

      return `
        <section class="fo-mc-day ${isToday ? 'is-today' : ''}">
          <div class="fo-mc-day-label">
            <div class="n">${dayTagTop}</div>
            <div class="t">${dayNumText}</div>
            ${dayDateSub}
            <div class="c">${dayDone}/${allForDay.length} completed</div>
          </div>
          <div class="fo-mc-sessions">
            ${items.map(s => renderSessionHTML(s, nextUp && s.id === nextUp.id)).join('')}
          </div>
        </section>
      `;
    }).join('');

    mcContainer.querySelectorAll('.fo-mc-session .fo-mc-s-main').forEach(btn => {
      btn.onclick = () => {
        const card = btn.closest('.fo-mc-session');
        if (!card) return;
        const isOpen = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      };
    });
  };

  app.renderFoMandatoryTables = function() {
    const container = document.getElementById('fo-mandatory-tables-container');
    if (!container || !this.state.activeUser) return;
    const userId = this.state.activeUser.id;
    container.innerHTML = '';

    tablasOnboardingGlobal.forEach(tablaData => {
      const wrapper = document.createElement('div');
      wrapper.className = 'induction-table-card';
      let rowsHtml = '';
      tablaData.items.forEach(item => {
        const isChecked = this.getOnboardingCheckState(userId, item.nombre);
        rowsHtml += `
          <tr>
            <td style="width: 50px; text-align: center;">
              <input type="checkbox" class="induction-checkbox" ${isChecked ? 'checked' : ''}
                onchange="app.setOnboardingCheckState('${userId}', '${item.nombre.replace(/'/g, "\\'")}', this.checked); app.renderFrontOfficeConsultantView();">
            </td>
            <td style="font-weight: 500;">${item.nombre}</td>
            <td>${item.modalidad}</td>
            <td style="font-family: monospace; font-size: 0.75rem;">${item.duracion}</td>
            <td style="font-weight: 500;">Weeks 3–6</td>
            <td style="text-align: right; white-space: nowrap;">
              ${isChecked
                ? '<span class="induction-badge ok"><i class="ti ti-circle-check" style="margin-right: 3px;"></i> Completed</span>'
                : '<span class="induction-badge pending"><i class="ti ti-pencil" style="margin-right: 3px;"></i> Pending</span>'}
            </td>
          </tr>
        `;
      });

      wrapper.innerHTML = `
        <div class="induction-table-header">
          <span>${tablaData.titulo}</span>
          <span class="induction-badge ok"><i class="ti ti-calendar-week" style="margin-right: 3px;"></i> Weeks 3–6 · Self-Management</span>
        </div>
        <div class="induction-table-wrapper">
          <table class="induction-table">
            <thead>
              <tr>
                <th style="width: 50px; text-align: center;">Done</th>
                <th>Session / Training</th>
                <th>Modality</th>
                <th>Duration</th>
                <th>Target Window</th>
                <th style="text-align: right;">Status</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
      container.appendChild(wrapper);
    });
  };

  app.switchFoMxLearnFolder = function(folderKey) {
    this.state.foMxLearnFolder = folderKey;
    this.renderFoMxLearnFolders();
  };

  app.switchFoMxLearnSubfolder = function(subKey) {
    this.state.foMxLearnSubfolder = subKey;
    this.renderFoMxLearnFolders();
  };

  app.renderFoMxLearnFolders = function() {
    const container = document.getElementById('fo-mxlearn-folder-content');
    if (!container || !this.state.activeUser) return;

    const folderKey = this.state.foMxLearnFolder || 'financial_markets';
    ['financial_markets', 'accounting', 'liquidation'].forEach(k => {
      const btn = document.getElementById(`fo-mxl-btn-${k}`);
      if (btn) btn.classList.toggle('active', k === folderKey);
    });

    const folderData = mxlearnOnboardingModules[folderKey];
    if (!folderData) return;

    const userId = this.state.activeUser.id;
    let subfolderHtml = '';
    let itemsToRender = [];

    if (folderData.hasSubfolders) {
      const subKey = this.state.foMxLearnSubfolder || 'fit_for_banking';
      const subData = folderData.subfolders[subKey];
      itemsToRender = subData ? subData.items : [];
      subfolderHtml = `
        <div class="onboarding-subfolders-tabs" style="display: flex; gap: 8px; margin-bottom: 12px; border-bottom: 1px dashed var(--neutral-border); padding-bottom: 8px; flex-wrap: wrap;">
          <button class="folder-subtab-btn ${subKey === 'fit_for_banking' ? 'active' : ''}" onclick="app.switchFoMxLearnSubfolder('fit_for_banking')">
            <i class="ti ti-folder-open"></i> Accounting Fundamentals for Newcomers
          </button>
          <button class="folder-subtab-btn ${subKey === 'intro_pnl' ? 'active' : ''}" onclick="app.switchFoMxLearnSubfolder('intro_pnl')">
            <i class="ti ti-folder-open"></i> Financial Statements Introduction to Profit and Loss
          </button>
          <button class="folder-subtab-btn ${subKey === 'eod_troubleshooting' ? 'active' : ''}" onclick="app.switchFoMxLearnSubfolder('eod_troubleshooting')">
            <i class="ti ti-folder-open"></i> Generic EOD Troubleshooting
          </button>
        </div>
      `;
    } else {
      itemsToRender = folderData.items;
    }

    let rowsHtml = '';
    itemsToRender.forEach(item => {
      const storageKey = folderData.hasSubfolders
        ? `Accounting_${this.state.foMxLearnSubfolder}_${item}`
        : item;
      const isChecked = this.getOnboardingCheckState(userId, storageKey);
      const itemUrl = onboardingItemUrls[item];

      const itemCellHtml = itemUrl
        ? `<td style="padding: 0; font-weight: 500; font-size: 0.82rem;">
             <a href="${itemUrl}" target="_blank" rel="noopener noreferrer" class="onboarding-link-btn">
               <span>${item}</span>
               <span class="onboarding-link-badge" style="font-size: 0.7rem; color: var(--primary); background: var(--primary-light); padding: 3px 8px; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; font-weight: 600;">
                 <i class="ti ti-external-link"></i> Go to Course
               </span>
             </a>
           </td>`
        : `<td style="font-weight: 500; font-size: 0.82rem; padding: 10px;">${item}</td>`;

      rowsHtml += `
        <tr>
          <td style="width: 50px; text-align: center; padding: 10px;">
            <input type="checkbox" class="induction-checkbox" ${isChecked ? 'checked' : ''}
              onchange="app.setOnboardingCheckState('${userId}', '${storageKey.replace(/'/g, "\\'")}', this.checked); app.renderFrontOfficeConsultantView();">
          </td>
          ${itemCellHtml}
          <td style="text-align: right; padding: 10px 15px 10px 10px; white-space: nowrap;">
            ${isChecked
              ? '<span class="induction-badge ok"><i class="ti ti-circle-check" style="margin-right: 3px;"></i> Completed</span>'
              : '<span class="induction-badge pending"><i class="ti ti-pencil" style="margin-right: 3px;"></i> Pending</span>'}
          </td>
        </tr>
      `;
    });

    container.innerHTML = `
      ${subfolderHtml}
      <div class="induction-table-card" style="margin-top: 0; box-shadow: none; border: 1px solid var(--neutral-border);">
        <table class="mentor-log-table" style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: var(--neutral-light); border-bottom: 1px solid var(--neutral-border);">
              <th style="width: 50px; text-align: center; padding: 8px; font-size: 0.75rem;">Done</th>
              <th style="text-align: left; padding: 8px; font-size: 0.75rem;">Module / Onboarding Video (Weeks 3–6)</th>
              <th style="text-align: right; padding: 8px 15px 8px 8px; font-size: 0.75rem;">Status</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  };

  // ==========================================================================
  // FRONT OFFICE JUNIOR CALENDAR (Day 1 -> Day 8 + Monthly Calendar Hub)
  // ==========================================================================
  app.switchFoCalendarSubtab = function(subtab) {
    this.state.foCalendarSubtab = subtab;
    ['days', 'monthly', 'request'].forEach(k => {
      const btn = document.getElementById(`fo-cal-subtab-${k}`);
      const pane = document.getElementById(`fo-cal-pane-${k}`);
      if (btn) btn.classList.toggle('active', k === subtab);
      if (pane) pane.style.display = k === subtab ? 'block' : 'none';
    });

    if (subtab === 'days') {
      this.renderFoDayScheduleBoard('fo-junior-days-board', false);
    } else if (subtab === 'monthly') {
      this.renderFoMonthlyCalendar('fo-junior-monthly-grid', 'fo-junior-month-display', 'junior');
    } else if (subtab === 'request') {
      this.populateFoSupportForm();
    }
  };

  app.setFoDayFilter = function(dayVal, isAdmin) {
    if (isAdmin) {
      this.state.foAdminDayFilter = String(dayVal);
      this.renderFoAdminScheduleBoard();
    } else {
      this.state.foDayFilter = String(dayVal);
      this.renderFoDayScheduleBoard('fo-junior-days-board', false);
    }
  };

  app.toggleFoAdminMySessions = function(checked) {
    this.state.foAdminMySessionsOnly = checked;
    this.renderFoAdminScheduleBoard();
  };

  app.openFoMandatoryWeekFromPanorama = function(isAdminView) {
    if (isAdminView) {
      this.switchFoAdminTab('tracking');
      this.switchFoInspectTab('mandatory');
    } else {
      this.switchFoJuniorTab('videos');
      this.switchFoVideoPhase('mandatory');
    }
  };

  app.renderFoPanoramaOverview = function(phase1Id, phase2Id, isAdminView, targetJuniorId, allItems) {
    const p1Container = document.getElementById(phase1Id);
    const p2Container = document.getElementById(phase2Id);

    const filterVal = isAdminView ? (this.state.foAdminDayFilter || '1') : (this.state.foDayFilter || '1');

    const daysList = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    const dayCardsHtml = daysList.map(d => {
      const dItems = allItems.filter(it => it.day === d);
      const total = dItems.length;
      let done = 0;
      if (targetJuniorId) {
        dItems.forEach(it => {
          const key = it.type === 'video' ? `FO_VID_${it.video_id}` : `FO_SESS_${it.id}`;
          if (this.getOnboardingCheckState(targetJuniorId, key)) done++;
        });
      }
      const isComplete = total > 0 && done === total;
      const isActive = String(filterVal) === String(d);
      const mcCount = dItems.filter(i => i.type === 'masterclass').length;
      const vidCount = dItems.filter(i => i.type === 'video').length;

      return `
        <div class="fo-day-block-card ${isActive ? 'active' : ''} ${isComplete ? 'is-complete' : ''} ${d === 0 ? 'is-extra' : ''}"
          onclick="app.setFoDayFilter('${d}', ${isAdminView ? 'true' : 'false'})">
          <div class="fo-day-block-top">
            <span class="fo-day-block-num">${d > 0 ? 'Day ' + d : 'Pending'}</span>
            <span class="week-card-score" style="${isComplete ? 'background: var(--success-light); color: var(--success-text);' : ''}">${done}/${total}</span>
          </div>
          <div class="fo-day-block-footer">
            <span>${mcCount} MC · ${vidCount} Vid</span>
          </div>
        </div>
      `;
    }).join('');

    if (p1Container) {
      p1Container.innerHTML = `
        <div class="fo-panorama-section">
          <div class="fo-panorama-header">
            <div>
              <h3 class="fo-panorama-title">Phase 1 · Weeks 1–2: Daily Induction Roadmap (Day 1 – Day 8)</h3>
              <p class="fo-panorama-subtitle">Click any day block to view its schedule below.</p>
            </div>
            <button class="btn ${filterVal === 'all' ? 'btn-primary' : 'btn-outline'} btn-xs"
              onclick="app.setFoDayFilter('all', ${isAdminView ? 'true' : 'false'})">
              ${filterVal === 'all' ? 'Showing All Days' : 'Show All Days'}
            </button>
          </div>
          <div class="fo-days-roadmap-grid">${dayCardsHtml}</div>
        </div>
      `;
    }

    // Build Weeks 3 to 6 larger blocks (Finance red card style, no icons)
    const t1 = tablasOnboardingGlobal[0] ? tablasOnboardingGlobal[0].items : [];
    const t2 = tablasOnboardingGlobal[1] ? tablasOnboardingGlobal[1].items : [];
    const t3 = tablasOnboardingGlobal[2] ? tablasOnboardingGlobal[2].items : [];
    const weeks3to6 = [
      { week: 3, title: 'Sessions & Orientation', items: t1 },
      { week: 4, title: 'Murex Platforms (Part 1)', items: t2.slice(0, 5) },
      { week: 5, title: 'Murex Platforms (Part 2)', items: t2.slice(5) },
      { week: 6, title: 'Compliance & Core Skills', items: t3 }
    ];

    const weekCardsHtml = weeks3to6.map(w => {
      const total = w.items.length;
      let done = 0;
      if (targetJuniorId) {
        w.items.forEach(it => {
          if (this.getOnboardingCheckState(targetJuniorId, it.nombre)) done++;
        });
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const isComplete = total > 0 && done === total;

      return `
        <div class="fo-week-block-card ${isComplete ? 'is-complete' : ''}"
          onclick="app.openFoMandatoryWeekFromPanorama(${isAdminView ? 'true' : 'false'})">
          <div>
            <div class="fo-day-block-top">
              <span class="fo-week-block-num">Week ${w.week}</span>
              <span class="week-card-score" style="${isComplete ? 'background: var(--success-light); color: var(--success-text);' : ''}">
                ${done}/${total}
              </span>
            </div>
            <div class="fo-week-block-title">${w.title}</div>
          </div>
          <div class="fo-day-block-footer" style="margin-top: 12px;">
            <span>Murex Mandatory</span>
            <span>${pct}%</span>
          </div>
        </div>
      `;
    }).join('');

    if (p2Container) {
      p2Container.innerHTML = `
        <div class="fo-panorama-section">
          <div class="fo-panorama-header">
            <div>
              <h3 class="fo-panorama-title">Phase 2 · Weeks 3–6: Murex Mandatory Onboarding Roadmap</h3>
              <p class="fo-panorama-subtitle">Weekly milestones after the 8-day Front Office induction. Click any week to open the checklist.</p>
            </div>
          </div>
          <div class="fo-weeks-roadmap-grid">${weekCardsHtml}</div>
        </div>
      `;
    }
  };

  app.renderFoDayScheduleBoard = function(containerId, isAdminView) {
    const container = document.getElementById(containerId);
    if (!container || !this.state.activeUser) return;

    const filterVal = isAdminView ? (this.state.foAdminDayFilter || '1') : (this.state.foDayFilter || '1');
    const canManageClasses = isAdminView && (this.state.activeUser.role === 'admin' || this.state.activeUser.role === 'tutor' || this.state.activeUser.role === 'senior');
    const mySessionsOnly = isAdminView && this.state.foAdminMySessionsOnly;
    const activeUserId = this.state.activeUser.id;
    const foUsers = this.getStreamUsers('front_office');
    const foTutors = foUsers.filter(u => u.role === 'tutor' || u.role === 'admin');
    const foJuniors = foUsers.filter(u => u.role === 'consultant');

    // Sync target newcomer dropdown in Admin/Tutor Day 1-8 schedule
    let targetJuniorId = activeUserId;
    if (isAdminView) {
      if (!this.state.foScheduleTargetJuniorId || !foJuniors.some(j => j.id === this.state.foScheduleTargetJuniorId)) {
        this.state.foScheduleTargetJuniorId = foJuniors.length > 0 ? foJuniors[0].id : null;
      }
      targetJuniorId = this.state.foScheduleTargetJuniorId;
      const jrSelect = document.getElementById('fo-schedule-target-junior');
      if (jrSelect) {
        jrSelect.innerHTML = foJuniors.length > 0
          ? foJuniors.map(j => `<option value="${j.id}" ${j.id === targetJuniorId ? 'selected' : ''}>${j.name}</option>`).join('')
          : '<option value="">No newcomers</option>';
      }
    }

    let allItems = this.getFoScheduleItems();
    const p1Id = isAdminView ? 'fo-admin-phase1-container' : 'fo-junior-phase1-container';
    const p2Id = isAdminView ? 'fo-admin-phase2-container' : 'fo-junior-phase2-container';
    this.renderFoPanoramaOverview(p1Id, p2Id, isAdminView, targetJuniorId, allItems);

    let items = allItems;
    if (mySessionsOnly) {
      items = items.filter(it => it.tutor_id === activeUserId);
    }

    const daysOrder = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    const targetDays = filterVal === 'all' ? daysOrder : [parseInt(filterVal, 10)];

    let html = '';
    targetDays.forEach(d => {
      const dayItems = items.filter(it => it.day === d);
      if (dayItems.length === 0 && filterVal === 'all') return;

      const targetJuniorObj = targetJuniorId
        ? (this.state.db.users || []).find(u => u.id === targetJuniorId)
        : null;
      const dayCalDate = (d > 0 && targetJuniorObj && targetJuniorObj.entry_date)
        ? this.addFoBusinessDays(targetJuniorObj.entry_date, d)
        : null;
      const dayTitle = d > 0
        ? `Day ${d}${dayCalDate ? ` · ${this.formatFoShortDate(dayCalDate)}` : ''}`
        : 'Pending Sessions (To Schedule)';
      const daySubtitle = d > 0
        ? `${dayItems.filter(i => i.type === 'masterclass').length} Tutor Session(s) · ${dayItems.filter(i => i.type === 'video').length} E-Learning Block(s)`
        : 'Optional / Desk-specific sessions from Lessons catalog';

      let blocksHtml = '';
      if (dayItems.length === 0) {
        blocksHtml = `<div style="padding: 20px; text-align: center; color: var(--neutral-muted); font-size: 0.84rem;">No sessions match the current filter for ${dayTitle}.</div>`;
      } else {
        dayItems.forEach(item => {
          const isVideo = item.type === 'video';
          const videoObj = isVideo ? FRONT_OFFICE_VIDEOS.find(v => v.id === item.video_id) : null;
          const checkKey = isVideo ? `FO_VID_${item.video_id}` : `FO_SESS_${item.id}`;
          const isChecked = targetJuniorId ? this.getOnboardingCheckState(targetJuniorId, checkKey) : false;
          const isMine = item.tutor_id === activeUserId;
          const sessionCalDate = (!isVideo && targetJuniorObj)
            ? this.getFoSessionDateForJunior(item, targetJuniorObj)
            : null;
          const isMovedCustomDate = !!(sessionCalDate && dayCalDate && sessionCalDate !== dayCalDate);

          const bulletsHtml = (item.bullets || []).map(b => `<li>${b}</li>`).join('');
          const noteHtml = item.note
            ? `<div class="fo-sched-note"><i class="ti ti-info-circle"></i> ${item.note}</div>`
            : '';

          let actionHtml = '';
          if (!isAdminView) {
            if (isVideo) {
              actionHtml = `
                <div class="fo-sched-actions">
                  ${videoObj ? `<a href="${videoObj.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs"><i class="ti ti-external-link"></i> Open Video</a>` : ''}
                  <label class="fo-check-pill ${isChecked ? 'checked' : ''}">
                    <input type="checkbox" ${isChecked ? 'checked' : ''}
                      onchange="app.toggleFoVideoCheck('${item.video_id}', this.checked)">
                    <span>${isChecked ? 'Completed' : 'Mark Done'}</span>
                  </label>
                </div>
              `;
            } else {
              // Read-only status for newcomers on tutor-led masterclasses
              actionHtml = `
                <div class="fo-sched-actions">
                  ${isChecked
                    ? '<span class="fo-mc-status-pill done">Completed</span>'
                    : '<span class="fo-mc-status-pill">Pending</span>'}
                </div>
              `;
            }
          } else if (canManageClasses && !isVideo) {
            const tutorOpts = `<option value="">External</option>` + foTutors.map(t =>
              `<option value="${t.id}" ${t.id === item.tutor_id ? 'selected' : ''}>${t.name} (${t.sub_team || 'FO'})</option>`
            ).join('');
            const dayOpts = [1,2,3,4,5,6,7,8,0].map(dn =>
              `<option value="${dn}" ${dn === item.day ? 'selected' : ''}>${dn > 0 ? 'Day ' + dn : 'To Schedule'}</option>`
            ).join('');
            const startVal = (item.time_start && item.time_start !== 'TBD') ? item.time_start : '';
            const endVal = (item.time_end && item.time_end !== 'TBD') ? item.time_end : '';
            const dateInputHtml = targetJuniorId ? `
              <input type="date" class="fo-mini-select fo-date-edit-input" value="${sessionCalDate || ''}"
                title="Calendar date (Mon–Fri only)"
                onchange="if(!app.setFoSessionDateForJunior('${targetJuniorId}', '${item.id}', this.value)) { this.value = '${sessionCalDate || ''}'; }">
            ` : '';
            const completeBtnHtml = targetJuniorId ? `
              <button type="button" class="fo-btn-mark-complete ${isChecked ? 'is-completed' : ''}"
                onclick="app.toggleFoSessionForJunior('${targetJuniorId}', '${item.id}', ${isChecked ? 'false' : 'true'})">
                <i class="ti ${isChecked ? 'ti-circle-check' : 'ti-check'}"></i>
                ${isChecked ? 'Completed' : 'Mark Completed'}
              </button>
            ` : '';
            actionHtml = `
              <div class="fo-admin-inline-edit">
                <select class="fo-mini-select" title="Assign Day" onchange="app.updateFoScheduleOverride('${item.id}', { day: parseInt(this.value, 10) })">${dayOpts}</select>
                ${dateInputHtml}
                <div class="fo-time-edit-row" title="Edit class hours">
                  <input type="time" value="${startVal}" onchange="app.updateFoScheduleOverride('${item.id}', { time_start: this.value || 'TBD' })">
                  <span>–</span>
                  <input type="time" value="${endVal}" onchange="app.updateFoScheduleOverride('${item.id}', { time_end: this.value || 'TBD' })">
                </div>
                <select class="fo-mini-select" title="Assign Instructor / Tutor" onchange="app.updateFoScheduleOverride('${item.id}', { tutor_id: this.value || null })">${tutorOpts}</select>
                ${completeBtnHtml}
              </div>
            `;
          } else if (videoObj) {
            actionHtml = `
              <div class="fo-sched-actions">
                <a href="${videoObj.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs"><i class="ti ti-external-link"></i> Open Link</a>
              </div>
            `;
          }

          blocksHtml += `
            <div class="fo-sched-item ${isVideo ? 'is-video' : 'is-masterclass'} ${isChecked ? 'is-done' : ''} ${isMine && isAdminView ? 'is-mine' : ''}">
              <div class="fo-sched-time">
                <span class="fo-time-range">${item.time_start}${item.time_end && item.time_end !== 'TBD' ? ' – ' + item.time_end : ''}</span>
                <span class="fo-time-dur">${item.duration}</span>
                ${sessionCalDate ? `<span class="fo-time-caldate ${isMovedCustomDate ? 'moved' : ''}">${this.formatFoShortDate(sessionCalDate)}</span>` : ''}
              </div>
              <div class="fo-sched-body">
                <div class="fo-sched-badges">
                  <span class="fo-type-badge ${isVideo ? 'video' : 'mc'}">
                    <i class="ti ${isVideo ? 'ti-player-play' : 'ti-presentation'}"></i>
                    ${isVideo ? 'E-Learning Video' : 'Masterclass / Tutor Session'}
                  </span>
                  <span class="fo-subteam-chip">${item.sub_team}</span>
                  ${item.difficulty === 'Medium' ? '<span class="fo-diff-chip">Medium</span>' : ''}
                  ${isMine && isAdminView ? '<span class="fo-mine-chip"><i class="ti ti-star"></i> Your Session</span>' : ''}
                </div>
                <h4 class="fo-sched-title">${item.title}</h4>
                <div class="fo-sched-tutor"><i class="ti ti-user-check"></i> ${item.tutor_label}</div>
                ${bulletsHtml ? `<ul class="fo-sched-bullets">${bulletsHtml}</ul>` : ''}
                ${noteHtml}
              </div>
              ${actionHtml}
            </div>
          `;
        });
      }

      html += `
        <div class="fo-day-card card glass-card">
          <div class="fo-day-card-header ${d === 0 ? 'extra' : ''}">
            <div style="display: flex; align-items: center; gap: 10px;">
              <div class="fo-day-badge-circle ${d === 0 ? 'extra' : ''}">${d > 0 ? 'D' + d : '+'}</div>
              <div>
                <h3 style="margin: 0; font-size: 1.05rem;">${dayTitle}</h3>
                <span style="font-size: 0.76rem; color: var(--neutral-muted);">${daySubtitle}</span>
              </div>
            </div>
          </div>
          <div class="fo-day-items-list">${blocksHtml}</div>
        </div>
      `;
    });

    container.innerHTML = html || `<div class="card glass-card" style="padding: 30px; text-align: center; color: var(--neutral-muted);">No scheduled sessions found.</div>`;
  };

  app.renderFoMonthlyCalendar = function(gridId, monthLabelId, mode) {
    const foJuniors = this.getStreamUsers('front_office').filter(u => u.role === 'consultant');
    if (mode === 'manager') {
      const sel = document.getElementById('fo-manager-cal-junior-select');
      if (!this.state.managerCalendarSelectedJuniorId || !foJuniors.some(j => j.id === this.state.managerCalendarSelectedJuniorId)) {
        this.state.managerCalendarSelectedJuniorId = foJuniors.length > 0 ? foJuniors[0].id : null;
      }
      if (sel) {
        sel.innerHTML = foJuniors.map(j =>
          `<option value="${j.id}" ${j.id === this.state.managerCalendarSelectedJuniorId ? 'selected' : ''}>${j.name}</option>`
        ).join('');
      }
    }

    // Auto-focus the calendar on the focus junior's entry_date month the first time we open it
    const focusJunior = mode === 'junior'
      ? this.state.activeUser
      : (foJuniors.find(j => j.id === this.state.managerCalendarSelectedJuniorId) || foJuniors[0] || null);
    const focusKey = `${mode}:${focusJunior ? focusJunior.id : 'none'}`;
    if (this.state.foMonthlyFocusedKey !== focusKey) {
      const entryDt = focusJunior && focusJunior.entry_date ? this.parseFoIsoDate(focusJunior.entry_date) : null;
      if (entryDt) {
        this.state.currentYear = entryDt.getFullYear();
        this.state.currentMonth = entryDt.getMonth();
      } else if (this.state.currentYear === undefined || this.state.currentMonth === undefined) {
        const now = new Date();
        this.state.currentYear = now.getFullYear();
        this.state.currentMonth = now.getMonth();
      }
      this.state.foMonthlyFocusedKey = focusKey;
    }

    const labelEl = document.getElementById(monthLabelId);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if (labelEl) {
      labelEl.innerText = `${months[this.state.currentMonth]} ${this.state.currentYear}`;
    }

    const mappedRole = mode === 'expert' ? 'tutor' : mode;
    const foMasterclassEvents = this.buildFoCalendarEvents(mode, this.state.managerCalendarSelectedJuniorId);
    this.renderMonthlyCalendarGrid(gridId, mappedRole, foMasterclassEvents);
  };

  app.openFoMoveMasterclassModal = function(sessionId, juniorId) {
    const r = this.state.activeUser ? this.state.activeUser.role : '';
    if (!this.state.activeUser || (r !== 'admin' && r !== 'tutor' && r !== 'senior')) return;
    const modal = document.getElementById('fo-move-mc-modal');
    if (!modal) return;

    const session = this.getFoScheduleItems().find(s => s.id === sessionId);
    const junior = (this.state.db.users || []).find(u => u.id === juniorId);
    if (!session || !junior) return;

    this.state.foMoveMcContext = { sessionId, juniorId };

    const titleEl = document.getElementById('fo-move-mc-title');
    const subEl = document.getElementById('fo-move-mc-subtitle');
    const dateInput = document.getElementById('fo-move-mc-date');
    const startInput = document.getElementById('fo-move-mc-start');
    const endInput = document.getElementById('fo-move-mc-end');
    const tutorSel = document.getElementById('fo-move-mc-tutor');
    const doneChk = document.getElementById('fo-move-mc-done');
    const defaultHint = document.getElementById('fo-move-mc-default-hint');

    const currentDate = this.getFoSessionDateForJunior(session, junior) || '';
    const defaultDate = (session.day > 0 && junior.entry_date)
      ? this.addFoBusinessDays(junior.entry_date, session.day)
      : null;

    if (titleEl) titleEl.innerText = session.title;
    if (subEl) subEl.innerText = `Newcomer: ${junior.name}${junior.entry_date ? ` · Entry: ${this.formatFoShortDate(junior.entry_date)}` : ''}`;
    if (dateInput) dateInput.value = currentDate;
    if (startInput) startInput.value = (session.time_start && session.time_start !== 'TBD') ? session.time_start : '10:00';
    if (endInput) endInput.value = (session.time_end && session.time_end !== 'TBD') ? session.time_end : '11:00';
    if (defaultHint) {
      defaultHint.innerText = defaultDate
        ? `Default schedule: Day ${session.day} (${this.formatFoShortDate(defaultDate)}) · Mon–Fri workdays only.`
        : 'Monday–Friday workdays only.';
    }
    if (tutorSel) {
      const foTutors = this.getStreamUsers('front_office').filter(u => u.role === 'tutor' || u.role === 'admin');
      tutorSel.innerHTML = `<option value="">External</option>` + foTutors.map(t =>
        `<option value="${t.id}" ${t.id === session.tutor_id ? 'selected' : ''}>${t.name} (${t.sub_team || 'FO'})</option>`
      ).join('');
    }
    if (doneChk) {
      doneChk.checked = !!this.getOnboardingCheckState(juniorId, `FO_SESS_${sessionId}`);
    }

    modal.style.display = 'flex';
    modal.classList.remove('hidden');
  };

  app.closeFoMoveMasterclassModal = function() {
    const modal = document.getElementById('fo-move-mc-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.add('hidden');
    }
  };

  app.handleFoMoveMasterclassSave = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const ctx = this.state.foMoveMcContext;
    if (!ctx) return;
    const { sessionId, juniorId } = ctx;

    const dateVal = document.getElementById('fo-move-mc-date')?.value || '';
    const startVal = document.getElementById('fo-move-mc-start')?.value || 'TBD';
    const endVal = document.getElementById('fo-move-mc-end')?.value || 'TBD';
    const tutorVal = document.getElementById('fo-move-mc-tutor')?.value || null;
    const doneVal = !!document.getElementById('fo-move-mc-done')?.checked;

    if (dateVal && !this.isFoWorkday(dateVal)) {
      this.showToast('Only Monday–Friday workdays are allowed. Please choose a weekday.', 'warning');
      return;
    }

    // 1. Update schedule override (hours & tutor)
    if (!this.state.db.onboarding_progress) this.state.db.onboarding_progress = {};
    if (!this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__']) {
      this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'] = {};
    }
    const prev = this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'][sessionId] || {};
    this.state.db.onboarding_progress['__FO_SCHEDULE_OVERRIDES__'][sessionId] = {
      ...prev,
      time_start: startVal,
      time_end: endVal,
      tutor_id: tutorVal
    };

    // 2. Update date & completion for this junior
    if (!this.state.db.onboarding_progress[juniorId]) this.state.db.onboarding_progress[juniorId] = {};
    if (dateVal) {
      this.state.db.onboarding_progress[juniorId][`FO_DATE_${sessionId}`] = dateVal;
    } else {
      delete this.state.db.onboarding_progress[juniorId][`FO_DATE_${sessionId}`];
    }
    this.state.db.onboarding_progress[juniorId][`FO_SESS_${sessionId}`] = doneVal;
    localStorage.setItem(`murex_global_onb_check_${juniorId}_FO_SESS_${sessionId}`, doneVal);

    this.saveDatabase();
    this.closeFoMoveMasterclassModal();
    this.showToast(dateVal ? `Masterclass rescheduled to ${this.formatFoShortDate(dateVal)}.` : 'Masterclass updated.');

    // Refresh all visible FO views
    const isAdmin = this.state.activeUser && this.state.activeUser.role === 'admin';
    this.renderFoAdminTracking();
    this.renderFoAdminScheduleBoard();
    this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', isAdmin ? 'manager' : 'expert');
    if (this.state.foInspectedUser) {
      this.renderFoInspectorBody();
    }
  };

  app.resetFoMoveMasterclassDate = function() {
    const ctx = this.state.foMoveMcContext;
    if (!ctx) return;
    const ok = this.setFoSessionDateForJunior(ctx.juniorId, ctx.sessionId, '');
    if (ok) {
      this.closeFoMoveMasterclassModal();
      const isAdmin = this.state.activeUser && this.state.activeUser.role === 'admin';
      this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', isAdmin ? 'manager' : 'expert');
    }
  };

  app.foChangeManagerCalendarJunior = function(juniorId) {
    this.state.managerCalendarSelectedJuniorId = juniorId;
    this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', 'manager');
  };

  app.foChangeMonth = function(delta, gridId, monthLabelId, mode) {
    if (this.state.currentYear === undefined) this.state.currentYear = 2026;
    if (this.state.currentMonth === undefined) this.state.currentMonth = 7;
    this.state.currentMonth += delta;
    if (this.state.currentMonth < 0) {
      this.state.currentMonth = 11;
      this.state.currentYear--;
    } else if (this.state.currentMonth > 11) {
      this.state.currentMonth = 0;
      this.state.currentYear++;
    }
    this.renderFoMonthlyCalendar(gridId, monthLabelId, mode);
  };

  app.populateFoSupportForm = function() {
    const sel = document.getElementById('fo-support-expert');
    if (!sel) return;
    const foMentors = this.getStreamUsers('front_office').filter(u => u.role === 'tutor' || u.role === 'admin');
    sel.innerHTML = foMentors.map(m =>
      `<option value="${m.id}">${m.name} (${m.sub_team || 'Front Office'}${m.role === 'admin' ? ' · Admin' : ''})</option>`
    ).join('');
  };

  app.handleFoRequestSupport = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const user = this.state.activeUser;
    if (!user) return;
    const expertId = document.getElementById('fo-support-expert').value;
    const topic = document.getElementById('fo-support-topic').value.trim();
    const date = document.getElementById('fo-support-date').value;
    const timeStart = document.getElementById('fo-support-time').value;
    const duration = parseInt(document.getElementById('fo-support-duration').value, 10) || 60;
    const notes = document.getElementById('fo-support-notes').value.trim();

    if (!expertId || !topic || !date || !timeStart) {
      this.showToast('Please complete all required fields.', 'warning');
      return;
    }

    const [h, m] = timeStart.split(':').map(Number);
    const endTotal = h * 60 + m + duration;
    const timeEnd = `${String(Math.floor(endTotal / 60) % 24).padStart(2, '0')}:${String(endTotal % 60).padStart(2, '0')}`;

    const newEv = {
      id: `ev-fo-${Date.now()}`,
      title: `FO Session: ${topic}`,
      type: 'extra_support',
      junior_id: user.id,
      expert_id: expertId,
      block_day: date,
      time_start: timeStart,
      time_end: timeEnd,
      planned_minutes: duration,
      executed_minutes: null,
      status: 'pendiente_aprobacion',
      block_reason: notes || topic,
      week_number: 1,
      organizador_id: user.id,
      estado_confirmacion: 'PENDIENTE_INVITADO',
      bloqueado_edicion: false
    };

    this.state.db.calendar_events = this.state.db.calendar_events || [];
    this.state.db.calendar_events.push(newEv);
    this.saveDatabase();

    const form = document.getElementById('fo-support-request-form');
    if (form) form.reset();
    this.showToast('Front Office session request sent successfully.');
    this.switchFoCalendarSubtab('monthly');
  };

  // ==========================================================================
  // FRONT OFFICE ADMIN (LAURA BORRERO) & TUTOR PANEL
  // ==========================================================================
  app.renderFrontOfficeAdminView = function() {
    const user = this.state.activeUser;
    if (!user) return;
    const isAdmin = user.role === 'admin';

    const badge = document.getElementById('fo-admin-role-badge');
    const title = document.getElementById('fo-admin-welcome-title');
    const subtitle = document.getElementById('fo-admin-welcome-subtitle');
    const addBtn = document.getElementById('btn-fo-admin-register');
    const teamTabBtn = document.getElementById('fo-admin-tab-team');

    if (badge) {
      badge.innerHTML = isAdmin
        ? '<i class="ti ti-shield-check"></i> Front Office Admin Panel'
        : `<i class="ti ti-users"></i> Front Office Tutor Panel · ${user.sub_team || 'Trading'}`;
    }
    if (title) title.innerText = `Welcome, ${user.name}`;
    if (subtitle) {
      subtitle.innerText = isAdmin
        ? 'Manage Front Office / Trading newcomers, video progress, Day 1–8 schedule, and team tutors.'
        : 'Track Front Office newcomers\' video progress and manage your assigned induction sessions.';
    }
    if (addBtn) addBtn.style.display = isAdmin ? 'inline-flex' : 'none';
    if (teamTabBtn) teamTabBtn.style.display = isAdmin ? 'inline-flex' : 'none';

    if (!isAdmin && this.state.foAdminActiveTab === 'team') {
      this.state.foAdminActiveTab = 'tracking';
    }

    this.switchFoAdminTab(this.state.foAdminActiveTab || 'tracking');
  };

  app.switchFoAdminTab = function(tabName) {
    if (tabName === 'team' && (!this.state.activeUser || this.state.activeUser.role !== 'admin')) {
      this.showToast('Only Front Office Admin (Laura Borrero) can manage team members.', 'danger');
      return;
    }
    this.state.foAdminActiveTab = tabName;
    ['tracking', 'calendar', 'team'].forEach(k => {
      const btn = document.getElementById(`fo-admin-tab-${k}`);
      const pane = document.getElementById(`fo-admin-pane-${k}`);
      if (btn) btn.classList.toggle('active', k === tabName);
      if (pane) pane.style.display = k === tabName ? 'block' : 'none';
    });

    if (tabName === 'tracking') {
      this.renderFoAdminTracking();
    } else if (tabName === 'calendar') {
      this.switchFoAdminCalendarSubtab(this.state.foAdminCalendarSubtab || 'days');
    } else if (tabName === 'team') {
      this.renderFoTeamTable();
    }
  };

  app.renderFoAdminTracking = function() {
    const isAdmin = this.state.activeUser && this.state.activeUser.role === 'admin';
    const foUsers = this.getStreamUsers('front_office');
    const foJuniors = foUsers.filter(u => u.role === 'consultant');
    const foTutors = foUsers.filter(u => u.role === 'tutor' || u.role === 'admin');

    // KPIs
    let sumCore = 0, sumMand = 0, sumSess = 0;
    foJuniors.forEach(j => {
      const st = this.getFoProgressStats(j.id);
      sumCore += st.foVideosPct;
      sumMand += st.mandatoryPct;
      sumSess += st.sessionsPct;
    });
    const n = foJuniors.length;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    setTxt('fo-kpi-newcomers', n);
    setTxt('fo-kpi-core-pct', n > 0 ? `${Math.round(sumCore / n)}%` : '0%');
    setTxt('fo-kpi-mand-pct', n > 0 ? `${Math.round(sumMand / n)}%` : '0%');
    setTxt('fo-kpi-sessions-pct', n > 0 ? `${Math.round(sumSess / n)}%` : '0%');

    const tbody = document.getElementById('fo-admin-trainees-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (foJuniors.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 28px; color: var(--neutral-muted);">No Front Office newcomers registered yet.</td></tr>`;
    } else {
      foJuniors.forEach(j => {
        const st = this.getFoProgressStats(j.id);
        const mappedTutorId = (this.state.db.tutor_junior_mapping || {})[j.id] || '';
        const mappedTutor = foTutors.find(t => t.id === mappedTutorId);

        let tutorHtml = '';
        if (isAdmin) {
          tutorHtml = `
            <select class="tutor-mapping-select" onchange="app.changeFoTutorMapping('${j.id}', this.value)">
              <option value="">-- Assign Tutor --</option>
              ${foTutors.map(t => `<option value="${t.id}" ${t.id === mappedTutorId ? 'selected' : ''}>${t.name}</option>`).join('')}
            </select>
          `;
        } else {
          tutorHtml = `<span style="font-size: 0.82rem; font-weight: 500;">${mappedTutor ? mappedTutor.name : 'Unassigned'}</span>`;
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>
            <div class="table-user-row">
              <div class="table-user-avatar">${j.avatar_initials || 'FO'}</div>
              <div>
                <div class="table-user-name">${j.name}</div>
                <div class="table-user-email">${j.email}</div>
              </div>
            </div>
          </td>
          <td>
            <div class="table-progress-bar-wrapper">
              <div class="table-progress-bar-bg">
                <div class="table-progress-bar-fill" style="width: ${st.overallPct}%"></div>
              </div>
              <span class="table-progress-text">${st.overallPct}%</span>
            </div>
          </td>
          <td><span class="fo-pill fo-pill-mxlearn">${st.foVideosDone}/${st.foVideosTotal}</span></td>
          <td><span class="fo-pill fo-pill-stream">${st.mandatoryDone}/${st.mandatoryTotal}</span></td>
          <td>${tutorHtml}</td>
          <td>
            <button class="btn btn-outline btn-xs" onclick="app.inspectFoConsultant('${j.id}')">
              <i class="ti ti-eye"></i> Inspect
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Auto-select first FO junior if none inspected yet
    if (!this.state.foInspectedUser && foJuniors.length > 0) {
      this.state.foInspectedUser = foJuniors[0];
    }
    if (this.state.foInspectedUser && foJuniors.some(j => j.id === this.state.foInspectedUser.id)) {
      this.renderFoInspectorPanel(this.state.foInspectedUser.id);
    } else {
      const emp = document.getElementById('fo-inspector-empty');
      const act = document.getElementById('fo-inspector-active');
      if (emp) emp.classList.remove('hidden');
      if (act) act.classList.add('hidden');
    }
  };

  app.changeFoTutorMapping = function(juniorId, tutorId) {
    if (!this.state.activeUser || this.state.activeUser.role !== 'admin') return;
    if (!this.state.db.tutor_junior_mapping) this.state.db.tutor_junior_mapping = {};
    if (tutorId) {
      this.state.db.tutor_junior_mapping[juniorId] = tutorId;
    } else {
      delete this.state.db.tutor_junior_mapping[juniorId];
    }
    this.saveDatabase();
    this.showToast('Front Office tutor assignment updated.');
    this.renderFoAdminTracking();
  };

  app.inspectFoConsultant = function(userId) {
    const user = (this.state.db.users || []).find(u => u.id === userId);
    if (!user) return;
    this.state.foInspectedUser = user;
    this.renderFoInspectorPanel(userId);
  };

  app.renderFoInspectorPanel = function(userId) {
    const user = (this.state.db.users || []).find(u => u.id === userId);
    if (!user) return;
    const stats = this.getFoProgressStats(userId);

    const emp = document.getElementById('fo-inspector-empty');
    const act = document.getElementById('fo-inspector-active');
    if (emp) emp.classList.add('hidden');
    if (act) act.classList.remove('hidden');

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    setTxt('fo-insp-avatar', user.avatar_initials || 'FO');
    setTxt('fo-insp-name', user.name);
    setTxt('fo-insp-email', user.email);
    setTxt('fo-insp-pct', `${stats.overallPct}%`);

    this.switchFoInspectTab(this.state.foInspectTab || 'fo_videos');
  };

  app.switchFoInspectTab = function(tabName) {
    if (tabName !== 'fo_videos' && tabName !== 'sessions' && tabName !== 'mandatory') tabName = 'fo_videos';
    this.state.foInspectTab = tabName;
    ['fo_videos', 'sessions', 'mandatory'].forEach(k => {
      const btn = document.getElementById(`fo-insp-tab-${k}`);
      if (btn) btn.classList.toggle('active', k === tabName);
    });
    this.renderFoInspectorBody();
  };

  app.switchFoInspectMxLearnFolder = function(folderKey) {
    this.state.foInspectMxLearnFolder = folderKey;
    this.renderFoInspectorBody();
  };

  app.switchFoInspectMxLearnSubfolder = function(subKey) {
    this.state.foInspectMxLearnSubfolder = subKey;
    this.renderFoInspectorBody();
  };

  app.renderFoInspectorBody = function() {
    const body = document.getElementById('fo-inspector-body');
    const user = this.state.foInspectedUser;
    if (!body || !user) return;

    const userId = user.id;
    const tab = this.state.foInspectTab || 'fo_videos';
    const stats = this.getFoProgressStats(userId);

    if (tab === 'fo_videos') {
      let rows = FRONT_OFFICE_VIDEOS.map(v => {
        const done = this.getOnboardingCheckState(userId, `FO_VID_${v.id}`);
        return `
          <tr>
            <td style="text-align:center; width:44px;">${done ? '<i class="ti ti-circle-check" style="color:var(--success);font-size:1.1rem;"></i>' : '<i class="ti ti-clock" style="color:var(--neutral-muted);"></i>'}</td>
            <td><span class="fo-day-tag">Day ${v.day}</span></td>
            <td><a href="${v.url}" target="_blank" rel="noopener noreferrer" style="font-weight:500;">${v.title}</a></td>
            <td style="text-align:right;">${done ? '<span class="induction-badge ok">Completed</span>' : '<span class="induction-badge pending">To do</span>'}</td>
          </tr>
        `;
      }).join('');
      body.innerHTML = `
        <div class="fo-insp-bar-box">
          <span><strong>FO Core Videos (Weeks 1–2):</strong> ${stats.foVideosDone} / ${stats.foVideosTotal}</span>
          <strong>${stats.foVideosPct}%</strong>
        </div>
        <table class="mentor-log-table" style="width:100%; font-size:0.78rem;">
          <thead><tr><th></th><th>Day</th><th>Video / E-Learning</th><th style="text-align:right;">Status</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    } else if (tab === 'sessions') {
      const sessions = this.getFoScheduleItems().filter(s => s.type === 'masterclass');
      const foTutors = this.getStreamUsers('front_office').filter(u => u.role === 'tutor' || u.role === 'admin');
      let rows = sessions.map(s => {
        const done = this.getOnboardingCheckState(userId, `FO_SESS_${s.id}`);
        const tutorOpts = `<option value="">External</option>` + foTutors.map(t =>
          `<option value="${t.id}" ${t.id === s.tutor_id ? 'selected' : ''}>${t.name}</option>`
        ).join('');
        return `
          <tr>
            <td style="text-align:center; width:44px;">
              <input type="checkbox" class="induction-checkbox" ${done ? 'checked' : ''}
                onchange="app.toggleFoSessionForJunior('${userId}', '${s.id}', this.checked)">
            </td>
            <td><span class="fo-day-tag ${s.day === 0 ? 'extra' : ''}">${s.day > 0 ? 'Day ' + s.day : 'TBD'}</span></td>
            <td>
              <strong>${s.title}</strong>
              <div style="margin-top: 4px;">
                <select class="fo-mini-select" style="padding: 3px 6px; font-size: 0.72rem;" title="Change Tutor"
                  onchange="app.updateFoScheduleOverride('${s.id}', { tutor_id: this.value || null })">${tutorOpts}</select>
              </div>
            </td>
            <td style="text-align:right; white-space: nowrap;">${done ? '<span class="induction-badge ok">Completed</span>' : '<span class="induction-badge pending">Pending</span>'}</td>
          </tr>
        `;
      }).join('');
      body.innerHTML = `
        <div class="fo-insp-bar-box">
          <span><strong>Masterclasses &amp; Tutor Sessions:</strong> ${stats.sessionsDone} / ${stats.sessionsTotal}</span>
          <strong>${stats.sessionsPct}%</strong>
        </div>
        <div class="custom-scrollbar" style="max-height: 380px; overflow-y: auto;">
          <table class="mentor-log-table" style="width:100%; font-size:0.78rem;">
            <thead><tr><th style="text-align:center;">Done</th><th>Day</th><th>Session &amp; Assigned Tutor</th><th style="text-align:right;">Status</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else if (tab === 'mandatory') {
      let rows = '';
      tablasOnboardingGlobal.forEach(t => {
        t.items.forEach(item => {
          const done = this.getOnboardingCheckState(userId, item.nombre);
          rows += `
            <tr>
              <td style="text-align:center; width:44px;">${done ? '<i class="ti ti-circle-check" style="color:var(--success);font-size:1.1rem;"></i>' : '<i class="ti ti-clock" style="color:var(--neutral-muted);"></i>'}</td>
              <td>${item.nombre}</td>
              <td style="font-size:0.72rem; color:var(--neutral-muted);">${item.duracion}</td>
              <td style="text-align:right;">${done ? '<span class="induction-badge ok">Done</span>' : '<span class="induction-badge pending">Pending</span>'}</td>
            </tr>
          `;
        });
      });
      body.innerHTML = `
        <div class="fo-insp-bar-box">
          <span><strong>Murex Mandatory Onboarding (Weeks 3–6):</strong> ${stats.mandatoryDone} / ${stats.mandatoryTotal}</span>
          <strong>${stats.mandatoryPct}%</strong>
        </div>
        <div class="custom-scrollbar" style="max-height: 360px; overflow-y: auto;">
          <table class="mentor-log-table" style="width:100%; font-size:0.78rem;">
            <thead><tr><th></th><th>Item</th><th>Duration</th><th style="text-align:right;">Status</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else if (tab === 'mxlearn') {
      const fKey = this.state.foInspectMxLearnFolder || 'financial_markets';
      const sKey = this.state.foInspectMxLearnSubfolder || 'fit_for_banking';
      const folderData = mxlearnOnboardingModules[fKey];
      const items = folderData.hasSubfolders ? folderData.subfolders[sKey].items : folderData.items;

      const subHtml = folderData.hasSubfolders ? `
        <div style="display:flex; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <button class="folder-subtab-btn ${sKey === 'fit_for_banking' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnSubfolder('fit_for_banking')">Accounting Fundamentals</button>
          <button class="folder-subtab-btn ${sKey === 'intro_pnl' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnSubfolder('intro_pnl')">Intro to P&amp;L</button>
          <button class="folder-subtab-btn ${sKey === 'eod_troubleshooting' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnSubfolder('eod_troubleshooting')">EOD Troubleshooting</button>
        </div>
      ` : '';

      const rows = items.map(item => {
        const key = folderData.hasSubfolders ? `Accounting_${sKey}_${item}` : item;
        const done = this.getOnboardingCheckState(userId, key);
        return `
          <tr>
            <td style="text-align:center; width:44px;">${done ? '<i class="ti ti-circle-check" style="color:var(--success);font-size:1.1rem;"></i>' : '<i class="ti ti-clock" style="color:var(--neutral-muted);"></i>'}</td>
            <td>${item}</td>
            <td style="text-align:right;">${done ? '<span class="induction-badge ok">Completed</span>' : '<span class="induction-badge pending">Pending</span>'}</td>
          </tr>
        `;
      }).join('');

      body.innerHTML = `
        <div class="fo-insp-bar-box">
          <span><strong>MXLearn Video Library (Weeks 3–6):</strong> ${stats.mxlearnDone} / ${stats.mxlearnTotal}</span>
          <strong>${stats.mxlearnPct}%</strong>
        </div>
        <div style="display:flex; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <button class="folder-tab-btn ${fKey === 'financial_markets' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnFolder('financial_markets')">Financial Markets (21)</button>
          <button class="folder-tab-btn ${fKey === 'accounting' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnFolder('accounting')">Accounting (15)</button>
          <button class="folder-tab-btn ${fKey === 'liquidation' ? 'active' : ''}" onclick="app.switchFoInspectMxLearnFolder('liquidation')">Liquidation (1)</button>
        </div>
        ${subHtml}
        <div class="custom-scrollbar" style="max-height: 320px; overflow-y: auto;">
          <table class="mentor-log-table" style="width:100%; font-size:0.78rem;">
            <thead><tr><th></th><th>Video / Module</th><th style="text-align:right;">Status</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }
  };

  app.switchFoAdminCalendarSubtab = function(subtab) {
    this.state.foAdminCalendarSubtab = subtab;
    ['days', 'monthly', 'schedule', 'pending'].forEach(k => {
      const btn = document.getElementById(`fo-admin-cal-subtab-${k}`);
      const pane = document.getElementById(`fo-admin-cal-pane-${k}`);
      if (btn) btn.classList.toggle('active', k === subtab);
      if (pane) pane.style.display = k === subtab ? 'block' : 'none';
    });

    if (subtab === 'days') {
      this.renderFoAdminScheduleBoard();
    } else if (subtab === 'monthly') {
      const isAdmin = this.state.activeUser && this.state.activeUser.role === 'admin';
      const juniorFilterBox = document.getElementById('fo-admin-cal-junior-filter-box');
      if (juniorFilterBox) juniorFilterBox.style.display = isAdmin ? 'flex' : 'none';
      this.renderFoMonthlyCalendar('fo-admin-monthly-grid', 'fo-admin-month-display', isAdmin ? 'manager' : 'expert');
    } else if (subtab === 'schedule') {
      this.populateFoAdminScheduleForm();
    } else if (subtab === 'pending') {
      this.renderFoPendingRequests();
    }
  };

  app.renderFoAdminScheduleBoard = function() {
    this.renderFoDayScheduleBoard('fo-admin-days-board', true);
  };

  app.populateFoAdminScheduleForm = function() {
    const foUsers = this.getStreamUsers('front_office');
    const jSel = document.getElementById('fo-sched-form-junior');
    const tSel = document.getElementById('fo-sched-form-tutor');
    if (jSel) {
      const jrs = foUsers.filter(u => u.role === 'consultant');
      jSel.innerHTML = jrs.map(j => `<option value="${j.id}">${j.name} (${j.email})</option>`).join('');
    }
    if (tSel) {
      const tutors = foUsers.filter(u => u.role === 'tutor' || u.role === 'admin');
      tSel.innerHTML = tutors.map(t => `<option value="${t.id}" ${t.id === this.state.activeUser.id ? 'selected' : ''}>${t.name} (${t.sub_team || 'FO'})</option>`).join('');
    }
  };

  app.handleFoAdminScheduleSession = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const juniorId = document.getElementById('fo-sched-form-junior').value;
    const tutorId = document.getElementById('fo-sched-form-tutor').value;
    const title = document.getElementById('fo-sched-form-topic').value.trim();
    const date = document.getElementById('fo-sched-form-date').value;
    const timeStart = document.getElementById('fo-sched-form-time').value;
    const duration = parseInt(document.getElementById('fo-sched-form-duration').value, 10) || 60;

    if (!juniorId || !tutorId || !title || !date || !timeStart) {
      this.showToast('Please complete all fields.', 'warning');
      return;
    }

    const [h, m] = timeStart.split(':').map(Number);
    const endTotal = h * 60 + m + duration;
    const timeEnd = `${String(Math.floor(endTotal / 60) % 24).padStart(2, '0')}:${String(endTotal % 60).padStart(2, '0')}`;

    const ev = {
      id: `ev-fo-mc-${Date.now()}`,
      title: `FO Masterclass: ${title}`,
      type: 'masterclass',
      junior_id: juniorId,
      expert_id: tutorId,
      block_day: date,
      time_start: timeStart,
      time_end: timeEnd,
      planned_minutes: duration,
      executed_minutes: null,
      status: 'aprobado',
      block_reason: title,
      week_number: 1,
      organizador_id: this.state.activeUser.id,
      estado_confirmacion: 'FIXED',
      bloqueado_edicion: false
    };

    this.state.db.calendar_events = this.state.db.calendar_events || [];
    this.state.db.calendar_events.push(ev);
    this.saveDatabase();

    const form = document.getElementById('fo-admin-schedule-form');
    if (form) form.reset();
    this.showToast('Front Office session scheduled in Calendar Hub.');
    this.switchFoAdminCalendarSubtab('monthly');
  };

  app.renderFoPendingRequests = function() {
    const tbody = document.getElementById('fo-admin-pending-tbody');
    if (!tbody || !this.state.activeUser) return;
    const isAdmin = this.state.activeUser.role === 'admin';
    const foUserIds = new Set(this.getStreamUsers('front_office').map(u => u.id));

    const pending = (this.state.db.calendar_events || []).filter(ev =>
      foUserIds.has(ev.junior_id) &&
      (ev.status === 'pendiente_aprobacion' || ev.status === 'solicitada') &&
      (isAdmin || ev.expert_id === this.state.activeUser.id)
    );

    if (pending.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--neutral-muted);">No pending Front Office session requests.</td></tr>`;
      return;
    }

    tbody.innerHTML = pending.map(ev => {
      const jr = this.state.db.users.find(u => u.id === ev.junior_id);
      const ex = this.state.db.users.find(u => u.id === ev.expert_id);
      return `
        <tr>
          <td><strong>${jr ? jr.name : ev.junior_id}</strong></td>
          <td>${ev.title}</td>
          <td>${ex ? ex.name : ev.expert_id}</td>
          <td>${ev.block_day} · ${ev.time_start}–${ev.time_end}</td>
          <td style="white-space: nowrap;">
            <button class="btn btn-success btn-xs" onclick="app.decideFoRequest('${ev.id}', true)"><i class="ti ti-check"></i> Approve</button>
            <button class="btn btn-danger btn-xs" onclick="app.decideFoRequest('${ev.id}', false)"><i class="ti ti-x"></i> Reject</button>
          </td>
        </tr>
      `;
    }).join('');
  };

  app.decideFoRequest = function(eventId, approve) {
    const ev = (this.state.db.calendar_events || []).find(e => e.id === eventId);
    if (!ev) return;
    ev.status = approve ? 'aprobado' : 'rechazado';
    ev.estado_confirmacion = approve ? 'FIXED' : 'CANCELLED';
    this.saveDatabase();
    this.showToast(approve ? 'Session approved.' : 'Session rejected.');
    this.renderFoPendingRequests();
  };

  app.renderFoTeamTable = function() {
    const tbody = document.getElementById('fo-team-tbody');
    if (!tbody) return;
    const foUsers = this.getStreamUsers('front_office');
    const countEl = document.getElementById('fo-team-count-badge');
    if (countEl) countEl.innerText = `${foUsers.length} Members`;

    const sorted = [...foUsers].sort((a, b) => {
      const order = { admin: 0, consultant: 1, tutor: 2 };
      return (order[a.role] ?? 3) - (order[b.role] ?? 3) || a.name.localeCompare(b.name);
    });

    tbody.innerHTML = sorted.map(u => {
      const roleBadge = u.role === 'admin'
        ? '<span class="badge badge-purple"><i class="ti ti-shield-check"></i> Admin / Manager</span>'
        : (u.role === 'consultant'
          ? '<span class="badge badge-amber"><i class="ti ti-school"></i> Junior / Intern</span>'
          : '<span class="badge badge-green"><i class="ti ti-user-check"></i> Tutor</span>');
      const isSelf = this.state.activeUser && u.id === this.state.activeUser.id;
      return `
        <tr>
          <td style="font-weight: 600;">${u.name}</td>
          <td style="color: var(--neutral-muted);">${u.email}</td>
          <td><span class="fo-subteam-chip">${u.sub_team || 'TRADING'}</span></td>
          <td>${roleBadge}</td>
          <td style="text-align: right;">
            ${isSelf ? '<span style="font-size:0.74rem; color:var(--neutral-muted);">Current Admin</span>' : `
              <button class="btn btn-xs" style="background: rgba(225,29,72,0.08); color:#E11D48; border:1px solid rgba(225,29,72,0.18);" onclick="app.deleteFoMember('${u.id}')">
                <i class="ti ti-trash"></i> Delete
              </button>
            `}
          </td>
        </tr>
      `;
    }).join('');
  };

  app.deleteFoMember = function(userId) {
    if (!this.state.activeUser || this.state.activeUser.role !== 'admin') return;
    const u = this.state.db.users.find(x => x.id === userId);
    if (!u) return;
    if (!confirm(`Remove ${u.name} (${u.email}) from Front Office?`)) return;
    this.state.db.users = this.state.db.users.filter(x => x.id !== userId);
    delete this.state.db.tutor_junior_mapping[userId];
    delete this.state.db.consultant_progress[userId];
    this.saveDatabase();
    this.showToast(`Removed ${u.name}.`);
    this.renderFoTeamTable();
    this.renderFoAdminTracking();
  };
})();
