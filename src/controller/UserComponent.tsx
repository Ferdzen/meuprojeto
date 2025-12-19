import React, { useEffect, useState } from "react";
import type { User } from "../model/User";
import { ErrorMessage } from "@hookform/error-message";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import userService from "../service/UserService";
import { LoaderCircle } from "lucide-react";

const UserComponent: React.FC<{}> = ({ }) => {

    const { register, handleSubmit, formState: {errors} } = useForm(); 

    const [lista, setLista] = useState<User[]>([]);

    const [inputEmail, setEmail] = useState('');
    const [inputUsername, setUsername] = useState('');
    const [inputPassword, setPassword] = useState('');
    const [inputFone, setFone] = useState('');

    const { id } = useParams();

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            console.log(id);
            //chamada para API para carregar o usuário
        } else {
            console.log('id não econtrado');
        }
    }, [id]);

    const salvar = async () => {
        setLoading(true);

        const user = {
            id: null,
            username: inputUsername,
            email: inputEmail,
            password: inputPassword,
            phone: inputFone
        } as User;

        userService.save(user).then(result => {
            console.log(result);
            setSuccess(true);
            setLoading(false);
        }, error => {
            console.log(error);
            setLoading(false);
            setError(true);            
        });
    }

    const listar = () => {
        console.log('listar');
        userService.listar().then(result => {
            console.log("resultado: ", result);
            setLista(result);
        }, error => {
            console.log(error);
        })
    }


    useEffect(() =>{
        listar();
        console.log(errors)
    }, [errors]);


    return (
        <div>

            <h3>Cadastro de Usuários</h3>
            <form className="row g-3" onSubmit={handleSubmit(salvar)}>

                {loading && <LoaderCircle className="rotate_loading" />}
                {success && <label className="success-message">Usuário Cadastrado com sucesso!</label>}
                {error && <label className="error-message">Erro ao cadastrar o usuário!</label>}

                <label className="error-message">
                    <ErrorMessage errors={errors} name="inputEmail" />
                    <ErrorMessage errors={errors} name="inputUsername" />
                </label>


                <div className="col-12">
                    <label className="form-label">Nome</label>
                    <input type="text" className="form-control" id="inputUsername"
                        {...register("inputUsername", {
                            required: 'O campo nome precisa ser preenchido.'
                            , minLength: { value: 5, message: 'O campo deve ser maior que 5 caracteres' },
                        })}
                        value={inputUsername}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className="col-12">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" id="inputEmail"
                    {...register("inputEmail", {
                            required: 'O campo email precisa ser preenchido.'
                            , minLength: { value: 5, message: 'O campo deve ser maior que 5 caracteres' },
                        })}
                        value={inputEmail}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="col-12">
                    <label className="form-label">Telefone</label>
                    <input type="number" className="form-control" id="inputFone"
                        value={inputFone}
                        onChange={(e) => setFone(e.target.value)}
                    />
                </div>
                <div className="col-12">
                    <label className="form-label">Senha</label>
                    <input type="password" className="form-control" id="inputPassword"
                        value={inputPassword}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div className="col-12">
                    <button type="submit" className="btn btn-primary">Cadastrar</button>
                </div>
            </form>

            <div className="mt-4">
                <h3>Lista de Usuários Cadastrados</h3>
                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Username</th>
                            <th scope="col">Email</th>
                            <th scope="col">Telefone</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            lista?.map(user => {
                                return (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phone}</td>
                                        
                                    </tr>
                                )
                            })
                        }
                    </tbody>


                </table>
            </div>

         </div>           
        
    );

}

export default UserComponent;