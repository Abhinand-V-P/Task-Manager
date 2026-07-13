import styles from './DetailCard.module.css'
import {ClipboardPen} from 'lucide-react'
export default function DetailCard({icon,title,count,subText}){
    return(
        // <div className={styles.maincontainer}>
            <div className={styles.container}>
                <span>
                    {icon}
                </span>
                <div>
                    <h4>{title}</h4>
                    <h2>{count}</h2>
                    <p>{subText}</p>
                </div>
            </div>
        // </div>
    )
}