import { useEffect, useState } from 'react';
import { getConsoles, deleteConsole } from '../API/consoleApi';
import { Console } from '../types/Console';
import { useNavigate } from 'react-router-dom';


export function ConsoleList() {
  const [consoles, setConsoles] = useState<Console[]>([]);
    const navigate = useNavigate();

  useEffect(() => {
    fetchConsoles();
  }, []);

  const fetchConsoles = async () => {
    try {
      const data = await getConsoles();
      setConsoles(data);
    } catch (error) {
      console.error('Erro ao buscar consoles:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Deseja realmente excluir esse console?')) {
      try {
        await deleteConsole(id);
        fetchConsoles();
      } catch (error) {
        console.error('Erro ao excluir console:', error);
      }
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Consoles</h2>
        <button className="btn btn-primary" onClick={() => navigate('/consoles/novo')}>
  Adicionar Console
</button>

      </div>

     <table className="table table-striped-columns table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Marca</th>
            <th>Ano de Lançamento</th>
            <th>Estado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {consoles.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nome}</td>
              <td>{c.marca}</td>
              <td>{c.anoLancamento}</td>
              <td>{c.estado}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => {/* editar */}}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>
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
