import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App(){
  const[count,setCount]=useState(0);


return(
  <>
<h1 style={{color:'blue'}}> count:{count}</h1>
<button style={{color:'green',backgroundColor:'lightgray',margin:10}} onClick={()=>setCount(count+1)}>Increment(+)</button>
<button style={{color:'red',backgroundColor:'lightgray' ,margin:10}} onClick={()=>{
  if(count>0){
setCount(count-1);
  }}
  }>Decrement(-)</button>
<button style={{color:'black',backgroundColor:'lightgray',margin:10}} onClick={()=>setCount(0)}>Reset</button>




</>
);
}

export default App
