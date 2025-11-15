import { Text, StyleSheet, View } from 'react-native';

const Skills = ({skills}) => {
  return (
    <View style={styles.textContainer}>
        <Text style={styles.myskills}>Мои навыки</Text>
        <View style={styles.skillsContainer}>
            {skills.map((skill, index) => (
            <View key={index} style={styles.skillItem}>
                <Text style={styles.skillText}>{skill}</Text>
            </View>
            ))}
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  myskills: {
    fontSize: 24,
    fontWeight: 'bold',
    // marginBottom: 1,
    marginTop: 10,
  },
  textContainer: {
    alignItems: 'center',
  },
  skillsContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  marginTop: 10,
  },
  skillItem: {
    backgroundColor: '#d8e5ffff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  skillText: {
    fontSize: 12,
    color: '#333',
  },
});

export default Skills;