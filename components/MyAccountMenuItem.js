import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppText from "../components/AppText";

function MenuItem({ title, subtitle, icon }) {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.subtitle}>{subtitle}</AppText>
      </View>
      <View style={styles.rightContainer}>
        <Ionicons name={icon} size={24} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    marginHorizontal: 24,
    // backgroundColor: "red",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eeeeee",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 24,
    letterSpacing: 0,
    color: "#001325",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 16,
    letterSpacing: 0,
    color: "#0013255c",
  },
  rightContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default MenuItem;
