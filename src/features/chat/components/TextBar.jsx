import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';
import Send from '../../../assets/svgs/send.svg';
import { PRIMARY } from '../../../utils/colors';
import { CairoMedium } from '../../../utils/fonts';

export default function TextBar({ onSend }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  return (
    <View style={styles.bar}>
      <Pressable style={styles.send} onPress={handleSend}>
        <Send />
      </Pressable>
      <TextInput
        style={styles.input}
        placeholder="اكتب رسالتك"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSend}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    marginTop: 'auto',
    marginBottom: 24,
  },
  send: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: PRIMARY,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginEnd: 8,
  },
  input: {
    padding: 12,
    flex: 1,
    borderRadius: 8,
    fontFamily: CairoMedium,
    borderWidth: 1,
    borderColor: PRIMARY,
  },
});
