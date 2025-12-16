import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Customcard(props) {
    console.log(props)
  return (
    <Card style={{ width: '18rem' }}
    bg={"Info".toLowerCase()}
          key={"Info"}
          text={"Info".toLowerCase() === 'light' ? 'dark' : 'white'}
          className="mb-2">
      <Card.Img variant="top" src={props.item.image} height="100px"/>
      <Card.Body>
        <Card.Title>{props.item.title}</Card.Title>
        <Card.Text>
         {props.item.description.slice(1,50)}
        </Card.Text>
        <Button variant="primary">{props.item.category}</Button>
      </Card.Body>
    </Card>
  );
}

export default Customcard;