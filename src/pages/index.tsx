import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import styles from '@/styles/Home.module.css'

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
    return (
        <>
            <Head>
                <title>Tridsprojects</title>
                <meta name="description" content="Welcome to Triden's official project site" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <main className={styles.main}>
                <div className={styles.videoWrapper}>
                    <video autoPlay muted loop playsInline className={styles.backgroundVideo}>
                        <source src={require('./videos/BubbPlanet.mp4')} type="video/mp4" />
                    </video>
                </div>
                <div className={styles.spin}>
                    <a href="TridquestOrigins/tridquestOriginsLanding">
                        <code className={styles.code}>Tridquest Origins Pre Alpha 7.5 available here</code>
                    </a>
                </div>
                <div className={styles.grid}>
                    <Link href="/unityprojects" passHref className={styles.card}>
                            <h2 className={inter.className}>
                                Unity Projects<span>-&gt;</span>
                            </h2>
                            <p className={inter.className}>View Unity projects currently under development.</p>
                    </Link>
                    <Link href="/otherprojects" className={styles.card}>
                        <h2 className={inter.className}>
                            Other Projects<span>-&gt;</span>
                        </h2>
                        <p className={inter.className}>View other external projects.</p>
                    </Link>
                    <Link href="/localprojects" className={styles.card}>
                        <h2 className={inter.className}>
                            Local Projects<span>-&gt;</span>
                        </h2>
                        <p className={inter.className}>View a project directly on this website.</p>
                    </Link>
                </div>
            </main>
        </>
    );
}
