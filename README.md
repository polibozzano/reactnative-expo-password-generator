# 🔒 Password Generator App

A modern and minimal **Password Generator** built with **React Native + Expo**, designed for both security and great user experience.  
The app allows users to generate strong and customizable passwords with just one tap.  

![screenshot](./assets/screenshot.png) 

---

## Features

- Generate secure passwords instantly  
- Options to include:
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Symbols  
- Adjustable password length (via slider)  
- Copy to clipboard with one tap  
- Responsive and elegant UI with background + logo  
- Cross-platform (iOS, Android, Web with Expo)  

---

## Components Overview

### `Logo`
Custom logo component displayed at the top of the app.  
Keeps brand consistency across the layout.  

### `ButtonComponent`
Re-usable button with Pressable + icon (using `Feather`).  
- `GENERATE` → creates a new password (`refresh-cw` icon)  
- `COPY` → copies password to clipboard (`copy` icon)  

### `PasswordControls`
Container for user options:  
- Toggles (include uppercase, lowercase, numbers, symbols)  
- Slider to define password length  
- Styled with consistent colors and compact switches  

### `Home`
The main screen that ties everything together:  
- Background image with semi-transparent container  
- Logo at the top  
- Title + components centered  
- Password generation logic  

---


## Tech Stack

- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/)  
- [@expo/vector-icons](https://icons.expo.fyi/) for UI icons  
- [@react-native-community/slider](https://github.com/callstack/react-native-slider) for password length control  

---

## Installation

```bash
# clone repo
git clone https://github.com/polibozzano/reactnative-expo-password-generator.git

# install dependencies
cd reactnative-expo-password-generator
npm install

# run app
expo start
```

---

### License

This project is licensed under the MIT License – feel free to use, modify and share ❤️

