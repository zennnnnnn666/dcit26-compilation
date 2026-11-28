import React from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const PRODUCTS = [
  { key: '1', title: 'Xbox', rating: '5/5', description: 'lorem ipsum' },
  { key: '2', title: 'PS5', rating: '4.8/5', description: 'lorem ipsum dolor sit amet' },
  { key: '3', title: 'Nintendo Switch', rating: '4.5/5', description: 'consectetur adipiscing elit' },
];

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function ProductScreen({ route }) {
  const { product } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.detailBox}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.rating}>{product.rating}</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Product" component={ProductScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: '#a0a0a0',
    borderRadius: 4,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: '#333',
  },
  detailBox: {
    padding: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#444',
  },
});