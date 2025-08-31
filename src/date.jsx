import { useEffect,useState } from "react";
import React from "react";
function Time(){
    const [time,setTime]=useState(new Date());
    useEffect(()=>{
        const interval=setInterval(()=>{
            setTime(new Date())
        },1000)
        return ()=>clearInterval(interval)
    },[])
    return(
        <span style={{display:"block",textAlign:"center",fontSize:"3rem",fontFamily:"Bree Serif"}}> {time.getHours()%12<10?"0"+time.getHours()%12:time.getHours()%12}: {time.getMinutes()<10?"0"+time.getMinutes():time.getMinutes()} : {time.getSeconds()<10?"0"+time.getSeconds():time.getSeconds()} {time.getHours()>12?"PM":"AM"}</span>
    )

}
export default Time;