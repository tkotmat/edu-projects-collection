import { StyleSheet } from 'react-native';

export const stylesInfoWindown = (colors) => {
  return StyleSheet.create({ 
    container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: colors.text,
  },
  price: {
    fontSize: 24,
    fontWeight: '600',
    marginVertical: 10,
    color: colors.text,
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 20,
    resizeMode: 'contain',
  },
  button: {
    marginTop: 30,
    width: '100%',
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
  colorText: {
    color: colors.text,
  },
  })
};