import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [itemText, setItemText] = useState('');
  const [items, setItems] = useState([]);

  const handleAddItem = () => {
    const trimmed = itemText.trim();
    if (!trimmed) return;

    setItems((prevItems) => [...prevItems, trimmed]);
    setItemText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={itemText}
          onChangeText={setItemText}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        {items.map((item, index) => (
          <View key={`${item}-${index}`} style={styles.listItemCard}>
            <Text style={styles.listItemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: 50,
    paddingHorizontal: 24,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#b0b0b0',
    paddingHorizontal: 10,
    fontSize: 14,
    backgroundColor: '#ffffff',
    marginRight: 8,
  },
  addButton: {
    height: 40,
    paddingHorizontal: 12,
    backgroundColor: '#2196f3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  listContainer: {
    width: '100%',
  },
  listItemCard: {
    backgroundColor: '#7a7a7a',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 6,
  },
  listItemText: {
    color: '#1e1e1e',
    fontSize: 13,
  },
});
