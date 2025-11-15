import { StyleSheet, Text, View } from 'react-native';
// import Header from "./components/Header";
import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Header name="Мой профиль"/>
        <UserCard
          name="Анна Иванова"
          title="Senior Frontend Developer"
          email="ivan@example.com"
          bio="Люблю React Native, путешествия и кофе. Разрабатываю мобильные приложения уже 5 лет."/>
          <Skills skills={[
            'React Native',
            'TypeScript',
            'JavaScript',
            'UI/UX Design',
            'Mobile Development'
          ]}/>
          <Footer copyright="© 2025 Мое приложение"/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
  }
});
