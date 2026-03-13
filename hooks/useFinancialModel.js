import {useMemo} from "react"
import {futureGoalValue,requiredSIP,buildProjection} from "../utils/financeEngine"
import {goalProbability} from "../utils/monteCarlo"

export default function useFinancialModel(cost,inflation,years,returnRate){
  return useMemo(()=>{
    const goal=futureGoalValue(cost,inflation,years)
    const sip=requiredSIP(goal,returnRate,years)
    const projection=buildProjection(sip,years,returnRate)
    const probability=goalProbability(
      sip,
      goal,
      years,
      returnRate/100
    )
    return{ goal, sip, projection, probability }
  },[cost,inflation,years,returnRate])
}
