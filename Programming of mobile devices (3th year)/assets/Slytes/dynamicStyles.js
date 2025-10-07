import { StyleSheet } from 'react-native';

export const getDynamicStyles = (colors) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.background,
    },
    section: {
      backgroundColor: colors.section || '#f4f6f9',
      padding: 10,
      borderRadius: 10,
      marginBottom: 10,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
      gap: 10,
    },
    icon: {
      fontSize: 24,
      marginRight: 10,
      color: colors.text,
    },
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    subHeading: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    infoText: {
      fontSize: 16,
      color: colors.text,
    },
    input: {
      flex: 1,
      padding: 10,
      backgroundColor: colors.input,
      marginRight: 10,
      color: colors.text,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 5,
    },
    button: {
      backgroundColor: colors.button,
      padding: 10,
      borderRadius: 8,
      alignItems: 'center',
    },
    buttonText: {
      color: colors.text,
      fontWeight: 'bold',
    },
    themeIcon: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      backgroundColor: colors.button,
      padding: 12,
      borderRadius: 30,
      elevation: 4,
    },
    themeIconText: {
      fontSize: 24,
      color: colors.text,
    },
  });
};
