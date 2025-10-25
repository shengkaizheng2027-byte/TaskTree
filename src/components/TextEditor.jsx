import { useRef, useEffect } from 'react';

import { queryGemini } from '../services/AIService';
import { Editor } from 'primereact/editor';
import fs from "fs";

import { Document } from '../objects/Document';

let unnamedIndex = 0;

export const TextEditor = ({ fileName, data, dataRender, fileSet }) => {

  //fileName.current
  // ../../documents

  const currentText = useRef("");
  const editorRef = useRef();

  function refreshData() {
    console.log("refreshing new data")
    dataRender(x => x + 1);
  }

  async function createNewFile(data) {

    unnamedIndex += 1;

    let rootDocument = data.current[fileName]
    let newDocument = new Document("Unnamed")

    newDocument.name = document.getElementById("textBox2").value || "Unnamed";

    data.current["Unnamed" + unnamedIndex] = newDocument

    rootDocument.connect(newDocument)

    console.log("finished connect", rootDocument, data.current);

    refreshData()

  }

  function setText() {

    const quill = editorRef.current.getQuill();
    if (!quill) return;

    const newText = quill.getText().trim();

    const document = data.current[fileName]
    document.setText(newText);

  }

  function setEditorText() {

    const quill = editorRef.current.getQuill();
    if (!quill) return;

    quill.setContents({
      ops: [
        { insert: data.current[fileName].text || "" }
      ]
    });
  }

  function onNewFile() {
    createNewFile(data)
    setEditorText()
  }

  function onCompleted() {
    data.current[fileName].finished = !data.current[fileName].finished;
    refreshData();
  }

  function onDeleted() {

    if (fileName == "root") return;

    const docToDelete = data.current[fileName]
    
    Object.values(data.current).forEach((doc) => {
      doc.connections = doc.connections.filter((conn) => conn !== docToDelete);
    });

    delete data.current[fileName];
    refreshData();

  }

  function onRenamed() {

    data.current[fileName].name = document.getElementById("textBox2").value || "Unnamed";
    console.log("renaming", data.current[fileName])

    refreshData()
  }

  // Update editor text when fileName changes
  useEffect(() => {
    setEditorText();
  }, [fileName]);

  return (
    <div className="textEd">
      <Editor ref={editorRef} onTextChange={(e) => setText()} />
      <button className="lowerButton" onClick={() => onNewFile()}>New File</button>
      <button className="lowerButton" onClick={() => onDeleted()} Task>Delete</button>
      <button className="lowerButton" onClick={() => onCompleted()} Task>Complete</button>

      <div style={{ width: "100%" }}>
        <textarea id="textBox2"></textarea>
        <button className="lowerButton" onClick={() => onRenamed()} Task>Rename</button>
      </div>

    </div>
  )

}