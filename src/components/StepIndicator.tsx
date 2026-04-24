interface Props {
  current: 1 | 2 | 3;
}

const steps = ['Личные данные', 'Адрес и работа', 'Параметры займа'];

export default function StepIndicator({ current }: Props) {
  return (
    <div className="d-flex justify-content-center mb-4">
      {steps.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <div key={step} className="d-flex align-items-center">
            <div className="d-flex flex-column align-items-center">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: 36,
                  height: 36,
                  background: done ? '#198754' : active ? '#0d6efd' : '#dee2e6',
                  color: active || done ? '#fff' : '#6c757d',
                  fontSize: 14,
                }}
              >
                {done ? '✓' : step}
              </div>
              <small
                className={`mt-1 ${active ? 'text-primary fw-semibold' : done ? 'text-success' : 'text-muted'}`}
                style={{ fontSize: 11, whiteSpace: 'nowrap' }}
              >
                {label}
              </small>
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  width: 60,
                  height: 2,
                  background: done ? '#198754' : '#dee2e6',
                  marginBottom: 20,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
