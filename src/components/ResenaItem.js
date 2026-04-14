import { View, Text } from "react-native";

export default function ResenaItem({ resena }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text>{resena.texto}</Text>
      <Text style={{ fontSize: 10 }}>{resena.fecha}</Text>
    </View>
  );
}
