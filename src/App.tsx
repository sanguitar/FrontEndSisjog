import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ConsoleList } from './pages/ConsoleList';
import { ConsoleForm } from './pages/ConsoleForm';
import { GameList } from './pages/GameList';
import { GameForm } from './pages/GameForm';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<div>Bem-vindo ao Sisjog</div>} />
        <Route path="/consoles" element={<ConsoleList />} />
        <Route path="/consoles/novo" element={<ConsoleForm />} />
        <Route path="/consoles/editar/:id" element={<ConsoleForm />} />
        <Route path="/jogos" element={<GameList />} />
        <Route path="/jogos/novo" element={<GameForm />} />
        <Route path="/jogos/editar/:id" element={<GameForm />} />
      </Routes>
    </Layout>
  );
}

export default App;
