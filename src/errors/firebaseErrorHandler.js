const AUTH_ERRORS = {
  'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/invalid-login-credentials':
    'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/wrong-password': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/user-not-found': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/invalid-email': 'صيغة البريد الإلكتروني غير صحيحة',
  'auth/email-already-in-use': 'هذا البريد الإلكتروني مستخدم بالفعل',
  'auth/weak-password': 'كلمة المرور ضعيفة، يجب أن تكون 6 أحرف على الأقل',
  'auth/user-disabled': 'تم تعطيل هذا الحساب',
  'auth/too-many-requests': 'محاولات كثيرة، يرجى المحاولة لاحقًا',
  'auth/network-request-failed': 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى',
  'auth/operation-not-allowed': 'طريقة تسجيل الدخول هذه غير مفعّلة',
  'auth/requires-recent-login': 'لأسباب أمنية، سجّل الدخول مرة أخرى ثم حاول',
};

const FIRESTORE_ERRORS = {
  'firestore/permission-denied': 'ليس لديك صلاحية لتنفيذ هذا الإجراء',
  'firestore/unavailable': 'الخدمة غير متاحة حاليًا، حاول لاحقًا',
  'firestore/not-found': 'البيانات المطلوبة غير موجودة',
  'firestore/deadline-exceeded': 'انتهت مهلة الاتصال، حاول مرة أخرى',
};

const DEFAULT_MESSAGE = 'حدث خطأ غير متوقع، حاول مرة أخرى';

export function firebaseErrorHandler(error) {
  const code = error?.code;
  if (!code) {
    return error?.message || DEFAULT_MESSAGE;
  }
  return AUTH_ERRORS[code] || FIRESTORE_ERRORS[code] || DEFAULT_MESSAGE;
}
