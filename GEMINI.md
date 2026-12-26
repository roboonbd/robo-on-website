# RoboON Website - Project Portfolio Platform

This document tracks the current architecture, implemented features, and the roadmap for the RoboON Engineering & Robotics Portfolio.

## 🚀 Project Identity
RoboON is a specialized engineering platform showcasing expertise in Embedded Systems, Robotics, PCB Design, and IoT solutions. It serves as a professional portfolio and service discovery hub for clients.

## 🛠 Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI/Styling:** Tailwind CSS 4, Framer Motion, Lucide React
- **Database/Auth:** Firebase (Firestore & Auth)
- **Forms:** FormSubmit.co (Contact inquiries)
- **Deployment:** Vercel (Next.js standard)

## 🏗 Current Architecture & Features

### Core Pages
- [x] **Home:** Live 3D robot hero that follows the pointer and has a power switch, service overview with 3D models, featured projects, and a scroll story that builds the robot.
- [x] **Projects:** Comprehensive portfolio listing with dynamic category filtering and SSG support.
- [x] **Project Details:** Dynamic, client-side rendered pages (`/projects/project-details/?id=...`) to ensure compatibility with static hosting (GitHub Pages) for newly added projects.
- [x] **Project services (`/project-services`):** The main offer for students: academic, engineering, tech and writing help. Content is `projectServices` in `src/lib/content.ts`.
- [x] **Services:** Detailed breakdown of engineering expertise (Embedded, Robotics, PCB, 3D, App/Web, IoT).
- [x] **About:** Company mission and high-level statistics.
- [x] **Contact:** Lead generation via a functional inquiry form integrated with `formsubmit.co`.

### Administration (`/admin`)
- [x] **Admin Dashboard:** Daily sheet of expenses and income with the available balance, the total due and what each client owes, month totals and each project's income and expenses for the chosen day or month. Rows are `financeEntries`; they are added in a project or in Business Costs, and the dashboard lists them and can correct or delete them.
- [x] **Project Management:** 
  - [x] CRUD operations for projects.
  - [x] **Category Management:** Create, edit, and delete project categories dynamically.
  - [x] **Image Handling:** Multi-image support with client-side canvas compression for optimized storage.
  - [x] **Tracking:** Assign customer emails to projects for future private tracking.
- [x] **User Management:** 
  - [x] Monitor registered customers and administrators.
  - [x] Role-based access control (Admin, Moderator, Customer).
  - [x] Real-time role updates.

- [x] **Projects, accounts and tracking together (`/admin/finances`):**
  - [x] Agreed price, payments, costs, due and profit per project, with overall totals and CSV export.
  - [x] Business costs that belong to no project, such as boosting, stored as entries with an empty `projectId` and counted in overall profit.
  - [x] Two phases, Working and Delivery, with a deadline and task list. The saved `stage` may still hold an older, finer value; `phaseOf` in `src/lib/finance.ts` groups them.
  - [x] Optional priority (High, Medium, Low) set by hand; working projects are listed by it, most urgent first.
  - [x] `/admin/tracker` only redirects here.
  - [x] Money the partners take from the fund is an expense entry with the category `Taken by <name>`. It lowers the available balance, never the profit. The dashboard splits all profit equally between the partners and shows each one's share, amount taken and what is left. Partner names are in `src/lib/finance.ts`.
  - [x] Stored in `financeProjects` and `financeEntries`, never in the public `projects` collection. Access is enforced by the rules in `firestore.rules`, which must be published in the Firebase console.

### Authentication & Security
- [x] **Firebase Auth:** Secure login for administrators and customers.
- [x] **Role Protection:** Protected routes (`ProtectedRoute.tsx`) and logic based on email whitelisting (`ADMIN_EMAILS`) and Firestore-stored roles.

## 📋 Development Conventions
1. **Portfolio Focus:** All new features should prioritize the visual presentation of engineering work.
2. **Project Data:** Projects use an `images: string[]` array. Prefer canvas-compressed images to keep Firestore payload lean.
3. **Styling:** Brand theme shared with the Robo On posters: cream, navy, blue and a little yellow, Oswald headings, Poppins body, Anek Bangla for Bangla. Colours live in `src/app/globals.css`; the service illustrations and button styles in `src/components/ui/Brand.tsx`; small animated icons in `src/components/ui/SmartIcon.tsx`; the character display used for loading in `src/components/ui/Lcd.tsx`; the course track movement in `src/lib/scenes.ts`; shared copy and contact details in `src/lib/content.ts`.
4. **3D models:** `src/components/ui/Scene3D.tsx` shows a model from `src/lib/three/models.ts` (the robot is in `robot.ts`). One WebGL renderer in `stage.ts` draws all of them, only while they are on screen. three.js loads only when a model comes near the screen; until then, and without WebGL, the drawing passed as children stays. The stills in `public/3d` are pictures of the same models. Reduced motion shows one still frame.
5. **Performance:** Core pages use SSG for speed, while project details use client-side fetching to ensure immediate availability of newly uploaded products on static hosting.

## 🗺 Roadmap & Next Steps
- [x] **Real-time Stats:** Implement actual Firestore aggregations for the admin dashboard stats.
- [ ] **Client Dashboard:** Expand the project tracking feature into a dedicated client portal.
- [ ] **Blog/Insights:** Add a section for engineering case studies and technical articles.
- [ ] **Multi-language Support:** Add support for multiple languages to reach a broader audience.

---
*Last Updated: May 28, 2026*
