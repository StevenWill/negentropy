import { Link, useRoutes } from 'react-router-dom';
import { Button } from 'primereact/button';
import { appRoutes } from './app.routes';

export function App() {
  const routes = useRoutes(appRoutes);

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <h2>Negentropy</h2>
        <nav role="navigation" className="app-sidebar-nav">
          <Link to="/">Dashboard</Link>
          <Link to="/investments">Investments</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </aside>

      <section className="app-main">
        <header className="app-header">
          <h1>Dashboard</h1>
          <div className="app-header-actions">
            <Button icon="pi pi-calendar" rounded text aria-label="Calendar" />
            <Button icon="pi pi-envelope" rounded text aria-label="Messages" />
            <Link to="/profile" aria-label="Profile">
              <Button icon="pi pi-user" rounded text aria-label="Profile" />
            </Link>
          </div>
        </header>

        <div className="app-content">{routes}</div>
      </section>
    </div>
  );
}

export default App;
