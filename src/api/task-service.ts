const API_URL = import.meta.env.VITE_API_BASE_URL;
import type { Task } from "../lib/type";

export const addTaskAPI=async(payload:Task,headers?:Record<string,string>):Promise<any>=>{
    console.log("Adding task via API:", API_URL);
    const response=await fetch(`${API_URL}/task`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
            ,...headers
        },
        body:JSON.stringify(payload)
    });
    return response.json();
}

export const getAllTasks=async():Promise<any>=>{
    const response=await fetch(`${API_URL}/task`,{
        method:"GET",
    });
    return response.json();
}