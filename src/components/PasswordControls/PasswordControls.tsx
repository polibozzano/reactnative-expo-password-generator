import React from 'react';
import { View, Text, Switch } from 'react-native'; 
import { styles } from './PasswordControlsStyles'
import Slider from '@react-native-community/slider';

export type PasswordOptions = { 
    uppercase: boolean; 
    lowercase: boolean; 
    numbers: boolean; 
    symbols: boolean; 
    length: number; 
}; 

interface Props {
    value: PasswordOptions; 
    onChange: (next: PasswordOptions) => void; 
} 

export function PasswordControls({value, onChange}: Props) {
    const setUppercase = (val: boolean) => onChange({...value, uppercase: val}); 
    const setLowercase = (val: boolean) => onChange({...value, lowercase: val}); 
    const setNumbers = (val: boolean) => onChange({...value, numbers: val}); 
    const setSymbols = (val: boolean) => onChange({...value, symbols: val}); 
    const setLength = (val: number) => onChange({...value, length: val}); 

    
return ( 
<View style={styles.container}> 
    {/* Uppercase */} 
    <View style={styles.box}> 
        <Text style={styles.text}>Include uppercase</Text> 
        <Switch 
            value={value.uppercase} 
            onValueChange={setUppercase}
            trackColor={{ false: "#6B7280", true: "#4F46E5" }}
            style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}/> 
    </View> 
    
    {/* Lowercase */} 
    <View style={styles.box}> 
        <Text style={styles.text}>Include lowercase</Text> 
        <Switch 
            value={value.lowercase} 
            onValueChange={setLowercase}
            trackColor={{ false: "#6B7280", true: "#4F46E5" }}
            style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}/> 
    </View> 
    
    {/* Numbers */} 
    <View style={styles.box}> 
        <Text style={styles.text}>Include numbers</Text> 
        <Switch 
            value={value.numbers} 
            onValueChange={setNumbers}
            trackColor={{ false: "#6B7280", true: "#4F46E5" }}
            style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
            /> 
    </View> 
    
    {/* Symbols */} 
    <View style={styles.box}> 
        <Text style={styles.text}>Include symbols</Text> 
        <Switch 
            value={value.symbols} 
            onValueChange={setSymbols}
            trackColor={{ false: "#6B7280", true: "#4F46E5" }}
            style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}/> 
    </View> 
    
    {/* Length */} 
    <View> 
        <Text style={styles.text}>Password length: {value.length}</Text> 
        <Slider
        style={styles.slider}
        minimumValue={4}
        maximumValue={32}
        step={1}
        onValueChange={setLength}
        value={value.length}
        minimumTrackTintColor="#4F46E5"
        maximumTrackTintColor="#c2c2e6ff"
        thumbTintColor="#4F46E5" 
        />
    </View> 
</View> 
); 
}