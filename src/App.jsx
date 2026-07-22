

import Card from './Card.jsx';
import Time from './date.jsx';
import List from './List.jsx';
import Student from './Student.jsx';
import Test from './component.jsx';
import React from 'react';
import Watch from './stopWatch.jsx';
import Game from './tiktak.jsx'
import ComputerGame from './computerVs.jsx';


function App() {
  document.title = "Advaith";
  return (
    <>
      <div style={{ display: "", position: "relative", width: "100%", minHeight: "100vh", padding: "12% 0px", background: "linear-gradient(to top left,cyan,purple)" }}>
        <div style={{ top: "0px", position: "sticky", borderRadius: "15px", color: "white" }}> <Time />
        </div>
        <div style={{ position: "sticky", borderRadius: "15px", top: "12%" }}>
          <Card></Card>
        </div>

        <div style={{ position: "sticky", top: "12%", width: "80%", margin: "auto", border: "5px solid red", padding: "20px", textAlign: "center", borderRadius: "15px", height: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(to top left,yellow,orange,red,magenta,pink)", color: "white" }}>
          <Watch />
        </div>
        <div style={{ position: "sticky", display: "flex", top: "12%", width: "80%", margin: "auto", minHeight: "80vh", background: "linear-gradient(to left,yellow,orange)", border: "solid 3px yellow" }}>
          <Game />
        </div>
        <div style={{ position: "sticky", display: "flex", top: "12%", width: "80%", margin: "auto", minHeight: "80vh", background: "linear-gradient(to left,hsl(174, 92.80%, 49.00%),cyan)", border: "solid 3px yellow" }}>
          <ComputerGame />
        </div>
      </div>
    </>
  );
}

export default App;
