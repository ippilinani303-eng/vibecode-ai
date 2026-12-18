import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://127.0.0.1:3001';

export default function WizardScreen() {
  const [project, setProject] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    try {
      const res = await axios.get(`${API_URL}/projects`);
      if (res.data && res.data.length > 0) {
        const projectRes = await axios.get(`${API_URL}/projects/${res.data[0].id}`);
        setProject(projectRes.data);
      } else {
        createProject();
      }
    } catch (err) {
      createProject();
    }
  };

  const createProject = async () => {
    try {
      const res = await axios.post(`${API_URL}/projects`, { title: 'My First App' });
      setProject(res.data);
    } catch (err) {
      console.error("Create project failed:", err);
      Alert.alert('Error', 'Could not create project');
    }
  };

  const nextStep = async () => {
    setLoading(true);
    try {
      console.log("Submitting step", project.current_step);
      const response = await axios.post(`${API_URL}/projects/${project.id}/next`, {
        stepData: { [`step_${project.current_step}`]: input }
      });
      console.log("Submit success:", response.data);
      setProject(response.data);
      setInput('');
      Alert.alert('Success', 'Step completed!');
    } catch (err) {
      console.error("Next step failed:", err);
      Alert.alert('Error', 'Failed to save step: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!project) return <View style={styles.container}><Text>Initializing project...</Text></View>;

  const isLastStep = project.current_step >= 20;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project: {project.title}</Text>
      <Text style={styles.instruction}>
        Step {project.current_step}: {project.currentStepConfig?.instruction || 'Loading...'}
      </Text>

      {!isLastStep ? (
        <>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Enter your idea..."
          />
          <Button title={loading ? "Saving..." : "Complete Step & Next"} onPress={nextStep} />
        </>
      ) : (
        <Text style={styles.finished}>Project Complete! 🎉</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold' },
  instruction: { marginVertical: 10, fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 20, borderRadius: 5 },
  finished: { fontSize: 20, color: 'green', marginTop: 20, fontWeight: 'bold' }
});
