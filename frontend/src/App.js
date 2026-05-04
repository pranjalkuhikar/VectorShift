import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        backgroundColor: "#0f0f11",
        overflow: "hidden",
      }}
    >
      <PipelineToolbar />
      <div style={{ flexGrow: 1, position: "relative" }}>
        <PipelineUI />
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;
