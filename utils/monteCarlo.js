export function goalProbability(
  sip,
  target,
  years,
  meanReturn=0.12,
  volatility=0.05
){
  let success=0
  const runs=200
  for(let i=0;i<runs;i++){
    let wealth=0
    for(let m=0;m<years*12;m++){
      const r=meanReturn + volatility*(Math.random()-0.5)
      wealth=(wealth+sip)*(1+r/12)
    }
    if(wealth>target) success++
  }
  return Math.round((success/runs)*100)
}
