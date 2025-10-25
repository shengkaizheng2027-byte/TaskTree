import { useState, useRef } from "react";
import "./css/App.css";

import { Logos } from "./components/Logos.jsx";
import { TextEditor } from "./components/TextEditor.jsx";
import { NodeGraph } from "./components/Graph/Graph.jsx";
import { queryGemini } from "./services/AIService.jsx";

import { Document } from "./objects/Document.jsx";

function App() {
  
  const [count, setCount] = useState(0);

  const [fileName, fileSet] = useState("root");

  const data = useRef({});
  if (!data.current["root"]) {
    data.current["root"] = new Document("Root");
  }

  const [dataRenderValue, dataRender] = useState(0)

  return (
    <div className="container">
      <Logos />
      <h1>TaskTree</h1>
      <div className="card">
        <TextEditor fileName={fileName} fileSet = {fileSet} data = {data} dataRender = {dataRender}/>
        <NodeGraph data={data} dataRenderValue={dataRenderValue} fileName={fileName} fileSet={fileSet} dataRender={dataRender}/>
      </div>
      <p>
        A tool for non-linear thinkers that helps you keep organized.<br/><br/>

        Use the tree to switch between your files.<br/>
        You can set nodes as completed or not completed.<br/>
        Try typing whatever notes you want into your files!<br/>
        Also, you can drag nodes around.<br/><br/>

        You can use the AI integration (at the bottom of the graph)<br/>
        to change your big goals into actionable and incremental steps.<br/><br/>

        [bug] Delete does work, but it teleports which looks weird.
        
      </p>
    </div>
  );
}

export default App;
