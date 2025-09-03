// import React, { useRef, useState } from 'react'

// export default function () {
//   const pararef= useRef()
//   const countRef= useRef(0)
// const [count, setCount]= useState(0)

//   function countHndler(){
//     console.log("old value" + countRef.current);
//     countRef.current += 1
//     console.log("new value" + countRef.current);
    
//   }
  
// function changeBG(){
//         console.log(pararef.current);
//        pararef.current.style.background = "pink"
        
// }
//   return (
//     <div>
//    <p ref={pararef} onClick={changeBG}>hello world</p>
//    <button onClick={countHndler}>increment</button>
//    <button onClick={()=>setCount(count + 1)}>inc</button>
 
  
//    {
//     countRef.current
//    }
//         </div>
//   )
// }

import React, { useReducer } from 'react'
import reducerfn from './Reducerfn'
import initialState from '../InitialState'


export default function() {

  const [state,dispatch]=useReducer(reducerfn,initialState)
  return (
   <div>
  {state.count}
<button onClick={()=>dispatch({
  type : "increment"
})}>increment</button>
<button onClick={()=>dispatch({
  type: "decrement"
})}>decrement</button>
<button onClick={()=>dispatch({
  type : "reset"
})}>reset</button>
   </div>
  )
}

