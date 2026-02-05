import  { useEffect, useState } from "react";

const App = () => {
    const [num, setNum] = useState(0);

    const [numtwo, setNumtwo] = useState(100);

    useEffect(() => {
      console.log("i love the you (num changed)");
    }, [num]);
   
    const handleClick = () => {
        setNum(prevNum => prevNum + 1);
        setNumtwo(prevNumtwo => prevNumtwo + 10);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
            <div className="bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md text-center border border-purple-700">
                
                <h2 className="text-xl font-medium text-gray-400 mb-6">
                    Current State Values
                </h2>

                {/* State 1: Primary Counter */}
                <div className="mb-6 p-4 rounded-lg bg-gray-700 transition duration-300 transform hover:scale-[1.02]">
                    <p className="text-purple-400 text-sm uppercase tracking-wider">
                        Primary Counter (num)
                    </p>
                    <h1 className="text-6xl font-extrabold text-white mt-2 transition duration-300">
                        {num}
                    </h1>
                </div>

                {/* State 2: Secondary Value */}
                <div className="mb-8 p-4 rounded-lg bg-gray-700 transition duration-300 transform hover:scale-[1.02]">
                    <p className="text-teal-400 text-sm uppercase tracking-wider">
                        Secondary Value (numtwo)
                    </p>
                    <span className="text-4xl font-bold text-white mt-2 transition duration-300">
                        {numtwo}
                    </span>
                </div>

                {/* The Button */}
                <button 
                    onClick={handleClick}
                    className="w-full py-3 px-6 text-lg font-semibold  text-white bg-purple-600 rounded-lg shadow-lg hover:bg-purple-700 
                        focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition duration-200 ease-in-out active:scale-[0.98]">
                    Increment States
                </button>

                <p className="mt-6 text-xs text-gray-500">
                    *Check the browser console when clicking. `useEffect` runs when Primary Counter changes.
                </p>
            </div>
        </div>
    );
}

export default App;