import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, KeyboardAvoidingView,
  Platform, StatusBar,
} from 'react-native';

const API_URL = 'http://192.168.1.5:8000';

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Hata', 'Tüm alanları doldurun!');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Başarılı! ✅', `Hoş geldin, ${username}!`);
      } else {
        Alert.alert('Hata ❌', data.detail || 'Giriş başarısız!');
      }
    } catch (err: any) {
  Alert.alert('Bağlantı Hatası ❌', err.message || 'Bilinmeyen hata');
}
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Hata', 'Tüm alanları doldurun!');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Hata ❌', 'Şifreler eşleşmiyor!');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Başarılı! ✅', 'Kayıt başarılı! Şimdi giriş yapabilirsin.');
        setIsLogin(true);
        setUsername(''); setEmail(''); setPassword(''); setConfirmPassword('');
      } else {
        Alert.alert('Hata ❌', data.detail || 'Kayıt başarısız!');
      }
    } catch (err: any) {
  Alert.alert('Bağlantı Hatası ❌', err.message || 'Bilinmeyen hata');
}
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>₺</Text>
        </View>
        <Text style={styles.appName}>ÇekSenet</Text>
        <Text style={styles.appSubtitle}>Senet Takip Sistemi</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, isLogin && styles.tabActive]} onPress={() => setIsLogin(true)}>
          <Text style={[styles.tabText, isLogin && styles.tabTextActive]}>Giriş Yap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, !isLogin && styles.tabActive]} onPress={() => setIsLogin(false)}>
          <Text style={[styles.tabText, !isLogin && styles.tabTextActive]}>Kayıt Ol</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Kullanıcı Adı</Text>
          <TextInput style={styles.input} placeholder="kullanıcı adınızı girin"
            placeholderTextColor="#444" value={username} onChangeText={setUsername} autoCapitalize="none" />
        </View>

        {!isLogin && (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>E-posta</Text>
            <TextInput style={styles.input} placeholder="e-posta adresinizi girin"
              placeholderTextColor="#444" value={email} onChangeText={setEmail}
              autoCapitalize="none" keyboardType="email-address" />
          </View>
        )}

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Şifre</Text>
          <TextInput style={styles.input} placeholder="şifrenizi girin"
            placeholderTextColor="#444" value={password} onChangeText={setPassword} secureTextEntry />
        </View>

        {!isLogin && (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Şifre Tekrar</Text>
            <TextInput style={styles.input} placeholder="şifrenizi tekrar girin"
              placeholderTextColor="#444" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
          </View>
        )}

        <TouchableOpacity style={styles.button} onPress={isLogin ? handleLogin : handleRegister} activeOpacity={0.85}>
          <Text style={styles.buttonText}>{loading ? 'Lütfen bekleyin...' : isLogin ? 'Giriş Yap' : 'Kayıt Ol'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.switchText}>
            {isLogin ? 'Hesabın yok mu? Kayıt ol' : 'Zaten hesabın var mı? Giriş yap'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f', alignItems: 'center', justifyContent: 'center', padding: 24 },
  bgCircle1: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: '#1a3a2a', top: -80, right: -80, opacity: 0.5 },
  bgCircle2: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: '#0d2a1a', bottom: -50, left: -50, opacity: 0.5 },
  header: { alignItems: 'center', marginBottom: 36 },
  logoBox: { width: 70, height: 70, borderRadius: 20, backgroundColor: '#00c853', alignItems: 'center', justifyContent: 'center', marginBottom: 14, elevation: 10 },
  logoText: { fontSize: 36, color: '#fff', fontWeight: 'bold' },
  appName: { fontSize: 30, fontWeight: '800', color: '#ffffff', letterSpacing: 1 },
  appSubtitle: { fontSize: 13, color: '#00c853', letterSpacing: 3, marginTop: 4, textTransform: 'uppercase' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#111118', borderRadius: 12, padding: 4, marginBottom: 28, width: '100%', borderWidth: 1, borderColor: '#1e1e2e' },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '#00c853' },
  tabText: { color: '#555', fontWeight: '600', fontSize: 14 },
  tabTextActive: { color: '#fff' },
  form: { width: '100%', gap: 16 },
  inputContainer: { gap: 6 },
  inputLabel: { color: '#888', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', marginLeft: 2 },
  input: { backgroundColor: '#111118', borderWidth: 1, borderColor: '#1e1e2e', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, color: '#fff', fontSize: 15 },
  button: { backgroundColor: '#00c853', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 8, elevation: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  switchText: { color: '#00c853', textAlign: 'center', fontSize: 13, marginTop: 4 },
});
