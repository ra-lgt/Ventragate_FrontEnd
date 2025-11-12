const API_URL = import.meta.env.VITE_API_BASE_URL;

import { safeFetch } from "../lib/utils";
import type { GeneralApiResponse } from "../type/common";
import type { Task, TaskStatus } from "../type/task";

export const addTaskAPI=async(payload:Task,headers?:Record<string,string>):Promise<GeneralApiResponse>=>{
    return await safeFetch(`${API_URL}/task`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
            ,...headers
        },
        body:JSON.stringify(payload)
    });
}

export const getAllTasks=async():Promise<GeneralApiResponse>=>{
    return await safeFetch(`${API_URL}/task`,{
        method:"GET",
    });
}

export const updateTaskAPI=async(taskId:string,payload:Task,headers?:Record<string,string>):Promise<GeneralApiResponse>=>{
    return await safeFetch(`${API_URL}/task/${taskId}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
            ,...headers
        },
        body:JSON.stringify(payload)
    });
}

export const deleteTaskAPI=async(taskId:string,headers?:Record<string,string>):Promise<GeneralApiResponse>=>{
    return await safeFetch(`${API_URL}/task/${taskId}`,{
        method:"DELETE",
        headers:{
            "Content-Type":"application/json"
            ,...headers
        },
    });
}

export const updateTaskStatusAPI=async(taskId:string,status:TaskStatus,headers?:Record<string,string>):Promise<GeneralApiResponse>=>{
    return await safeFetch(`${API_URL}/task/${taskId}/status`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
            ,...headers
        },
        body:JSON.stringify({status})
    });
}