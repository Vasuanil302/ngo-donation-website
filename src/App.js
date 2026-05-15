function App() {
  return (
    <div>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        backgroundColor: "#2c3e50",
        color: "white"
      }}>
        <h2>Helping Hands NGO</h2>
        <button style={{
          padding: "10px 20px",
          backgroundColor: "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Donate Now
        </button>
      </nav>

      <section style={{
        textAlign: "center",
        padding: "80px 20px"
      }}>
        <h1>Support a Better Future</h1>
        <p>Your small donation can change someone's life.</p>
        <button style={{
          padding: "12px 25px",
          backgroundColor: "#e67e22",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Donate Today
        </button>
      </section>
      <section style={{
  padding: "50px 20px",
  textAlign: "center",
  backgroundColor: "#f8f9fa"
}}>
  <h2>About Us</h2>
  <p>
    Helping Hands NGO works to support education, food, and healthcare
    for people in need. Our mission is to create a better future for everyone.
  </p>
</section>

<section style={{
  padding: "50px 20px",
  textAlign: "center"
}}>
  <h2>Our Causes</h2>

  <div style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "30px"
  }}>
    <div style={{
      border: "1px solid #ddd",
      padding: "20px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <h3>Education</h3>
      <p>Supporting children with school supplies and learning resources.</p>
    </div>

    <div style={{
      border: "1px solid #ddd",
      padding: "20px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <h3>Food Support</h3>
      <p>Providing meals and nutrition for families in need.</p>
    </div>

    <div style={{
      border: "1px solid #ddd",
      padding: "20px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <h3>Healthcare</h3>
      <p>Helping people access basic medical care and medicines.</p>
    </div>
  </div>
</section>
<section style={{
  padding: "50px 20px",
  textAlign: "center",
  backgroundColor: "#f8f9fa"
}}>
  <h2>Contact Us</h2>
  <p>Email: helpinghandsngo@gmail.com</p>
  <p>Phone: +91 98765 43210</p>
  <p>Location: Hyderabad, India</p>
</section>

<footer style={{
  backgroundColor: "#2c3e50",
  color: "white",
  textAlign: "center",
  padding: "20px"
}}>
  <p>© 2026 Helping Hands NGO. All Rights Reserved.</p>
</footer>
    </div>
  );
}

export default App;