import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PersonalData from '@/pages/PersonalData';
import { useFormStore } from '@/store/formStore';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/step1']}>
      <Routes>
        <Route path="/step1" element={<PersonalData />} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  mockNavigate.mockClear();
  useFormStore.setState({ step1: {}, step2: {}, step3: { amount: 200, term: 10 } });
});

describe('PersonalData', () => {
  it('renders all fields and the submit button', () => {
    renderPage();
    expect(screen.getByLabelText(/телефон/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/имя/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/фамилия/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/пол/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /далее/i })).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty form', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: /далее/i }));
    await waitFor(() => {
      expect(screen.getByText(/телефон обязателен/i)).toBeInTheDocument();
      expect(screen.getByText(/имя обязательно/i)).toBeInTheDocument();
      expect(screen.getByText(/фамилия обязательна/i)).toBeInTheDocument();
      expect(screen.getByText(/пол обязателен/i)).toBeInTheDocument();
    });
  });

  it('navigates to step2 on valid submission', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText(/телефон/i), '0671234567');
    await user.type(screen.getByLabelText(/имя/i), 'Иван');
    await user.type(screen.getByLabelText(/фамилия/i), 'Петров');
    await user.selectOptions(screen.getByLabelText(/пол/i), 'male');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/step2'));
  });

  it('saves data to the store on valid submission', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText(/имя/i), 'Иван');
    await user.type(screen.getByLabelText(/фамилия/i), 'Петров');
    await user.selectOptions(screen.getByLabelText(/пол/i), 'female');
    await user.type(screen.getByLabelText(/телефон/i), '0671234567');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await waitFor(() => {
      const { step1 } = useFormStore.getState();
      expect(step1.firstName).toBe('Иван');
      expect(step1.lastName).toBe('Петров');
      expect(step1.gender).toBe('female');
    });
  });

  it('shows phone format error for invalid phone', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText(/телефон/i), '067');
    await user.type(screen.getByLabelText(/имя/i), 'Иван');
    await user.type(screen.getByLabelText(/фамилия/i), 'Петров');
    await user.selectOptions(screen.getByLabelText(/пол/i), 'male');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await waitFor(() => {
      expect(screen.getByText(/формат.*0XXX XXX XXX/i)).toBeInTheDocument();
    });
  });

  it('restores saved values from store', () => {
    useFormStore.setState({
      step1: { firstName: 'Иван', lastName: 'Петров', gender: 'male', phone: '0671 234 567' },
    });
    renderPage();
    expect(screen.getByDisplayValue('Иван')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Петров')).toBeInTheDocument();
  });
});
