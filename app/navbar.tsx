import { Image, Text, View } from "react-native";

import mapImage from "../assets/images/map.png";

export default function Navbar({ style }) {
  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: "center",
        },
        style,
      ]}
    >
      {/* <Text>Edit app/index.tsx to edit this screen.</Text> */}
      <Image source={mapImage} style={{ width: 50, height: 50 }} />
    </View>
  );
}
