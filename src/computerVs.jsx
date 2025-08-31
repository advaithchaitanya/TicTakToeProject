// Removed unused import
import { useState , useEffect} from "react";
import './index.css'
function ComputerGame(){
    const [lists,setLists]=useState(["","","","","","","","",""])
    const [count,setCount]=useState(0);
    const [text,setText]=useState("")
    const [xList,setXlist]=useState([]);   
 const [oList,setOlist]=useState([]); 
 const [start,setStart]=useState(true);
    const [con,setC]=useState(null)
    const [conRemoval,setRemovalCondition]=useState(null)
    const [opp,setOpp]=useState(null);
    useEffect(()=>{
        setText(count)
        if (lists[0] ===lists[1] && lists[1]===lists[2] && lists[2]!==""){
            setText(`${lists[2]} ${lists[2]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            setStart(false)
        }
        else if (lists[3] ===lists[4] && lists[4]===lists[5] && lists[5]!==""){
            setText(`${lists[5]} ${lists[5]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
           
            setStart(false)
        }
        else if (lists[6] ===lists[7] && lists[7]===lists[8] && lists[8]!==""){
            setText(`${lists[8]} ${lists[8]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[8]} Won,What a legend.., press start or reset to continue`)
            setStart(false)
        }
        else if (lists[0] ===lists[3] && lists[3]===lists[6] && lists[6]!==""){
            setText(`${lists[6]} ${lists[6]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[6]} Won,What a legend.., press start or reset to continue`)
            setStart(false)
        }
        else if (lists[1] ===lists[4] && lists[4]===lists[7] && lists[7]!==""){
            setText(`${lists[7]} ${lists[7]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[7]} Won,What a legend.., press start or reset to continue`)
            setStart(false)
        }
        else if (lists[2] ===lists[5] && lists[5]===lists[8] && lists[8]!==""){
            setText(`${lists[8]} ${lists[8]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[8]} Won,What a legend.., press start or reset to continue`)
            setStart(false)
        }
        else if (lists[0] === lists[4] && lists[4] === lists[8] && lists[8] !== "") {
            setText(`${lists[8]} ${lists[8]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[8]} Won,What a legend.., press start or reset to continue`);
            setStart(false)
        }
        else if (lists[2] === lists[4] && lists[4] === lists[6] && lists[6] !== "") {
            setText(`${lists[6]} ${lists[6]==="o" ? "Won,You aint sigma,haw haw............................... 🫵🤣,press start or reset to continue" : "Won,What a legend.., press start or reset to continue"}`)
            //setText(`${lists[6]} Won,What a legend.., press start or reset to continue`);
            setStart(false)
        }
        
    },[count,lists])
    const computerMove=()=>{  
    
        let newXList = [...xList];
        let newOList = [...oList];
        let getlist=[...lists];
       
        //-----------------------------------------------
            let filterArr=getlist.map((val, idx) => (val === "" ? idx : "purr")).filter((val) => val !== "purr");
            
            if (filterArr.length===0) return;
            const getRandom=Math.floor(Math.random()* filterArr.length);
            
            getlist[filterArr[getRandom]]="o";
            newOList.push(filterArr[getRandom]);
            if (newOList.length>3){
                let out= newOList.shift()
                getlist[out]=""
                
                
            }
            if (newXList.length>2){
                setRemovalCondition(newXList[0]);
                setOpp(newOList[0])
                
            }
        setOlist(newOList)
        setLists(getlist);
        setCount((c)=>c+1)
    
    }  
    useEffect(() => {
        if (count % 2 === 1 && start) {
           computerMove()
        }
    }, );
    
   
const handleMark = (index) => {
 
    if (lists[index] === "" && start) {
        let getlist=[...lists];
        let newXList = [...xList];
        let newOList = [...oList];
        if (count%2==0){
            getlist[index]="x";
            newXList.push(index);
            
            if (newXList.length>3){
                let out=newXList.shift();
                getlist[out]="";
                
                
            }
            if (newOList.length>2){
                setRemovalCondition(newOList[0]);
                setOpp(newXList[0])
            }
           
            setXlist(newXList);

        }
        
        setLists(getlist);
        setCount((c) => c + 1);
       
    }
}
const fixClass=(index)=>{
    setC(index)
    setTimeout(()=>{setC(null)},500)
}

    return( <div style={{border:"solid 3px red",width:"80%",minHeight:"40vh",margin:"auto",fontFamily:"Bree Serif"}}>
         <h1 style={{textAlign:"center"}}>Infinite Tic Tak Toe</h1>
         <h2 style={{textAlign:"center"}}>Vs computer</h2>
    
                <ul className="canvas" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"3px",listStyleType:"none",width:"80%",margin:"auto"}}>
                    {lists.map((i,index)=><li className={`${con===index && start ?"tic":""} ${conRemoval===index? "removal":"" } ${opp===index?"bok":""}`} onClick={()=>{handleMark(index),fixClass(index)}} style={{cursor:"pointer",borderRadius:"15px",background:"linear-gradient(hsl(60,100%,50%),white)",height:"100px",border:"solid red 1px",display:"flex",justifyContent:"center",alignItems:"center"}} key={index}><span>{i}</span></li>)}
                </ul>
               <div style={{display:"flex",justifyContent:"center",gap:"5px"}}>
                 <button style={{display:"block",minWidth:"80px",background:"linear-gradient(to left,cyan,pink)",padding:"5px",borderRadius:"15px"}} onClick={()=>{setLists(["","","","","","","","",""]),setCount(0),setXlist([]),setOlist([]),setStart(true),setRemovalCondition(null),setOpp(null)}}>Reset</button>
                 <button style={{display:"block",minWidth:"80px",background:"linear-gradient(to left,cyan,pink)",padding:"5px",borderRadius:"15px"}} onClick={()=>{setLists(["","","","","","","","",""]),setCount(0),setXlist([]),setOlist([]),setStart(true),setRemovalCondition(null),setOpp(null)}}>Start</button>
                {/* <button style={{display:"block",background:"linear-gradient(to left,cyan,pink)",padding:"5px",minWidth:"80px",borderRadius:"15px"}}>Start</button> */}
            </div>
                <h2 className="appu" style={{textAlign:"center"}}> {text}</h2>
            </div>)
}
export default ComputerGame;