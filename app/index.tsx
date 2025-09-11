import { Text, View } from "react-native";
import Navbar from "./navbar";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* <Text>Edit app/index.tsx to edit this screen.</Text> */}
      <Navbar
        style={{
          width: 20,
        }}
      />
    </View>
  );
}
