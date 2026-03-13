export function futureGoalValue(cost, inflation, years) {
  const rate = inflation / 100
  return cost * Math.pow(1 + rate, years)
}

export function requiredSIP(goal, returnRate, years) {
  const r = returnRate / 100 / 12
  const n = years * 12
  return (goal * r) / ((Math.pow(1+r,n)-1)*(1+r))
}

export function buildProjection(sip, years, returnRate){
  const monthly = returnRate/100/12
  let total = 0
  const data=[]
  for(let i=1;i<=years*12;i++){
    total=(total+sip)*(1+monthly)
    if(i%12===0){
      data.push({ year:i/12, wealth:Math.round(total) })
    }
  }
  return data
}
