import { View, Text, FlatList } from "react-native";
import LugarCard from "../src/components/LugarCard";
import { lugares } from "../src/data/lugares";

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a", padding: 20 }}>

      <Text style={{
        color: "white",
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 20
      }}>
        Lugares turísticos 🌍
      </Text>

      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <LugarCard lugar={item} />}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}