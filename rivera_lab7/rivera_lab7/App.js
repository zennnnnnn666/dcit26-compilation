import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://randomuser.me/api');
      const data = await response.json();
      setUser(data.results[0]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {loading || !user ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={styles.centerContent}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile', { user })}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.homeImage}
            />
          </TouchableOpacity>
          <Text style={styles.homeName}>
            {user.name.first} {user.name.last}
          </Text>
          <TouchableOpacity style={styles.button} onPress={fetchUser}>
            <Text style={styles.buttonText}>RANDOM USER</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

function ProfileScreen({ route }) {
  const { user } = route.params;

  return (
    <ScrollView style={styles.profileContainer}>
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: user.picture.large }}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 About</Text>
        <Text style={styles.detailText}>Age: {user.dob.age}</Text>
        <Text style={styles.detailText}>Birthday: {user.dob.date}</Text>
        <Text style={styles.detailText}>Gender: {user.gender}</Text>
        <Text style={styles.detailText}>
          Address: {user.location.street.number} {user.location.street.name},{' '}
          {user.location.city}, {user.location.country}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✉️ Contact</Text>
        <Text style={styles.detailText}>Email: {user.email}</Text>
        <Text style={styles.detailText}>Phone: {user.phone}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>— Other</Text>
        <Text style={styles.detailText}>
          Date registered: {user.registered.date}
        </Text>
      </View>
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
  },
  homeImage: {
    width: 160,
    height: 160,
    borderRadius: 4,
  },
  homeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  profileContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 4,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 12,
    color: '#444',
    marginVertical: 2,
  },
});