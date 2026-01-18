import axios from "axios";
import type { AxiosResponse } from "axios";

// Example function to make a GET request

interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const fetchData = async() => {
    try {
        const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
        console.log("Fetched Data: ", response.data);
    } catch (error: any) {
        if (axios.isAxiosError(error)) {
            console.error("Axios error message: ", error.message);
        } else {
            console.error("Unexpected error: ", error);
        }
    }
}

// axios.get("https://api.example.com/data")
//     .then(response => {
//         console.log("Data fetched successfully:", response.data);
//     })
//     .catch(error => {
//         console.error("Error fetching data:", error);
//     });
// export {};

