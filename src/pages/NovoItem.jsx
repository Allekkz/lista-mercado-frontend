import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";


export default function NovoItem() {
    const [nome, setNome] = useState("");

    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function handleCriar(event) {
        event.preventDefault();
        setErro("");
        setCarregando(true);

        try {
            const dados = { nome };
            await api.post("/itens/register", dados);
            alert("Item criado com sucesso");

            navigate("/home");
        } catch (error) {
            const respostaErro = error.response?.data?.erro;

            // Se for um objeto (Zod), extrai a primeira mensagem de erro. Se for string, usa ela direto.
            const mensagemTexto = typeof respostaErro === "object"
                ? Object.values(respostaErro).map(campo => campo._errors?.[0]).filter(Boolean).join(", ")
                : respostaErro || "Erro ao adicionar item, tente novamente";

            setErro(mensagemTexto);

            setTimeout(() => setErro(""), 3000);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="bg-[#003e58] flex flex-col items-center justify-center h-screen ">
            {erro && <div className="fixed bottom-4 right-4 bg-red-400 p-2 rounded-sm text-white">{erro}</div>}
            <form onSubmit={handleCriar} className="bg-white flex flex-col items-center p-10 rounded-sm gap-4">

                <h2 className="text-2xl font-bold">Adicionar Item</h2>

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

                <div className="w-full flex flex-col gap-1">
                    <button
                        className="bg-[#003e58] text-white p-2 rounded-sm w-full cursor-pointer"
                        type="submit"
                        disabled={carregando}

                    >
                        {carregando ? "Adicionando" : "Adicionar"}
                    </button>
                    <button
                        className="bg-red-500 text-white p-2 rounded-sm w-full cursor-pointer"
                        type="button"
                        onClick={() => navigate("/home")}
                        disabled={carregando}

                    >
                        {carregando ? "Voltando" : "Voltar"}
                    </button>
                </div>
            </form>
        </div>
    )
}