import { useEffect, useState } from "react";
import campaignService from "../service/CampaignService";
import type { Campaign } from "../model/Campaign";
import { useForm } from "react-hook-form";
import { LoaderCircle } from "lucide-react";

import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";
import { Modal } from "react-bootstrap";
import { toast } from "sonner";
import type { System } from "../model/System";


const CampaignComponent: React.FC = () => {

    const {
        register,
        handleSubmit,
        reset,
    } = useForm();

    const [loading, setLoading] = useState(false);

    const [listaCampanhas, setListaCampanhas] = useState<Campaign[]>([]);
    const [listaSistemas, setListaSistemas] = useState<System[]>([]);

    const [campanhaSelecionada, setCampanhaSelecionada] = useState<Campaign | null>(null);
    const [modoEdicao, setModoEdicao] = useState(false);
    const [showDeleteCampanha, setShowDeleteCampanha] = useState(false);

    const userId = Number(localStorage.getItem("userId"));

    const listarCampanhas = async () => {
        const result = await campaignService.listarCampanha();
        setListaCampanhas(result);
    };

    const listarSistemas = async () => {
        const result = await campaignService.listarSistema();
        setListaSistemas(result);
    };

    // Carrega listas na inicialização
    useEffect(() => {
        listarCampanhas();
        listarSistemas();
    }, []);

    const limparFormularioCampanha = () => {
        setModoEdicao(false);
        setCampanhaSelecionada(null);
        reset({
            inputName: "",
            inputDescription: "",
            inputSystemId: ""
        });
    };

    const editarCampanha = (campanha: Campaign) => {
        setCampanhaSelecionada(campanha);
        setModoEdicao(true);

        reset({
            inputName: campanha.name,
            inputDescription: campanha.description,
            inputSystemId: campanha.systemCampaignId
        });
    };


    // Salvar campanha
    const salvarCampanha = async (data: any) => {
        try {
            setLoading(true);

            const campanha: Campaign = {
                id: modoEdicao ? campanhaSelecionada?.id : null,
                name: data.inputName,
                description: data.inputDescription,
                systemCampaignId: Number(data.inputSystemId),
                userId,
                players: []
            };

            if (modoEdicao && campanhaSelecionada) {
                await campaignService.update(campanha, campanhaSelecionada.id);
                toast.success("Campanha atualizada com sucesso!");
            } else {
                await campaignService.save(campanha);
                toast.success("Campanha cadastrada com sucesso!");
            }

            listarCampanhas();
            limparFormularioCampanha();

        } catch (e) {
            toast.error("Erro ao salvar campanha");
        } finally {
            setLoading(false);
        }
    };

    // Excluir Campanha
    const excluirCampanha = async () => {
        if (!campanhaSelecionada) return;

        try {
            setLoading(true);
            await campaignService.deleteById(campanhaSelecionada.id);

            toast.success("Campanha excluída com sucesso!");

            listarCampanhas();
            setShowDeleteCampanha(false);
            limparFormularioCampanha();

        } catch (e) {
            toast.error("Erro ao excluir campanha");
        } finally {
            setLoading(false);
        }
    };

    const getNomeSistema = (id?: number) => {
        return listaSistemas.find(s => s.id === id)?.name || "—";
    };



    return (
        <>

            <Modal
                show={showDeleteCampanha}
                onHide={() => setShowDeleteCampanha(false)}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar exclusão</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    Tem certeza que deseja excluir a campanha
                    <strong> {campanhaSelecionada?.name}</strong>?
                    <br />
                    Essa ação não poderá ser desfeita.
                </Modal.Body>

                <Modal.Footer>
                    <Button
                        variant="secondary"
                        onClick={() => setShowDeleteCampanha(false)}
                        disabled={loading}
                    >
                        Cancelar
                    </Button>

                    <Button
                        variant="danger"
                        onClick={excluirCampanha}
                        disabled={loading}
                    >
                        {loading ? "Excluindo..." : "Excluir"}
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* CADASTRO */}
            <Card className="mb-4 rpg-card">
                <Card.Body>
                    <Card.Title className="rpg-title">
                        <i className="bi bi-flag me-2"></i>
                        Cadastro de Campanha
                    </Card.Title>

                    <Form onSubmit={handleSubmit(salvarCampanha)}>
                        {loading && <LoaderCircle className="rotate_loading mb-3" />}

                        <Form.Group className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                {...register("inputName", {
                                    required: "Nome obrigatório",
                                    minLength: { value: 5, message: "Min. 5 caracteres" }
                                })}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Descrição</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                {...register("inputDescription", {
                                    required: "Descrição obrigatória",
                                    minLength: { value: 10, message: "Min. 10 caracteres" }
                                })}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Sistema</Form.Label>
                            <Form.Select
                                {...register("inputSystemId", {
                                    required: "Selecione um sistema"
                                })}
                            >
                                <option value="">Selecione</option>
                                {listaSistemas.map(sistema => (
                                    <option key={sistema.id} value={sistema.id}>
                                        {sistema.name}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                        <Button type="submit" variant="primary" disabled={loading}>
                            <i className="bi bi-plus-circle me-2"></i>
                            Cadastrar Campanha
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
            {/* LISTA */}
            <Card className="rpg-card">
                <Card.Body>
                    <Card.Title className="rpg-title">
                        <i className="bi bi-journal-bookmark me-2"></i>
                        Lista de Campanhas
                    </Card.Title>

                    <Table striped hover responsive>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Descrição</th>
                                <th>Sistema</th>
                                <th className="text-end">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listaCampanhas.map(campanha => (
                                <tr key={campanha.id}>
                                    <td>{campanha.name}</td>
                                    <td>{campanha.description}</td>
                                    <td>
                                        {getNomeSistema(campanha.systemCampaignId) || "—"}
                                    </td>
                                    <td className="text-end">
                                        <Button
                                            size="sm"
                                            variant="outline-warning"
                                            className="me-2"
                                            onClick={() => editarCampanha(campanha)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </Button>

                                        <Button
                                            size="sm"
                                            variant="outline-danger"
                                            onClick={() => {
                                                setCampanhaSelecionada(campanha);
                                                setShowDeleteCampanha(true);
                                            }}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </Button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </>



    );
};

export default CampaignComponent;
