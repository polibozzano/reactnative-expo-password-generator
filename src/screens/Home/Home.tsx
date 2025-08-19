import React, {useState} from "react";
import { View, ImageBackground, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import styles from "./HomeStyles";
import { Logo } from "../../components/Logo/Logo";
import { ButtonComponent } from "../../components/Button/ButtonComponent";
import { PasswordControls, PasswordOptions } from "components/PasswordControls/PasswordControls";

export default function Home() {
    const [options, setOptions] = useState<PasswordOptions>({
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: false,
        length: 12,
    });

return (
    <View style={styles.appContainer}>
        <ImageBackground 
        source={require('../../../assets/background.jpg')}
        style={styles.imageContainer}>

        <View style={styles.logoContainer}>
            <Logo/>
        </View>

        <View style={styles.container}>
            <Text style={styles.title}>PASSWORD GENERATOR</Text>

            {/* Options */}
            <View style={styles.optionsContainer}>
                <PasswordControls value={options} onChange={setOptions}/>
            </View>

            {/* Buttons */}   
            <View style={styles.inputContainer}>
                <ButtonComponent options={options}/>
            </View>
            
        </View>
        </ImageBackground>

        <StatusBar style="dark"/>
    </View>
    );
};

