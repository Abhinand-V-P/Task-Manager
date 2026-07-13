import { useContext, useRef, useState } from 'react'
import styles from './DisplayTask.module.css'
import { taskContext } from '../App'
export default function DisplayTask({data}){
    const {tasks,setTask} = useContext(taskContext)
    let ManageComplete = ()=>{
        let newTask = {}
        newTask = tasks.map((task)=>{
            if(task.id == data.id){
                return{
                    ...task,
                    completed : !task.completed
                }
            }
            return task;
        })
        setTask(newTask)
    }
    let handleSelect = (e)=>{
        let inpvalue = e.target.value
        let newTask = {}
        newTask = tasks.map((item)=>{
            if(data.id == item.id){
                if(inpvalue == 'imp'){
                    return{
                        ...item,
                        imp:true
                    }
                }else{
                    return{
                        ...item,
                        imp:false
                    }
                }
                return;
            }
            return item;
        })
        setTask(newTask)
    }
    let deleteTask = ()=>{
        setTask(tasks.filter((item)=>item.id !== data.id))
    }
    return(
        <div>
            <div className={styles.container}>
                <span className={styles.taskTitle}>
                    <p>{data.taskName}</p>
                </span>
                <div className={styles.button}>
                    <button style={{backgroundColor:(!data.completed)?'red':'green'}} onClick={ManageComplete}>{(!data.completed)?'Not Completed':'Completed'}</button>
                    <select name="" id="" onChange={handleSelect} style={{color:(data.imp)?'red':'green'}}>
                        <option value="Nimp">Not Important</option>
                        <option value="imp">Important</option>
                    </select>
                    <button className={styles.dltbtn} onClick={deleteTask}>Delete</button>
                </div>
            </div>
        </div>
    )
}