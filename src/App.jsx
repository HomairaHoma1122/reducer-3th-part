import { useReducer } from "react"

const Vots = {agree, disagree}
export default function App(){
  const [deta, myWork] = useReducer(fanc , vots)
  return(
    <div>
      <div>
        <h1>Agree : {deta.agree}</h1>
        <h1>Disagree:{deta.disagree}</h1>
      </div>
      <button>Ag</button>
      <button>disAgree</button>
    </div>
  )
}

function fanc(st,act){

}