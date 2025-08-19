import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './LogoStyles';
import PassLogo from '../../../assets/pass-logo.png';

export function Logo() {
  return (
    <View>
        <Image style={styles.image} source={PassLogo}/>
    </View>
  );
}