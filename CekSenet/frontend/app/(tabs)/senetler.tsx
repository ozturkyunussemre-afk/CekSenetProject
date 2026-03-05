import { View, Text, StyleSheet } from "react-native";

// Bu ekran bir sonraki adımda tamamlanacak
export default function SenetlerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Senetler ekranı yakında...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f0f4ff" },
  text: { fontSize: 18, color: "#666" },
});
