import { useContext } from 'react'
import DisplayTask from './DisplayTask'
import styles from './Tasks.module.css'
import { taskContext } from '../App'
export default function Tasks(){
    const {tasks} = useContext(taskContext)
    return(
        <div className={styles.container}>
            <div className={styles}>
                <h2>All Tasks</h2>
            </div>
            <div>
                {
                    (tasks.length == 0)?(
                        <p className={styles.taskinfo}>Add Your First Task</p>
                    ):(
                        tasks.map((item)=>(
                            <DisplayTask key={item.id} data={item} />
                        ))
                    )
                }
            </div>
        </div>
    )
}