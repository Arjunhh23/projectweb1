import { useState } from "react"; // 1. Import useState
import { Form, Alert, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  // 2. Set up state for inputs and error handling
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    // 3. Validation Logic
    if (name.trim() === "" || phone.trim() === "") {
      setShowError(true);
    } else {
      setShowError(false);
      navigate("/view");
    }
  };

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <h1>Register</h1>

      {/* 4. Conditional Rendering of the Alert */}
      {showError && (
        <div style={{ width: "300px", margin: "0 auto" }}>
          <Alert variant="danger" onClose={() => setShowError(false)} dismissible>
            Please fill in both Name and Phone!
          </Alert>
        </div>
      )}

      <Form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <p>Name</p>
          <input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <p>Phone No</p>
          <input 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
          />
        </div>

        <Button type="submit" variant="primary">Enter</Button>
      </Form>
    </div>
  );
}

export default Register;