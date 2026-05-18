
import { IoIosArrowDown } from "react-icons/io"
import styles from "./header.module.css"


export default function Header() {



    return (
        <header className={styles.header}>
            <ul>
                <li>HOME<span><IoIosArrowDown size={15} /></span></li>
                <li>SOBRE NÓS <span><IoIosArrowDown size={15}/></span></li>
                <li>SERVIÇOS<span><IoIosArrowDown size={15} /></span></li>
                <li>CONTATO<span><IoIosArrowDown size={15} /></span></li>
            </ul>
            <button>FAZER AGENDAMENTO</button>



        </header>
    )
}