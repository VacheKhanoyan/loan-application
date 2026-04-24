import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoanParams from '@/pages/LoanParams';
import { useFormStore } from '@/store/formStore';
import * as api from '@/services/api';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('@/services/api');

function renderPage() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/step3']}>
        <Routes>
          <Route path="/step3" element={<LoanParams />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  mockNavigate.mockClear();
  vi.clearAllMocks();
  vi.mocked(api.submitApplication).mockResolvedValue({ id: 1, title: 'Test' });
  useFormStore.setState({
    step1: { firstName: 'Иван', lastName: 'Петров', gender: 'male', phone: '0671 234 567' },
    step2: { workplace: 'laptops', address: 'ул. Пушкина, д. 1' },
    step3: { amount: 200, term: 10 },
  });
});

describe('LoanParams', () => {
  it('renders amount and term sliders', () => {
    renderPage();
    expect(screen.getByLabelText(/сумма займа/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/срок займа/i)).toBeInTheDocument();
  });

  it('shows default values from store', () => {
    renderPage();
    expect(screen.getAllByText('$200').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/^10 дней$/).length).toBeGreaterThanOrEqual(1);
  });

  it('navigates back to step2 when Back is clicked', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /назад/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/step2');
  });

  it('shows confirmation modal after successful submission', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /подать заявку/i }));
    await waitFor(() => {
      expect(screen.getByTestId('modal-message')).toBeInTheDocument();
    });
  });

  it('modal displays correct user data', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /подать заявку/i }));
    await waitFor(() => {
      const msg = screen.getByTestId('modal-message');
      expect(msg).toHaveTextContent('Петров Иван');
      expect(msg).toHaveTextContent('$200');
      expect(msg).toHaveTextContent('10');
      expect(msg).toHaveTextContent('дней');
    });
  });

  it('calls submitApplication with firstName + lastName', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /подать заявку/i }));
    await waitFor(() => {
      expect(api.submitApplication).toHaveBeenCalledWith('Иван Петров');
    });
  });

  it('shows error message on API failure', async () => {
    vi.mocked(api.submitApplication).mockRejectedValue(new Error('Network error'));
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /подать заявку/i }));
    await waitFor(() => {
      expect(screen.getByText(/ошибка отправки/i)).toBeInTheDocument();
    });
  });

  it('navigates to step1 and resets store when modal close button is clicked', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /подать заявку/i }));
    await waitFor(() => screen.getByTestId('modal-message'));
    await user.click(screen.getByRole('button', { name: /отлично/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/step1');
    const { step1, step2 } = useFormStore.getState();
    expect(step1).toEqual({});
    expect(step2).toEqual({});
  });
});
