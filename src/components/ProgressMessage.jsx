import {Rocket,BicepsFlexed,Trophy} from 'lucide-react'
import styles from './ProgressMessage.module.css'
export default function ProgressMessage({percentage,completed}){
    return(
        <div className={styles.container}>
            <div>
                {
                    (percentage == 0)?(
                        <Rocket />
                    ):(percentage <=50)?(
                        <BicepsFlexed />
                    ):(percentage >= 50 && percentage != 100)?
                    (<Rocket />):(
                        <Trophy />
                    )
                }
            </div>
            <div>
                {
                    (percentage == 0)?(
                        <span>
                            <h4>Let's Get Started</h4>
                            <p>Every big achievement starts with a single task. Complete your first one today!</p>
                        </span>
                    ):(percentage <= 50)?(
                        <span>
                            <h4>Keep the Momentum!</h4>
                            <p>keep going, you have completed {completed} task</p>
                        </span>
                    ):(percentage >=50 && percentage != 100)?(
                        <span>
                            <h4>Great Progress</h4>
                            <p>Awesome work! You've completed {completed} tasks. You're over halfway there!</p>
                        </span>
                    ):(
                        <span>
                            <h4>All Tasks Completed!</h4>
                            <p>Outstanding work! You've completed all your tasks. Get ready for your next goals.</p>
                        </span>
                    )
                }
            </div>
        </div>
    )
}