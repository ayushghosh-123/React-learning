import React, { useState } from 'react';
import axios from 'axios';

// 1. Define the TypeScript interface for the expected data structure
interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

// Use React.FC for functional component typing
const App: React.FC = () => {
    // 2. Use the interface to type the state as an array of Todo objects
    const [data, setData] = useState<Todo[]>([]);

    async function getdata() {
        try {
            // 3. Use the interface to type the data returned by axios
            const response = await axios.get<Todo[]>('https://jsonplaceholder.typicode.com/todos');
            setData(response.data);
        } catch (error) {
            // Error handling needs to be typed in TypeScript
            if (axios.isAxiosError(error)) {
                console.error('Axios Error fetching data:', error.message);
            } else {
                console.error('Unknown Error fetching data:', error);
            }
        }
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
            <h1 style={{ color: '#333', borderBottom: '2px solid #6b46c1', paddingBottom: '10px', marginBottom: '20px' }}>
                To-Do List Fetcher (TSX)
            </h1>
            
            {/* Simple Button */}
            <button 
                onClick={getdata} 
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#6b46c1', 
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    marginBottom: '20px',
                    fontSize: '16px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
            >
                Get To-Do Data
            </button>

            {/* Simple Data Display */}
            <div style={{ borderTop: '1px solid #ccc', paddingTop: '10px' }}>
                {/* 4. The 'todo' item is now strongly typed as 'Todo' */}
                {data.map((todo: Todo) => (
                    <div 
                        key={todo.id} 
                        style={{ 
                            padding: '10px', 
                            borderBottom: '1px solid #ddd',
                            backgroundColor: todo.completed ? '#e6ffe6' : '#fff',
                            color: todo.completed ? '#666' : '#222', 
                            borderRadius: '3px',
                            margin: '5px 0'
                        }}
                    >
                        <span style={{ fontWeight: 'bold', marginRight: '10px' }}>ID: {todo.id}</span>
                        <span style={todo.completed ? { textDecoration: 'line-through' } : {}}>{todo.title}</span>
                        <span style={{ float: 'right', fontStyle: 'italic', fontSize: '12px', color: todo.completed ? 'green' : 'orange' }}>
                            {todo.completed ? ' (Completed)' : ' (Pending)'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;