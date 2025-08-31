// import moduleName from 'module-name';
import React, { useState } from 'react';
function Test() {
    const [count,setCount]=useState(0);
    const [color,setcolor]=useState("black");
  return (
    <>
    <div style={{width:"80%",margin:"auto",border:"1px solid black",padding:"20px",textAlign:"center"}}>
        <h1 className='Counter'>{count}</h1>
        <button onClick={()=>setCount(c=>c+1)}>Increment</button>
        <button onClick={()=>setCount(c=>{
            c=0;
            return c;
            })}>Reset</button>
        <button onClick={()=>setCount(c=>c-1)}>Decrement</button>
    </div>
    <div style={{marginTop:"20px",width:"80%",margin:"auto",border:"1px solid black",padding:"20px"}}>
          <div className="color-picker" style={{textAlign:"center",margin:"auto"}}>
            <div className='color-display' style={{height:"200px",width:"200px",margin:"auto",backgroundColor:color,borderRadius:"15px",border:"solid 10px black"}}></div>
            <label htmlFor="color">Choose a color:</label>
            <input type="color" id="color" name="color" value={color} onChange={(e) => setcolor(e.target.value)} />
          </div>
    </div>
    </>
  );
}
export default Test;