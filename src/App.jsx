import "./App.css";
import First from "./First";
import Second from "./Second";

function App() {
  return <>
      <div className="section-main">
        <div className="section-one">
              <First/>
              <Second/>
        </div>
        <div className="section-two">
              <div className="boxes box1"><p>community</p></div>
              <div className="boxes box2"><p>retail</p></div>
              <div className="boxes box3"><p>food</p></div>
        </div>
      </div>
  </>;
}

export default App;
