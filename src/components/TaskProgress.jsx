import { useContext, useEffect, useState } from 'react'
import styles from './TaskProgress.module.css'
import { taskContext } from '../App'
export default function TaskProgress(){
    let {tasks} = useContext(taskContext)
    let completed = 0
    let important = 0
    tasks.forEach((item)=>{
        if(item.completed === true){
            completed++;
        }
        if(item.imp === true){
            important++
        }
    })
    const notCompleted = tasks.length - completed
    const percentage = (completed * 100)/tasks.length
    return(
        <div className={styles.container}>
            <h2>Progress</h2>
            <div className={styles.subContainer}>
                <div className={styles.progress} style={{width:percentage+'%'}}> </div>
            </div>
            <p>Completed : {completed}</p>
            <p>Not Complete : {notCompleted}</p>
            <p>Important : {important}</p>
        </div>
    )
}