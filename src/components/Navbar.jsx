import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { usuario, isLogado, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className="brand">Loja de Carros</Link>
        <Link to="/veiculos">Veículos</Link>
        {isLogado && <Link to="/agendamentos">Agendamentos</Link>}
        {isAdmin && <Link to="/admin">Painel Admin</Link>}
      </div>

      <div className="nav-auth">
        {isLogado ? (
          <>
            <span>Olá, <strong>{usuario.nome}</strong> ({usuario.cargo})</span>
            <button onClick={handleLogout} className="btn-danger">Sair</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-link">Entrar</Link>
            <Link to="/cadastro" className="btn-link btn-success">Criar Conta</Link>
          </>
        )}
      </div>
    </nav>
  );
}