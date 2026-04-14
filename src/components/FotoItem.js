import { Image } from "react-native";

export default function FotoItem({ uri }) {
  return (
    <Image source={{ uri }} style={{ width: 100, height: 100, margin: 5 }} />
  );
}
