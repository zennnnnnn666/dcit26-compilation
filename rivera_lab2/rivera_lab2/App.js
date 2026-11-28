import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Student Profile</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>Bert Lemuel T. Rivera</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Age:</Text>
        <Text style={styles.value}>20</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.value}>BSCS 3-4</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>About me:</Text>
        <Text style={styles.value}>
          Third-year Computer Science student interested in software development,
          web systems, and mobile applications, with hands-on experience leading
          projects and building practical tools.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.bullet}>- Barista NC II Certified (TESDA)</Text>
        <Text style={styles.bullet}>
          - Project Manager — CentriTruck Web Management System
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.bullet}>- HTML & CSS</Text>
        <Text style={styles.bullet}>- JavaScript</Text>
        <Text style={styles.bullet}>- PHP & MySQL</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#ffffff',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#111111',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 22,
  },
  bullet: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 21,
    paddingLeft: 8,
  },
});