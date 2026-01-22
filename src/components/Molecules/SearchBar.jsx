import { Button, Form, InputGroup } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const SearchBar = () => {
    return(
        <Form className='d-flex flex-grow mx-3'>
            <InputGroup>
                <Form.Control type='search' placeholder='Search Product'/>
            <   Button variant= 'outline-primary'></Button>
                    <i className='bi bi-search'></i>
            </InputGroup>
        </Form>
    );
    
};


export default SearchBar;