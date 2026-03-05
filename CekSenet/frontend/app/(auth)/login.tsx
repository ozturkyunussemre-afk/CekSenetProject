import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authService } from "../../services/api";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Hata", "Kullanıcı adı ve şifre gerekli");
      return;
    }
    setLoading(true);
    try {
      const res = await authService.login(username, password);
      await AsyncStorage.setItem("token", res.data.access_token);
      router.replace("/(tabs)");
    } catch {
      Alert.alert("Hata", "Kullanıcı adı veya şifre yanlış");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💼 Çek & Senet</Text>
      <Text style={styles.subtitle}>Takip Sistemi</Text>

      <TextInput
        style={styles.input}
        placeholder="Kullanıcı adı"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Giriş yapılıyor..." : "Giriş Yap"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
        <Text style={styles.link}>Hesabın yok mu? Kayıt ol</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#f0f4ff" },
  title: { fontSize: 32, fontWeight: "bold", textAlign: "center", color: "#1a237e" },
  subtitle: { fontSize: 16, textAlign: "center", color: "#666", marginBottom: 40 },
  input: { backgroundColor: "#fff", padding: 14, borderRadius: 10, marginBottom: 12, fontSize: 16, borderWidth: 1, borderColor: "#ddd" },
  button: { backgroundColor: "#1a237e", padding: 16, borderRadius: 10, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { textAlign: "center", marginTop: 16, color: "#1a237e", fontSize: 14 },
});
