import { useEffect, useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import type { Campaign } from "../model/Campaign";
import campaignService from "../service/CampaignService";
import { useNavigate } from "react-router-dom";


const DashboardComponent: React.FC<{}> = ({ }) => {

    const [listaCampanhas, setListaCampanhas] = useState<Campaign[]>([]);

    const navigate = useNavigate();

    const listarCampanhas = async () => {
        const result = await campaignService.listarCampanha();
        setListaCampanhas(result);
    };

    useEffect(() => {
        listarCampanhas();
    }, []);

    return (
        <div className="dashboard-page">

            {/* Header */}
            <div className="page-header mb-4">
                <h3>
                    <i className="bi bi-collection me-2"></i>
                    Suas Mesas
                </h3>
            </div>

            {/* Grid de Mesas */}
            <Row className="g-4">
                {listaCampanhas.map(campanha => (
                    <Col md={6} lg={4} key={campanha.id}>
                        <Card className="dashboard-card h-100">
                            <Card.Body className="d-flex flex-column">
                                <Card.Title>{campanha.name}</Card.Title>

                                <Card.Text className="text-muted flex-grow-1">
                                    {campanha.description}
                                </Card.Text>

                                <Button
                                    variant="primary"
                                    className="mt-auto"
                                    onClick={() => navigate(`/acesso-mesa/${campanha.id}`)}
                                >
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Acessar Mesa
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {listaCampanhas.length === 0 && (
                <p className="text-muted mt-4">
                    Nenhuma mesa cadastrada ainda.
                </p>
            )}

        </div>
    );

}
export default DashboardComponent;