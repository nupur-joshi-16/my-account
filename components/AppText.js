import { Text } from "react-native";

function AppText({ children, style }) {
  return (
    <Text
      style={[
        {
          fontFamily: "Inter_400Regular",
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export default AppText;
