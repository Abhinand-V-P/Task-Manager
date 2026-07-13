import { useContext, useRef } from 'react'
import styles from './Nav.module.css'
import { taskContext } from '../App'
export default function Nav(){
    const inputRef = useRef('')
    const {id,setId,setTask,tasks,studentTask} = useContext(taskContext)
    let addTask = () =>{
        let newTask = inputRef.current.value
        const inputValue = newTask.trim()
        if(inputValue != ''){
            let AddNewTask = new studentTask(id,newTask)
            setId(id+1)
            setTask([...tasks,AddNewTask])
        }else{
            alert('Must be filled!')
        }
        inputRef.current.value = ''
    }
    return(
        <div className={styles.container}>
            <span>
                <h2>Task Manager</h2>
                <p>welcome back, Student</p>
            </span>
            <span className={styles.inputSection}>
                <input ref={inputRef} type="text" name="" id="" placeholder="Enter New Task..." onKeyDown={(e)=>{(e.key === 'Enter') && addTask()}}/>
                <button className={styles.btn} onClick={addTask}> + Add Task</button>
            </span>
        </div>
    )
}