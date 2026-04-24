// react-hook-form chosen for declarative validation, minimal re-renders, and easy error handling.
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useFormStore } from '@/store/formStore';
import StepIndicator from '@/components/StepIndicator';
import type { Step1Data } from '@/types';
import { formatPhone, isValidPhone } from '@/utils/phone';

export default function PersonalData() {
  const navigate = useNavigate();
  const { step1, setStep1 } = useFormStore();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Step1Data>({
    defaultValues: {
      phone: step1.phone ?? '',
      firstName: step1.firstName ?? '',
      lastName: step1.lastName ?? '',
      gender: step1.gender ?? '',
    },
  });

  const onSubmit = (data: Step1Data) => {
    setStep1(data);
    navigate('/step2');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = formatPhone(e.target.value);
    setValue('phone', masked, { shouldValidate: true });
  };

  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <StepIndicator current={1} />
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h2 className="card-title mb-4 fw-bold">Личные данные</h2>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label fw-semibold">
                Телефон <span className="text-danger">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="0XXX XXX XXX"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                {...register('phone', {
                  required: 'Телефон обязателен',
                  validate: (v) => isValidPhone(v) || 'Введите номер в формате 0XXX XXX XXX',
                  onChange: handlePhoneChange,
                })}
              />
              {errors.phone && (
                <div className="invalid-feedback">{errors.phone.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="firstName" className="form-label fw-semibold">
                Имя <span className="text-danger">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                {...register('firstName', { required: 'Имя обязательно' })}
              />
              {errors.firstName && (
                <div className="invalid-feedback">{errors.firstName.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="lastName" className="form-label fw-semibold">
                Фамилия <span className="text-danger">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                {...register('lastName', { required: 'Фамилия обязательна' })}
              />
              {errors.lastName && (
                <div className="invalid-feedback">{errors.lastName.message}</div>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="gender" className="form-label fw-semibold">
                Пол <span className="text-danger">*</span>
              </label>
              <select
                id="gender"
                className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                {...register('gender', {
                  required: 'Пол обязателен',
                  validate: (v) => v !== '' || 'Пол обязателен',
                })}
              >
                <option value="">Выберите пол</option>
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
              </select>
              {errors.gender && (
                <div className="invalid-feedback">{errors.gender.message}</div>
              )}
            </div>

            <div className="d-flex justify-content-end">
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
