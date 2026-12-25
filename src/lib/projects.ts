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
