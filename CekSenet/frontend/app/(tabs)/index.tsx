import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { cekService, senetService } from "../../services/api";

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    toplamCek: 0,
    bekleyenCek: 0,
    toplamSenet: 0,
    bekleyenSenet: 0,
  });
  const router = useRouter();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [cekRes, senetRes] = await Promise.all([
        cekService.getAll(),
        senetService.getAll(),
      ]);
      const cekler = cekRes.data;
      const senetler = senetRes.data;
      setStats({
        toplamCek: cekler.length,
        bekleyenCek: cekler.filter((c: any) => c.durum === "beklemede").length,
        toplamSenet: senetler.length,
        bekleyenSenet: senetler.filter((s: any) => s.durum === "beklemede").length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📊 Genel Durum</Text>

      <View style={styles.row}>
        <View style={[styles.card, { backgroundColor: "#1a237e" }]}>
          <Text style={styles.cardNumber}>{stats.toplamCek}</Text>
          <Text style={styles.cardLabel}>Toplam Çek</Text>
        </View>
        <View style={[styles.card, { backgroundColor: "#e65100" }]}>
          <Text style={styles.cardNumber}>{stats.bekleyenCek}</Text>
          <Text style={styles.cardLabel}>Bekleyen Çek</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, { backgroundColor: "#1b5e20" }]}>
          <Text style={styles.cardNumber}>{stats.toplamSenet}</Text>
          <Text style={styles.cardLabel}>Toplam Senet</Text>
        </View>
        <View style={[styles.card, { backgroundColor: "#880e4f" }]}>
          <Text style={styles.cardNumber}>{stats.bekleyenSenet}</Text>
          <Text style={styles.cardLabel}>Bekleyen Senet</Text>
        </View>
      </View>

      <Text style={styles.header}>⚡ Hızlı Erişim</Text>
      <TouchableOpacity style={styles.quickBtn} onPress={() => router.push("/(tabs)/cekler")}>
        <Text style={styles.quickBtnText}>📄 Çekleri Görüntüle</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.quickBtn} onPress={() => router.push("/(tabs)/senetler")}>
        <Text style={styles.quickBtnText}>📜 Senetleri Görüntüle</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4ff", padding: 16 },
  header: { fontSize: 18, fontWeight: "bold", color: "#333", marginVertical: 12 },
  row: { flexDirection: "row", gap: 12, marginBottom: 12 },
  card: { flex: 1, borderRadius: 12, padding: 20, alignItems: "center" },
  cardNumber: { fontSize: 36, fontWeight: "bold", color: "#fff" },
  cardLabel: { fontSize: 13, color: "#fff", opacity: 0.9, marginTop: 4 },
  quickBtn: { backgroundColor: "#fff", padding: 16, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: "#ddd" },
  quickBtnText: { fontSize: 16, color: "#1a237e", fontWeight: "500" },
});
