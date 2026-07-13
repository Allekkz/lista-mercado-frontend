// src/components/ItemCard.jsx
export default function ItemCard({ item, onDelete }) {
    const formatarData = (dataString) => {
        if (!dataString) return "";
        const data = new Date(dataString);
        return data.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit", // Ano com 2 dígitos para economizar espaço no celular (ex: 26)
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    return (
        <div className="border border-gray-100 p-4 rounded-lg flex justify-between items-center bg-gray-50 shadow-sm active:scale-[0.98] active:bg-gray-100 transition-all duration-150">
            {/* Informações do Item */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Ícone de Sacola/Item para dar um charme visual */}
                <div className="bg-[#003e58]/10 text-[#003e58] p-2.5 rounded-md flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                    </svg>
                </div>

                {/* Textos */}
                <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-[#003e58] truncate">{item.nome}</h3>
                    
                    {/* Linha da data com um pequeno relógio de ícone */}
                    <div className="flex items-center gap-1 text-gray-400 mt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-[11px] font-medium">{formatarData(item.createdAt)}</span>
                    </div>
                </div>
            </div>

            {/* Botão de Deletar Mobile-Friendly */}
            <button
                onClick={() => onDelete(item.id)}
                aria-label="Deletar item"
                className="bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-500 p-3 rounded-full transition-all duration-150 ml-3 flex-shrink-0 cursor-pointer"
            >
                {/* Ícone de Lixeira */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
            </button>
        </div>
    );
}