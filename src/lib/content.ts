import type { IconName } from "@/components/ui/SmartIcon";

export const contact = {
  whatsapp: "https://wa.me/8801319759370",
  phone: "01319-759370",
  coursePhone: "01719-800860",
  coursePhoneHref: "tel:+8801719800860",
  email: "roboonbd@gmail.com",
  facebook: "https://www.facebook.com/share/18T88T3vcP/",
};

export type ServiceId = "embedded" | "robotics" | "pcb" | "3d" | "software" | "iot";

export const services: { id: ServiceId; title: string; line: string; description: string; features: string[] }[] = [
  {
    id: "embedded",
    title: "Embedded Systems",
    line: "Firmware and hardware that work as one device.",
    description: "We choose the microcontroller, write the firmware and bring the board up, so your device starts reliably and uses no more power than it should.",
    features: ["Firmware Development", "RTOS Integration", "Hardware Bring-Up", "Low-Power Design"],
  },
  {
    id: "robotics",
    title: "Robotics",
    line: "Robots that sense, decide and move.",
    description: "From line followers to autonomous machines, we handle the mechanics, motor control, navigation and vision as one system.",
    features: ["Autonomous Navigation", "Manipulator Kinematics", "ROS 2 Integration", "Computer Vision"],
  },
  {
    id: "pcb",
    title: "PCB Design",
    line: "From breadboard to a board you can manufacture.",
    description: "We turn a working circuit into a clean schematic and layout, then check it for manufacturing before you order a single board.",
    features: ["Multi-Layer Boards", "High-Speed Design", "RF Layouts", "BOM Optimization"],
  },
  {
    id: "3d",
    title: "3D Design & Printing",
    line: "Parts and enclosures that fit the first time.",
    description: "We model enclosures, brackets and mechanisms around your electronics, and prepare them for 3D printing, CNC or injection molding.",
    features: ["SolidWorks / Fusion 360", "Enclosure Design", "DFM Analysis", "Renderings"],
  },
  {
    id: "software",
    title: "App & Web Development",
    line: "The software side of your product.",
    description: "We build web and mobile apps that talk to your hardware, or stand on their own as a finished product.",
    features: ["React / Next.js", "React Native", "Cloud Architecture", "UI/UX Design"],
  },
  {
    id: "iot",
    title: "IoT Projects",
    line: "Devices you can watch and control from anywhere.",
    description: "We connect sensors to the cloud and give you a dashboard with live readings, history and alerts.",
    features: ["Sensor Integration", "MQTT / CoAP Protocols", "Cloud Dashboards", "Edge Computing"],
  },
];

/** Project services: the main offer. `topic` is the id used by /contact?service= */
export const projectServices: { id: string; title: string; text: string; items: { topic: string; title: string; icon: IconName; text: string }[] }[] = [
  {
    id: "academic",
    title: "Academic",
    text: "For semester and final-year work that has to run on the day you present it.",
    items: [
      { topic: "university", title: "University Project", icon: "cap", text: "Course and semester projects, built around your topic and your department's requirements." },
      { topic: "capstone", title: "Capstone Project", icon: "embedded", text: "Final-year projects planned as one system: hardware, software and documentation together." },
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    text: "For ideas that need moving parts, a model or a prototype people can touch.",
    items: [
      { topic: "sciencefair", title: "Science Fair Project", icon: "flask", text: "A working model with a clear idea behind it, easy to demonstrate and explain to judges." },
      { topic: "3d", title: "3D Design & Printing", icon: "3d", text: "Parts, enclosures and models designed for your project and prepared for printing." },
      { topic: "mechanical", title: "Mechanical Project", icon: "build", text: "Mechanisms, structures and drives, from the drawing to the assembled machine." },
    ],
  },
  {
    id: "tech",
    title: "Tech & Software",
    text: "For circuits, code and models that need to work together.",
    items: [
      { topic: "electrical", title: "Electrical Project", icon: "bolt", text: "Power, control and measurement circuits, wired, tested and documented." },
      { topic: "aiml", title: "AI/ML Project", icon: "neural", text: "Data, training and a working demo, from image recognition to prediction." },
      { topic: "software", title: "Website & Software", icon: "software", text: "Websites, dashboards and apps, on their own or connected to your hardware." },
    ],
  },
  {
    id: "writing",
    title: "Writing & Slides",
    text: "For the part everyone reads: the paper, the report and the talk.",
    items: [
      { topic: "thesis", title: "Thesis Paper", icon: "write", text: "Structure, writing, figures and formatting for your thesis or project report." },
      { topic: "assignment", title: "Assignment", icon: "plan", text: "Support with written assignments and lab reports, laid out clearly." },
      { topic: "slides", title: "Presentation Slides", icon: "slides", text: "Slides that explain your project in the order your audience needs." },
    ],
  },
];

export const steps = [
  { title: "Tell Us The Idea", text: "Send a message or fill in the form. A rough description is enough to start." },
  { title: "Agree On The Plan", text: "We settle the parts, features, timeline and cost with you before any work begins." },
  { title: "We Build And Test", text: "Hardware, firmware and software are made together and tested as one system." },
  { title: "You Take It Over", text: "We hand over the finished project and walk you through how it works." },
];

export const courseModules = [
  "ইলেকট্রনিক্স ও সার্কিটের মূল ধারণা",
  "Arduino ও ESP32 প্রোগ্রামিং",
  "সেন্সর, মোটর ও মোটর ড্রাইভার",
  "রোবট তৈরি ও অ্যাসেম্বলি",
  "কন্ট্রোল লজিক ও অপটিমাইজেশন",
  "রোবটিক্স প্রতিযোগিতার প্রস্তুতি",
  "নিজের একটি কার্যকর রোবট তৈরি",
];
