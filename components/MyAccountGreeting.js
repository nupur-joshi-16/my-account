import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppText from "../components/AppText";

function GreetingSection() {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <AppText style={styles.title}>Hey</AppText>
        <AppText style={styles.title}>There!</AppText>
      </View>
      <View style={styles.rightContainer}>
        <Ionicons name="person-outline" size={24} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 20,
    backgroundColor: "#f3f4f5",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: "600",
  },
  rightContainer: {
    flexDirection: "row",
    width: 64,
    height: 64,
    gap: 16,
    justifyContent: "center",
    backgroundColor: "#ccd0d4",
    borderRadius: 32,
    alignItems: "center",
  },
});

export default GreetingSection;
