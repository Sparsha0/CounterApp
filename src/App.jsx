import {useState} from "react"


import './App.css'
function App() {
  const [count, setCount] =useState(0);
  const [countToSet, setCountToSet] = useState(0);


  // const incrementHandler = (numVal) =>{
  //   setCount(numVal);
  // };
  return (
    <>
     <h1>Counter is {count}</h1>
     <div className='card'>Count is {count}</div>
     <div className="flex gap-5">
      <button onClick={()=> setCount(count+1)}>Increase</button>
      <button onClick={()=>setCount((count)=>Math.max(count-1, 0))}>Decrease</button>
      <button onClick={()=>setCount((count)=>0)}>Reset</button>
     </div>
     <div style={{margin: "10px 0"}}>
      <input 
      style={{width:"100px",
        border: "1px solid white",
        margin: "0 5px",
        padding: "0.6em 1.2em",
      }} value={countToSet}
      onChange={(e)=>setCountToSet(Number(e.target.value))}
      type="text"></input>
      <button
      style={{margin: "0 5px"}}
      onClick={()=>{
        setCount(Number(countToSet));
        setCountToSet(0);
      }}>Set to {countToSet}</button>
     </div>

    </>
  )
}

export default App
