import { useReducer } from "react"

const vots = {agree: 0, disagree: 0}
export default function App(){
  const [deta, myWork] = useReducer(fanc , vots)
  return(
    <div>
      <div style={{width: "100%", margin: "20px auto", display: "flex", justifyContent: "space-between",}}>
        <h1 style={{fontSize: "16px"}}>Agree : {deta.agree}</h1>
        <h1 style={{fontSize: "16px"}}>Disagree:{deta.disagree}</h1>
      </div>
      <div style={{display: "flex", justifyContent: "space-between", width: "100%"}}>
      <button 
      style={{padding: "4px 18px", border: "1px solid black", borderRadius: "7px", backgroundColor: "green", color: "white"}}
      onClick={()=> myWork({type: "agree", payload: 1})}
      >Agreement</button>
      <button
      onClick={()=> myWork({type: "disagree", payload: 1})} 
      style={{padding: "4px 18px", border: "1px solid black", borderRadius: "6px", backgroundColor: "red", color: "white"}}
      >disAgree</button>
      </div>
    </div>
  )
}

function fanc(st,act){
   switch(act.type){
    case "agree":
     return {...st, agree: st.agree+act.payload}
     break;
     default:
      return {...st, disagree: st.disagree+act.payload}
      break;
   }
}