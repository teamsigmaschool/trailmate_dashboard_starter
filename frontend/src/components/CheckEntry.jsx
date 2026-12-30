function CheckEntry({ entry }) {
  return (
    <li>
      {entry.tool}: {entry.result.summary}
    </li>
  );
}

export default CheckEntry;
