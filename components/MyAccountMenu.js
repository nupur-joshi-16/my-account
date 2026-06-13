import { View } from "react-native";
import MenuItem from "../components/MyAccountMenuItem";
import { menuItems } from "../data/menuItems";

function Menu() {
  return (
    <View>
      {menuItems.map((item) => (
        <MenuItem
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          icon={item.icon}
        />
      ))}
    </View>
  );
}

export default Menu;
