import { useState } from "react";


interface User {
  user: string;
  age: number;
}

const App = () => {
  const [value, setValue] = useState<number>(-10);
  const [first, setFirst] = useState<User>({ user: "Sarthak", age: 20 });

  const increaseButtonClick = () => {
    console.log("Current Value before update:", value);
    
    setValue((prev) => prev + 10);
    setFirst((prev: User) => ({
      ...prev, 
      age: prev.age + 10 
    }));

     console.log("Value after setValue call (still old value):", value);
  };

  const decreaseButtonClick = () => {
    setValue((prev) => prev - 10);
    console.log("Current Value after decrease call:", value);
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-600 mb-2">Value of this click: {value}</h1>
        <h2 className="text-xl text-gray-700">
          User: <span className="font-semibold">{first.user}</span>, Age: <span className="font-semibold text-green-600">{first.age}</span>
        </h2>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={increaseButtonClick}
          className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl shadow-md hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
        >
          Increase Value & Set Age 
        </button>

        <button
          onClick={decreaseButtonClick}
          className="px-6 py-3 bg-gray-800 text-white font-medium rounded-xl shadow-md hover:bg-gray-900 transition duration-300 transform hover:scale-105"
        >
          Decrease Value
        </button>
      </div>
    </div>
  );
};

export default App;
