import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Game } from "../types/Game";
import { getGameById, createGame, updateGame, getConsoles } from "../API/gameApi";
import { Console } from "../types/Console";

export function GameForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Game>({
    id: 0,
    nome: "",
    genero: "",
    ano: new Date().getFullYear(),
    midia: 0,
    estado: 0,
    emprestado: false,
    nomePessoaEmprestimo: "",
    consoleId: 0,
  });

  const [consoles, setConsoles] = useState<Console[]>([]);

  useEffect(() => {
    getConsoles().then(setConsoles);

    if (id) {
      getGameById(Number(id)).then(setFormData);
    }
  }, [id]);

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const { name, value, type } = e.target;

  if (type === 'checkbox') {
    const checked = (e.target as HTMLInputElement).checked;
    setFormData({
      ...formData,
      [name]: checked,
    });
  } else {
    setFormData({
      ...formData,
      [name]: value,
    });
  }
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.id === 0) {
      await createGame(formData);
    } else {
      await updateGame(formData);
    }

    navigate("/jogos");
  };

  return (
    <div className="container mt-4">
      <h2>{id ? "Editar Jogo" : "Novo Jogo"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input type="text" className="form-control" name="nome" value={formData.nome} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Gênero</label>
          <input type="text" className="form-control" name="genero" value={formData.genero} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Ano</label>
          <input type="number" className="form-control" name="ano" value={formData.ano} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Tipo de Mídia</label>
          <select className="form-select" name="midia" value={formData.midia} onChange={handleChange}>
            <option value="0">Física</option>
            <option value="1">Digital</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Estado</label>
          <select className="form-select" name="estado" value={formData.estado} onChange={handleChange}>
            <option value="0">Novo</option>
            <option value="1">Usado</option>
            <option value="2">Danificado</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Console</label>
          <select className="form-select" name="consoleId" value={formData.consoleId} onChange={handleChange}>
            <option value="">Selecione</option>
            {consoles.map(console => (
              <option key={console.id} value={console.id}>
                {console.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            name="emprestado"
            checked={formData.emprestado}
            onChange={handleChange}
          />
          <label className="form-check-label">Emprestado?</label>
        </div>

        {formData.emprestado && (
          <div className="mb-3">
            <label className="form-label">Nome da Pessoa</label>
            <input
              type="text"
              className="form-control"
              name="nomePessoaEmprestimo"
              value={formData.nomePessoaEmprestimo}
              onChange={handleChange}
            />
          </div>
        )}

        <button type="submit" className="btn btn-success">
          Salvar
        </button>
      </form>
    </div>
  );
}
