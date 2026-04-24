interface Props {
  firstName: string;
  lastName: string;
  amount: number;
  term: number;
  onClose: () => void;
}

export default function ConfirmationModal({ firstName, lastName, amount, term, onClose }: Props) {
  return (
    <div
      className="modal d-block"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title text-success fw-bold" id="modal-title">
              Поздравляем!
            </h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Закрыть"
              onClick={onClose}
            />
          </div>
          <div className="modal-body text-center py-4">
            <div className="display-6 mb-3">✅</div>
            <p className="fs-5" data-testid="modal-message">
              Поздравляем, <strong>{lastName} {firstName}</strong>.{' '}
              Вам одобрено <strong>${amount}</strong> на{' '}
              <strong>{term}</strong> дней.
            </p>
          </div>
          <div className="modal-footer border-0 pt-0 justify-content-center">
            <button
              type="button"
              className="btn btn-success px-4"
              onClick={onClose}
            >
              Отлично!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
