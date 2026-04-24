import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmationModal from '@/components/ConfirmationModal';

const defaultProps = {
  firstName: 'Иван',
  lastName: 'Петров',
  amount: 500,
  term: 20,
  onClose: vi.fn(),
};

describe('ConfirmationModal', () => {
  it('renders the congratulations message with user data', () => {
    render(<ConfirmationModal {...defaultProps} />);
    const msg = screen.getByTestId('modal-message');
    expect(msg).toHaveTextContent('Петров Иван');
    expect(msg).toHaveTextContent('$500');
    expect(msg).toHaveTextContent('20');
    expect(msg).toHaveTextContent('дней');
  });

  it('calls onClose when the close button (×) is clicked', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ConfirmationModal {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: /закрыть/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when the "Отлично!" button is clicked', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ConfirmationModal {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: /отлично/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    const { container } = render(<ConfirmationModal {...defaultProps} onClose={onClose} />);
    await user.click(container.firstChild as HTMLElement);
    expect(onClose).toHaveBeenCalled();
  });

  it('has correct aria attributes for accessibility', () => {
    render(<ConfirmationModal {...defaultProps} />);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'modal-title');
  });
});
