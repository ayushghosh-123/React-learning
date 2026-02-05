import axios, { Axios, type AxiosResponse } from 'axios'

interface Todo{
    userId: number;
    id: number;
    title: string;
    completed: boolean
}

const fetchData = async () => {
    try {
        const response = await fetch('https://jsonplaceholders.trypicode.com/todos/1');
        if(!response.ok){
            throw new Error(`HTTP error${response.status}`)
        }

        const data:Todo = await response.json()

        
    } catch (error: any) {

        if (axios.isAxiosError(error)) {
            console.log('Axios Error', error.message);
            if(error.response){
                console.log(error.response.status)
            }
        } else {
            
        }
    }
}