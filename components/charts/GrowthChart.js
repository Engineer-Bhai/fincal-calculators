"use client"
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts"

export default function GrowthChart({data}){
  return(
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis dataKey="year"/>
        <YAxis/>
        <Tooltip/>
        <Line type="monotone" dataKey="wealth" stroke="#224c87" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  )
}
