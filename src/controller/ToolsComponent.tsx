import { LoaderCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { Magic } from "../model/Magic";
import type { Item } from "../model/Item";

import "./Tools.css";

import magicService from "../service/MagicService";
import itemService from "../service/ItemService";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";
import { toast } from "sonner";
import { Col, Modal, Row } from "react-bootstrap";



const ToolsComponent: React.FC<{}> = ({ }) => {

    ///// OPERACOES DE ITENS

    const [showItemModal, setShowItemModal] = useState(false);
    const [showDeleteItem, setShowDeleteItem] = useState(false);
    const [itemSelecionado, setItemSelecionado] = useState<any>(null);
    const [modoEdicaoItem, setModoEdicaoItem] = useState(false);

    // filtros
    const [filtroNomeItem, setFiltroNomeItem] = useState("");
    const [filtroCategoria, setFiltroCategoria] = useState("");

    // Form Itens
    const {
        register: registerItem,
        handleSubmit: handleSubmitItem,
        reset: resetItem
    } = useForm();

    const [listaMagias, setListaMagias] = useState<Magic[]>([]);
    const [listaItens, setListaItens] = useState<Item[]>([]);

    const [loading, setLoading] = useState(false);

    // Carrega listas ao montar o componente
    useEffect(() => {
        listarMagias();
        listarItens();
    }, []);

    const listarItens = () => {
        itemService.listar()
            .then((result) => setListaItens(result))
            .catch(console.error);
    };

    const itensFiltrados = listaItens.filter(item =>
        item.name.toLowerCase().includes(filtroNomeItem.toLowerCase()) &&
        item.category.toLowerCase().includes(filtroCategoria.toLowerCase())
    );

    const editarItem = (item: any) => {
        setItemSelecionado(item);
        setModoEdicaoItem(true);

        resetItem({
            inputNomeItem: item.name,
            inputDescriptionItem: item.description,
            inputCategory: item.category,
            inputPrice: item.price
        });
    };

    const limparFormularioItem = () => {
        setModoEdicaoItem(false);
        setItemSelecionado(null);

        resetItem({
            inputNomeItem: "",
            inputDescriptionItem: "",
            inputCategory: "",
            inputPrice: ""
        });
    };

    // Salvar Item
    const salvarItem = async (data: any) => {
        const item: Item = {
            id: modoEdicaoItem ? data?.id : null,
            name: data.inputNomeItem,
            description: data.inputDescriptionItem,
            category: data.inputCategory,
            price: Number(data.inputPrice),
        };

        try {
            setLoading(true);

            if (modoEdicaoItem && itemSelecionado) {
                await itemService.update(item, itemSelecionado.id);
                toast.success("Item atualizado com sucesso!");
            } else {
                await itemService.save(item);
                toast.success("Item cadastrado com sucesso!");
            }

            listarItens();
            limparFormularioItem();
        } catch (err) {
            toast.error("Erro ao salvar item");
        } finally {
            setLoading(false);
        }
    };

    // Excluir Item
    const excluirItem = async () => {
        try {
            setLoading(true);
            await itemService.deleteById(itemSelecionado.id);

            toast.success("Item excluído com sucesso!");
            setShowDeleteItem(false);

            listarItens();
            limparFormularioItem();
        } catch (e) {
            toast.error("Erro ao excluir item");
        } finally {
            setLoading(false);
        }
    };

    //// OPERACOES DE MAGIAS

    const [modoEdicaoMagia, setModoEdicaoMagia] = useState(false);
    const [magiaSelecionada, setMagiaSelecionada] = useState<Magic | null>(null);
    const [showDeleteMagia, setShowDeleteMagia] = useState(false);

    const [filtroNomeMagia, setFiltroNomeMagia] = useState("");
    const [filtroEscola, setFiltroEscola] = useState("");
    const [filtroNivel, setFiltroNivel] = useState("");

    const listarMagias = () => {
        magicService.listar()
            .then((result) => setListaMagias(result))
            .catch(console.error);
    };

    const magiasFiltradas = listaMagias.filter(m =>
        m.name.toLowerCase().includes(filtroNomeMagia.toLowerCase()) &&
        m.schoolMagic.toLowerCase().includes(filtroEscola.toLowerCase()) &&
        (filtroNivel === "" || Number(m.level) === Number(filtroNivel))
    );

    const limparFormularioMagia = () => {
        setModoEdicaoMagia(false);
        setMagiaSelecionada(null);
        resetMagic({
            id: null,
            inputNome: "",
            inputSchoolMagic: "",
            inputDescription: "",
            inputLevel: "",
            inputComponents: "",
            inputCastingTime: "",
            inputRangeMagic: "",
            inputDuration: "",
        });
    };



    // Form Magias
    const {
        register: registerMagic,
        handleSubmit: handleSubmitMagic,
        reset: resetMagic
    } = useForm();

    // Salvar Magia
    const salvarMagia = async (data: any) => {
        try {
            setLoading(true);

            const magic: Magic = {
                id: modoEdicaoMagia ? magiaSelecionada?.id : null,
                name: data.inputNome,
                schoolMagic: data.inputSchoolMagic,
                description: data.inputDescription,
                level: data.inputLevel,
                components: data.inputComponents,
                castingTime: data.inputCastingTime,
                range: data.inputRangeMagic,
                duration: data.inputDuration,
            };

            if (modoEdicaoMagia && magiaSelecionada) {
                await magicService.update(magic, magiaSelecionada.id);
                toast.success("Magia atualizada com sucesso!");
            } else {
                await magicService.save(magic);
                toast.success("Magia cadastrada com sucesso!");
            }

            listarMagias();
            limparFormularioMagia();

        } catch (e) {
            toast.error("Erro ao salvar magia");
        } finally {
            setLoading(false);
        }
    };


    const excluirMagia = async () => {
        if (!magiaSelecionada) return;

        try {
            setLoading(true);

            await magicService.deleteById(magiaSelecionada.id);

            toast.success("Magia excluída com sucesso!");
            setShowDeleteMagia(false);

            listarMagias();
            limparFormularioMagia();

        } catch (e) {
            toast.error("Erro ao excluir magia");
        } finally {
            setLoading(false);
        }
    };






    return (
        <>
            <Modal
                show={showItemModal}
                onHide={() => {
                    setShowItemModal(false);
                    setModoEdicaoItem(false);
                    setItemSelecionado(null);
                    resetItem();
                }}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        <i className={`bi ${modoEdicaoItem ? "bi-pencil" : "bi-box-seam"} me-2`} />
                        {modoEdicaoItem ? "Editar Item" : "Novo Item"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form onSubmit={handleSubmitItem(salvarItem)}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <Form.Control {...registerItem("inputNomeItem", { required: true })} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Descrição</Form.Label>
                            <Form.Control {...registerItem("inputDescriptionItem")} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Categoria</Form.Label>
                            <Form.Control {...registerItem("inputCategory")} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Preço</Form.Label>
                            <Form.Control type="number" {...registerItem("inputPrice")} />
                        </Form.Group>

                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="secondary" onClick={() => setShowItemModal(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit" variant="primary" disabled={loading}>
                                {modoEdicaoItem ? "Salvar" : "Cadastrar"}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>

            {/** MODAL DE DELETE ITEM */}
            <Modal
                show={showDeleteItem}
                onHide={() => setShowDeleteItem(false)}
                centered
                backdrop="static"
            >
                <Modal.Header closeButton>
                    <Modal.Title className="text-danger">
                        <i className="bi bi-exclamation-triangle me-2"></i>
                        Confirmar Exclusão
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    Deseja excluir o item <strong>{itemSelecionado?.name}</strong>?
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteItem(false)}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={excluirItem}>
                        Excluir
                    </Button>
                </Modal.Footer>
            </Modal>

            {/** MODAL DE DELETE MAGIA */}
            <Modal show={showDeleteMagia} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="text-danger">
                        <i className="bi bi-exclamation-triangle me-2"></i>
                        Confirmar Exclusão
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    Deseja realmente excluir a magia
                    <strong> {magiaSelecionada?.name}</strong>?
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteMagia(false)}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={excluirMagia}>
                        Excluir
                    </Button>
                </Modal.Footer>
            </Modal>


            <Tabs
                defaultActiveKey="itens"
                id="tabs-ferramentas"
                className="mb-4"
                fill
            >
                {/* ABA ITENS */}
                <Tab
                    eventKey="itens"
                    title={
                        <>
                            <i className="bi bi-box-seam me-2"></i>
                            Itens
                        </>
                    }
                >
                    {/* Conteúdo Itens */}
                    <Card className="mb-4 rpg-card">
                        <Card.Body className="rpg-form">
                            <Card.Title className="rpg-section-title">
                                Cadastro de Itens
                            </Card.Title>

                            {modoEdicaoItem && (
                                <div className="rpg-editing-badge">
                                    <i className="bi bi-pencil-square me-2"></i>
                                    Editando item
                                </div>
                            )}

                            <Form onSubmit={handleSubmitItem(salvarItem)}>
                                {loading && <LoaderCircle className="rotate_loading mb-3" />}

                                <Form.Group className="mb-3">
                                    <Form.Label>Nome</Form.Label>
                                    <Form.Control
                                        {...registerItem("inputNomeItem", { required: "Nome obrigatório" })}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Descrição</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        {...registerItem("inputDescriptionItem", { required: "Descrição obrigatória" })}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Categoria</Form.Label>
                                    <Form.Control {...registerItem("inputCategory")} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Preço</Form.Label>
                                    <Form.Control
                                        type="number"
                                        {...registerItem("inputPrice", { required: "Preço obrigatório" })}
                                    />
                                </Form.Group>

                                <Button type="submit" variant="primary" disabled={loading}>
                                    {modoEdicaoItem ? (
                                        <>
                                            <i className="bi bi-pencil-square me-2"></i>
                                            Atualizar Item
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-plus-circle me-2"></i>
                                            Cadastrar Item
                                        </>
                                    )}
                                </Button>


                            </Form>
                        </Card.Body>
                    </Card>

                    {/* Lista de Itens */}
                    <Card className="rpg-card">
                        <Card.Body>
                            <Card.Title className="rpg-section-title">Lista de Itens</Card.Title>

                            <Row className="mb-3 rpg-filters">
                                <Col md={6}>
                                    <Form.Control
                                        placeholder="Filtrar por nome"
                                        value={filtroNomeItem}
                                        onChange={e => setFiltroNomeItem(e.target.value)}
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Control
                                        placeholder="Filtrar por categoria"
                                        value={filtroCategoria}
                                        onChange={e => setFiltroCategoria(e.target.value)}
                                    />
                                </Col>
                            </Row>

                            <Table striped hover responsive className="rpg-table">
                                <thead>
                                    <tr>
                                        <th>Nome</th>
                                        <th>Categoria</th>
                                        <th>Preço</th>
                                        <th className="text-end">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {itensFiltrados.map(item => (
                                        <tr key={item.id}>
                                            <td>{item.name}</td>
                                            <td>{item.category}</td>
                                            <td>{item.price}</td>
                                            <td className="text-end">
                                                <Button
                                                    size="sm"
                                                    variant="outline-warning"
                                                    className="me-2"
                                                    onClick={() => editarItem(item)}

                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline-danger"
                                                    onClick={() => {
                                                        setItemSelecionado(item);
                                                        setShowDeleteItem(true);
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
                </Tab>

                {/* ABA MAGIAS */}
                <Tab
                    eventKey="magias"
                    title={
                        <>
                            <i className="bi bi-magic me-2"></i>
                            Magias
                        </>
                    }
                >
                    {/* Conteúdo Magias */}
                    <Card className="mb-4 rpg-card">
                        <Card.Body className="rpg-form">
                            <Card.Title className="rpg-section-title">
                                Cadastro de Magias
                            </Card.Title>

                            {modoEdicaoMagia && (
                                <div className="rpg-editing-badge">
                                    <i className="bi bi-pencil-square me-2"></i>
                                    Editando magia
                                </div>
                            )}

                            <Form onSubmit={handleSubmitMagic(salvarMagia)}>
                                {loading && <LoaderCircle className="rotate_loading mb-3" />}

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Nome</Form.Label>
                                            <Form.Control
                                                {...registerMagic("inputNome", { required: "Nome obrigatório" })}
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Escola</Form.Label>
                                            <Form.Control
                                                {...registerMagic("inputSchoolMagic", { required: "Escola obrigatória" })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Nível</Form.Label>
                                            <Form.Control type="number" {...registerMagic("inputLevel")} />
                                        </Form.Group>
                                    </Col>

                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Alcance</Form.Label>
                                            <Form.Control {...registerMagic("inputRangeMagic")} />
                                        </Form.Group>
                                    </Col>

                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Duração</Form.Label>
                                            <Form.Control {...registerMagic("inputDuration")} />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Descrição</Form.Label>
                                    <Form.Control as="textarea" rows={3} {...registerMagic("inputDescription")} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Componentes</Form.Label>
                                    <Form.Control {...registerMagic("inputComponents")} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Tempo de Casting</Form.Label>
                                    <Form.Control {...registerMagic("inputCastingTime")} />
                                </Form.Group>

                                <Button type="submit" variant="primary" disabled={loading}>
                                    {modoEdicaoMagia ? (
                                        <>
                                            <i className="bi bi-save me-2"></i>
                                            Salvar Alterações
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-plus-circle me-2"></i>
                                            Cadastrar Magia
                                        </>
                                    )}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>


                    {/* Lista de Magias */}
                    <Card className="rpg-card">
                        <Card.Body>
                            <Card.Title className="rpg-section-title">
                                Lista de Magias
                            </Card.Title>

                            <Row className="mb-3 rpg-filters">
                                <Col md={4}>
                                    <Form.Control
                                        placeholder="Filtrar por nome"
                                        value={filtroNomeMagia}
                                        onChange={e => setFiltroNomeMagia(e.target.value)}
                                    />
                                </Col>
                                <Col md={4}>
                                    <Form.Control
                                        placeholder="Filtrar por escola"
                                        value={filtroEscola}
                                        onChange={e => setFiltroEscola(e.target.value)}
                                    />
                                </Col>
                                <Col md={4}>
                                    <Form.Control
                                        type="number"
                                        placeholder="Nível"
                                        value={filtroNivel}
                                        onChange={e => setFiltroNivel(e.target.value)}
                                    />
                                </Col>
                            </Row>

                            <Table striped hover responsive className="rpg-table">
                                <thead>
                                    <tr>
                                        <th>Nome</th>
                                        <th>Escola</th>
                                        <th>Nível</th>
                                        <th>Casting</th>
                                        <th>Duração</th>
                                        <th className="text-end">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {magiasFiltradas.map(m => (
                                        <tr key={m.id}>
                                            <td>{m.name}</td>
                                            <td>{m.schoolMagic}</td>
                                            <td>{m.level}</td>
                                            <td>{m.castingTime}</td>
                                            <td>{m.duration}</td>
                                            <td className="text-end rpg-table-actions">
                                                <Button
                                                    size="sm"
                                                    variant="outline-warning"
                                                    className="me-2"
                                                    onClick={() => {
                                                        setMagiaSelecionada(m);
                                                        setModoEdicaoMagia(true);

                                                        resetMagic({
                                                            inputNome: m.name,
                                                            inputSchoolMagic: m.schoolMagic,
                                                            inputDescription: m.description,
                                                            inputLevel: m.level,
                                                            inputComponents: m.components,
                                                            inputCastingTime: m.castingTime,
                                                            inputRangeMagic: m.range,
                                                            inputDuration: m.duration
                                                        });
                                                    }}

                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline-danger"
                                                    onClick={() => {
                                                        setMagiaSelecionada(m);
                                                        setShowDeleteMagia(true);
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
                </Tab>
            </Tabs>



        </>
    );
}

export default ToolsComponent;