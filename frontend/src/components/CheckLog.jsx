function CheckLog({ log, children }) {
  if (log.length === 0) {
    return <p>No checks yet</p>;
  }

  return <ul>{log.map(children)}</ul>;
}

export default CheckLog;