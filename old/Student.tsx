export function Student(prop) {

        console.log(prop);
        


  return (
    <li>
      <h1>{prop.prop.name}</h1>
      <h2>{prop.prop.age}</h2>
      <h3>{prop.prop.score}</h3>
    </li>
  );
}
