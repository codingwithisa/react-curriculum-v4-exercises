function SnackList() {
  const snacks = [
    { name: 'Apples', rank: 5 },
    { name: 'Cheese Sticks', rank: 4 },
    { name: 'Cookies', rank: 3 },
    { name: 'Muffins', rank: 2 },
    { name: 'Gummy Worms', rank: 1 },
  ];

  const sortedSnacks = snacks.toSorted((a, b) => a.rank - b.rank);

  return (
    <ol>
      {sortedSnacks.map((snack) => (
        <li key={snack.name}>
          {snack.name} - #{snack.rank}
        </li>
      ))}
    </ol>
  );
}

export default SnackList;
