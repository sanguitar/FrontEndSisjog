import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getConsoleById, createConsole, updateConsole } from '../API/consoleApi';
import { Console } from '../types/Console';

export function ConsoleForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<Console>({
    id: 0,
    nome: '',
    marca: '',
    anoLancamento: new Date().getFullYear(),
    estado: 'Novo',
  });

  useEffect(() => {
    if (isEdit && id) {
      getConsoleById(Number(id)).then(setFormData);
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await updateConsole(formData);
      } else {
        await createConsole(formData);
      }

      navigate('/consoles');
    } catch (error) {
      console.error('Erro ao salvar console:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>{isEdit ? 'Editar Console' : 'Novo Console'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nome</label>
          <input
            type="text"
            className="form-control"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Marca</label>
          <input
            type="text"
            className="form-control"
            name="marca"
            value={formData.marca}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Ano de Lançamento</label>
          <input
            type="number"
            className="form-control"
            name="anoLancamento"
            value={formData.anoLancamento}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Estado de Conservação</label>
          <select
            className="form-select"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            required
          >
            <option value="Novo">Novo</option>
            <option value="Usado">Usado</option>
            <option value="Danificado">Danificado</option>
          </select>
        </div>

        <button className="btn btn-success me-2" type="submit">
          Salvar
        </button>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/consoles')}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
