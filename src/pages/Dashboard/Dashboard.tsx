import { useEffect, useRef } from "react";
import Header from "../../components/Header/Header"
import styles from "./dashboard.module.css"
import { gsap } from "gsap";
import MiniCard from "../../components/MiniCards/MiniCards";
import Cards from "../../components/Cards/Cards";


export default function Dashboard() {
    const imgRef = useRef<HTMLImageElement | null>(null)

    useEffect(() => {
        gsap.fromTo(imgRef.current, {
            x: 100,
            opacity: 0,

        }, {
            x: -50,
            opacity: 1,
            duration: 3
        })
    })


    return (
        <main className={styles.main}>
            <Header />
            <section className={styles.aboutUs}>
                <section className={styles.left}>
                    <h2>DENTISTA - PROFISSIONAL</h2>
                    <h1>MELHOR CENTRO ODONTOLOGICO DA CIDADE</h1>
                    <p>Aqui seu sorrido é cuidado por nós, os melhores odontologistas da cidade. Venha conhecer sem medo!</p>
                    <div>
                        <button className={styles.allServicesButton}>VER SERVIÇOS</button>
                        <button className={styles.contactButton}>CONTATE-NOS</button>
                    </div>
                </section>
                <section className={styles.right}>
                    <img ref={imgRef} src="./dentista.png" alt="dentista" />
                </section>
            </section>
            <section className={styles.reasonsApp}>
                <section className={styles.makeApp}>
                    <h1>Crie seu Agendamento</h1>
                    <form action="">
                        <input type="text" required placeholder="Your Name" />
                        <input type="email" required placeholder="Your Email" />
                        <input type="date" required placeholder="Date" />
                        <input type="text" required placeholder="Problem" />
                        <input type="text" required placeholder="Description" />
                        <button>Criar </button>
                    </form>
                </section>
                <section className={styles.reasons}>
                    <MiniCard
                        src="./doctor.png"
                        alt="doctor"
                        title="Dentistas Experientes"
                        description="Aqui você tem dentistas experiêntes para lidar com seus dentes."
                    />
                    <MiniCard
                        src="./indolor.png"
                        alt="exp"
                        title="Tratamento Indolor"
                        description="Fazemos os tratamentos totalmente indolores para o cliente não ter desconforto."
                    />
                    <MiniCard
                        src="./ferramentas.png"
                        alt="equipamentos"
                        title="Melhores Equipamentos"
                        description="Utilizamos os melhores equipamentos para o atendimento."
                    />
                    <MiniCard
                        src="./relogio.png"
                        alt="relogio"
                        title="Atendimento 24 horas"
                        description="Atendemos 24 horas todo os dias, faça seu agendamento já!"
                    />
                </section>
            </section>
            <section className={styles.services}>   
                <section>
                    <h3>Nossos serviços</h3>
                    <h1>O Melhor serviço dental para você</h1>
                    <Cards
                    src="./dentelimpo.png"
                    alt="dentelimpo"
                    title="Cuidados necessários" 
                    />
                    

                </section>
            </section>

        </main>

    )
}