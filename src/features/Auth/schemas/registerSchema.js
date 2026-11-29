import * as Yup from 'yup';

export const registerSchema = Yup.object().shape({
  name: Yup.string().required('يرجى إدخال الاسم'),
  email: Yup.string()
    .email('يرجى إدخال بريد إلكتروني صالح')
    .required('يرجى إدخال البريد الإلكتروني'),

  password: Yup.string()
    .min(6, 'كلمة المرور يجب ان تكون 6 أحرف على الأقل')
    .required('يرجى إدخال كلمة المرور'),
});
