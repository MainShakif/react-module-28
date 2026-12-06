import "./App.css";

function App() {

  // *Norma JS function
  function handleClick() {
    alert("Button clicked");
  }

  // *Arrow function: সাধারনত এই নিয়ম টা করবো
  const handleClick2 = () => {
    alert("Button clicked 3");
  };


  // *Data পাঠানোর সময় এভাবে করবো
  const handleAddToCart = (id: { id: number }) => {
    alert("Item no " + id);
  };


  return (
    <>
      <h1>React Event: Click event</h1>
      {/* *Norma JS */}
      {/* <button onclick="handleClick()">Click Me</button> */}
      {/* react style for onClick Event */}

      <button onClick={handleClick}>Click Me 2</button>

      {/* সাধারনত এই নিয়ম টা করবো */}
      <button onClick={handleClick2}>Click me 3</button>

      {/* এই সিস্টেমে লিখবো না , যদিও এক লাইনেই বাটনের ভিতর ফাংশান  লিখে দেলা যাচ্ছে।  */}
      <button onClick={() => alert("Click 4")}>Click Me 4</button>
      
      {/* কোন ফাংশান কে onClick এর মধ্যে arrow function এর ভিতরে রেখে কল করা যায়।  */}
      // *Data পাঠানোর সময় এভাবে করবো
      <button onClick={() => handleAddToCart(10)}>Button Cart</button>
    </>
  );
}

export default App;
