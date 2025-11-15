import { Image, Text, StyleSheet, View } from 'react-native';

const UserCard = ({ ...props }) => {
  return (
    <View style={styles.textContainer}>
        <Image
          style={styles.avatar}
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          accessible
          accessibilityLabel="Аватар Анны Ивановой"
        />
        <Text style={styles.name}>{props.name}</Text>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.title}>{props.email}</Text>
        <Text style={styles.bio}>{props.bio}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#5481d4ff',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  textContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  
});

export default UserCard;