import heroBg from "@/assets/hero-bg.jpg";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-[32px] left-[32px] z-50 w-[48px] h-[48px] bg-transparent backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/10 transition-colors"
        aria-label="Go back"
      >
        <ArrowLeft size={20} className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
      </button>

      {/* Hero with background image, dark gradient, white text */}
      <section className="relative min-h-[80vh] flex items-end">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 pl-[90px] pb-[90px]">
          <h1 className="font-montserrat text-[40px] font-semibold text-white leading-tight mb-4">
            Alteos — Omnichannel Insurance Platform
          </h1>
          <p className="font-opensans text-[20px] text-white/90 leading-relaxed max-w-2xl">
            Reimagining how insurance is sold, managed, and experienced across every channel.
          </p>
        </div>
      </section>

      {/* Case Study Content Blocks */}
      <CaseBlock
        title="The Challenge"
        text="Insurance distribution is fragmented across channels, creating friction for both agents and customers. Alteos needed a unified platform that simplifies complex workflows while maintaining compliance and trust."
        imageSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
        imageAlt="Research and discovery phase"
        bgColor="bg-[#F8FBFF]"
      />
      <CaseBlock
        title="Research & Discovery"
        text="We conducted 24 user interviews with insurance agents, brokers, and end customers. Card sorting and journey mapping revealed key pain points in the quoting and claims process."
        imageSrc="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80"
        imageAlt="User flow diagrams"
        bgColor="bg-white"
      />
      <CaseBlock
        title="Design Solution"
        text="A modular dashboard with role-based views, real-time policy tracking, and an integrated claims workflow. The design system ensures consistency across web and mobile touchpoints."
        imageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
        imageAlt="Final dashboard design"
        bgColor="bg-[#F8FBFF]"
      />
      {/* More Projects */}
      <div className="bg-[#F8FBFF] py-[70px]">
        <div className="pl-[90px] pr-[90px]">
          <h2 className="font-montserrat text-[24px] font-semibold text-[#212121] leading-snug mb-[32px]">
            More Projects
          </h2>
          <div className="grid grid-cols-2 gap-[24px]">
            <ProjectTile
              title="FinFlow — Banking Dashboard"
              description="A modern banking experience designed for millennial investors."
              imageSrc="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80"
            />
            <ProjectTile
              title="MedConnect — Telehealth Platform"
              description="Simplifying remote healthcare consultations for patients and doctors."
              imageSrc="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
            />
            <ProjectTile
              title="EcoTrack — Sustainability App"
              description="Helping businesses measure and reduce their carbon footprint."
              imageSrc="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80"
            />
            <ProjectTile
              title="ShopLayer — E-commerce Platform"
              description="Streamlined checkout and inventory management for online retailers."
              imageSrc="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseBlock = ({
  title,
  text,
  imageSrc,
  imageAlt,
  bgColor,
}: {
  title: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
  bgColor: string;
}) => (
  <div className={`${bgColor} py-[70px]`}>
    <div className="pl-[90px] pr-[90px]">
      <h2 className="font-montserrat text-[24px] font-semibold text-[#212121] leading-snug">
        {title}
      </h2>
      <p className="font-opensans text-[18px] text-[#212121] leading-relaxed mt-[16px]">
        {text}
      </p>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="w-full rounded-none mt-[32px]"
        loading="lazy"
      />
    </div>
  </div>
);
const ProjectTile = ({
  title,
  description,
  imageSrc,
}: {
  title: string;
  description: string;
  imageSrc: string;
}) => (
  <a
    href="#"
    className="group relative overflow-hidden min-h-[240px] flex items-end cursor-pointer"
  >
    <img
      src={imageSrc}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/80 group-hover:via-black/40" />
    <div className="relative z-10 p-[32px] transition-transform duration-300 group-hover:translate-y-[-4px]">
      <h3 className="font-montserrat text-[20px] font-semibold text-white">
        {title}
      </h3>
      <p className="font-opensans text-[16px] text-white/90 mt-[8px]">
        {description}
      </p>
    </div>
  </a>
);

export default Index;
