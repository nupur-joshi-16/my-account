import MyAccount from "./screens/MyAccount";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <MyAccount />
    </SafeAreaProvider>
  );
}
