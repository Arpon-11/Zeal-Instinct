
import Background from "../components/Background";
import Herotext from "../components/Herotext";

const Hero = () => {
  return (
    <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
        <Herotext/>
        <Background/>
    </section>
  )
};

export default Hero
