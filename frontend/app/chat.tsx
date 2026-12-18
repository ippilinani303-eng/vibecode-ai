import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://127.0.0.1:3001';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages([...messages, userMessage]);
    setInput('');

    try {
      // Sending prompt AND the context of where the user is
      const response = await axios.post(`${API_URL}/ai/chat`, {
        prompt: input,
        context: "Vibe Coding Academy Student"
      });

      setMessages(prev => [...prev, userMessage, { role: 'ai', content: response.data.response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, userMessage, { role: 'ai', content: 'Error: Could not connect to AI.' }]);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatArea}>
        {messages.map((msg, index) => (
          <Text key={index} style={msg.role === 'user' ? styles.userMsg : styles.aiMsg}>
            {msg.role.toUpperCase()}: {msg.content}
          </Text>
        ))}
      </ScrollView>
      <View style={styles.inputArea}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Ask your mentor..." />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  chatArea: { flex: 1, marginBottom: 10 },
  userMsg: { textAlign: 'right', color: 'blue', marginBottom: 5 },
  aiMsg: { textAlign: 'left', color: 'green', marginBottom: 5 },
  inputArea: { flexDirection: 'row' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', marginRight: 10, padding: 5 }
});
