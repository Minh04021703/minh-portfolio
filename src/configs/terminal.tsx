import type { TerminalData } from "~/types";

const terminal: TerminalData[] = [
  {
    id: "about",
    title: "about",
    type: "folder",
    children: [
      {
        id: "about-me",
        title: "intro.txt",
        type: "file",
        content: (
          <div className="py-1">
            <div>
              Hi, I'm Min_h042. I am a Multidisciplinary Student specializing in 2D/3D Design, UI Design, Video Production, Editing, and Cyber Security.
            </div>
          </div>
        )
      },
      {
        id: "about-interests",
        title: "interests.txt",
        type: "file",
        content: "2D/3D Design / UI/UX Design / Video Production & Editing / Cyber Security / Motion Graphics"
      },
      {
        id: "about-who-cares",
        title: "who-cares.txt",
        type: "file",
        content:
          "I'm passionate about creating engaging visual experiences and securing digital systems. Open to collaboration on creative and security projects."
      },
      {
        id: "about-contact",
        title: "contact.txt",
        type: "file",
        content: (
          <ul className="list-disc ml-6">
            <li>
              Website:{" "}
              <a
                className="text-blue-300"
                href="https://minh0402.id.vn"
                target="_blank"
                rel="noreferrer"
              >
                minh0402.id.vn
              </a>
            </li>
            <li>
              Portfolio:{" "}
              <a
                className="text-blue-300"
                href="https://minh0402.id.vn"
                target="_blank"
                rel="noreferrer"
              >
                View My Work
              </a>
            </li>
          </ul>
        )
      }
    ]
  },
  {
    id: "projects",
    title: "projects",
    type: "folder",
    children: [
      {
        id: "projects-design",
        title: "design.txt",
        type: "file",
        content: "6 Graphic Design & Motion Graphics Projects - View in Design App"
      },
      {
        id: "projects-mockup",
        title: "mockup.txt",
        type: "file",
        content: "6 Packaging & Mockup Projects - View in Mockup Gallery"
      },
      {
        id: "projects-security",
        title: "cybersecurity.txt",
        type: "file",
        content: "6 Cyber Security Projects - View in Terminal App"
      }
    ]
  }
];

export default terminal;
