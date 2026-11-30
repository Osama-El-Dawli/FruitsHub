import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
  updateDoc,
} from '@react-native-firebase/firestore';

const db = getFirestore();

const userRef = uid => doc(db, 'users', uid);

export function createUserDoc(uid, { name, email, role }) {
  return setDoc(userRef(uid), {
    uid,
    name,
    email,
    role,
  });
}

export async function getUserDoc(uid) {
  const snapshot = await getDoc(userRef(uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export function updateUser(uid, data) {
  return updateDoc(userRef(uid), data);
}
