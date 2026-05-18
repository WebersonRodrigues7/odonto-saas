import styles from "./minicard.module.css"
interface MiniCardProps {
    src: string
    alt: string
    title: string
    description: string
}


export default function MiniCard({src, title, description, alt}: MiniCardProps) {



    return (
        <div className={styles.miniCards}>
            <img src={src} alt={alt} />
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}