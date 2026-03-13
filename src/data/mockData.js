export const MOCK_USER = {
  name: "Alex Rahman",
  university: "Tech University",
  major: "Computer Science",
  semester: "Fall 2026",
  profilePic: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
};

export const MOCK_ATTENDANCE = [
  { id: 1, subject: "Math 201: Calculus", code: "MAT201", type: "Theory", total: 40, attended: 35, percentage: 87.5 },
  { id: 2, subject: "Physics 102", code: "PHY102", type: "Theory", total: 38, attended: 26, percentage: 68.4 }, // Warning (Yellow)
  { id: 3, subject: "Database Systems", code: "CS301", type: "Theory", total: 45, attended: 42, percentage: 93.3 },
  { id: 4, subject: "Web Dev Lab", code: "CS305L", type: "Lab", total: 15, attended: 8, percentage: 53.3 }, // Critical (Red)
];

export const MOCK_DEADLINES = [
  { id: 1, title: "Database Schema Design", subject: "Database Systems", dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), status: "todo", priority: "high" },
  { id: 2, title: "Physics Lab Report", subject: "Physics 102", dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), status: "in-progress", priority: "medium" },
  { id: 3, title: "Web Dev Portfolio Prototype", subject: "Web Dev", dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), status: "todo", priority: "high" },
  { id: 4, title: "Calculus Assignment 4", subject: "Math 201", dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), status: "done", priority: "medium" },
];

export const MOCK_TEAMMATES = [
  { id: 1, name: "Sarah J.", subject: "Database Systems", task: "Need 2 people for Final Project (Library System)", skills: ["React", "SQL", "Figma"], capacity: "1/3 filled" },
  { id: 2, name: "David M.", subject: "Web Dev Lab", task: "Looking for a partner for the API integration lab", skills: ["Node.js", "Express"], capacity: "1/2 filled" },
  { id: 3, name: "Elena V.", subject: "Physics 102", task: "Study group for Midterms", skills: ["Mechanics", "Good Notes"], capacity: "3/5 filled" },
];

export const MOCK_NOTES = [
  { id: 1, title: "Complete Midterm Review (Chapters 1-5)", subject: "Database Systems", author: "Priya P.", upvotes: 142, downvotes: 3, type: "PDF" },
  { id: 2, title: "Physics Lab 4 Findings Template", subject: "Physics 102", author: "John K.", upvotes: 89, downvotes: 1, type: "Word" },
  { id: 3, title: "Calculus formulas cheat sheet", subject: "Math 201", author: "Samir A.", upvotes: 210, downvotes: 5, type: "Image" },
];

export const MOCK_ROUTINE = [
  { id: 1, day: "Monday", time: "09:00 AM - 10:30 AM", subject: "Math 201: Calculus", type: "Lecture", room: "Room 302" },
  { id: 2, day: "Monday", time: "11:00 AM - 12:30 PM", subject: "Database Systems", type: "Lecture", room: "Room 405" },
  { id: 3, day: "Monday", time: "02:00 PM - 05:00 PM", subject: "Web Dev Lab", type: "Lab", room: "Lab 1" },
  
  { id: 4, day: "Tuesday", time: "10:00 AM - 11:30 AM", subject: "Physics 102", type: "Lecture", room: "Room 101" },
  { id: 5, day: "Tuesday", time: "01:00 PM - 02:30 PM", subject: "Database Systems", type: "Tutorial", room: "Room 405" },
];

export const MOCK_RESOURCES = [
  { id: 1, folderName: "Math 201 Notes", count: 12, size: "45 MB", type: "folder", color: "blue" },
  { id: 2, folderName: "Physics Past Papers", count: 24, size: "120 MB", type: "folder", color: "purple" },
  { id: 3, folderName: "DB Project Assets", count: 8, size: "15 MB", type: "folder", color: "green" },
  { id: 4, folderName: "Official Notices", count: 5, size: "2 MB", type: "folder", color: "orange" },
];
