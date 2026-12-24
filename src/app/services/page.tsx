import Link from "next/link";
import { ArrowRight, Bot, CodeXml, Cpu, Cuboid, Laptop, Settings } from "lucide-react";
import { BarList, PosterTitle, RobotTeam, SectionLabel, Swoosh, btnPrimary } from "@/components/ui/PosterArt";

export default function Services() {
  const services = [
    { 
      id: "embedded",
      title: "Embedded Systems", 
      shortTitle: "Hardware",
      icon: Cpu, 
      shortDesc: "Custom firmware and hardware solutions.",
      description: "We design and develop robust embedded systems tailored to your specific requirements. From microcontrollers to microprocessors, our firmware ensures optimal hardware performance, power efficiency, and seamless integration.",
      features: ["Firmware Development", "RTOS Integration", "Hardware Bring-up", "Low-power Design"]
    },
    { 
      id: "robotics",
      title: "Robotics", 
      shortTitle: "Automation",
      icon: Bot, 
      shortDesc: "Automated systems and intelligent robots.",
      description: "Our robotics experts build intelligent, automated systems for industrial, commercial, and research applications. We cover kinematics, control systems, and computer vision integration.",
      features: ["Autonomous Navigation", "Manipulator Kinematics", "ROS 2 Integration", "Computer Vision"]
    },
    { 
      id: "pcb",
      title: "PCB Design", 
      shortTitle: "Electronics",
      icon: Settings, 
      shortDesc: "Professional schematic and layout services.",
      description: "Transform your circuit ideas into production-ready physical boards. We provide comprehensive schematic capture, high-speed PCB layout, and design for manufacturing (DFM) verification.",
      features: ["Multi-layer Boards", "High-speed Design", "RF Layouts", "BOM Optimization"]
    },
    { 
      id: "3d",
      title: "3D Design", 
      shortTitle: "Prototyping",
      icon: Cuboid, 
      shortDesc: "Rapid prototyping and CAD modeling.",
      description: "Accelerate your product development with our precision 3D modeling and rapid prototyping services. We prepare designs for 3D printing, CNC machining, and injection molding.",
      features: ["SolidWorks / Fusion360", "Enclosure Design", "DFM Analysis", "Renderings"]
    },
    { 
      id: "software",
      title: "App & Web Development", 
      shortTitle: "Software",
      icon: CodeXml, 
      shortDesc: "Modern, scalable software applications.",
      description: "We build intuitive, scalable web and mobile applications that connect seamlessly with your hardware ecosystems or stand alone as powerful digital products.",
      features: ["React / Next.js", "React Native", "Cloud Architecture", "UI/UX Design"]
    },
    { 
      id: "iot",
      title: "IoT Projects", 
      shortTitle: "Connected",
      icon: Laptop, 
      shortDesc: "Connected devices and cloud platforms.",
      description: "End-to-end Internet of Things solutions. We bridge the gap between edge devices and cloud infrastructure, enabling real-time monitoring and data analytics.",
      features: ["Sensor Integration", "MQTT/CoAP protocols", "Cloud Dashboards", "Edge Computing"]
    },
  ];

  return (
    <div className="w-full">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="w-fit">
            <PosterTitle as="h1" top="Our" bottom="Services" />
            <Swoosh className="mt-3 h-4 w-full text-navy" />
          </div>
          <p className="mt-6 max-w-2xl text-lg text-grey">
            Comprehensive engineering and software solutions designed to bring your most ambitious ideas to life.
          </p>
        </div>
        <RobotTeam className="h-36 lg:h-44 w-auto self-start md:self-auto" />
      </header>

      {services.map((service, index) => (
        <section key={service.id} id={service.id} className={`scroll-mt-20 border-t-2 border-navy ${index % 2 ? "" : "bg-white"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-0 grid gap-10 lg:grid-cols-2 lg:gap-0">
            <div className="lg:py-16 lg:pr-14 lg:border-r-2 border-navy">
              <div className="flex items-start justify-between gap-6">
                <SectionLabel num={`0${index + 1}`}>{service.shortTitle}</SectionLabel>
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-navy bg-white text-primary">
                  <service.icon size={38} strokeWidth={1.8} />
                </span>
              </div>
              <h2 className="mt-6 text-4xl lg:text-5xl font-bold uppercase leading-tight text-navy">{service.title}</h2>
              <p className="mt-3 text-lg font-semibold text-primary">{service.shortDesc}</p>
            </div>
            <div className="lg:py-16 lg:pl-14">
              <p className="text-lg text-ink">{service.description}</p>
              <h3 className="mt-8 text-lg font-semibold text-grey">Key capabilities</h3>
              <BarList items={service.features} className="mt-4 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4 sm:space-y-0" itemClassName="text-xl" />
              <Link href="/contact" className={`${btnPrimary} mt-9`}>Request a Quote <ArrowRight size={20} /></Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
