import { Provider } from 'react-redux';
import AppRouter from './app/AppRouter';
import { store } from './app/store';
import ErrorBoundary from './shared/components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AppRouter />
      </Provider>
    </ErrorBoundary>
  );
}
