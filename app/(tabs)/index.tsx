import { Colors } from "@/constants/Colors";
import { useState, useCallback } from "react";
import { Image, Pressable, StyleSheet, Text, View, useColorScheme, ScrollView, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useFocusEffect } from "expo-router";

export default function Index() {
  const colorScheme = useColorScheme();
  const theme = (colorScheme ?? 'light') as keyof typeof Colors;
  const router = useRouter();
  const [pdfsSubidos, setPdfsSubidos] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      const cargarPdfs = async () => {
        try {
          const datos = await AsyncStorage.getItem('@mis_pdfs');
          if (datos) setPdfsSubidos(JSON.parse(datos));
        } catch (e) {
          console.log("Error al cargar PDFs");
        }
      };
      cargarPdfs();
    }, [])
  );

  const eliminarPdf = async (id: string) => {
    Alert.alert("Eliminar Patrón", "¿Quieres borrar este archivo de tu lista?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Eliminar", 
        style: "destructive",
        onPress: async () => {
          const nuevaLista = pdfsSubidos.filter(p => p.id !== id);
          setPdfsSubidos(nuevaLista);
          await AsyncStorage.setItem('@mis_pdfs', JSON.stringify(nuevaLista));
        }
      }
    ]);
  };

 const verDocumento = (uri: string) => {
  let urlLimpia = uri.replace('http://', 'https://');
  
  let urlFinal = urlLimpia.replace('/image/upload/', '/raw/upload/');

  router.push({
    pathname: "/visorPdf",
    params: { uri: encodeURIComponent(urlFinal) }
  });
};

  return (
    <ScrollView style={{ backgroundColor: Colors[theme].contenedor1 }}>
      <View style={styles.contenedorPrincipal}>
        <Text style={[styles.tituloSeccion, { color: Colors[theme].texto }]}>Mis Patrones en la Nube</Text>

        {pdfsSubidos.length === 0 ? (
            <Text style={{marginTop: 50, color: '#888'}}>Aún no tienes patrones subidos.</Text>
        ) : (
            pdfsSubidos.map((pdf) => (
                <View key={pdf.id} style={styles.wrapperTarjeta}>
                  <Pressable style={styles.botonPdf} onPress={() => verDocumento(pdf.uri)}>
                    <View style={[styles.contenedorProducto, { backgroundColor: Colors[theme].contenedor2 || '#fff' }]}>
                      <Image source={require('@/assets/images/subir.png')} style={styles.imagenIcono} />
                      <View style={styles.contenedorTexto}>
                        <Text style={{ color: Colors[theme].texto, fontWeight: 'bold' }} numberOfLines={1}>
                          {pdf.nombre}
                        </Text>
                        <Text style={{ color: '#666', fontSize: 12 }}>Disponible en la nube</Text>
                      </View>
                    </View>
                  </Pressable>
      
                  <TouchableOpacity style={styles.btnEliminar} onPress={() => eliminarPdf(pdf.id)}>
                    <Text style={styles.txtEliminar}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: { 
    paddingVertical: 20, 
    alignItems: 'center' 
  },
  tituloSeccion: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    alignSelf: 'flex-start', 
    marginLeft: 25, 
    marginBottom: 20 
  },
  wrapperTarjeta: { 
    width: '90%',
    marginBottom: 20, 
    alignItems: 'center' 
  },
  botonPdf: { 
    width: '100%' 
  },
  contenedorProducto: { 
    padding: 15,
     borderRadius: 20, 
     flexDirection: 'row', 
     alignItems: 'center', 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: {
       width: 0, 
       height: 2 
    },
    shadowOpacity: 0.1, 
    shadowRadius: 4
  },
  imagenIcono: { 
    width: 50, 
    height: 50, 
    borderRadius: 10 
  },
  contenedorTexto: { 
    flex: 1, 
    marginLeft: 15 
  },
  btnEliminar: { 
    backgroundColor: '#ff4444', 
    paddingVertical: 5, 
    paddingHorizontal: 12, 
    borderRadius: 8, 
    marginTop: -10, 
    elevation: 4 
  },
  txtEliminar: { 
    color: 'white', 
    fontSize: 11, 
    fontWeight: 'bold' 
  }
});