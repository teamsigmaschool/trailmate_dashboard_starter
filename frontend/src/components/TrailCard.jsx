// Stand-in for a real route-scoring model: slow on purpose.
function computeTrailScore(trail) {
  let total = 0;
  for (let i = 0; i < 800000; i++) {
    total += (i * trail.lengthKm + trail.climbM) % 7;
  }
  return 50 + (total % 50);
}

function TrailCard({ trail, isSaved, onSave }) {
  const score = computeTrailScore(trail);

  return (
    <li className={isSaved ? "card saved" : "card"}>
      <strong>{trail.name}</strong>
      <span>
        {trail.region} - {trail.difficulty}
      </span>
      <span>Trail score: {score}</span>
      <button onClick={() => onSave(trail.id)}>
        {isSaved ? "Saved" : "Save"}
      </button>
    </li>
  );
}

export default TrailCard;
