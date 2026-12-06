import { View, Text, Modal, Pressable, StyleSheet } from 'react-native';
import React from 'react';
import { PRIMARY } from '../../../utils/colors';
import { CairoBold, CairoSemiBold } from '../../../utils/fonts';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function LogoutModal({ visible, onConfirm, onCancel }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <View style={styles.card}>
          <Pressable style={styles.close} onPress={onCancel}>
            <Icon name={'close'} size={20} />
          </Pressable>
          <Text style={styles.text}>هل ترغب في تسجيل الخروج ؟</Text>

          <View style={styles.actions}>
            <Pressable style={[styles.btn, styles.confirm]} onPress={onConfirm}>
              <Text style={[styles.btnText, { color: '#fff' }]}>تأكيد</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text style={[styles.btnText, { color: PRIMARY }]}>لا أرغب</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  card: {
    position: 'relative',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  text: {
    fontFamily: CairoBold,
    fontSize: 18,
    marginBottom: 40,
    marginTop: 32,
  },

  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  cancel: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: PRIMARY,
  },
  close: {
    position: 'absolute',
    top: 16,
    start: 16,
  },
  confirm: {
    backgroundColor: PRIMARY,
  },
  btnText: {
    fontFamily: CairoBold,
    fontSize: 16,
  },
});
