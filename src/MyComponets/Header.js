import React from 'react'

export default function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.logo}>My Website</h1>
      <nav>
        <ul style={styles.navList}>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
    </header>
  );

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#333",
    color: "white",
    padding: "15px 30px"
  },
  logo: {
    margin: 0
  },
  navList: {
    listStyle: "none",
    display: "flex",
    gap: "20px"
  }
};
}
