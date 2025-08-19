import React from 'react';
import { TextInput } from 'react-native';
import { styles } from './TextInputStyles';

interface TextInputProps {
  pass: string
}

export function TextInputComponent(props: TextInputProps) {
  return (
        <TextInput
        style={styles.inputer}
        placeholder='Password here'
        value={props.pass}
        editable={false}
        ></TextInput>
  );
}