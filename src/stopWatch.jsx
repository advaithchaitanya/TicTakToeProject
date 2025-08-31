import React,{useState,useEffect,useRef} from 'react';
function Watch(){
    const [time,setTime]=useState(0);
    const [running,setRunning]=useState(false);
    const intervalRef=useRef(null);
    const startTime=useRef(0);
    useEffect(()=>{
        if(running){
            intervalRef.current=setInterval(()=>{
                setTime((Date.now()-startTime.current))
            },10)
        }
        return ()=>clearInterval(intervalRef.current)
    },[running])
    const formatTime = (ms) => {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10);
        return `${String(hours).padStart(2, '0')}:
                ${String(minutes).padStart(2, '0')}:
                ${String(seconds).padStart(2, '0')}:
                ${String(milliseconds).padStart(2, '0')}`;
      };
    const start=()=>{
        setRunning(true)
        startTime.current=Date.now()-time;
    }
    const stop=()=>{
        setRunning(false)
    }
     const [addSegment,setAddSegment]=useState([])
    const adds=(p)=>{
        setAddSegment((prevSegments)=>[...prevSegments,p])
    }
    const track=()=>{

        adds(formatTime(time)),console.log(time)
    }
    
    return(<>
        <div style={{border:"solid 3px black",width:"80%",margin:"auto"}}>
            <h1 style={{textAlign:"center"}}>Stop Watch</h1>
            <div style={{margin:"auto",padding:"20px",borderRadius:"10px"}}>
                <h1 style={{textAlign:"center"}}>{formatTime(time)}</h1>
                <button onClick={()=>start()} style={{margin:"0px 10px",cursor:"pointer",padding:"10px",borderRadius:"15px",backgroundColor:"hsl(179,100%,50%)"}}>Start</button>
                <button onClick={()=>track()} style={{margin:"0px 10px",cursor:"pointer",padding:"10px",borderRadius:"15px",backgroundColor:"hsl(150, 88.70%, 58.20%)"}}>Track</button>
                <button onClick={()=>{stop(),adds(formatTime(time)),console.log(time);
                }} style={{margin:"0px 10px",cursor:"pointer",padding:"10px",borderRadius:"15px",backgroundColor:"hsl(76, 100.00%, 50.00%)"}}>Stop</button>
                <button onClick={()=>{setRunning(false),setTime(0),setAddSegment([])}} style={{margin:"0px 10px",cursor:"pointer",padding:"10px",borderRadius:"15px",backgroundColor:"hsl(287, 100.00%, 50.00%)"}}>Reset</button>
            </div>
            <ul style={{listStyleType:"none",padding:"0",height:"100px",overflowY:"auto"}}>
                {addSegment.map((segment,index)=>{
                    return(
                        <li key={index} style={{cursor:"pointer",width:"30%",margin:"auto"}}>{segment}</li>
                    )
                })}
            </ul>

        </div>
    </>)
}
export default Watch;