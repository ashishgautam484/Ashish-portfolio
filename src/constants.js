// =======================
// Skills Section Logos
// =======================

// Frontend
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";

// Backend
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";

// Languages
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import pythonLogo from "./assets/tech_logo/python.png";

// Tools
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import vercelLogo from "./assets/tech_logo/vercel.png";



// =======================
// Project Images
// =======================
import talentIQImg from "./assets/talent-iq.png";
import aarogyaImg from "./assets/aarogya.png";

// =======================
// SKILLS
// =======================
export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", logo: nodejsLogo },
      { name: "Express.js", logo: expressjsLogo },
      { name: "MongoDB", logo: mongodbLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Figma", logo: figmaLogo },
      { name: "Vercel", logo: vercelLogo },
    ],
  },
];

// education logos
import nitLogo from "./assets/education_logo/nit_jalandhar.png";
import kvLogo from "./assets/education_logo/kv_logo.png";


// EDUCATION DATA (UPDATED)

export const education = [
  {
    id: 1,
    img: nitLogo,
    school: "Dr. B. R. Ambedkar National Institute of Technology",
    location: "Jalandhar, Punjab",
    degree: "B.Tech in Instrumentation and Control Engineering",
    date: "2023 – 2027",
    desc: "Currently pursuing Bachelor of Technology in Instrumentation and Control Engineering. Building strong fundamentals in control systems, instrumentation, sensors, automation, and core engineering concepts along with analytical problem-solving skills.",
  },
  {
    id: 2,
    img: kvLogo,
    school: "Kendriya Vidyalaya 33 FAD, Dappar",
    degree: "Class XII (CBSE)",
    desc: "Completed Class XII under the CBSE board with a strong academic foundation in science and mathematics.",
  },
  {
    id: 3,
    img: kvLogo,
    school: "Kendriya Vidyalaya 33 FAD, Dappar",
    degree: "Class X (CBSE)",
    desc: "Completed Class X under the CBSE board with a solid foundation in science and mathematics.",
  },
];



// =======================
// PROJECTS
// =======================
export const projects = [
  {
    id: 1,
    title: "Talent IQ — Interview Practice & Collaboration Platform",
    description:
      "A full-stack interview preparation platform enabling users to practice coding questions, participate in real-time discussions, and collaborate using a scalable MERN architecture.",
    image: talentIQImg,
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Clerk",
      "Inngest",
      "Stream Chat",
    ],
    github: "https://github.com/ashishgautam484/talent-IQ-mernProject",
    webapp: "https://talent-iq-mern-project.vercel.app/",
  },
  {
    id: 2,
    title: "Aarogya — Health Awareness & Community Engagement Website",
    description:
      "Official website of Aarogya Club, NIT Jalandhar, promoting health awareness through interactive content and a responsive design.",
    image: aarogyaImg,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/ashishgautam484/aarogya",
    webapp: "https://www.aarogyanitj.in/",
  },
];
