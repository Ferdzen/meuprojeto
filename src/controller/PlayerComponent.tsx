import { useForm } from "react-hook-form";
import type { Player } from "../model/Player";
import { useEffect, useState } from "react";
import playerService from "../service/PlayerService";
import campaignService from "../service/CampaignService";
import type { Campaign } from "../model/Campaign";
import type { Class } from "../model/Class";
import classService from "../service/ClassService";
import { toast } from "sonner";
import "./Player.css";

import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";

const PlayerComponent: React.FC<{}> = () => {

    const defaultValues = {
        inputNamePlayer: "",
        inputNameCharacter: "",
        inputDescriptionCharacter: "",
        inputBackground: "",
        inputAntecedent: "",
        inputRaceCharacter: "",
        inputAge: "",
        inputClassPlayerId: "",
        inputCampaignId: "",
    };

    const userId = localStorage.getItem("userId");

    // Form Novo Personagem
    const {
        register,
        handleSubmit,
        reset,
    } = useForm({
        defaultValues,
    });


    const [showNovo, setShowNovo] = useState(false);
    const [showDetalhe, setShowDetalhe] = useState(false);
    const [modoEdicao, setModoEdicao] = useState(false);
    const [playerSelecionado, setPlayerSelecionado] = useState<Player | null>(null);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [deletando, setDeletando] = useState(false);
    const [loading, setLoading] = useState(false);

    // Variaveis Listas
    const [listaPlayers, setListaPlayers] = useState<Player[]>([]);
    const [listaCampanhas, setListaCampanhas] = useState<Campaign[]>([]);
    const [listaClasses, setListaClasses] = useState<Class[]>([]);

    // Carrega lista de players
    const listarPlayers = () => {
        playerService.listar().then(setListaPlayers).catch(console.error);
    };

    // Carrega listas ao iniciar
    useEffect(() => {
        classService.listar().then(setListaClasses).catch(console.error);
        campaignService.listarCampanha().then(setListaCampanhas).catch(console.error);
        listarPlayers();
    }, []);

    useEffect(() => {
        if (!showNovo) return;

        if (modoEdicao && playerSelecionado) {
            reset({
                inputNamePlayer: playerSelecionado.namePlayer ?? "",
                inputNameCharacter: playerSelecionado.nameCharacter ?? "",
                inputDescriptionCharacter: playerSelecionado.descriptionCharacter ?? "",
                inputBackground: playerSelecionado.background ?? "",
                inputAntecedent: playerSelecionado.antecedent ?? "",
                inputRaceCharacter: playerSelecionado.raceCharacter ?? "",
                inputAge: playerSelecionado.age ?? "",
                inputClassPlayerId: playerSelecionado.classPlayerId ?? "",
                inputCampaignId: playerSelecionado.campaignId ?? "",
            });
        } else {
            reset(defaultValues);
        }
    }, [showNovo, modoEdicao, playerSelecionado, reset]);

    const resetFormulario = () => {
        setModoEdicao(false);
        setPlayerSelecionado(null);
    };

    // Função Salvar e Editar personagem
    const salvarPersonagem = async (data: any) => {
        setLoading(true);

        const player: Player = {
            id: modoEdicao ? playerSelecionado?.id : null,
            namePlayer: data.inputNamePlayer,
            nameCharacter: data.inputNameCharacter,
            descriptionCharacter: data.inputDescriptionCharacter,
            background: data.inputBackground,
            antecedent: data.inputAntecedent,
            raceCharacter: data.inputRaceCharacter,
            age: Number(data.inputAge),
            classPlayerId: Number(data.inputClassPlayerId),
            campaignId: Number(data.inputCampaignId),
            userId: Number(userId),
        };

        const action = modoEdicao
            ? playerService.update(player, playerSelecionado?.id)
            : playerService.save(player);

        toast.promise(action, {
            loading: modoEdicao
                ? "Salvando alterações..."
                : "Criando personagem...",
            success: modoEdicao
                ? "Personagem atualizado com sucesso!"
                : "Personagem criado com sucesso!",
            error: "Erro ao salvar personagem",
        });

        action
            .then(() => {
                listarPlayers();
                setShowNovo(false);
                resetFormulario();
            })
            .finally(() => setLoading(false));
    };

    // Função deletar
    const excluirPersonagem = () => {
        if (!playerSelecionado) return;

        setDeletando(true);

        const action = playerService.deleteById(playerSelecionado.id);

        toast.promise(action, {
            loading: "Excluindo personagem...",
            success: `Personagem "${playerSelecionado.nameCharacter}" excluído!`,
            error: "Erro ao excluir personagem",
        });

        action
            .then(() => {
                listarPlayers();
                setShowConfirmDelete(false);
                setShowDetalhe(false);
                resetFormulario();
            })
            .finally(() => setDeletando(false));
    };

    const onInvalid = (errors: any) => {
        if (errors.inputNamePlayer) {
            toast.warning("Informe o nome do jogador");
            return;
        }

        if (errors.inputNameCharacter) {
            toast.warning("Informe o nome do personagem");
            return;
        }

        if (errors.inputClassPlayerId) {
            toast.warning("Selecione uma classe");
            return;
        }

        if (errors.inputCampaignId) {
            toast.warning("Selecione uma campanha");
            return;
        }

        toast.warning("Preencha os campos obrigatórios");
    };

    const getNomeClasse = (id?: number) => {
        return listaClasses.find(c => c.id === id)?.name || "—";
    };

    const getNomeCampanha = (id?: number) => {
        return listaCampanhas.find(c => c.id === id)?.name || "—";
    };


    return (
        <div>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Personagens cadastrados</h3>
                <Button
                    variant="primary"
                    onClick={() => {
                        setModoEdicao(false);
                        setPlayerSelecionado(null);
                        setShowNovo(true);
                    }}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Novo Personagem
                </Button>
            </div>



            {/* Lista de personagens em cards*/}
            <div className="row">
                {listaPlayers.map(player => (
                    <div key={player.id} className="col-md-4 mb-3">
                        <Card>
                            <Card.Body>
                                <Card.Title>{player.nameCharacter}</Card.Title>
                                <Card.Text>
                                    Classe: {listaClasses.find(c => c.id === player.classPlayerId)?.name}
                                </Card.Text>

                                <Button
                                    variant="outline-primary"
                                    onClick={() => {
                                        setPlayerSelecionado(player);
                                        setShowDetalhe(true);
                                    }}
                                >
                                    <i className="bi bi-info-circle"></i>
                                </Button>

                            </Card.Body>
                        </Card>
                    </div>
                ))}
            </div>


            {/* Modal Novo Personagem */}
            <Modal
                show={showNovo}
                onHide={loading ? undefined : () => {
                    setShowNovo(false);
                    resetFormulario();
                }}
                backdrop={loading ? "static" : true}
                keyboard={!loading}
                size="lg"
                centered
            >

                <Modal.Header closeButton>
                    <Modal.Title>
                        <i className={`bi ${modoEdicao ? "bi-pencil-square" : "bi-person-plus"} me-2`}></i>
                        {modoEdicao ? "Editar Personagem" : "Novo Personagem"}
                    </Modal.Title>

                </Modal.Header>

                <Modal.Body style={{ maxHeight: "70vh", overflowY: "auto" }}>
                    <Form onSubmit={handleSubmit(salvarPersonagem, onInvalid)}>

                        {/* IDENTIDADE */}
                        <Card className="mb-3 rpg-card">
                            <Card.Body>
                                <Card.Title className="rpg-title">Identidade</Card.Title>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Nome do Jogador</Form.Label>
                                            <Form.Control {...register("inputNamePlayer", { required: true })} />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Nome do Personagem</Form.Label>
                                            <Form.Control {...register("inputNameCharacter", { required: true })} />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>

                        {/* ATRIBUTOS */}
                        <Card className="mb-3 rpg-card">
                            <Card.Body>
                                <Card.Title className="rpg-title">Atributos</Card.Title>

                                <Row>
                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Raça</Form.Label>
                                            <Form.Control {...register("inputRaceCharacter")} />
                                        </Form.Group>
                                    </Col>

                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Classe</Form.Label>
                                            <Form.Select {...register("inputClassPlayerId", { required: true })}>
                                                <option value="">Selecione</option>
                                                {listaClasses.map(c => (
                                                    <option key={c.id} value={c.id}>{c.name}</option>
                                                ))}
                                            </Form.Select>
                                        </Form.Group>
                                    </Col>

                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Idade</Form.Label>
                                            <Form.Control type="number" {...register("inputAge")} />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group>
                                    <Form.Label>Campanha</Form.Label>
                                    <Form.Select {...register("inputCampaignId", { required: true })}>
                                        <option value="">Selecione</option>
                                        {listaCampanhas.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Card.Body>
                        </Card>

                        {/* HISTÓRIA */}
                        <Card className="mb-4 rpg-card">
                            <Card.Body>
                                <Card.Title className="rpg-title">História</Card.Title>

                                <Form.Group className="mb-3">
                                    <Form.Label>Descrição</Form.Label>
                                    <Form.Control {...register("inputDescriptionCharacter")} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Background</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        {...register("inputBackground")}
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Label>Antecedente</Form.Label>
                                    <Form.Control {...register("inputAntecedent")} />
                                </Form.Group>
                            </Card.Body>
                        </Card>

                        {/* AÇÕES */}
                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="secondary" onClick={() => setShowNovo(false)}>
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                variant={modoEdicao ? "warning" : "primary"}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Salvando...
                                    </>
                                ) : (
                                    <>
                                        <i className={`bi ${modoEdicao ? "bi-save" : "bi-plus-circle"} me-2`}></i>
                                        {modoEdicao ? "Salvar Alterações" : "Criar Personagem"}
                                    </>
                                )}
                            </Button>

                        </div>

                    </Form>
                </Modal.Body>
            </Modal>

            {/** Modal Detalhes */}
            <Modal
                show={showDetalhe}
                onHide={() => setShowDetalhe(false)}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        <i className="bi bi-person-vcard me-2"></i>
                        Detalhes do Personagem
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    {playerSelecionado && (
                        <>
                            <p><strong>Jogador:</strong> {playerSelecionado.namePlayer}</p>
                            <p><strong>Personagem:</strong> {playerSelecionado.nameCharacter}</p>
                            <p><strong>Classe:</strong> {getNomeClasse(playerSelecionado.classPlayerId)}</p>
                            <p><strong>Raça:</strong> {playerSelecionado.raceCharacter}</p>
                            <p><strong>Idade:</strong> {playerSelecionado.age}</p>
                            <p><strong>Campanha:</strong> {getNomeCampanha(playerSelecionado.campaignId)}</p>

                            <hr />

                            <p><strong>Descrição:</strong> {playerSelecionado.descriptionCharacter}</p>
                            <p><strong>Background:</strong> {playerSelecionado.background}</p>
                            <p><strong>Antecedente:</strong> {playerSelecionado.antecedent}</p>
                        </>
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDetalhe(false)}>
                        Fechar
                    </Button>
                    <Button
                        variant="danger"
                        onClick={excluirPersonagem}
                        disabled={deletando}
                    >
                        {deletando ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" />
                                Excluindo...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-trash me-2"></i>
                                Excluir
                            </>
                        )}
                    </Button>



                    <Button
                        variant="warning"
                        onClick={() => {
                            setModoEdicao(true);
                            setShowDetalhe(false);
                            setShowNovo(true);
                        }}
                    >
                        <i className="bi bi-pencil-square me-2"></i>
                        Editar
                    </Button>

                </Modal.Footer>
            </Modal>

            {/** Modal de Delete */}
            <Modal
                show={showConfirmDelete}
                onHide={() => setShowConfirmDelete(false)}
                centered
                backdrop="static"
                keyboard={false}
                dialogClassName="confirm-delete-dialog"
            >
                <Modal.Header closeButton>
                    <Modal.Title className="text-danger">
                        <i className="bi bi-exclamation-triangle me-2"></i>
                        Confirmar Exclusão
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p>
                        Deseja realmente excluir o personagem
                        <strong> {playerSelecionado?.nameCharacter}</strong>?
                    </p>
                    <p className="text-danger mb-0">
                        Essa ação não pode ser desfeita.
                    </p>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowConfirmDelete(false)}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={excluirPersonagem}>
                        Excluir
                    </Button>
                </Modal.Footer>
            </Modal>

        </div>
    );
};

export default PlayerComponent;
