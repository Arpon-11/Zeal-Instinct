import { useRef } from "react"
import Card from "../components/Card"
import { Globe } from "../components/Globe";
import CopyEmailAddress from "../components/CopyEmailAddress";
import {Frameworks} from "../components/Frameworks";

const About = () => {
  const grid2Container = useRef();  
  return <section className="c-space section-spacing">
    <h2 className="text-heading">About Us</h2>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/*Grid 1*/}
        <div className="flex items-end justify-center grid-default-color grid-1">
            <img src="assets/y.jpg" className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-20 md:inset-y-10 lg:scale-[2.5]"></img>
            <div className="z-10">
            <p className="headtext">Hello , We are the team of Zeal</p>
            <p className="subtext">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
        </div>
        </div>
        {/*Grid 2*/}
        <div className="grid-midnight-color grid-2">
            <div ref={grid2Container} className="flex items-center justify-center w-full h-full">
                <p className="flex items-end text-5xl text-gray-500">
                    Small steps lead you to success
                </p>
                <Card style={{rotate: "75deg", top:"30%", left: "20%"}} text="Growth" containerRef={grid2Container}/>
                <Card style={{rotate: "-30deg", top:"60%", left: "40%"}} text="Discipline" containerRef={grid2Container}/>
                <Card style={{rotate: "90deg", bottom:"30%", left: "70%"}} text="Motivation" containerRef={grid2Container}/>
                <Card style={{rotate: "-145deg", top:"55%", left: "0%"}} text="Work" containerRef={grid2Container}/>
                <Card style={{rotate: "30deg", top:"20%", left: "70%"}} image="assets/zl/logo.png" containerRef={grid2Container}/>
          
            </div>
        </div>
        {/*Grid 3*/}
        <div className="grid-black-color grid-3">
            <div className="z-10 w-[50%]">
                <p className="headtext">
                    Time Zone
                </p>
                <p className="subtext">
                    Based in Asia , and open to collaboration worldwide
                </p> 
            </div>
            <figure className="absolute left-[30%] top-[10%]">
                <Globe />
            </figure>
        </div>
        {/*Grid 4*/}
        <div className="grid-black-color grid-4">
            <div className="flex flex-col items-center justify-center gap-4 size-full">
                <p className="text-center headtext">Do you want to work together?</p>
                <CopyEmailAddress />

            </div>
        </div>
        {/*Grid 5*/}
        <div className="grid-default-color grid-5">
            <div className="z-10 w-[50%]">
                <p className="headtext">Life involves a strategy like a game of Chess</p>
            </div>
            <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
                <Frameworks />
            </div>
        </div>



 
    </div>

  </section>
}

export default About


