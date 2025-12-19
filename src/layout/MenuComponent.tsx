import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    Navbar,
    Container,
    Offcanvas,
    Nav,
    Button
} from "react-bootstrap";
import "./Menu.css"


const MenuComponent: React.FC<{}> = ({ }) => {

    const navigate = useNavigate();
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <Navbar bg="danger" variant="dark" fixed="top" expand={false} className="app-navbar">
            <Container fluid>

                <Navbar.Brand as={Link} to="/dashboard">
                    DungeonTable
                </Navbar.Brand>


                <div className="text-white d-none d-md-block">
                    Bem-vindo{username ? `, ${username}` : ""}!
                </div>


                <Navbar.Toggle aria-controls="offcanvasNavbar" />


                <Navbar.Offcanvas
                    id="offcanvasNavbar"
                    aria-labelledby="offcanvasNavbarLabel"
                    placement="end"
                    className="bg-dark text-white"
                >
                    <Offcanvas.Header closeButton closeVariant="white">
                        <Offcanvas.Title id="offcanvasNavbarLabel">
                            Menu
                        </Offcanvas.Title>
                    </Offcanvas.Header>

                    <Offcanvas.Body>
                        <Nav className="flex-column gap-2">
                            <Nav.Link as={Link} to="/dashboard">
                                Dashboard
                            </Nav.Link>

                            <Nav.Link as={Link} to="/cadastro-campanha">
                                Nova Campanha
                            </Nav.Link>

                            <Nav.Link as={Link} to="/lista-players">
                                Personagens
                            </Nav.Link>

                            <Nav.Link as={Link} to="/cadastro-ferramentas">
                                Ferramentas de Mesa
                            </Nav.Link>

                            <Nav.Link as={Link} to="/usuarios">
                                Usuários
                            </Nav.Link>

                            <hr className="border-secondary" />

                            <Button variant="outline-danger" onClick={logout}>
                                Sair
                            </Button>
                        </Nav>
                    </Offcanvas.Body>
                </Navbar.Offcanvas>
            </Container>
        </Navbar>
    );
};

export default MenuComponent;