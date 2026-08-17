import { Link } from "react-router-dom";

function ContactPage() {
  return (
    <main style={{ padding: "50px" }}>
      <h1>Contact Us</h1>
      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default ContactPage;