import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppText from "../components/AppText";

function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Ionicons name="chevron-back" size={24} />
      </View>

      <View style={styles.centerContainer}>
        <AppText style={[styles.title, styles.AppText]}>My Account</AppText>
      </View>

      <View style={styles.rightContainer}>
        <Ionicons name="heart-outline" size={24} />
        <Ionicons name="bag-handle-outline" size={24} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 90,
    width: "100%",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  leftContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  rightContainer: {
    flexDirection: "row",
    gap: 16,
    flex: 1,
    justifyContent: "flex-end",
  },
});

export default Header;
