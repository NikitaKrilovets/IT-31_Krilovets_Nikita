import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Image,
  ScrollView
} from 'react-native';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника:', count);
  }, [count]);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Лічильник</Text>

      <Text
        style={[
          styles.counter,
          count === 0 && styles.zero,
          count > 0 && count <= 10 && styles.positive,
          count > 10 && styles.warning
        ]}
      >
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.greenButton,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.redButton,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount((prev) => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.grayButton,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ProductCard({ title, price, image }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <Pressable
      style={styles.productCard}
      onLongPress={() =>
        Alert.alert(
          'Інформація про товар',
          `Назва: ${title}\nЦіна: ${price} грн`
        )
      }
    >
      <Image
        source={{ uri: image }}
        style={styles.productImage}
        resizeMode="contain"
      />

      <Text style={styles.productTitle}>{title}</Text>

      <Text style={styles.price}>{price} грн</Text>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite ? styles.favoriteActive : styles.favoriteInactive,
          pressed && styles.buttonPressed
        ]}
        onPress={toggleFavorite}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'В обраному' : 'До обраного'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Таймер</Text>

      <Text style={styles.timerText}>{seconds} сек.</Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          styles.grayButton,
          pressed && styles.buttonPressed
        ]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Практична робота №5</Text>

        <Text style={styles.subtitle}>
          Стан, події та стилізація в React Native
        </Text>

        <Counter />

        <Timer />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Товари</Text>

          <View style={styles.products}>
            <ProductCard
              title="iPhone 17"
              price={40000}
              image="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400"
            />

            <ProductCard
              title="Samsung Galaxy"
              price={30000}
              image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
            />

            <ProductCard
              title="Google Pixel"
              price={25000}
              image="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f4f7'
  },

  container: {
    flexGrow: 1,
    padding: 16,
    gap: 20
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222'
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center'
  },

  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    gap: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd'
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222'
  },

  counter: {
    fontSize: 48,
    fontWeight: 'bold'
  },

  zero: {
    color: 'gray'
  },

  positive: {
    color: 'green'
  },

  warning: {
    color: 'red'
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10
  },

  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 55
  },

  greenButton: {
    backgroundColor: '#28a745'
  },

  redButton: {
    backgroundColor: '#dc3545'
  },

  grayButton: {
    backgroundColor: '#555'
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  buttonPressed: {
    opacity: 0.5
  },

  timerText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1677cc'
  },

  products: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12
  },

  productCard: {
    width: '47%',
    backgroundColor: '#f8f8f8',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    gap: 8
  },

  productImage: {
    width: 110,
    height: 110
  },

  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center'
  },

  price: {
    fontSize: 15,
    color: '#16833b',
    fontWeight: 'bold'
  },

  favoriteButton: {
    width: '100%',
    padding: 9,
    borderRadius: 8,
    alignItems: 'center'
  },

  favoriteActive: {
    backgroundColor: '#16833b'
  },

  favoriteInactive: {
    backgroundColor: '#555'
  }
});
