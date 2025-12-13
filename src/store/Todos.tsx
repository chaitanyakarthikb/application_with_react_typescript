import { createContext, useContext, useState, useCallback, useEffect, useMemo, type ReactNode } from "react";

export type TodosContextProviderProps = {
    children: ReactNode;
}
export type Todo = {
    id:number,
    todo:string,
    completed:boolean,
}
export type TodosContextType = {
    todos:Todo[],
    handleAddTodo:(task:string)=>void,
    handleStatus:(id:number)=>void,
    handleDeleteTodo:(id:number)=>void;
}
export const TodosContext = createContext<TodosContextType | null>(null);


export const TodosContextProvider = ({children}: TodosContextProviderProps)=>{
    const [todos,setTodos] = useState<Todo[]>(() => {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = useCallback((task:string)=>{
        let newTask:Todo = {
            id:Math.floor(Math.random()*10000),
            todo:task,
            completed:false,
        }
        setTodos((prev)=>[...prev,newTask])
    },[])

    const handleDeleteTodo = useCallback((id:number)=>{
        setTodos((prev)=>prev.filter((todo)=>todo.id!==id));
    },[])

    const handleStatus = useCallback((id:number)=>{
        setTodos((prev)=>prev.map((todo:Todo)=>{
            if(todo.id === id){
                return {...todo,completed:!todo.completed};
            }
            return todo;
        }))
    },[])
    const value = useMemo(() => ({
        todos,
        handleAddTodo,
        handleStatus,
        handleDeleteTodo
    }), [todos, handleAddTodo, handleStatus, handleDeleteTodo]);
    return (
        <TodosContext.Provider value={value}>
            {children}
        </TodosContext.Provider>
    );
}


export const useTodos = ()=>{
    return useContext(TodosContext);
}