import { RobotStill } from "@/components/ui/Brand";
import Scene3D from "@/components/ui/Scene3D";

/** The robot presenting a finished project. The board flips from slide to slide. */
export default function PresentingRobot() {
  return <Scene3D scene="present" className="aspect-[620/520] w-full overflow-hidden rounded-[28px] bg-primary"><RobotStill name="present" /></Scene3D>;
}
