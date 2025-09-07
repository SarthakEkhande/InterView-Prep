import { useState } from 'react'


function ChipsInput() {
  const [textInput, settextInput] = useState("")
const [Chips,setChips]=useState([])

  const handleKeyDown=(event)=>{
    console.log("handleKeyDown",event.key);
    if(event.key === "Enter" && textInput !== ""){
      setChips([...Chips,textInput])
      settextInput("")
    }
  }
  console.log("chips",Chips);

  const removeItem=(item)=>{
    console.log("removeItem",item);
    const updated=[...Chips]
    console.log("updated",updated);
    
    const newone=updated.filter((value)=>value!==item)
    console.log("newone",newone);
    
    setChips(newone)
    
  }
  
  return (
    <>
    <h1>Chip Input</h1>
    <input type='text' value={textInput} onChange={(e)=>{settextInput(e.target.value)}} onKeyDown={handleKeyDown}/>
    <div style={{  position: "relative", 
        top: 10, 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "10px" }}>
      {Chips.map((item,index)=>(
        <div style={{ display: "inline-flex", 
            alignItems: "center", 
            color: "red", 
            padding: "5px 10px", 
            backgroundColor: "black", 
            borderRadius: "10px" }}>
                  <span style={{display:"inline-block"}}>{item}</span>
            <button onClick={()=>{removeItem(item)}} style={{ marginLeft: "5px" }}>x</button>
        </div>
      ))}
    </div>
    </>
  )
}

export default ChipsInput
