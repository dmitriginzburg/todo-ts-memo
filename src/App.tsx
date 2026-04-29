import {useCallback, useState} from 'react'
import './App.css'
import Task from "./components/Task.tsx";

function App() {
    const [tasks, setTasks] = useState<string[]>([]);

    console.log(`App rendered`)

    const deleteTask = useCallback((index: number) => {
        setTasks(prev => {
            const newTasks = [...prev];
            newTasks.splice(index, 1);
            return newTasks;
        });
    }, []);

    const editTask = useCallback((index: number, text: string) => {
        setTasks(prev => {
            const newTasks = [...prev];
            newTasks[index] = text;
            return newTasks;
        });
    }, []);

    const addTask = () => {
        setTasks(prev => [...prev, 'New task']);
    }

    return (
        <div className={'field'}>
            <button className={'btn new'} onClick={addTask}>Add task</button>
            {tasks.map((t, i) => (
                <Task key={i} index={i} edit={editTask} remove={deleteTask}>{t}
                </Task>
            ))}
        </div>
    )
}

export default App
