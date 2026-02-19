import { Link, Links } from "react-router-dom"

export default function Navbar() {
    return (
        <nav style={style.nav}>
            <h2 style={style.logo}>Daycare Booking</h2>

            <div style={style.links}>
                <Link to="/" style={styles.link}>Home</Link>
                <Link to="/booking" style={styles.link}>Booking</Link>
                <Link to="/reviewing" style={styles.link}>Review</Link>
                <Link to="/admin" style={styles.link}>Admin</Link>
            </div>
        </nav>
    )
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        background: "#f5f5f5",
        borderBottom: "1px solid #ddd"
    },
    logo: {
        margin: 0
    },
    Links: {
        dispaly: "flex",
        gap: "1rem"
    },
    link: {
        textDecoration: "none",
        color: "#333",
        fontWeight: "500"
    }
}