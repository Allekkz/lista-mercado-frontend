import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Importe o useNavigate
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import ItemCard from "../components/ItemCard";

export default function Home() {
    const { token, logout } = useAuth();
    const [itens, setItens] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    
    const navigate = useNavigate(); // Instanciando o hook de navegação

    async function buscarItens() {
        try {
            setCarregando(true);
            const resposta = await api.get("/itens/listar", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setItens(resposta.data);
        } catch (error) {
            setErro("Não foi possível carregar os itens: " + error.message);
        } finally {
            setCarregando(false);
        }
    }

    async function handleDeletar(id) {
        const confirmar = window.confirm("Deseja realmente deletar este item?");
        if (!confirmar) return;

        try {
            await api.delete(`/itens/deletar/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setItens((itensAnteriores) => itensAnteriores.filter(item => item.id !== id));
            alert("Item deletado com sucesso!");
        } catch (error) {
            alert("Erro ao deletar item: " + (error.response?.data?.erro || error.message));
        }
    }

    useEffect(() => {
        if (token) {
            buscarItens();
        } else {
            setCarregando(false);
        }
    }, [token]);

    return (
        <div className="bg-[#003e58] min-h-screen flex flex-col font-sans relative">
            {/* Header / Barra de Navegação Superior */}
            <header className="bg-[#002b3d] border-b border-[#004e6e] px-6 py-4 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🛍️</span>
                    <h1 className="text-white text-xl font-extrabold tracking-wide">Minha Loja</h1>
                </div>
                <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-sm text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                    Sair
                </button>
            </header>

            {/* Conteúdo Principal Centralizado */}
            <main className="flex-1 p-6 flex flex-col items-center justify-start max-w-2xl w-full mx-auto mt-2 pb-24">
                
                {/* Caixa Container Principal */}
                <div className="bg-white rounded-lg shadow-2xl p-6 w-full border border-gray-100">
                    
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-[#003e58]">Lista de Compras</h2>
                        <p className="text-gray-500 text-sm mt-1">Aqui estão os itens disponíveis para a sua compra</p>
                    </div>

                    {/* Estado de Carregamento */}
                    {carregando && (
                        <div className="flex flex-col items-center justify-center py-12 gap-3 text-gray-500">
                            <div className="w-8 h-8 border-4 border-[#003e58] border-t-transparent rounded-full animate-spin"></div>
                            <p className="font-medium">Carregando itens...</p>
                        </div>
                    )}

                    {/* Alerta de Erro */}
                    {erro && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-sm text-red-700 text-sm mb-6 shadow-sm">
                            <span className="font-bold">Atenção:</span> {erro}
                        </div>
                    )}

                    {/* Se a Lista estiver Vazia */}
                    {!carregando && !erro && itens.length === 0 && (
                        <div className="text-center py-12 px-4 border-2 border-dashed border-gray-200 rounded-lg">
                            <span className="text-4xl">📭</span>
                            <p className="text-gray-400 font-medium mt-3">Nenhum item adicionado ainda.</p>
                        </div>
                    )}

                    {/* Listagem de Itens */}
                    {!carregando && !erro && itens.length > 0 && (
                        <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                            {itens.map((item) => (
                                <ItemCard
                                    key={item.id}
                                    item={item}
                                    onDelete={handleDeletar}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* ➕ BOTÃO FLUTUANTE (FAB) PARA ADICIONAR ITEM */}
            <button
                onClick={() => navigate("/novo")}
                aria-label="Adicionar novo item"
                className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl active:scale-90 hover:scale-105 transition-all duration-150 flex items-center justify-center cursor-pointer z-50 border border-emerald-400/20"
            >
                {/* Ícone de Mais (+/Plus) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </button>
        </div>
    );
}