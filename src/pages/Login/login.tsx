import { FcGoogle } from "react-icons/fc";
import styles from "./login.module.css";
import { RiFacebookBoxFill } from "react-icons/ri";
import { FaTooth } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("admin@gmail.com")
    const [pass, setPass] = useState("12345")

    const navigate = useNavigate()
    function handleSubmit() {
        if (email === "admin@gmail.com" && pass == "12345") {
            navigate('/dashboard')
        }
    }

    return (
        <main className={styles.main}>
            <section className={styles.secForm}>

                <section className={styles.leftSide}>

                    <div className={styles.logoBox}>
                        <FaTooth color="white" size={35} />
                        <h1>MAC ODONTOLOGIA</h1>
                    </div>
                    <div className={styles.leftText}>
                        <h2>
                            Seu sorriso merece cuidado, conforto e confiança.
                        </h2>
                        <p>
                            Na MAC Odontologia, unimos tecnologia,
                            atendimento humanizado e profissionais
                            dedicados para transformar sua experiência.
                        </p>
                    </div>
                </section>
                <section className={styles.rightSide}>
                    <h1>Login</h1>
                    <section className={styles.signUp}>
                        <button>
                            <FcGoogle size={30} />
                            Sign Up with Google
                        </button>
                        <button>
                            <RiFacebookBoxFill fill="darkblue" size={30} />
                            Sign Up with Facebook
                        </button>
                    </section>
                    <h2>
                        <span>-</span>OR<span>-</span>
                    </h2>
                    <form className={styles.form} onSubmit={handleSubmit} >
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Senha" />
                        <button type="submit">Sign Up</button>
                        <p>
                            Esqueceu a senha?
                            <span> Troque aqui</span>
                        </p>
                    </form>
                </section>

            </section>
        </main>
    );
}