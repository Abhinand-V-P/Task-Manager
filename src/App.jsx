import { createContext, useState } from "react";
import Nav from "./components/Nav";
import Tasks from "./components/Tasks"
import TaskProgress from "./components/TaskProgress"
import './App.css'
import DetailCard from "./components/DetailCard";
import {ClipboardPen,Check,Clock,Star} from 'lucide-react'
import ProgressMessage from "./components/ProgressMessage";
export const taskContext = createContext();
export default function App(){
    const [id,setId] = useState(1)
    class studentTask{
        constructor(id,taskName){
            this.id = id,
            this.taskName = taskName,
            this.imp = false,
            this.completed = false
        }
    }
    const [tasks,setTask] = useState([])
    let count = 0
    let imp = 0
    tasks.forEach((task)=>{
        if(task.completed === true){
            count++
        }
        if(task.imp === true){
            imp++
        }
    })
    let percentage = 0
    if(tasks.length != 0){
        percentage = Math.round((count * 100)/tasks.length)
    }
    return(
        <div>
            <taskContext.Provider value={{tasks,setTask,id,setId,studentTask}}>
                <Nav/>
                <div className="container">
                    <div className="info">
                        <DetailCard icon={<ClipboardPen />} title={'Total Task'} count={tasks.length} subText={'All time task'}/>
                        <DetailCard icon={<Check />} title={'Completed'} count={count} subText={`${percentage}% done`}/>
                        <DetailCard icon={<Clock />} title={'Pending'} count={tasks.length - count} subText={'Task Remaining'}/>
                        <DetailCard icon={<Star />} title={'Important'} count={imp} subText={'High Priority'}/>
                        <ProgressMessage percentage={percentage} completed={count}/>
                    </div>
                    <div className="subContainer">
                        <div className="task">
                            <Tasks/>
                        </div>
                        <div className="progress">
                            {tasks.length != 0 && <TaskProgress/>}
                        </div>
                    </div>
                </div>
            </taskContext.Provider>
        </div>
    )
}