import { Card } from "react-bootstrap";

function Home() {
  return (
    <div className="container mt-4">
      <h2>Welcome to My React App</h2>
      <p>This is the Home Page</p>

      <div className="row">
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>This is a sample card.</Card.Text>
            </Card.Body>
          </Card>
        </div>

        <div className="col-md-4">
          <Card>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>Another sample card.</Card.Text>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Home;
