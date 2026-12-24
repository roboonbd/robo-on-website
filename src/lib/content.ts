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
    title: "Embedded systems",
    line: "Firmware and hardware that work as one device.",
    description: "We choose the microcontroller, write the firmware and bring the board up, so your device starts reliably and uses no more power than it should.",
    features: ["Firmware development", "RTOS integration", "Hardware bring-up", "Low-power design"],
  },
  {
    id: "robotics",
    title: "Robotics",
    line: "Robots that sense, decide and move.",
    description: "From line followers to autonomous machines, we handle the mechanics, motor control, navigation and vision as one system.",
    features: ["Autonomous navigation", "Manipulator kinematics", "ROS 2 integration", "Computer vision"],
  },
  {
    id: "pcb",
    title: "PCB design",
    line: "From breadboard to a board you can manufacture.",
    description: "We turn a working circuit into a clean schematic and layout, then check it for manufacturing before you order a single board.",
    features: ["Multi-layer boards", "High-speed design", "RF layouts", "BOM optimization"],
  },
  {
    id: "3d",
    title: "3D design & printing",
    line: "Parts and enclosures that fit the first time.",
    description: "We model enclosures, brackets and mechanisms around your electronics, and prepare them for 3D printing, CNC or injection molding.",
    features: ["SolidWorks / Fusion 360", "Enclosure design", "DFM analysis", "Renderings"],
  },
  {
    id: "software",
    title: "App & web development",
    line: "The software side of your product.",
    description: "We build web and mobile apps that talk to your hardware, or stand on their own as a finished product.",
    features: ["React / Next.js", "React Native", "Cloud architecture", "UI/UX design"],
  },
  {
    id: "iot",
    title: "IoT projects",
    line: "Devices you can watch and control from anywhere.",
    description: "We connect sensors to the cloud and give you a dashboard with live readings, history and alerts.",
    features: ["Sensor integration", "MQTT / CoAP protocols", "Cloud dashboards", "Edge computing"],
  },
];

export const studentServices = [
  { title: "Build", items: ["University project", "Capstone project", "Science fair project"] },
  { title: "Engineer", items: ["Electrical project", "Mechanical project", "AI/ML project"] },
  { title: "Write and present", items: ["Thesis paper", "Assignment", "Presentation slides"] },
];

export const steps = [
  { title: "Tell us the idea", text: "Send a message or fill in the form. A rough description is enough to start." },
  { title: "Agree on the plan", text: "We settle the parts, features, timeline and cost with you before any work begins." },
  { title: "We build and test", text: "Hardware, firmware and software are made together and tested as one system." },
  { title: "You take it over", text: "We hand over the finished project and walk you through how it works." },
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
