import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getGameById, createGame, updateGame, getConsoles } from '../API/gameApi';
import { Game } from '../types/Game';
import { Console } from '../types/Console';

export function GameForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<Game>({
    id: 0,
    nome: '',
    genero: '',
    ano: new Date().getFullYear(),
    midia: 0,
    estado: 0,
    emprestado: false,
    nomePessoaEmprestimo: '',
    consoleId: 0,
  });

  const [consoles, setConsoles] = useState<Console[]>([]);

  useEffect(() => {
    getConsoles().then(setConsoles);

    if (isEdit && id) {
      getGameById(Number(id)).then(setFormData);
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'number' ? Number(value) : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, emprestado: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateGame(formData);
      } else {
        await createGame(formData);
      }
      navigate('/jogos');
    } catch (error) {
      console.error('Erro ao salvar jogo:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="border rounded shadow-sm p-4">
        <h2 className="mb-4">{isEdit ? 'Editar Jogo' : 'Novo Jogo'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input
              type="text"
              className="form-control"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Ex: Super Mario"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Gênero</label>
            <input
              type="text"
              className="form-control"
              name="genero"
              value={formData.genero}
              onChange={handleChange}
              placeholder="Ação, Aventura, RPG..."
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Ano</label>
            <input
              type="number"
              className="form-control"
              name="ano"
              value={formData.ano}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Tipo de Mídia</label>
            <select
              className="form-select"
              name="midia"
              value={formData.midia}
              onChange={handleChange}
              required
            >
              <option value={0}>Física</option>
              <option value={1}>Digital</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Estado</label>
            <select
              className="form-select"
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              required
            >
              <option value={0}>Novo</option>
              <option value={1}>Usado</option>
              <option value={2}>Danificado</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Console</label>
            <select
              className="form-select"
              name="consoleId"
              value={formData.consoleId}
              onChange={handleChange}
              required
            >
             <option value={0}>Selecione um console</option>
              {consoles.map(c => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="emprestado"
              checked={formData.emprestado}
              onChange={handleCheckbox}
            />
            <label className="form-check-label" htmlFor="emprestado">
              Emprestado
            </label>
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

        <div className="d-flex justify-content-center gap-3 mt-4">
  <button className="btn btn-dark" type="submit">
    Salvar
  </button>
  <button className="btn btn-danger" type="button" onClick={() => navigate('/consoles')}>
    Cancelar
  </button>
</div>

        </form>
      </div>
    </div>
  );
}
