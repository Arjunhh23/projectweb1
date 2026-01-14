import { useState } from "react"; // 1. Import useState
import { Form, Container, Row, Col, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function View() {
  const navigate = useNavigate();

  // 2. Data Arrays
  const movies = ["The Dark Knight", "Inception", "Interstellar"];
  const theaters = ["Grand Cinema 1", "IMAX Central", "Starlight Theater"];
  const rows = [
    { label: "A - 1 to 10", value: "1" },
    { label: "B - 11 to 20", value: "2" },
    { label: "C - 21 to 30", value: "3" },
    { label: "D - 31 to 40", value: "4" },
  ];

  // 3. States to store selections
  const [selectedMovie, setSelectedMovie] = useState("");
  const [selectedTheater, setSelectedTheater] = useState("");
  const [selectedRow, setSelectedRow] = useState("");
  const [bookingDetails, setBookingDetails] = useState(null); // Stores final data

  const handleSubmit = () => {
    // Check if user actually selected something
    if (!selectedMovie || !selectedTheater || !selectedRow) {
      alert("Please select all options!");
      return;
    }

    // Save the data to show the receipt
    setBookingDetails({
      movie: selectedMovie,
      theater: selectedTheater,
      row: selectedRow,
    });
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          {/* 4. Conditional Rendering: Show Receipt IF bookingDetails exists */}
          {bookingDetails ? (
            <Card className="shadow border-success">
              <Card.Header className="bg-success text-white text-center">
                <h3>Booking Confirmed!</h3>
              </Card.Header>
              <Card.Body>
                <Card.Title className="text-center mb-3">Your Ticket</Card.Title>
                <hr />
                <p><strong>Movie:</strong> {bookingDetails.movie}</p>
                <p><strong>Theater:</strong> {bookingDetails.theater}</p>
                <p><strong>Seat Row:</strong> {bookingDetails.row}</p>
                <div className="text-center mt-4">
                  <Button variant="primary" onClick={() => setBookingDetails(null)}>
                    Book Another
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ) : (
            /* 5. Show Form if NOT booked yet */
            <Card className="shadow-sm p-4">
              <h1 className="text-center mb-4">Movie Tickets</h1>
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Available Movies</Form.Label>
                  <Form.Select onChange={(e) => setSelectedMovie(e.target.value)}>
                    <option value="">Choose a movie...</option>
                    {movies.map((movie, index) => (
                      <option key={index} value={movie}>{movie}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Available Theater</Form.Label>
                  <Form.Select onChange={(e) => setSelectedTheater(e.target.value)}>
                    <option value="">Choose a theater...</option>
                    {theaters.map((t, index) => (
                      <option key={index} value={t}>{t}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Seat Row</Form.Label>
                  <Form.Select onChange={(e) => setSelectedRow(e.target.value)}>
                    <option value="">Choose your row...</option>
                    {rows.map((row) => (
                      <option key={row.value} value={row.label}>{row.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-flex justify-content-between mt-4">
                  <Button variant="outline-secondary" onClick={() => navigate("/register")}>
                    Back
                  </Button>
                  <Button variant="primary" onClick={handleSubmit}>
                    Submit Booking
                  </Button>
                </div>
              </Form>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default View;