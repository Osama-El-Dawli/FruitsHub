import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function CustomTextInput({
  style,
  placeholder,
  value,
  onChangeText,
  onBlur,
  secure = false,
  keyboardType = 'default',
  error,
}) {
  const [hidden, setHidden] = useState(secure);
  const [focus, setFocus] = useState(false);

  return (
    <View style={style}>
      <View
        style={[
          styles.container,
          focus && { borderColor: '#1B5E37' },
          error && { borderColor: '#D32F2F' },
        ]}
      >
        <TextInput
          style={styles.input}
          keyboardType={keyboardType}
          placeholder={placeholder}
          placeholderTextColor="#949D9E"
          value={value}
          onFocus={() => setFocus(true)}
          onBlur={event => {
            setFocus(false);
            onBlur?.(event);
          }}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          textAlign="right"
        />

        {secure && (
          <Pressable onPress={() => setHidden(prev => !prev)} hitSlop={8}>
            <Icon
              name={hidden ? 'visibility' : 'visibility-off'}
              size={22}
              color="#949D9E"
            />
          </Pressable>
        )}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFA',
    borderColor: '#E6E9EA',
    borderWidth: 1,
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontSize: 16,
    color: '#0C0D0D',
    padding: 0,
  },
  error: {
    color: '#D32F2F',
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 12,
  },
});
