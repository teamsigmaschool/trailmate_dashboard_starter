import { useState } from "react";

function TipsButton() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Show tips</button>
      {show && <p>Tip: save a trail to find it again later.</p>}
    </div>
  );
}

export default TipsButton;
