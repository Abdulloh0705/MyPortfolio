import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';

import '../components/SoftAurora/SoftAurora';

import LogoLoop from '../components/LogoLoop/LogoLoop';
import Skill from '../components/Skills/Skill';
import Particles from '../components/Particles/Particles';


const techLogos = [
  { node: <SiReact />, title: "React", href: "" },
  { node: <SiNextdotjs />, title: "Next.js", href: "" },
  { node: <SiTypescript />, title: "TypeScript", href: "" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "" },
];



const Contact = () => {
  return (
    <>
      <div className="about_animation" style={{ position: 'relative', minHeight: '1160px' }}>
        <Particles />

        <Skill />
        <div style={{ height: '100px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={techLogos}
            speed={100}
            direction="left"
            logoHeight={60}
            gap={60}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
        </div>
      </div>
    </>


  )
}

export default Contact