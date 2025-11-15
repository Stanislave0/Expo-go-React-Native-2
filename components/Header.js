import { Text, StyleSheet } from 'react-native';

const Header = ({ name }) => {
  return (
    <Text style={styles.name}>{name}</Text>
  );
};

const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Header;