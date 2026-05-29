import { useLocalSearchParams, useRouter } from "expo-router";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { WebView } from "react-native-webview";

export default function VisorPdf() {
    const { uri } = useLocalSearchParams();
    const router = useRouter();
    const pdfUrl = decodeURIComponent(uri as string);

    const googleViewerUrl = `https://docs.google.com/viewer?url=${pdfUrl}&embedded=true`;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.btnVolver}>
                    <Text style={{color: 'white', fontWeight: 'bold'}}>← Volver</Text>
                </TouchableOpacity>
                <Text style={styles.titulo}>Vista de Patrón</Text>
            </View>

            <WebView 
                source={{ uri: googleViewerUrl }}
                style={{ flex: 1 }}
                originWhitelist={['*']}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { 
        paddingTop: 50, paddingBottom: 15, backgroundColor: '#2196F3', 
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 
    },
    btnVolver: { marginRight: 15 },
    titulo: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});