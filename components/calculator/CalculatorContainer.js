"use client"
import {useState} from "react"
import SliderInput from "../ui/SliderInput"
import Card from "../ui/Card"
import GrowthChart from "../charts/GrowthChart"
import Wealth3DChart from "../charts/Wealth3DChart"
import AIInsightsPanel from "../ai/AIInsightsPanel"
import FinancialStory from "../education/FinancialStory"
import useFinancialModel from "../../hooks/useFinancialModel"

export default function CalculatorContainer(){
  const[cost,setCost]=useState(1000000)
  const[years,setYears]=useState(10)
  const[inflation,setInflation]=useState(6)
  const[returnRate,setReturnRate]=useState(12)

  const{ goal, sip, projection, probability }=useFinancialModel(
    cost,
    inflation,
    years,
    returnRate
  )

  return(
    <div className="grid">
      <Card>
        <SliderInput label="Goal Cost" value={cost} setValue={setCost} min={10000} max={5000000} step={10000} />
        <SliderInput label="Years" value={years} setValue={setYears} min={1} max={40} step={1} />
        <SliderInput label="Inflation" value={inflation} setValue={setInflation} min={1} max={12} step={0.5} />
        <SliderInput label="Expected Return" value={returnRate} setValue={setReturnRate} min={5} max={18} step={0.5} />
      </Card>

      <Card>
        <h2>Required Monthly SIP</h2>
        <h1>₹{Math.round(sip)}</h1>
        <p>Future Goal Cost: ₹{Math.round(goal)}</p>
        <p>Goal Success Probability: {probability}%</p>
      </Card>

      <GrowthChart data={projection}/>
      <Wealth3DChart data={projection}/>
      <AIInsightsPanel sip={sip} goal={goal} years={years} probability={probability} />
      <FinancialStory/>
    </div>
  )
}
