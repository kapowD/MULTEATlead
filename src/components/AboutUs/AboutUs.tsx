import { Container, Divider } from "@mui/material"

import { videoData } from "../VideoSection/data"
import VideoBlock from "../VideoSection/VideoBlock"

import styles from "./AboutUs.module.scss"
const aboutVideo = videoData.find((video) => video.videoUrl.endsWith("562e82f7a2bb045f1870d323378c5680"))

const AboutUs = () => {
    return (
        <section className={styles.section}>
            <Container>
                <h2 className={styles.title}>О нас</h2>
                <Divider sx={{ my: 2 }} />
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <p className={styles.description}>
                            Автономные отопители MULTEAT, печи на отработанном масле, обеспечивают
                            бездымное сгорание отработанного масла и других, схожих по вязкости и
                            летучести нефтепродуктов.
                        </p>
                        <p className={styles.description}>
                            Мы занимаемся проектированием и производством отопителей, работающих на
                            отработанном масле с 2001 года. За это время было разработано и
                            произведено много различных моделей с разными системами топливоподачи.
                            Из них наиболее надежной показала себя черпаковая система топливоподачи.
                            Основным недостатком являлся электропривод системы топливоподачи.
                        </p>
                        <p className={styles.description}>
                            В 2009 возникла новая концепция отопителей под брендом MULTEAT, не
                            потребляющих электроэнергию. Механизм топливоподачи защищен патентом РФ.
                            В течение всех лет происходил поиск материалов, позволивших создать
                            надежную и лёгкую в эксплуатации конструкцию.
                        </p>
                    </div>

                    <div className={styles.videoContainer}>
                        {aboutVideo && <VideoBlock {...aboutVideo} showTitle={false} />}
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default AboutUs
