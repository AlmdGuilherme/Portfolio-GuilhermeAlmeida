import styles from './styles.module.css'

export default function ExperienceCard({ image, name, start_month, end_month}) {
    return (
        <div className={styles["experience-card"]}>
            <div className={styles["experience-data"]}>
                <img src={image} alt="" />
                <p>{name}</p>
            </div>
            <div className={styles["experience-date"]}>
                <p>{start_month}</p>
                {"-"}
                <p>{end_month}</p>
            </div>
        </div>
    )
}