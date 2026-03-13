"use client"
import {Canvas} from "@react-three/fiber"
import {OrbitControls} from "@react-three/drei"

function Bar({height,position}){
  return(
    <mesh position={position}>
      <boxGeometry args={[0.5,height,0.5]}/>
      <meshStandardMaterial color="#224c87"/>
    </mesh>
  )
}

export default function Wealth3DChart({data}){
  return(
    <Canvas style={{height:300}}>
      <ambientLight/>
      <pointLight position={[10,10,10]}/>
      {data.map((d,i)=>(
        <Bar key={i} height={d.wealth/50000} position={[i,0,0]} />
      ))}
      <OrbitControls/>
    </Canvas>
  )
}
