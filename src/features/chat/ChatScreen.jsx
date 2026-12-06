import { StyleSheet, KeyboardAvoidingView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import CustomHeader from '../../components/CustomHeader';
import TextBar from './components/TextBar';
import MessageBubble from './components/MessageBubble';
import { subscribeToMessages } from './services/chatService';
import { setMessages, setChatError } from './redux/chatSlice';
import { sendMessage } from './redux/chatThunk';

export default function ChatScreen() {
  const dispatch = useDispatch();
  const uid = useSelector(state => state.auth.user?.uid);
  const messages = useSelector(state => state.chat.messages);

  useEffect(() => {
    if (!uid) return;

    const unsubscribe = subscribeToMessages(
      data => dispatch(setMessages(data)),
      error => dispatch(setChatError(error.message)),
    );

    return unsubscribe;
  }, [uid, dispatch]);

  const onSend = useCallback(
    text => dispatch(sendMessage({ uid, text })),
    [dispatch, uid],
  );

  const renderItem = useCallback(
    ({ item }) => <MessageBubble message={item} mine={item.senderId === uid} />,
    [uid],
  );

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'المحادثة'} showBack />

      <KeyboardAvoidingView style={styles.flex} behavior={'padding'}>
        <FlashList
          data={messages}
          inverted
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
        <TextBar onSend={onSend} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  list: {
    paddingVertical: 16,
  },
});
