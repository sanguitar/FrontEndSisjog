// src/pages/GameList.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getGames, deleteGame } from "../API/gameApi";
import { Game } from "../types/Game";

export function GameList() {
  const [games, setGames] = useState<Game[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const data = await getGames();
      setGames(data);
    } catch (error) {
      console.error("Erro ao buscar jogos:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir este jogo?")) {
      try {
        await deleteGame(id);
        fetchGames();
      } catch (error) {
        console.error("Erro ao excluir jogo:", error);
      }
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Jogos</h2>
        <button className="btn btn-primary" onClick={() => navigate("/jogos/novo")}>
          Adicionar Jogo
        </button>
      </div>

      <table className="table table-striped-columns table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Gênero</th>
            <th>Ano</th>
            <th>Mídia</th>
            <th>Estado</th>
            <th>Console</th>
            <th>Emprestado</th>
            <th>Nome Pessoa</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {games.map(game => (
            <tr key={game.id}>
              <td>{game.id}</td>
              <td>{game.nome}</td>
              <td>{game.genero}</td>
              <td>{game.ano}</td>
              <td>{game.midia}</td>
              <td>{game.estado}</td>
              <td>{game.console?.nome ?? "-"}</td>
              <td>{game.emprestado ? "Sim" : "Não"}</td>
              <td>{game.emprestado ? game.nomePessoaEmprestimo : "-"}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => navigate(`/jogos/editar/${game.id}`)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(game.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
