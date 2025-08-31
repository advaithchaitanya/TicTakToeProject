
import React,{ useState } from 'react';
function List(){
    const [students, setStudents ]= useState([
        {name:"Advaith",age:18,degree:"Btech"},
        {name:"Ram",age:17,degree:"Bse"},
        {name:"Shyam",age:19,degree:"Bcom"},
        {name:"Krishna",age:20,degree:"Bcom"}

    ])
    function delStudent(index) {
        setStudents(students.filter((_, i) => i !== index));
    }
    return (
        <ol style={{width:"80%",margin:"auto",border:"1px solid black",textAlign:"center",padding:"20px"}}>
            {students.map((student, index) => <li style={{cursor:"pointer",width:"30%",margin:"auto"}} onClick={()=>delStudent(index)} key={index}>{student.name} {student.age} Degree: {student.degree}</li>)}
        </ol>
    );


}
export default List;