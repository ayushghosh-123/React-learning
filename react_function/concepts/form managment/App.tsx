import React, { useState } from 'react'

const App = () => {
  // State for controlling the inputs (live values)
  const [firstValue, setFirstValue] = useState<string>('');
  const [secondValue, setSecondValue] = useState<number | undefined>(undefined); 
  
  // State for holding the values AFTER submission (the values that change on click)
  const [submittedFirstValue, setSubmittedFirstValue] = useState<string>('');
  const [submittedSecondValue, setSubmittedSecondValue] = useState<number | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    
    e.preventDefault(); 
    
    // 1. Update the 'submitted' state with the current 'live' input values
    setSubmittedFirstValue(firstValue);
    setSubmittedSecondValue(secondValue);
    
    // 2. Log (optional)
    console.log("Form Submitted!");
    console.log("Submitted Text Value:", firstValue);
    console.log("Submitted Number Value:", secondValue);
    setFirstValue('')
    setSecondValue(undefined)
  }

  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className='flex flex-col w-full max-w-sm bg-white p-6 rounded-xl shadow-2xl gap-6'>
        <h1 className="text-2xl font-bold text-center text-gray-800">Controlled Form Example</h1>
        
        {/* Input 1: Text (String) */}
        <input 
          type="text" 
          placeholder='Enter your text (String)' 
          value={firstValue}
          onChange={(e) => setFirstValue(e.target.value)}
          className='border-2 border-gray-300 focus:border-indigo-500 p-3 rounded-lg outline-none transition duration-150'
        />
        
        {/* Input 2: Number (Number) */}
        <input 
          type="number" 
          placeholder='Enter a number (Number)' 
          value={secondValue === undefined ? '' : secondValue} // Handle undefined state
          onChange={(e) => {
            const num = parseInt(e.target.value, 10);
            // Set state to number if valid, or undefined if input is empty
            setSecondValue(isNaN(num) ? undefined : num);
          }}
          className='border-2 border-gray-300 focus:border-indigo-500 p-3 rounded-lg outline-none transition duration-150'
        />
        
        <button 
          type="submit" 
          className='bg-indigo-600 border-2 border-indigo-600 rounded-xl text-white font-semibold hover:bg-indigo-700 p-4 transition duration-200 shadow-lg'
        >
          Submit
        </button>
        
        {/* DISPLAY SECTION: Now showing submitted values */}
        <div className="text-base text-gray-700 mt-2 p-3 border-t border-gray-200">
            <h2 className="font-bold mb-1 text-center">Submitted Values:</h2>
            <p>Text Value: <span className="font-mono text-indigo-600 font-semibold">{submittedFirstValue || 'Empty'}</span></p>
            <p>Number Value: <span className="font-mono text-indigo-600 font-semibold">{submittedSecondValue === undefined ? 'Empty' : submittedSecondValue}</span></p>
        </div>
      </form>
    </div>
  )
}

export default App