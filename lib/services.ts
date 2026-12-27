export const mobile = {
  title: "Mobile app development",
  text: "Apps your customers can order, book and pay from, taken from first idea to store release.",
  types: [
    { title: "Cross-platform app development", text: "One Flutter codebase for Android and iOS, so there is less to build and maintain." },
    { title: "Android app development", text: "Native Kotlin and Java apps that make full use of Android devices." },
    { title: "iOS app development", text: "Apps designed for iPhone users and prepared for App Store review." },
  ],
};

export const services = [
  { id: "web", title: "Website design", text: "Fast, responsive websites built to be found on search and to turn visitors into enquiries." },
  { id: "software", title: "Custom software development", text: "Dashboards, admin panels and integrations shaped around your process, to cut repetitive manual work." },
  { id: "consulting", title: "IT consulting", text: "Clear advice on technology, architecture and scope, so you avoid paying for the wrong build." },
] as const;

// Logos are placeholders: replace the files in /public/tech (or change the paths).
export const technologies = [
  "Flutter", "Kotlin", "PHP", "Java", "Node.js", "Python",
  "React", "HTML", "MySQL", "PostgreSQL", "MongoDB", "Firebase",
].map((name) => ({ name, src: `/tech/${name.toLowerCase().replace(".", "")}.svg` }));
