import './Login.css'
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import userService from "../service/UserService";
import { LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

type FormData = {
    email: string;
    nome?: string;
    telefone?: string;
    senha: string;
};


const LoginComponent: React.FC = () => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        reset,
        clearErrors,
        formState: { errors },
    } = useForm<FormData>();

    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    // LOGIN
    const login = async (data: FormData) => {
        setLoading(true);
        setError(false);

        try {
            const result = await userService.login(data.email, data.senha);

            if (!result || !result.token) {
                throw new Error("Login inválido");
            }

            localStorage.setItem("token", result.token);
            localStorage.setItem("userId", result.userId);
            localStorage.setItem("username", result.username);

            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    // REGISTRO
    const registerUser = async (data: FormData) => {
        setLoading(true);
        setError(false);

        try {
            await userService.register({
                username: data.nome!,
                email: data.email,
                password: data.senha,
                phone: data.telefone,
                id: undefined
            });

            // após cadastro, volta para login
            setIsRegister(false);
            reset();
        } catch (err) {
            console.error(err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    // limpa erros ao trocar login/registro
    useEffect(() => {
        clearErrors();
        reset();
        setError(false);
    }, [isRegister]);

    return (

        <div className="login-background">
            <div className="login-card">
                <form onSubmit={handleSubmit(isRegister ? registerUser : login)}>
                    <h3 className="mb-3 text-center">
                        {isRegister ? "Criar Conta" : "Login do Sistema"}
                    </h3>

                    {loading && <LoaderCircle className="rotate_loading d-block mx-auto mb-3" />}

                    {error && (
                        <div className="alert alert-danger">
                            {isRegister
                                ? "Erro ao cadastrar usuário."
                                : "Usuário e/ou senha incorretos."}
                        </div>
                    )}

                    {/* EMAIL */}
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            {...register("email", {
                                required: "O email é obrigatório",
                            })}
                        />
                        <small className="text-danger">{errors.email?.message}</small>
                    </div>

                    {/* NOME (registro) */}
                    {isRegister && (
                        <div className="mb-3">
                            <label className="form-label">Nome</label>
                            <input
                                type="text"
                                className="form-control"
                                {...register("nome", {
                                    required: "O nome é obrigatório",
                                })}
                            />
                            <small className="text-danger">{errors.nome?.message}</small>
                        </div>
                    )}

                    {/* TELEFONE (registro) */}
                    {isRegister && (
                        <div className="mb-3">
                            <label className="form-label">Telefone</label>
                            <input
                                type="tel"
                                className="form-control"
                                {...register("telefone", {
                                    required: "O telefone é obrigatório",
                                })}
                            />
                        </div>
                    )}

                    {/* SENHA */}
                    <div className="mb-3">
                        <label className="form-label">Senha</label>
                        <input
                            type="password"
                            className="form-control"
                            {...register("senha", {
                                required: "A senha é obrigatória",
                            })}
                        />
                        <small className="text-danger">{errors.senha?.message}</small>
                    </div>

                    <button type="submit" className="btn btn-danger w-100" disabled={loading}>
                        {isRegister ? "Criar Conta" : "Entrar"}
                    </button>

                    {/* SWITCH */}
                    <div className="text-center mt-3">
                        <button
                            type="button"
                            className="btn"
                            onClick={() => setIsRegister(!isRegister)}
                        >
                            {isRegister
                                ? "Já tem conta? Entrar"
                                : "Não tem conta? Cadastre-se"}
                        </button>
                    </div>
                </form>

            </div>

        </div>

    );
};

export default LoginComponent;