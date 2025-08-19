import {StyleSheet} from "react-native";

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  logoContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignSelf: 'center',
    padding: 5,
  },
  container: {
    flexGrow: 0,
    maxHeight: '80%',
    minHeight: '50%',
    width: '90%',
    padding: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    //Border
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
    //ShadowBox
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 5,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    color: '#fff',
    marginBottom: 15
  },
  optionsContainer: {
    width: '90%',
    marginBottom: 10,
  },
  inputContainer: {
    width: '90%',
    gap: 5,
    marginBottom: 10,
  },
});

export default styles;