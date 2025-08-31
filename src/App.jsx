
// import Header from "./header";
import Card from './Card.jsx';
import Time from './date.jsx';
import List from './List.jsx';
import Student from './Student.jsx';
import Test from './component.jsx';
import React from 'react';
import Watch from './stopWatch.jsx';
import Game from './tiktak.jsx'
import ComputerGame from './computerVs.jsx';

// import Student from "./Student.jsx"
function App() {
  document.title="Advaith";
  // const [std, setstd] = useState({name:"",age:"",degree:""});
  //  const [Mulstd, setStudents] = useState([]);
  // const handledel=(key)=>{
  //   const newMulstd=Mulstd.filter((_,index)=>{
  //     return index!==key
  //   })
  //   setStudents(newMulstd)
  // }
    return (
      <>
      <div style={{display:"",position:"relative",width:"100%",minHeight:"100vh",padding:"12% 0px",background:"linear-gradient(to top left,cyan,purple)"}}>
       <div style={{top:"0px",position:"sticky",borderRadius:"15px",color:"white"}}> <Time />
       </div>
        <div style={{position:"sticky",borderRadius:"15px",top:"12%"}}>
        <Card></Card>
        </div>
       {/* <div style={{width:"80%",margin:"auto",border:"5px solid cyan",padding:"20px",textAlign:"center",position:"sticky",borderRadius:"15px",top:"12%",backgroundColor:"white"}}>
       <h1 style={{textAlign:"center"}}>Student Details</h1>
        <h2 style={{textAlign:"center"}}>Latest student |{std.name}| {std.age}| {std.degree}</h2>
        <div style={{textAlign:"center",width:"50%",margin:"auto",border:"solid 2px black",padding:"20px",borderRadius:"10px"}}>
          <input type="text" placeholder="Name" onChange={(e)=>setstd({...std,name:e.target.value})}></input>
          <input type="number" placeholder="Age" onChange={(e)=>setstd({...std,age:e.target.value})}></input>
          <input type="text" placeholder="Degree" onChange={(e)=>setstd({...std,degree:e.target.value})}></input>
          <button style={{display:"block",margin:"auto",backgroundColor:"hsl(179,100%,50%)"}} onClick={()=>setStudents(()=>[...Mulstd,std])}>Add Student</button>
        </div>
        <fieldset style={{textAlign:"center",width:"50%",margin:"auto",border:"solid 2px black",padding:"20px",borderRadius:"10px"}}>
          <legend>Students</legend>
          <ul style={{listStyleType:"none",padding:"0"}}>
            {Mulstd.map((std,index)=>{
              return(
                <li style={{cursor:"pointer"}} onClick={()=>handledel(index)} key={index}>
                  {std.name}|
                  {std.age}|
                 {std.degree}| <span><button>Up</button></span><span><button>down</button></span>
                </li>
              )
            })}
          </ul>
        </fieldset>
  
       </div>
       
       <div style={{position:"sticky",borderRadius:"15px",top:"12%",backgroundColor:"white",height:"50vh",width:"80%",margin:"auto",border:"5px solid green",padding:"20px",textAlign:"center"}}>
       <List></List>
       </div>
        <div style={{minHeight:"50vh",background:"linear-gradient(to top left,orange,pink)",width:"80%",margin:"auto",border:"5px solid red",padding:"20px",textAlign:"center",position:"sticky",borderRadius:"15px",top:"12%"}}>
        <Student  name="Chaitanya" age={18} sassy={true}></Student>
        <Student  name="Ram" age={17} sassy={0}></Student>
        <Student  name="Varun" age={17} sassy={0}></Student>
        
        </div>
       
      <div style={{minHeight:"50vh",background:"linear-gradient(to top left,orange,pink)",width:"80%",margin:"auto",border:"5px solid red",padding:"20px",textAlign:"center",position:"sticky",borderRadius:"15px",top:"12%"}}>
        <Test></Test>
      </div> */}
        
      <div style={{position:"sticky",top:"12%",width:"80%",margin:"auto",border:"5px solid red",padding:"20px",textAlign:"center",borderRadius:"15px",height:"80vh",display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(to top left,yellow,orange,red,magenta,pink)",color:"white"}}>
            <Watch/>
      </div>
      <div style={{position:"sticky",display:"flex",top:"12%",width:"80%",margin:"auto",minHeight:"80vh",background:"linear-gradient(to left,yellow,orange)",border:"solid 3px yellow"}}>
          <Game/>
      </div>
      <div style={{position:"sticky",display:"flex",top:"12%",width:"80%",margin:"auto",minHeight:"80vh",background:"linear-gradient(to left,hsl(174, 92.80%, 49.00%),cyan)",border:"solid 3px yellow"}}>
          <ComputerGame/>
      </div>
      </div>
    </>
    );
}

export default App;
