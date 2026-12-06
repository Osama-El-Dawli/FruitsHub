import {
  collection,
  getFirestore,
  orderBy,
  query,
  limit,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

export const chatId = 'main';

const messagesRef = chatId =>
  collection(getFirestore(), 'chats', chatId, 'messages');

export function subscribeToMessages(onData, onError) {
  const q = query(messagesRef(chatId), orderBy('createdAt', 'desc'), limit(50));

  return onSnapshot(
    q,
    snapshot => {
      const messages = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          text: data.text,
          senderId: data.senderId,
          createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
        };
      });
      onData(messages);
    },
    onError,
  );
}

export function addMessage(uid, text) {
  return addDoc(messagesRef(chatId), {
    text,
    senderId: uid,
    createdAt: serverTimestamp(),
  });
}
