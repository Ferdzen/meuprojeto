import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserComponent from '../controller/UserComponent';

describe('UserComponent', () => {
    it('deve renderizar o título da página', () => {
        render(<UserComponent />);

        expect(
            screen.getByText(/Cadastro de Usuários/i)
        ).toBeInTheDocument();
    });



    it('deve permitir digitar nos campos', async () => {
        render(<UserComponent />);

        const nomeInput = screen.getByLabelText(/Nome/i);

        await userEvent.type(nomeInput, 'Fernanda');

        expect(nomeInput).toHaveValue('Fernanda');
    });


    it('deve renderizar o botão cadastrar', () => {
        render(<UserComponent />);

        expect(
            screen.getByRole('button', { name: /Cadastrar/i })
        ).toBeInTheDocument();
    });

    jest.mock('../service/UserService', () => ({
        listar: jest.fn().mockResolvedValue([]),
        save: jest.fn(),
    }));


});
