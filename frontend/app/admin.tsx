import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, FlatList } from 'react-native';
import axios from 'axios';

export default function AdminDashboard() {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    // Fetch all lessons (we'll need a new route or just list modules first)
    // For now, let's just use a static list to demonstrate the update capability
    setLessons([
      { id: 101, title: 'Lesson 1: The Basics', video_url: '', pdf_url: '' },
      { id: 102, title: 'Lesson 2: Advanced Topics', video_url: '', pdf_url: '' },
    ]);
  }, []);

  const updateLesson = async (id, video_url, pdf_url) => {
    try {
      await axios.patch(`http://127.0.0.1:3000/lessons/${id}`, { video_url, pdf_url });
      Alert.alert('Success', 'Lesson updated!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update lesson');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin: Manage Lessons</Text>
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <TextInput
              style={styles.input}
              placeholder="Video URL"
              onChangeText={(text) => item.video_url = text}
            />
            <TextInput
              style={styles.input}
              placeholder="PDF URL"
              onChangeText={(text) => item.pdf_url = text}
            />
            <Button title="Update" onPress={() => updateLesson(item.id, item.video_url, item.pdf_url)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 15, backgroundColor: '#f9f9f9', marginBottom: 15, borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 }
});
