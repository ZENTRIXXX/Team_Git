import styles from './Header.module.css'

const Header = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <a href="#" className={styles.logo}>
                    <img src="./icons/logo.svg" alt="dentist img" className={styles.logo_photo} />
                    <span className={styles.name}>Dentish</span>
                </a>

                <div className={styles.pages}>
                    <ul className={styles.ul}>
                        <li>Home</li>
                        <li>Service</li>
                        <li>Blogs</li>
                        <li>Price</li>
                    </ul>
                </div>

            </header>
        </div>
    )
}

export default Header
