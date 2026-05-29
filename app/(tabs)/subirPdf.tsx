import { Colors } from "@/constants/Colors";
import { useState } from "react";
import { Image, Text, useColorScheme, View, StyleSheet, TouchableOpacity, Alert } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SubirPdf() {
    const colorScheme = useColorScheme();
    const theme = (colorScheme ?? 'light') as keyof typeof Colors;

    const seleccionarPdf = async () => {
        try {
            const resultado = await DocumentPicker.getDocumentAsync({ 
                type: "application/pdf",
                copyToCacheDirectory: true 
            });

            if (!resultado.canceled) {
                const asset = resultado.assets[0];
                Alert.alert("Subiendo...", "Estamos guardando tu patrón en la nube");

                // --- CONFIGURACIÓN CLOUDINARY ---
                const cloudName = 'dawjquwnh'; 
                const uploadPreset = 'patrones_app';
                const datos = new FormData();
                datos.append('file', {
                    uri: asset.uri,
                    name: asset.name,
                    type: 'application/pdf'
                } as any);
                datos.append('upload_preset', uploadPreset);

                const respuesta = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`, {
                    method: 'POST',
                    body: datos,
                });

                const dataJson = await respuesta.json();

                if (dataJson.secure_url) {
                    const urlServidor = dataJson.secure_url;

                    // Obtener lista actual de AsyncStorage
                    const previos = await AsyncStorage.getItem('@mis_pdfs');
                    const lista = previos ? JSON.parse(previos) : [];

                    // Crear el nuevo objeto de patrón
                    const nuevoPdf = {
                        id: Date.now().toString(),
                        nombre: asset.name,
                        uri: urlServidor,
                    };

                    // Guardar lista actualizada
                    await AsyncStorage.setItem('@mis_pdfs', JSON.stringify([...lista, nuevoPdf]));
                    
                    Alert.alert("¡Éxito!", "Patrón guardado en la nube y listo para tejer.");
                } else {
                    console.log("Error Cloudinary:", dataJson);
                    Alert.alert("Error", "El servidor no aceptó el archivo. Revisa el Upload Preset.");
                }
            }
        } catch (error) {
            console.log("Error General:", error);
            Alert.alert("Error", "No se pudo conectar con el servidor.");
        }
    };

    return (
        <View style={[styles.contenedorPrincipal, { backgroundColor: Colors[theme].contenedor1 }]}>
            <TouchableOpacity 
                style={[styles.contenedorSecundario, { backgroundColor: Colors[theme].contenedor2 || '#fff', borderColor: Colors[theme].bordes }]}
                onPress={seleccionarPdf}
            >
                <Text style={[styles.textosInformacion, { color: Colors[theme].texto }]}>
                    Toca para subir un patrón PDF a la nube
                </Text>
                <Image style={styles.imagen} source={require('@/assets/images/subir.png')} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedorPrincipal: { 
        flex: 1, 
        justifyContent: "center" 
    },
    contenedorSecundario: { 
        margin: 20, 
        padding: 40, 
        borderRadius: 25, 
        alignItems: "center", 
        borderWidth: 2, 
        borderStyle: 'solid' 
    },
    textosInformacion: { 
        fontSize: 18, 
        marginBottom: 20, 
        textAlign: 'center', 
        fontWeight: '500' 
    },
    imagen: { 
        width: 100, 
        height: 100 
    },
});