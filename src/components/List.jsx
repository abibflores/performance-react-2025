function List({ data }) {
  return (
    <div>
      <h3>Datos ({data.length} elementos)</h3>
      <ul>
        {data.map((item, index) => (
          <li key={index}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default List;
