import CheckEntry from "./CheckEntry";

function CheckLog({ log }) {
  if (log.length === 0) {
    return <p>No checks yet</p>;
  }

  return (
    <ul>
      {log.map((entry) => (
        <CheckEntry key={entry.id} entry={entry} />
      ))}
    </ul>
  );
}

export default CheckLog;
