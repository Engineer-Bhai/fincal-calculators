export default function SliderInput({ label, value, setValue, min, max, step }){
  return(
    <div className="slider">
      <label>
        {label}: {value}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e)=>setValue(+e.target.value)}
      />
    </div>
  )
}
