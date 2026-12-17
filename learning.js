// "Currently learning" strip. Edit this file whenever your progress changes, then commit and push.
// Everything shown in the strip comes from here. Delete the whole object (or the file) to hide the strip.
window.LEARNING = {
  title: "Complete Data Analyst Bootcamp: From Basics to Advanced",
  platform: "Udemy",
  url: "https://www.udemy.com/course/complete-data-analyst-bootcamp-from-basics-to-advanced",
  completedThrough: "Section 13: SQL basic questions",   // the last section you finished
  sectionsDone: 13,                                       // the big animated number
  totalSections: 0,                                       // add the course's total number of sections to turn the ring into a real progress ring (0 = decorative ring)
  // The course path shown on the right. state: "done", "now" (you are here) or "next". "note" is shown under the current step.
  path: [
    { name: "Python",              state: "done" },
    { name: "Statistics",          state: "done" },
    { name: "Feature engineering", state: "done" },
    { name: "EDA",                 state: "done" },
    { name: "SQL Server",          state: "now",  note: "Section 13: SQL basic questions" },
    { name: "Power BI",            state: "next" },
    { name: "Capstone projects",   state: "next" }
  ],
  covers: ["Python", "Statistics", "Feature engineering", "EDA", "SQL Server", "Power BI"],   // used by the chat assistant, and as chips if no path is given
  updated: "Nov 2026"                                     // shown as "Updated Nov 2026"; change it when you edit
};