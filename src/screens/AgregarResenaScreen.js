import { View, TextInput, Button } from "react-native";
import { useState } from "react";
import { agregarResena } from "../storage/lugaresStorage";

export default function AgregarResenaScreen({ route, navigation }) {
  const { idLugar } = route.params;
  const [texto, setTexto] = useState("");

  const guardar = async () => {
    if (!texto) return;

    await agregarResena(idLugar, texto);
    navigation.goBack();
  };

  return (
    <View>
      <TextInput
        placeholder="Escribe tu reseña"
        value={texto}
        onChangeText={setTexto}
        style={{ borderWidth: 1, margin: 10 }}
      />

      <Button title="Guardar" onPress={guardar} />
    </View>
  );
}
