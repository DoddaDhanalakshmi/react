import Carousel from 'react-bootstrap/Carousel';


function Customcurosel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img  className="w-100"src="https://tse2.mm.bing.net/th/id/OIP.QAp0BlaN5ndalOHhrbI1qQHaEK?pid=Api&P=0&h=180"/>
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
              <img  className="w-100"src="https://tse2.mm.bing.net/th/id/OIP.QAp0BlaN5ndalOHhrbI1qQHaEK?pid=Api&P=0&h=180"/>
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
             <img  className="w-100"src="https://tse2.mm.bing.net/th/id/OIP.QAp0BlaN5ndalOHhrbI1qQHaEK?pid=Api&P=0&h=180"/>
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Customcurosel;