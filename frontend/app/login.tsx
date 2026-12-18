import { useState } from "react";
import { Text, View, TextInput, Button, StyleSheet } from "react-native";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:3000/users/register", {
        email,
        password,
      });
      alert("Registration Successful!");
      console.log(response.data);
    } catch (e) {
      alert("Registration Failed");
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VibeCode AI Login</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 10 }
});
