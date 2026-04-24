import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PersonalData from '@/pages/PersonalData';
import AddressWork from '@/pages/AddressWork';
import LoanParams from '@/pages/LoanParams';
import 'bootstrap/dist/css/bootstrap.min.css';

// QueryClient with default staleTime so categories list is cached for the session lifetime
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-vh-100 bg-light">
          <nav className="navbar navbar-dark bg-primary mb-2 shadow-sm">
            <div className="container">
              <span className="navbar-brand fw-bold">💳 Заявка на займ</span>
            </div>
          </nav>
          <Routes>
            <Route path="/" element={<Navigate to="/step1" replace />} />
            <Route path="/step1" element={<PersonalData />} />
            <Route path="/step2" element={<AddressWork />} />
            <Route path="/step3" element={<LoanParams />} />
            <Route path="*" element={<Navigate to="/step1" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
