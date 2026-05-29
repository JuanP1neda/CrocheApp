import { Colors } from "@/constants/Colors";
import { useRouter } from "expo-router";
import { View, Text, Image, Pressable, StyleSheet, useColorScheme, ScrollView } from "react-native";

function LinkFijo ({href, img, txt, theme}: {href: string, img: any, txt: string, theme: keyof typeof Colors}) {
    const router = useRouter();
    return (
        <Pressable style={styles.boton} onPress={() => router.push(href as any)}>
            <View style={[styles.contenedorProducto, {backgroundColor: Colors[theme].contenedor2}]}>
                <Image source={img} style={styles.image}/>
                <View style={styles.contenedorTexto}>
                    <Text style={{color: Colors[theme].texto}}>{txt}</Text>
                </View>
            </View>
        </Pressable>
    )
}

export default function contadores(){
    const colorScheme = useColorScheme();
    const theme = (colorScheme ?? 'light') as keyof typeof Colors;
    return (
        
        <View style={[styles.contenedor1,{backgroundColor: Colors[theme].contenedor1}]}>
            <View>
                <LinkFijo 
                    theme={theme} 
                    href="/contadorVueltas" 
                    img={require('@/assets/images/contadoresVueltas.png')} 
                    txt="Contador de Vueltas Multiples" 
                />
            </View>
            <View>
                <LinkFijo 
                    theme={theme} 
                    href="/controlVueltas" 
                    img={require('@/assets/images/controlVueltas.png')} 
                    txt="Control de Vueltas" 
                />
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    contenedor1:{
        flex: 1,
        justifyContent: 'center',
    },
    boton:{
        alignItems: 'center',
        justifyContent: 'center'
    },
    contenedorProducto: {
        margin: '8%',
        borderRadius: 50,
        padding: 15,
        width: 250,
        height: 250,

        alignItems: 'center',
        justifyContent: 'center'
    },
    image: {
        width: 125,
        height: 125,
        margin: 20,
    },
    contenedorTexto:{

    },

})