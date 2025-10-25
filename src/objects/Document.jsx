export class Document {
    
  constructor(name = "Unnamed", text = "") {
    this.text = text;
    this.name = name;
    this.finished = false;
    this.connections = [];
  }

  setText(text) {
    this.text = text;
  }

  rename(name) {
    this.name = name;
  }

  connect(document) {
    if (!this.connections.includes(document)) {
      
      this.connections.push(document);
      console.log("connected", this.connections, this);
    }
  }

  disconnect(document) {
    this.connections = this.connections.filter(doc => doc !== document);
  }

  markFinished() {
    this.finished = true;
  }

  markUnfinished() {
    this.finished = false;
  }

}
