import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useFormStore } from '@/store/formStore';
import { useCategories } from '@/hooks/useCategories';
import StepIndicator from '@/components/StepIndicator';
import type { Step2Data } from '@/types';

export default function AddressWork() {
  const navigate = useNavigate();
  const { step2, setStep2 } = useFormStore();
  // React Query caches the result so navigating back & forth does not re-fetch
  const { data: categories, isLoading, isError } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    defaultValues: {
      workplace: step2.workplace ?? '',
      address: step2.address ?? '',
    },
  });

  const onSubmit = (data: Step2Data) => {
    setStep2(data);
    navigate('/step3');
  };

  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <StepIndicator current={2} />
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h2 className="card-title mb-4 fw-bold">Адрес и место работы</h2>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-3">
              <label htmlFor="workplace" className="form-label fw-semibold">
                Место работы <span className="text-danger">*</span>
              </label>
              {isLoading && (
                <div className="d-flex align-items-center gap-2 text-muted mb-1">
                  <div className="spinner-border spinner-border-sm" role="status" />
                  <span>Загрузка…</span>
                </div>
              )}
              {isError && (
                <div className="alert alert-danger py-1 px-2 mb-1" role="alert">
                  Не удалось загрузить список. Обновите страницу.
                </div>
              )}
              <select
                id="workplace"
                className={`form-select ${errors.workplace ? 'is-invalid' : ''}`}
                disabled={isLoading || isError}
                {...register('workplace', {
                  required: 'Место работы обязательно',
                  validate: (v) => v !== '' || 'Место работы обязательно',
                })}
              >
                <option value="">Выберите место работы</option>
                {categories?.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, ' ')}
                  </option>
                ))}
              </select>
              {errors.workplace && (
                <div className="invalid-feedback">{errors.workplace.message}</div>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="address" className="form-label fw-semibold">
                Адрес проживания <span className="text-danger">*</span>
              </label>
              <input
                id="address"
                type="text"
                className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                placeholder="ул. Пушкина, д. 1, Москва"
                {...register('address', { required: 'Адрес обязателен' })}
              />
              {errors.address && (
                <div className="invalid-feedback">{errors.address.message}</div>
              )}
            </div>

            <div className="d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={() => navigate('/step1')}
              >
                ← Назад
              </button>
              <button type="submit" className="btn btn-primary px-4">
                Далее →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
