import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const location = useLocation();
  // Gerar breadcrumb simples baseado na rota
  const pathParts = location.pathname.split('/').filter(p => p);

  return (
    <div className="bg-white border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
      {/* Nome Sisjog + ícone */}
      <div className="d-flex align-items-center">
        <i className="fas fa-gamepad fa-lg me-2"></i>
        <h3 className="mb-0">Sisjog</h3>
      </div>

      {/* Breadcrumb */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb mb-0 bg-transparent">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          {pathParts.map((part, idx) => (
            <li key={idx} className="breadcrumb-item active" aria-current="page">
              {part.charAt(0).toUpperCase() + part.slice(1)}
            </li>
          ))}
        </ol>
      </nav>

      {/* Busca + ícones */}
      <div className="d-flex align-items-center">
        <input
          type="text"
          className="form-control me-3"
          placeholder="Pesquisar..."
          style={{ width: '200px' }}
        />
        <i className="fas fa-bell fa-lg me-3" style={{ cursor: 'pointer' }}></i>
        <i className="fas fa-cog fa-lg" style={{ cursor: 'pointer' }}></i>
      </div>
    </div>
  );
};
