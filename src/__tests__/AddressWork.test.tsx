import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AddressWork from '@/pages/AddressWork';
import { useFormStore } from '@/store/formStore';
import * as api from '@/services/api';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('@/services/api');

const mockCategories = ['smartphones', 'laptops', 'fragrances'];

function makeQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

function renderPage(qc = makeQueryClient()) {
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/step2']}>
        <Routes>
          <Route path="/step2" element={<AddressWork />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  mockNavigate.mockClear();
  vi.clearAllMocks();
  vi.mocked(api.fetchCategories).mockResolvedValue(mockCategories);
  useFormStore.setState({ step1: {}, step2: {}, step3: { amount: 200, term: 10 } });
});

describe('AddressWork', () => {
  it('shows a loading state initially', () => {
    renderPage();
    expect(screen.getByText(/загрузка/i)).toBeInTheDocument();
  });

  it('renders categories after fetch', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByRole('option', { name: /smartphones/i })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: /laptops/i })).toBeInTheDocument();
    });
  });

  it('shows validation errors when submitting empty form', async () => {
    const user = userEvent.setup();
    renderPage();
    await waitFor(() => screen.getByRole('option', { name: /smartphones/i }));
    await user.click(screen.getByRole('button', { name: /далее/i }));
    await waitFor(() => {
      expect(screen.getByText(/место работы обязательно/i)).toBeInTheDocument();
      expect(screen.getByText(/адрес обязателен/i)).toBeInTheDocument();
    });
  });

  it('navigates to step3 on valid submission', async () => {
    const user = userEvent.setup();
    renderPage();
    await waitFor(() => screen.getByRole('option', { name: /smartphones/i }));

    await user.selectOptions(screen.getByLabelText(/место работы/i), 'smartphones');
    await user.type(screen.getByLabelText(/адрес проживания/i), 'ул. Пушкина, д. 1');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/step3'));
  });

  it('navigates back to step1 when Back is clicked', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /назад/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/step1');
  });

  it('saves data to store on valid submission', async () => {
    const user = userEvent.setup();
    renderPage();
    await waitFor(() => screen.getByRole('option', { name: /laptops/i }));

    await user.selectOptions(screen.getByLabelText(/место работы/i), 'laptops');
    await user.type(screen.getByLabelText(/адрес проживания/i), 'пр. Победы, д. 5');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await waitFor(() => {
      const { step2 } = useFormStore.getState();
      expect(step2.workplace).toBe('laptops');
      expect(step2.address).toBe('пр. Победы, д. 5');
    });
  });

  it('does not re-fetch categories when queryClient already has data', async () => {
    const qc = makeQueryClient();
    renderPage(qc);
    await waitFor(() => screen.getByRole('option', { name: /smartphones/i }));

    renderPage(qc);
    await waitFor(() => screen.getAllByRole('option', { name: /smartphones/i }));
    expect(api.fetchCategories).toHaveBeenCalledTimes(1);
  });

  it('shows error message when API fails', async () => {
    vi.mocked(api.fetchCategories).mockRejectedValue(new Error('Network error'));
    renderPage();
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
});
