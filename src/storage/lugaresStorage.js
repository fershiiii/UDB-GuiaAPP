import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "lugares";

// 📌 Obtener todos los lugares
export const obtenerLugares = async () => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Error obteniendo lugares:", error);
    return [];
  }
};

// 📌 Guardar lista completa
export const guardarLugares = async (lugares) => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(lugares));
  } catch (error) {
    console.log("Error guardando lugares:", error);
  }
};

// 📌 Inicializar datos (solo si está vacío)
export const inicializarLugares = async () => {
  const lugares = await obtenerLugares();

  if (lugares.length === 0) {
    const iniciales = [
      {
        id: 1,
        nombre: "Edificio A",
        tipo: "Edificio",
        descripcion: "Aulas principales",
        lat: 13.7,
        lng: -89.2,
        fotos: [],
        resenas: [],
      },
      {
        id: 2,
        nombre: "Biblioteca",
        tipo: "Oficina",
        descripcion: "Área de estudio",
        lat: 13.701,
        lng: -89.201,
        fotos: [],
        resenas: [],
      },
    ];

    await guardarLugares(iniciales);
  }
};

// 📌 Obtener un lugar por ID
export const obtenerLugarPorId = async (idLugar) => {
  const lugares = await obtenerLugares();
  return lugares.find((l) => l.id === idLugar);
};

// 📸 Agregar foto a un lugar
export const agregarFoto = async (idLugar, uri) => {
  const lugares = await obtenerLugares();

  const nuevos = lugares.map((lugar) => {
    if (lugar.id === idLugar) {
      return {
        ...lugar,
        fotos: [...(lugar.fotos || []), uri],
      };
    }
    return lugar;
  });

  await guardarLugares(nuevos);
};

// ✍️ Agregar reseña
export const agregarResena = async (idLugar, texto) => {
  const lugares = await obtenerLugares();

  const nuevaResena = {
    texto,
    fecha: new Date().toLocaleDateString(),
  };

  const nuevos = lugares.map((lugar) => {
    if (lugar.id === idLugar) {
      return {
        ...lugar,
        resenas: [...(lugar.resenas || []), nuevaResena],
      };
    }
    return lugar;
  });

  await guardarLugares(nuevos);
};
