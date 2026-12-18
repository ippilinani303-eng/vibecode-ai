import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function RoadmapScreen() {
  const [modules, setModules] = useState([]);
  const router = useRouter();

  useEffect(() => {
    axios.get('http://127.0.0.1:3000/lessons/roadmap')
      .then(response => setModules(response.data))
      .catch(error => console.error('Error fetching roadmap:', error));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Learning Roadmap</Text>
      <FlatList
        data={modules}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: '/lesson', params: { moduleId: item.id } })}
          >
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 20, backgroundColor: '#f0f0f0', marginBottom: 10, borderRadius: 10 },
  cardText: { fontSize: 18 }
});
