import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/MyAccountHeader";
import GreetingSection from "../components/MyAccountGreeting";
import Menu from "../components/MyAccountMenu";
import { useFonts, Inter_400Regular } from "@expo-google-fonts/inter";
import { ScrollView } from "react-native";

// Component
function MyAccount() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Header />
        <GreetingSection />
        <Menu />
      </ScrollView>
    </SafeAreaView>
  );
}

export default MyAccount;
