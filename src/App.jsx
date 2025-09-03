import React, { useState } from 'react'
import Todo from './Components/Todo'
import List from './Components/List'
import Useref from './Components/Useref'

export default function App() {
        const[todos,setTodos]=useState([])
        const[editIndex,setEditIndex]= useState(-1)
  return (
    <div>
  <Todo todos={todos} setTodos={setTodos} editIndex={editIndex} setEditIndex={setEditIndex}/>
<List todos={todos} setTodos={setTodos} editIndex={editIndex} setEditIndex={setEditIndex}/>
<Useref/>
    </div>
  )
}
 