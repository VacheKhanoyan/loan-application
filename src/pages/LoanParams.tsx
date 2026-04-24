import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useFormStore } from '@/store/formStore';
import { submitApplication } from '@/services/api';
import StepIndicator from '@/components/StepIndicator';
import ConfirmationModal from '@/components/ConfirmationModal';
import type { Step3Data } from '@/types';

export default function LoanParams() {
  const navigate = useNavigate();
  const { step1, step3, setStep3, reset } = useFormStore();

  const { register, handleSubmit, watch } = useForm<Step3Data>({
    defaultValues: {
      amount: step3.amount ?? 200,
      term: step3.term ?? 10,
    },
  });

  const amount = watch('amount');
  const term = watch('term');

  const { mutate, isPending, isSuccess, error } = useMutation({
    mutationFn: (title: string) => submitApplication(title),
  });

  const onSubmit = (data: Step3Data) => {
    setStep3(data);
    mutate(`${step1.firstName ?? ''} ${step1.lastName ?? ''}`.trim());
  };

  return (
    <>
      <div className="container py-5" style={{ maxWidth: 520 }}>
        <StepIndicator current={3} />
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="card-title mb-4 fw-bold">Параметры займа</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="mb-4">
                <label htmlFor="amount" className="form-label fw-semibold">
                  Сумма займа:{' '}
                  <span className="text-primary fs-5 fw-bold">${amount}</span>
                </label>
                <input
                  id="amount"
                  type="range"
                  className="form-range"
                  min={200}
                  max={1000}
                  step={100}
                  {...register('amount', { valueAsNumber: true, required: true })}
                />
                <div className="d-flex justify-content-between text-muted small">
                  <span>$200</span>
                  <span>$1000</span>
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="term" className="form-label fw-semibold">
                  Срок займа:{' '}
                  <span className="text-primary fs-5 fw-bold">{term} дней</span>
                </label>
                <input
                  id="term"
                  type="range"
                  className="form-range"
                  min={10}
                  max={30}
                  step={1}
                  {...register('term', { valueAsNumber: true, required: true })}
                />
                <div className="d-flex justify-content-between text-muted small">
                  <span>10 дней</span>
                  <span>30 дней</span>
                </div>
              </div>

              <div className="alert alert-light border mb-4">
                <div className="row text-center">
                  <div className="col">
                    <div className="text-muted small">Сумма</div>
                    <div className="fw-bold fs-5 text-primary">${amount}</div>
                  </div>
                  <div className="col border-start border-end">
                    <div className="text-muted small">Срок</div>
                    <div className="fw-bold fs-5 text-primary">{term} дней</div>
                  </div>
                  <div className="col">
                    <div className="text-muted small">В день</div>
                    <div className="fw-bold fs-5 text-success">
                      ${(amount / term).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div className="alert alert-danger py-2" role="alert">
                  Ошибка отправки. Попробуйте ещё раз.
                </div>
              )}

              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={() => navigate('/step2')}
                  disabled={isPending}
                >
                  ← Назад
                </button>
                <button
                  type="submit"
                  className="btn btn-success px-4"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" />
                      Отправка…
                    </>
                  ) : (
                    'Подать заявку'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {isSuccess && (
        <ConfirmationModal
          firstName={step1.firstName ?? ''}
          lastName={step1.lastName ?? ''}
          amount={amount}
          term={term}
          onClose={() => { reset(); navigate('/step1'); }}
        />
      )}
    </>
  );
}
