
function EventLab() {

  // Named function
  function sayHello() {
    console.log("Hello!");
  }

  // Array of names
  const names = ["Brownies", "Rolls", "Cookies"];

  return (
    <div>
      <h2>Event Warm-up</h2>

      {/* Button 1 */}
      <button onClick={sayHello}>
        Say hello
      </button>

      {/* Button 2 */}
      <button onClick={() => console.log("Added")}>
        Add
      </button>

      {/* Buttons using map */}
      <h3>Choose a product</h3>

      {names.map((name) => (
        <button
          key={name}
          onClick={() => console.log("Chosen:", name)}
        >
          {name}
        </button>
      ))}

    </div>
  );
}

export default EventLab;
