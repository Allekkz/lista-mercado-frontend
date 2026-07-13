import { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";


export default function Register() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function handleRegister(event) {
        event.preventDefault();
        setErro("");
        setCarregando(true);

        try {

            const dadosUsuario = { nome, email, senha };

            await api.post("/usuarios/register", dadosUsuario);
            alert("Conta criada com sucesso");

            navigate("/home");

        } catch (error) {
            const respostaErro = error.response?.data?.erro;

            // Se for um objeto (Zod), extrai a primeira mensagem de erro. Se for string, usa ela direto.
            const mensagemTexto = typeof respostaErro === "object"
                ? Object.values(respostaErro).map(campo => campo._errors?.[0]).filter(Boolean).join(", ")
                : respostaErro || "Erro ao criar conta, tente novamente";

            setErro(mensagemTexto);

            setTimeout(() => setErro(""), 3000);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="bg-[#003e58] flex flex-col items-center justify-center h-screen ">
            {erro && <div className="fixed bottom-4 right-4 bg-red-400 p-2 rounded-sm text-white">{erro}</div>}
            <form onSubmit={handleRegister} className="bg-white flex flex-col items-center p-10 rounded-sm gap-4">

                <h2 className="text-2xl font-bold">Criar conta</h2>

                <div className="flex flex-col">
                    <label>Nome</label>
                    <input
                        className="p-2 border border-1 rounded-sm outline-none w-64"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    ></input>
                </div>

                <div className="flex flex-col">
                    <label>E-mail</label>
                    <input
                        className="p-2 border border-1 rounded-sm outline-none w-64"
                        type="text"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    ></input>
                </div>

                <div className="flex flex-col">
                    <label>Senha</label>
                    <input
                        className="p-2 border border-1 rounded-sm outline-none w-64"
                        type="password"
                        required
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    ></input>
                </div>

                <button
                    className="bg-[#003e58] text-white p-2 rounded-sm w-full cursor-pointer"
                    type="submit"
                    disabled={carregando}

                >
                    {carregando ? "cadastrando" : "Registrar"}
                </button>
                <div className="flex gap-1">
                    <p>Já tem uma conta?</p>
                    <a className="text-[#003e58]" href="/">Fazer login</a>
                </div>
            </form>
        </div>
    )
}