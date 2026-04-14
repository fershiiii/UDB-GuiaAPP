import { View, Text, Button, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { obtenerLugares, agregarFoto } from "../storage/lugaresStorage";
import { seleccionarImagen } from "../utils/imagePicker";
import FotoItem from "../components/FotoItem";
import ResenaItem from "../components/ResenaItem";

export default function DetalleLugarScreen({ route, navigation }) {
  const { idLugar } = route.params;
  const [lugar, setLugar] = useState(null);

  const cargarLugar = async () => {
    const lugares = await obtenerLugares();
    const encontrado = lugares.find((l) => l.id === idLugar);
    setLugar(encontrado);
  };

  useEffect(() => {
    cargarLugar();
  }, []);

  const handleAgregarFoto = async () => {
    const uri = await seleccionarImagen();
    if (uri) {
      await agregarFoto(idLugar, uri);
      cargarLugar();
    }
  };

  if (!lugar) return <Text>Cargando...</Text>;

  return (
    <ScrollView>
      <Text>{lugar.nombre}</Text>

      <Button title="Agregar Foto" onPress={handleAgregarFoto} />

      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {lugar.fotos?.map((f, i) => (
          <FotoItem key={i} uri={f} />
        ))}
      </View>

      <Button
        title="Agregar Reseña"
        onPress={() => navigation.navigate("AgregarResena", { idLugar })}
      />

      {lugar.resenas?.map((r, i) => (
        <ResenaItem key={i} resena={r} />
      ))}
    </ScrollView>
  );
}
