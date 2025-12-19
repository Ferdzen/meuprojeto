import React, { useEffect, useState } from "react";
import type { User } from "../model/User";
import { ErrorMessage } from "@hookform/error-message";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import userService from "../service/UserService";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import "./User.css"


type UserForm = {
    username: string;
    email: string;
    password: string;
    phone: string;
};

const UserComponent: React.FC<{}> = ({ }) => {

    const { id } = useParams();
    const [lista, setLista] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<UserForm>();

    // Operacao listar*/
    const listar = async () => {
        try {
            const result = await userService.listar();
            setLista(result);
        } catch (err) {
            toast.error("Erro ao carregar usuários");
            console.error(err);
        }
    };

    // Operacao salvar
    const salvar = async (data: UserForm) => {
        setLoading(true);

        const user: User = {
            id: id ? Number(id) : null,
            username: data.username,
            email: data.email,
            password: data.password,
            phone: data.phone
        };

        try {
            await userService.save(user);
            toast.success("Usuário cadastrado com sucesso!");
            reset();
            listar();
        } catch (err) {
            toast.error("Erro ao cadastrar usuário");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        listar();

        if (id) {
            console.log("Editar usuário:", id);
        }
    }, [id]);


    return (
        <div className="container user-page">
            <h3>Cadastro de Usuários</h3>

            <form className="row g-3 user-form" onSubmit={handleSubmit(salvar)}>

                <div className="col-12">
                    <label className="form-label">Nome</label>
                    <input
                        type="text"
                        className="form-control"
                        {...register("username", {
                            required: "O nome é obrigatório",
                            minLength: {
                                value: 5,
                                message: "Mínimo de 5 caracteres"
                            }
                        })}
                    />
                    <ErrorMessage errors={errors} name="username" as="span" className="text-danger" />
                </div>

                <div className="col-12">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        {...register("email", {
                            required: "O email é obrigatório"
                        })}
                    />
                    <ErrorMessage errors={errors} name="email" as="span" className="text-danger" />
                </div>

                <div className="col-12">
                    <label className="form-label">Telefone</label>
                    <input
                        type="text"
                        className="form-control"
                        {...register("phone")}
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">Senha</label>
                    <input
                        type="password"
                        className="form-control"
                        {...register("password", {
                            required: "A senha é obrigatória"
                        })}
                    />
                    <ErrorMessage errors={errors} name="password" as="span" className="text-danger" />
                </div>

                <div className="col-12 d-flex align-items-center gap-2">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? "Salvando..." : "Cadastrar"}
                    </button>

                    {loading && <LoaderCircle className="rotate_loading" />}
                </div>
            </form>

            <div className="user-list">
                <h3>Usuários Cadastrados</h3>

                <table className="table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Telefone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lista.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    );
};

export default UserComponent;