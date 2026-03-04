import { Link, useRoutes } from 'react-router-dom';
import { appRoutes } from './app.routes';

export function App() {
  const routes = useRoutes(appRoutes);

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Negentropy</h1>
      <div role="navigation" style={{ marginBottom: '1rem' }}>
        <Link to="/">Dashboard</Link>
      </div>
      {routes}
    </div>
  );
}

export default App;
