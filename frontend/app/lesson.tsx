import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useLocalSearchParams } from 'expo-router';
import axios from 'axios';

export default function LessonScreen() {
  const { moduleId } = useLocalSearchParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (moduleId) {
      axios.get(`http://127.0.0.1:3000/lessons/module/${moduleId}`)
        .then(response => {
          setLessons(response.data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching lessons:', error);
          setLoading(false);
        });
    }
  }, [moduleId]);

  if (loading) return <ActivityIndicator style={styles.container} />;

  return (
    <FlatList
      data={lessons}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.lessonContainer}>
          <Text style={styles.title}>{item.title}</Text>
          {item.video_url && (
            <Video
              source={{ uri: item.video_url }}
              style={styles.video}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
            />
          )}
          <Text style={styles.content}>{item.content}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  lessonContainer: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  video: { width: '100%', height: 250, marginBottom: 10, backgroundColor: '#000' },
  content: { fontSize: 16 }
});
