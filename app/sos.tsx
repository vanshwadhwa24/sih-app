import { StyleSheet, Text, View } from "react-native";

export default function SOS() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SOS Emergency</Text>
      <Text style={styles.subtitle}>Emergency assistance and contacts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ff4444",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#ffffff",
  },
});