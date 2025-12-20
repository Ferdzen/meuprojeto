
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import campaignService from "../service/CampaignService";
import type { Player } from "../model/Player";
import type { Item } from "../model/Item";
import type { Magic } from "../model/Magic";
import type { Class } from "../model/Class";
import magicService from "../service/MagicService";
import itemService from "../service/ItemService";
import classService from "../service/ClassService";
import type { Campaign } from "../model/Campaign";
import { Button, Card, Col, Form, Modal, Row, Table } from "react-bootstrap";
import type { PlayerItem } from "../model/PlayerItem";
import tableService from "../service/TableService";
import { toast } from "sonner";
import type { PlayerMagic } from "../model/PlayerMagic";
import "../controller/table.css"

const TableComponent: React.FC<{}> = () => {

    const { campaignId } = useParams();
    const [players, setPlayers] = useState<Player[]>([]);
    const [playerSelecionado, setPlayerSelecionado] = useState<Player | null>(null);
    const [showGerenciar, setShowGerenciar] = useState(false);

    const [listaItens, setListaItens] = useState<Item[]>([]);
    const [listaMagias, setListaMagias] = useState<Magic[]>([]);
    const [listaClasses, setListaClasses] = useState<Class[]>([]);
    const [listaCampanhas, setListaCampanhas] = useState<Campaign[]>([]);

    const [itensPlayer, setItensPlayer] = useState<PlayerItem[]>([]);

    const [magiasPlayer, setMagiasPlayer] = useState<PlayerMagic[]>([]);
    const [magiaSelecionada, setMagiaSelecionada] = useState<number | "">("");
    const [loadingMagia, setLoadingMagia] = useState(false);


    const [itemIdSelecionado, setItemIdSelecionado] = useState<number | "">("");

    const [quantidade, setQuantidade] = useState<number>(1);

    const [loadingItem, setLoadingItem] = useState(false);

    const [itemSelecionado, setItemSelecionado] = useState<any | null>(null);
    const [mostrarDescricaoItem, setMostrarDescricaoItem] = useState(false);



    const listarPlayers = async (id: number) => {
        try {
            const result = await campaignService.listarPlayersCampanha(id);
            setPlayers(result);
        } catch (e) {
            console.error("Erro ao buscar players", e);
        }
    };

    const listarMagias = () => {
        magicService.listar()
            .then((result) => setListaMagias(result))
            .catch(console.error);
    };

    const listarItens = () => {
        itemService.listar()
            .then((result) => setListaItens(result))
            .catch(console.error);
    };

    useEffect(() => {
        if (campaignId) {
            listarPlayers(Number(campaignId));
        }
    }, [campaignId]);

    // Carrega listas ao montar o componente
    useEffect(() => {
        listarMagias();
        listarItens();
        classService.listar().then(setListaClasses).catch(console.error);
        campaignService.listarCampanha().then(setListaCampanhas).catch(console.error);
    }, []);

    const getNomeClasse = (id?: number) => {
        return listaClasses.find(c => c.id === id)?.name || "—";
    };

    const getNomeCampanha = (id?: number) => {
        return listaCampanhas.find(c => c.id === id)?.name || "—";
    };

    /// Operacoes mochila - Itens
    const listarItensPlayer = async (idPlayer?: number) => {
        if (!idPlayer) return;

        try {
            const result = await tableService.listarItens(idPlayer);
            setItensPlayer(result);
        } catch (e) {
            console.error(e);
        }
    };
    const limparFormularioItem = () => {
        setItemIdSelecionado("");
        setQuantidade(1);
    };


    useEffect(() => {
        if (playerSelecionado) {
            listarItensPlayer(playerSelecionado.id);
            limparFormularioItem();
        }
    }, [playerSelecionado]);

    const adicionarItem = async () => {
        if (!playerSelecionado || !itemIdSelecionado) return;

        setLoadingItem(true);

        const item: PlayerItem = {
            id: null,
            playerId: playerSelecionado.id,
            itemId: Number(itemIdSelecionado),
            campaignId: Number(playerSelecionado.campaignId),
            quantity: quantidade
        };

        try {
            await tableService.saveItem(item);

            toast.success("Item adicionado à mochila!");
            listarItensPlayer(playerSelecionado.id);
            limparFormularioItem();
        } catch (e) {
            toast.error("Erro ao adicionar item");
            console.error(e);
        } finally {
            setLoadingItem(false);
        }
    };

    const atualizarQuantidadeItem = async (item: PlayerItem, novaQuantidade: number) => {
        setLoadingItem(true);

        const payload: PlayerItem = {
            id: Number(item.id),
            playerId: Number(item.playerId),
            itemId: Number(item.itemId),
            campaignId: Number(item.campaignId),
            quantity: Number(novaQuantidade)
        };

        try {
            await tableService.updateItem(payload);

            toast.success("Quantidade atualizada!");
            listarItensPlayer(item.playerId);
        } catch (e) {
            toast.error("Erro ao atualizar quantidade");
            console.error(e);
        } finally {
            setLoadingItem(false);
        }
    };

    const removerItem = async (idPlayerItem?: number) => {
        if (!idPlayerItem) return;

        setLoadingItem(true);

        try {
            await tableService.deleteItemById(idPlayerItem);

            // toast.success("Item removido da mochila!");
            listarItensPlayer(playerSelecionado?.id);
        } catch (e) {
            // toast.error("Erro ao remover item");
            console.error(e);
        } finally {
            setLoadingItem(false);
        }
    };


    /// Operacoes grimorio - Magias

    const listarMagiasPlayer = async (idPlayer?: number) => {
        if (!idPlayer) return;

        try {
            const result = await tableService.listarMagias(idPlayer);
            setMagiasPlayer(result);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        if (playerSelecionado && playerSelecionado?.classPlayerId === 2) {
            listarMagiasPlayer(playerSelecionado.id);
            setMagiaSelecionada("");
        }
    }, [playerSelecionado]);

    const magiaJaExiste = (magicId: number) => {
        return magiasPlayer.some(m => m.magicId === magicId);
    };


    const adicionarMagia = async () => {
        if (!playerSelecionado || !magiaSelecionada) return;

        if (magiaJaExiste(Number(magiaSelecionada))) {
            toast.warning("Essa magia já está no grimório!");
            return;
        }

        setLoadingMagia(true);

        const payload: PlayerMagic = {
            id: null,
            playerId: playerSelecionado.id,
            magicId: Number(magiaSelecionada),
            campaignId: Number(playerSelecionado.campaignId)
        };

        try {
            await tableService.saveMagia(payload);

            toast.success("Magia adicionada ao grimório!");
            listarMagiasPlayer(playerSelecionado.id);
            setMagiaSelecionada("");
        } catch (e) {
            toast.error("Erro ao adicionar magia");
            console.error(e);
        } finally {
            setLoadingMagia(false);
        }
    };

    const removerMagia = async (idPlayerMagic?: number) => {
        if (!idPlayerMagic) return;

        setLoadingMagia(true);

        try {
            await tableService.deleteMagiaById(idPlayerMagic);

            toast.success("Magia removida do grimório!");
            listarMagiasPlayer(playerSelecionado?.id);
        } catch (e) {
            toast.error("Erro ao remover magia");
            console.error(e);
        } finally {
            setLoadingMagia(false);
        }
    };

    const [magiaDetalhe, setMagiaDetalhe] = useState<any | null>(null);
    const [fechandoDetalhe, setFechandoDetalhe] = useState(false);

    const fecharDetalheMagia = () => {
        setFechandoDetalhe(true);

        setTimeout(() => {
            setMagiaDetalhe(null);
            setFechandoDetalhe(false);
        }, 300);
    };








    return (
        <>
            <div>
                <h3 className="pb-2">Mesa - {getNomeCampanha(Number(campaignId))}</h3>

                <Modal
                    show={showGerenciar}
                    onHide={() => setShowGerenciar(false)}
                    size="lg"
                    centered
                >
                    <Modal.Header closeButton>
                        <Modal.Title>
                            <i className="bi bi-person-badge me-2"></i>
                            {playerSelecionado?.nameCharacter}
                        </Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        {/* Mochila */}
                        <Card className="mb-4 rpg-card">
                            <Card.Body>
                                <Card.Title className="rpg-title">
                                    <i className="bi bi-backpack me-2"></i>
                                    Mochila
                                </Card.Title>

                                <Row className="mb-3">
                                    <Col md={6}>
                                        <Form.Select
                                            value={itemIdSelecionado}
                                            onChange={e => setItemIdSelecionado(Number(e.target.value))}
                                        >
                                            <option value="">Selecione um item</option>
                                            {listaItens.map(item => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Col>

                                    <Col md={3}>
                                        <Form.Control
                                            type="number"
                                            min={1}
                                            value={quantidade}
                                            onChange={e => setQuantidade(Number(e.target.value))}
                                        />
                                    </Col>

                                    <Col md={3}>
                                        <Button
                                            variant="primary"
                                            className="w-100"
                                            disabled={loadingItem}
                                            onClick={adicionarItem}
                                        >
                                            <i className="bi bi-plus-circle"></i>
                                        </Button>
                                    </Col>
                                </Row>

                                <Table striped hover responsive>
                                    <thead>
                                        <tr>
                                            <th>Item</th>
                                            <th>Qtd</th>
                                            <th className="text-end">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {itensPlayer.map(item => {
                                            const itemInfo = listaItens.find(i => i.id === item.itemId);

                                            return (
                                                <tr key={item.id}>
                                                   
                                                    <td
                                                        className="item-nome-click"
                                                        onClick={() => {
                                                            setItemSelecionado(itemInfo);
                                                            setMostrarDescricaoItem(true);
                                                        }}
                                                    >
                                                        {itemInfo?.name}
                                                    </td>

                                                    <td style={{ width: 120 }}>
                                                        <Form.Control
                                                            type="number"
                                                            min={1}
                                                            value={item.quantity}
                                                            onClick={(e) => e.stopPropagation()}
                                                            onChange={e =>
                                                                atualizarQuantidadeItem(item, Number(e.target.value))
                                                            }
                                                        />
                                                    </td>
                        
                                                    <td className="text-end">
                                                        <Button
                                                            size="sm"
                                                            variant="outline-danger"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                removerItem(item.id);
                                                            }}
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </Table>

                                {mostrarDescricaoItem && itemSelecionado && (
                                    <div className="item-descricao-panel open">
                                        <div className="item-descricao-card">
                                            <div className="item-descricao-header">
                                                <div>
                                                    <h5>{itemSelecionado.name}</h5>
                                                    <small className="item-category">
                                                        {itemSelecionado.category || "Sem categoria"}
                                                    </small>
                                                </div>
                                                <button
                                                    className="btn-close"
                                                    onClick={() => setMostrarDescricaoItem(false)}
                                                />
                                            </div>

                                            <div className="item-descricao-body">
                                                <p>{itemSelecionado.description || "Sem descrição."}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}



                            </Card.Body>
                        </Card>

                        {/* Grimório – somente mago */}
                        {playerSelecionado?.classPlayerId === 2 && (
                            <Card className="mt-4 rpg-card grimorio-card">
                                <Card.Body>
                                    <Card.Title className="rpg-title">
                                        <i className="bi bi-book me-2"></i>
                                        Grimório
                                    </Card.Title>

                                    {/* Adicionar magia */}
                                    <Row className="mb-3">
                                        <Col md={9}>
                                            <Form.Select
                                                value={magiaSelecionada}
                                                onChange={e => setMagiaSelecionada(Number(e.target.value))}
                                            >
                                                <option value="">Selecione uma magia</option>
                                                {listaMagias.map(magia => (
                                                    <option key={magia.id} value={magia.id}>
                                                        {magia.name}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Col>

                                        <Col md={3}>
                                            <Button
                                                className="w-100"
                                                variant="primary"
                                                disabled={loadingMagia}
                                                onClick={adicionarMagia}
                                            >
                                                <i className="bi bi-plus-circle"></i>
                                            </Button>
                                        </Col>
                                    </Row>

                                    {/* Lista de magias */}
                                    <Table striped hover responsive>
                                        <thead>
                                            <tr>
                                                <th>Magia</th>
                                                <th className="text-end">Ações</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {magiasPlayer.map(magia => (
                                                <tr
                                                    key={magia.id}
                                                    className="magic-row"
                                                    onClick={() =>
                                                        setMagiaDetalhe(
                                                            listaMagias.find(m => m.id === magia.magicId)
                                                        )
                                                    }
                                                >
                                                    <td>
                                                        {listaMagias.find(m => m.id === magia.magicId)?.name}
                                                    </td>

                                                    <td className="text-end">
                                                        <Button
                                                            size="sm"
                                                            variant="outline-danger"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                removerMagia(magia.id);
                                                            }}
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>

                                    {/* PAINEL DE DESCRIÇÃO */}
                                    {magiaDetalhe && (
                                        <div className={`magic-detail ${fechandoDetalhe ? "closing" : ""}`}>
                                            <h4>{magiaDetalhe.name}</h4>

                                            <span className="magic-meta">
                                                {magiaDetalhe.school} • Nível {magiaDetalhe.level}
                                            </span>

                                            <p>{magiaDetalhe.description}</p>

                                            <Button
                                                size="sm"
                                                variant="outline-light"
                                                onClick={fecharDetalheMagia}
                                            >
                                                Fechar
                                            </Button>
                                        </div>
                                    )}

                                </Card.Body>
                            </Card>
                        )}
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowGerenciar(false)}>
                            Fechar
                        </Button>
                    </Modal.Footer>
                </Modal>




                <Row>
                    {players.map(player => (
                        <Col md={4} key={player.id} className="mb-3">
                            <Card className="rpg-card">
                                <Card.Body>
                                    <Card.Title className="text-white">{player.nameCharacter}</Card.Title>

                                    <Card.Text className="text-white">
                                        Classe: {getNomeClasse(player.classPlayerId)}
                                    </Card.Text>

                                    <Button
                                        variant="outline-primary"
                                        onClick={() => {
                                            setPlayerSelecionado(player);
                                            setShowGerenciar(true);
                                        }}
                                    >
                                        <i className="bi bi-gear me-2"></i>
                                        Gerenciar Player
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

            </div>

        </>
    );
}

export default TableComponent;