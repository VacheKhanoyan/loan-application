export interface Step1Data {
  phone: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | '';
}

export interface Step2Data {
  workplace: string;
  address: string;
}

export interface Step3Data {
  amount: number;
  term: number;
}

export interface FormState extends Step1Data, Step2Data, Step3Data {}

export interface SubmitResponse {
  id: number;
  title: string;
}
