import React, { useState } from "react";
import InlineProfile from "./InlineProfile";
import InternalProfile from "./InternalProfile";
import ExternalProfile from "./ExternalProfile";

const App = () => {
  const [version, setVersion] = useState("inline");

  return (
    <div>
      {/* ===== Switch Buttons ===== */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        margin: "20px 0"
      }}>
        <button onClick={() => setVersion("inline")}>Inline CSS</button>
        <button onClick={() => setVersion("internal")}>Internal CSS</button>
        <button onClick={() => setVersion("external")}>External CSS</button>
      </div>

      {/* ===== Render Profile Version ===== */}
      {version === "inline" && <InlineProfile />}
      {version === "internal" && <InternalProfile />}
      {version === "external" && <ExternalProfile />}
    </div>
  );
};

export default App;
