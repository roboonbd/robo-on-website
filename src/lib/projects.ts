import { collection, doc, getDoc, getDocs, orderBy, query, type DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type Project = {
  id: string;
  title: string;
  /** The first one is the main category and picks the icon */
  categories: string[];
  status: string;
  description: string;
  technicalDescription?: string;
  images: string[];
  /** Milliseconds, newest first in lists */
  addedAt: number;
};

/** Always offered in the admin panel, next to the ones added there. Also the filter order. */
export const baseCategories = ["Robotics", "IoT", "Mechanical", "Hardware", "Software"];

/** Older projects have one `category`, newer ones a `categories` list. */
export const categoriesOf = (data: { category?: string; categories?: string[] }): string[] =>
  data.categories?.length ? data.categories : data.category ? [data.category] : [];

const photos = (name: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/robo-on-website/projects/${name}-${i + 1}.jpg`);

/** Projects kept in the code. Projects added in the admin panel live in Firestore and are listed with these. */
export const builtInProjects: Project[] = [
  {
    id: "color-sorting-conveyor",
    title: "Color Sorting Conveyor Belt",
    categories: ["Robotics", "Mechanical", "Hardware"],
    status: "Completed",
    description:
      "A small conveyor belt that sees the color of each object, counts it and pushes it into the right bin. A camera looks down at the belt, three servo arms sort red, green and orange, and a fourth color rides on to the bin at the end. The live count for each color shows on an LCD.",
    technicalDescription:
      "Camera: ESP32-S3 CAM inside a lit tunnel, used for both color detection and counting\nController: ESP32, driving the servos and the display\nMotion: one servo for the belt, three micro servos for the sorting arms\nDisplay: 16x2 I2C LCD\nBody: hand-built frame with rollers, fixed guides and four collection bins",
    images: photos("conveyor", 4),
    addedAt: Date.UTC(2026, 11, 23),
  },
  {
    id: "turntable-3d-scanner",
    title: "Turntable 3D Scanner",
    categories: ["Hardware", "Mechanical"],
    status: "Completed",
    description:
      "A low-cost scanner that turns a real object into a 3D model. The object spins on a turntable while a distance sensor climbs beside it one layer at a time. Every reading is saved to an SD card, then joined into a mesh on a computer.",
    technicalDescription:
      "Controller: Arduino Nano\nSensor: Sharp infrared distance sensor\nMotion: two NEMA17 stepper motors with A4988 drivers, 1.8 degrees per step\nStorage: micro-SD card module, points saved as X, Y and Z\nSoftware: MeshLab, exporting STL or OBJ\nObject size: up to about 13 cm wide\nDesign: based on the open scanner design by Electronoobs",
    images: photos("scanner", 3),
    addedAt: Date.UTC(2026, 11, 19),
  },
  {
    id: "automatic-stair-light",
    title: "Automatic Stair Light",
    categories: ["Hardware"],
    status: "Completed",
    description:
      "A stair light that switches itself on. When a hand or an object comes near the sensor, the LED lights up on its own. It is built with logic gates, so it shows Digital Logic Design theory working on a real model staircase.",
    technicalDescription:
      "Logic: logic gate ICs\nSensor: IR sensor module\nOutput: LED driven through a transistor\nBoard: custom perfboard circuit\nCourse: Digital Logic Design (DLD)",
    images: photos("stairlight", 1),
    addedAt: Date.UTC(2026, 11, 18, 12),
  },
  {
    id: "bangla-sign-language",
    title: "Bangla Sign Language Recognition",
    categories: ["Software"],
    status: "Completed",
    description:
      "A desktop app that reads Bangla hand signs from a live camera. It draws a box around the hand, shows the Bangla letter in large type and says how confident it is. It knows 48 different signs.",
    technicalDescription:
      "Model: YOLO26 object detector\nTraining data: BDSL 49 public dataset, 48 classes used\nTest result: mAP50 of 0.992 on 2,879 test images\nRuns on: a normal laptop with a webcam, no graphics card needed",
    images: photos("sign", 1),
    addedAt: Date.UTC(2026, 11, 18),
  },
  {
    id: "ultrasonic-radar",
    title: "Ultrasonic Radar System",
    categories: ["Robotics", "Hardware"],
    status: "Completed",
    description:
      "A small radar that turns from side to side on a servo motor and looks for objects around it. The distance to each object shows on an LCD, and an LED and a buzzer give a warning when something comes close.",
    technicalDescription:
      "Controller: Arduino Nano\nSensor: HC-SR04 ultrasonic sensor\nMotion: SG90 micro servo\nDisplay: 16x2 LCD\nAlert: LED and buzzer",
    images: photos("radar", 1),
    addedAt: Date.UTC(2026, 11, 16),
  },
  {
    id: "sequence-door-lock",
    title: "Digital Sequence Door Lock",
    categories: ["Hardware"],
    status: "Completed",
    description:
      "An electronic door lock that opens only when the buttons are pressed in the right order. A wrong press does not unlock it, and a wrong sequence locks it. All of it is done with logic ICs, with no microcontroller.",
    technicalDescription:
      "Logic: logic ICs only, no microcontroller\nInput: push buttons pressed in a set order\nStatus: LEDs\nBoard: breadboard circuit, drawn as a schematic first",
    images: photos("doorlock", 1),
    addedAt: Date.UTC(2026, 11, 15),
  },
  {
    id: "whiteboard-cleaner",
    title: "Automatic Whiteboard Cleaner",
    categories: ["Mechanical", "Hardware"],
    status: "Completed",
    description:
      "A machine that wipes a whiteboard for you. A motor moves a long wiper bar across the board along two metal rods. It was built as a Digital Logic Design project, so it works without a microcontroller.",
    technicalDescription:
      "Control: circuit without a microcontroller\nMotion: motor-driven wiper bar on two metal rods\nCourse: Digital Logic Design (DLD)",
    images: photos("whiteboard", 1),
    addedAt: Date.UTC(2026, 11, 14),
  },
  {
    id: "sumo-robot",
    title: "Big Sumo Robot",
    categories: ["Robotics", "Mechanical"],
    status: "Completed",
    description:
      "A large robot built for sumo matches, where two robots try to push each other out of the ring. It has a low, polished metal body, big rubber tires and distance sensors facing out from its sides.",
    technicalDescription:
      "Body: polished metal shell with a low, wide shape\nSensors: ultrasonic sensors on the sides\nDrive: large wheels with rubber tires",
    images: photos("sumo", 1),
    addedAt: Date.UTC(2026, 9, 11),
  },
  {
    id: "smart-clock",
    title: "Smart LED Clock",
    categories: ["Hardware"],
    status: "Completed",
    description:
      "A desk clock with large red LED digits that are easy to read. It was designed, built and delivered for a client.",
    technicalDescription:
      "Display: red LED matrix with two rows of digits\nBody: slim black case",
    images: photos("clock", 1),
    addedAt: Date.UTC(2026, 4, 28),
  },
  {
    id: "esp32-ultrasonic-robot",
    title: "ESP32 Ultrasonic Robot",
    categories: ["Robotics", "Hardware"],
    status: "Completed",
    description:
      "A palm-sized robot that measures the distance to whatever is in front of it and on both sides. The controller, motor driver and battery all fit inside one small body.",
    technicalDescription:
      "Controller: ESP32\nSensors: three ultrasonic sensors, facing front, left and right\nDrive: two geared motors with a dual motor driver\nPower: rechargeable battery pack\nBoard: hand-soldered perfboard",
    images: photos("ultrabot", 3),
    addedAt: Date.UTC(2026, 3, 21),
  },
  {
    id: "motor-driver-pcb",
    title: "Dual Motor Driver PCB",
    categories: ["Hardware"],
    status: "Completed",
    description:
      "A circuit board design for driving two powerful motors from one small board, made for a line follower robot. It is shown here as a 3D view and as the board layout.",
    technicalDescription:
      "Outputs: two motor terminals\nDriver: four BTS half-bridge chips\nPower input: XT60 connector\nBoard size: about 50 x 53 mm\nDesign tool: EasyEDA",
    images: photos("driverpcb", 2),
    addedAt: Date.UTC(2026, 1, 21, 12),
  },
  {
    id: "mini-drone-pcb",
    title: "ESP32 Mini Drone PCB",
    categories: ["Hardware", "Robotics"],
    status: "Completed",
    description:
      "A circuit board design that is also the frame of a small drone. The four arms carry the motors, and the ESP32 sits in the middle, so no separate body is needed.",
    technicalDescription:
      "Controller: ESP32 module\nMotors: four, one at the end of each arm\nFrame: the circuit board itself\nDesign tool: EasyEDA",
    images: photos("dronepcb", 1),
    addedAt: Date.UTC(2026, 1, 21),
  },
  {
    id: "home-automation-app",
    title: "Home Automation App",
    categories: ["IoT", "Software"],
    status: "Completed",
    description:
      "A phone app that controls a room. It switches the light and the fan, dims the lamp with a slider, and shows the room temperature and humidity.",
    technicalDescription:
      "Controller: ESP32\nConnection: Bluetooth\nControls: light, fan and dimmable light\nReadings: temperature and humidity",
    images: photos("homeapp", 1),
    addedAt: Date.UTC(2026, 1, 20),
  },
];

const fromFirestore = (id: string, data: DocumentData): Project => ({
  ...(data as Omit<Project, "id" | "images" | "addedAt" | "categories">),
  id,
  categories: categoriesOf(data),
  images: data.images || (data.image ? [data.image] : []),
  addedAt: data.createdAt?.toMillis?.() ?? 0,
});

/** Every project, newest first. The built-in ones still show if Firestore can't be reached. */
export async function getProjects(): Promise<Project[]> {
  let saved: Project[] = [];
  try {
    const snap = await getDocs(query(collection(db, "projects"), orderBy("createdAt", "desc")));
    saved = snap.docs.map((d) => fromFirestore(d.id, d.data()));
  } catch (err) {
    console.error("Error fetching projects:", err);
  }
  return [...saved, ...builtInProjects].sort((a, b) => b.addedAt - a.addedAt);
}

export async function getProject(id: string): Promise<Project | null> {
  const builtIn = builtInProjects.find((p) => p.id === id);
  if (builtIn) return builtIn;
  const snap = await getDoc(doc(db, "projects", id));
  return snap.exists() ? fromFirestore(snap.id, snap.data()) : null;
}
