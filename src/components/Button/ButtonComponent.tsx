import React, { useState } from 'react';
import { Text, Pressable, Platform, ToastAndroid, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { styles } from './ButtonStyles';
import { TextInputComponent } from '../TextInput/TextInputComponent';
import generatePassword from '../../services/passwordService';
import { PasswordOptions } from 'components/PasswordControls/PasswordControls';
import { Feather } from "@expo/vector-icons";

type Props = {
  options: PasswordOptions;
}

export function ButtonComponent({options}: Props) {
  const [password, setPassword] = useState('');

  const generateButton = () => setPassword(generatePassword(options));
  
  const copyButton = async () => {
    await Clipboard.setStringAsync(password);

    // Toast cross-platform
    if (Platform.OS === "android") {
      ToastAndroid.show("Copied!", ToastAndroid.SHORT);
    } else {
      Alert.alert("Copied!", "Password copied to clipboard.");
    }
  };


  return (
    <>
      <TextInputComponent pass={password}/>

      <Pressable
      onPress={generateButton}
      style={styles.button1}>
        <Feather name="refresh-cw" size={18} color="#fff" />
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>

      <Pressable
      onPress={copyButton}
      style={styles.button2}>
          <Feather name="copy" size={18} color="#fff" /> 
          <Text style={styles.text}>COPY</Text>
      </Pressable>
    </>
  );
}