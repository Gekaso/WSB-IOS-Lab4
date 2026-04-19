import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  Pressable,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";

export default function App() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  // Krok 1: Pobranie lokalizacji po uzyskaniu zgody (wymóg 4.1)
  const getLocationAndWeather = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg(
          "Odmówiono dostępu do lokalizacji. Aplikacja nie może pobrać pogody."
        );
        setLoading(false);
        return;
      }

      let userLocation = await Location.getCurrentPositionAsync({});
      setLocation(userLocation);
      fetchWeather(userLocation.coords.latitude, userLocation.coords.longitude);
    } catch (error) {
      setErrorMsg("Wystąpił błąd podczas pobierania lokalizacji.");
      setLoading(false);
    }
  };

  // Krok 2: Pobranie danych z API Open-Meteo
  const fetchWeather = async (lat, lon) => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation&hourly=temperature_2m,precipitation_probability&forecast_days=2`;
      const response = await fetch(url);
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      setErrorMsg("Nie udało się pobrać danych pogodowych.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocationAndWeather();
  }, []);

  // Formatowanie prognozy godzinowej (24 kolejne rekordy)
  const renderHourlyItem = ({ item, index }) => (
    <View style={styles.hourCard}>
      <Text style={styles.hourText}>{index}:00</Text>
      <Text style={styles.tempSmall}>{item}°C</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pogoda Tu i Teraz</Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#007AFF"
          style={{ marginTop: 50 }}
        />
      ) : errorMsg ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMsg}</Text>
          <Pressable style={styles.btn} onPress={getLocationAndWeather}>
            <Text style={styles.btnText}>Spróbuj ponownie</Text>
          </Pressable>
        </View>
      ) : (
        weather && (
          <ScrollView style={styles.content}>
            {/* Pogoda aktualna */}
            <View style={styles.currentCard}>
              <Text style={styles.tempBig}>
                {weather.current.temperature_2m}°C
              </Text>
              <Text style={styles.info}>
                Wiatr: {weather.current.wind_speed_10m} km/h
              </Text>
              <Text style={styles.info}>
                Opad: {weather.current.precipitation} mm
              </Text>
              <Text style={styles.coords}>
                Lat: {location?.coords.latitude.toFixed(2)} Lon:{" "}
                {location?.coords.longitude.toFixed(2)}
              </Text>
            </View>

            {/* Rozszerzenie: Prognoza na 24h */}
            <Text style={styles.subTitle}>Prognoza na najbliższe 24h:</Text>
            <FlatList
              horizontal
              data={weather.hourly.temperature_2m.slice(0, 24)}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderHourlyItem}
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalList}
            />

            <Pressable
              style={styles.refreshBtn}
              onPress={getLocationAndWeather}
            >
              <Text style={styles.btnText}>🔄 Odśwież dane</Text>
            </Pressable>
          </ScrollView>
        )
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F4F8" },
  header: { padding: 20, backgroundColor: "#007AFF", alignItems: "center" },
  title: { color: "#FFF", fontSize: 22, fontWeight: "bold" },
  content: { padding: 20 },
  currentCard: {
    backgroundColor: "#FFF",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
    shadowOpacity: 0.1,
  },
  tempBig: { fontSize: 64, fontWeight: "bold", color: "#333" },
  info: { fontSize: 18, color: "#666", marginTop: 5 },
  coords: { fontSize: 12, color: "#AAA", marginTop: 15 },
  subTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },
  hourCard: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginRight: 10,
    alignItems: "center",
    width: 80,
  },
  hourText: { color: "#888" },
  tempSmall: { fontSize: 18, fontWeight: "bold" },
  refreshBtn: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 50,
  },
  btn: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  btnText: { color: "#FFF", fontWeight: "bold" },
  errorContainer: { padding: 40, alignItems: "center" },
  errorText: { color: "#D32F2F", textAlign: "center", marginBottom: 20 },
});
