import { useEffect, useState } from "react";

const Sandbox = () => {
  const [showAsyncButton, setShowAsyncButton] = useState(false);
  const [showError] = useState(false);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setShowAsyncButton(true);
    }, 1000);

    return () => clearTimeout(timerId);
  }, []);

  return (
    <div>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>

      {/* Headings */}
      <h1>Main Heading</h1>
      <h2>Sub Heading</h2>

      <img src="example.jpg" alt="Example" />

      {/* Regular Buttons */}
      <button>Click me</button>
      <button>Submit</button>
      <button>Cancel</button>

      {/* Conditional error button to demonstrate queryByRole */}
      {showError && <button>Error</button>}

      {/* Async button to demonstrate findByRole */}
      {showAsyncButton && <button>Async Button</button>}
    </div>
  );
};

export default Sandbox;
