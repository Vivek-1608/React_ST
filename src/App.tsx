import Sidebar from "./components/Sidebar/Sidebar";
import Canvas from "./components/Canvas/Canvas";
import ConfigPanel from "./components/ConfigPanel/ConfigPanel";

import "./styles/global.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Canvas />
      <ConfigPanel />
    </div>
  );
}

export default App;