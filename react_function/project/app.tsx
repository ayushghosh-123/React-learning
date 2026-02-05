import React, { useState } from "react";

const App = () => {

  // State for controlled form inputs
  const [title, setTitle] = useState<string>('');
  const [Detail, setDetail] = useState<string>('');
  
  // State to store the array of notes (tasks)
  const [Task, setTask] = useState<Array<{ title: string; Detail: string }>>([]);

  // Handler for form submission
  const submithandler = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if both fields are non-empty before saving
    if (!title.trim() || !Detail.trim()) {
      console.error("Title and Detail cannot be empty.");
      return;
    }

    // Create a copy of the existing tasks and push the new task
    const copyTask = [...Task];
    copyTask.push({ title, Detail });

    // Update the state
    setTask(copyTask);

    // Reset the form fields
    setTitle('');
    setDetail('');
  }

  // Handler to delete a note using the immutable slice() method
  const deleteTask = (indexToDelete: number) => {
      // 1. Get the elements before the deleted item
      const sliceBefore = Task.slice(0, indexToDelete);
      // 2. Get the elements after the deleted item
      const sliceAfter = Task.slice(indexToDelete + 1);
      
      // 3. Combine the slices to create the new array
      const updatedTasks = [...sliceBefore, ...sliceAfter];
      
      setTask(updatedTasks);
  };

  // Component for displaying an individual note card
  const TaskItem = ({ title, Detail, index, color, onDelete }: { title: string, Detail: string, index: number, color: string, onDelete: (index: number) => void }) => (
    <div className={`
        h-52 w-full sm:w-40 md:w-52 rounded-2xl p-4 shadow-lg ${color} 
        transition-transform duration-300 hover:scale-[1.02] flex flex-col justify-between
    `}>
        <h3 className="text-lg font-bold text-gray-800 truncate mb-1">
            {title}
        </h3>
        <p className="mt-2 text-gray-700 text-sm overflow-hidden line-clamp-6 flex-1">
            {Detail}
        </p>
        <button 
            onClick={() => onDelete(index)}
            className="mt-3 w-full py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm transition duration-200 shadow-md"
        >
            Delete
        </button>
    </div>
  );

  // Array of colors for notes for aesthetic variation
  const noteColors = ["bg-amber-200", "bg-lime-200", "bg-sky-200", "bg-pink-200", "bg-teal-200"];
  
  return (
    <div className="p-4 md:p-12 min-h-screen bg-gray-100 flex flex-col lg:flex-row items-start justify-center gap-10">
      
      {/* Note Form Area */}
      <form 
        onSubmit={submithandler}
        className='
          flex flex-col w-full lg:w-1/2 max-w-lg p-6 md:p-8 
          bg-white rounded-2xl shadow-xl gap-4 
          border border-gray-200 transition-all duration-300
        '
      >
        <h1 className="text-3xl font-extrabold text-gray-800 mb-4 text-center">
          Quick Note Taker
        </h1>

        {/* Note Heading Input */}
        <input 
          type="text"
          name="noteHeading"
          placeholder='Enter Note Heading (e.g., Meeting Summary)'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
          className='
            w-full p-4 text-xl font-semibold 
            border-b-4 border-gray-300 focus:border-indigo-600 
            outline-none transition duration-200 rounded-t-lg
          '
          required
        />
        
        {/* Details Textarea */}
        <textarea 
          name="noteDetails" 
          value={Detail}
          placeholder='Enter details for your note...' 
          id="note-details"
          className='
            w-full p-4 min-h-[200px] text-base 
            border-2 border-gray-300 rounded-lg 
            focus:ring-4 focus:ring-indigo-200 focus:border-indigo-600 
            outline-none transition duration-200 resize-y
          '
          onChange={(e) => {
            setDetail(e.target.value)
          }}
          required
        ></textarea>

        {/* Submit Button */}
        <button 
          type="submit" 
          className='
            mt-3 w-full py-4 bg-indigo-600 text-white font-bold 
            rounded-xl shadow-lg hover:bg-indigo-700 
            transition duration-300 hover:shadow-xl
          '
        >
          Submit Note
        </button>
      </form>

      {/* Display Area for Saved Notes */}
      <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center lg:text-left">
            Your Notes ({Task.length})
        </h2>
        {Task.length === 0 ? (
          <div className="p-10 text-center text-gray-500 border-2 border-dashed border-gray-300 rounded-xl bg-white shadow-inner">
            No notes saved yet. Submit a note to see it appear here!
          </div>
        ) : (
          <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
        
            {/* Map over the Task array to display each note */}
            {Task.map((e, index) => {
              const color = noteColors[index % noteColors.length];
              return (
                <TaskItem 
                    key={index} 
                    title={e.title} 
                    Detail={e.Detail} 
                    index={index} 
                    color={color} 
                    onDelete={deleteTask} // Pass the delete handler
                />
              );
            })}

          </div>
        )}
      </div>
    </div>
  );
};

export default App;