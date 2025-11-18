// src/components/Layout.tsx
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

export const Layout = ({ children }: Props) => (
  <div className="d-flex">
    <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      {/* Nome clicável */}
      <h4>
        <Link to="/" className="text-white text-decoration-none">
          Sisjog
        </Link>
      </h4>

      <ul className="nav flex-column mt-4">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/consoles">🎮 Consoles</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/jogos">🕹️ Jogos</Link>
        </li>
      </ul>
    </div>

    <div className="p-4" style={{ flex: 1 }}>{children}</div>
  </div>
);
