import styles from "./cards.module.css"
interface CardsProps {
    src: string
    alt: string
    title: string
}



export default function Cards({src, alt, title}: CardsProps) {



    return (
        <div className={styles.cards}>
            <img src={src} alt={alt} />
            <h1>{title}</h1>
        </div>
    )
}