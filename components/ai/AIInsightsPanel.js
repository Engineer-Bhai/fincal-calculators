"use client"
import Card from "../ui/Card"

export default function AIInsightsPanel({sip, goal, years, probability}){
  const insights = []
  
  if(probability < 50){
    insights.push("⚠️ Low success probability. Consider increasing SIP or extending timeline.")
  }
  if(probability >= 70){
    insights.push("✅ Strong probability of reaching your goal!")
  }
  if(sip > 50000){
    insights.push("💡 High monthly commitment. Review your budget carefully.")
  }
  
  return(
    <Card>
      <h3>AI Insights</h3>
      {insights.map((insight, i) => (
        <p key={i}>{insight}</p>
      ))}
    </Card>
  )
}
