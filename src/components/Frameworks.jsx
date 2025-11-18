import { OrbitingCircles } from "./Orbitingcircles"

export function Frameworks() {
    const skills = [
        "b-bishop",
        "b-horse",
        "b-king",
        "b-pawn",
        "b-queen",
        "b-rook",
        "bishop",
        "horse",
        "king",
        "pawn",
        "queen",
        "rook",
    ];
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <OrbitingCircles iconSize={45}>
        {skills.map((skill,index) => (<Icon key={index} src={`assets/chess/${skill}.png`}/>))}
       
      </OrbitingCircles>
      <OrbitingCircles iconSize={35} radius={100} reverse speed={2}>
      {skills.reverse().map((skill,index) => (<Icon key={index} src={`assets/chess/${skill}.png`}/>))}

      </OrbitingCircles>
    </div>
  )
}
 
const Icon =({src}) => (
    <img src={src} className="rounded-sm duration-200 hover:scale-110" />
)
