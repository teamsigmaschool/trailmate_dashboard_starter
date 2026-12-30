import { useState } from "react";
import TrailCard from "./components/TrailCard";
import CheckLog from "./components/CheckLog";
import TipsButton from "./components/TipsButton";
import { trails } from "./data/trails";
import { tripCheck } from "./data/tripCheck";
import CheckEntry from "./components/CheckEntry";
import "./index.css";

function App() {
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState([]);
  const [log, setLog] = useState([]);

  function handleSave(id) {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="page">
      <h1>TrailMate Dashboard</h1>
      <p>Saved trails: {saved.length}</p>

      <div className="layout">
        <section>
          <h2>Trip notes</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
          <div className="buttons">
            <button onClick={() => setLog(tripCheck)}>Run trip check</button>
            <TipsButton />
          </div>

          <h2>Trails</h2>
          <ul className="cards">
            {trails.map((trail) => (
              <TrailCard
                key={trail.id}
                trail={trail}
                isSaved={saved.includes(trail.id)}
                onSave={handleSave}
              />
            ))}
          </ul>
        </section>

        <aside>
          <h2>Trip check log</h2>
          <CheckLog log={log}>
          {(entry) => <CheckEntry key={entry.id} entry={entry} />}
        </CheckLog>
        </aside>
      </div>
    </div>
  );
}

export default App;
