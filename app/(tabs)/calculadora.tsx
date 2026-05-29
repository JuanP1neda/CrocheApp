import { useState } from "react";
import { Colors } from "@/constants/Colors";
import { Image, Text, TextInput, useColorScheme, View, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function calculadora(){
    const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light';

    const [Valor, setValor] = useState('');
    const [Horas, setHoras] = useState('');
    const [Porcentaje, setPorcentaje] = useState('');
    const [Resultado, setResultado] = useState<number | null>(null);

    const calcularCosto = () =>{
        const v = parseFloat(Valor);
        const h = parseFloat(Horas);
        const p = parseFloat(Porcentaje);

        if (isNaN(v) || isNaN(h) || isNaN(p)){
            Alert.alert('¡Atención!', 'Ingresa solo numero, sin espacios')
        }
        
        const pagoHora = 3.000;
        const subTotal = v + (h * pagoHora) 
        const total = subTotal + (subTotal * (p / 100))

        setResultado(total);
    };

    return(
        <View style={[styles.contenedorPrincipal, {backgroundColor: Colors[theme].contenedor1}]}>
            
            <View style={[styles.contenedorSecundario, {backgroundColor: Colors[theme].contenedor2, borderColor: Colors[theme].bordes}]}>
                <View style={styles.contenedorTerceario}>
                    <Text style={[styles.textTerceario, {color: Colors[theme].texto}]}>Valor de materiales</Text>
                    <TextInput 
                        style={styles.inputText} 
                        value={Valor}
                        onChangeText={setValor}
                        keyboardType="numeric"
                    />
                </View>

                <View style={styles.contenedorTerceario}>
                    <Text style={[styles.textTerceario, {color: Colors[theme].texto}]}>Numero de horas trabajadas</Text>
                    <TextInput 
                        style={styles.inputText} 
                        value={Horas}
                        onChangeText={setHoras}
                        keyboardType="numeric"
                    />
                </View>

                <View style={styles.contenedorTerceario}>
                    <Text style={[styles.textTerceario, {color: Colors[theme].texto}]}>Porcetaje de ganancias</Text>
                    <TextInput 
                        style={styles.inputText} 
                        value={Porcentaje}
                        onChangeText={setPorcentaje}
                        keyboardType="numeric"
                    />
                </View>

                <View style={styles.contenedorButton}>
                    <TouchableOpacity 
                        style={[styles.button, {backgroundColor: Colors[theme].botonesEnlaces}]}
                        onPress={calcularCosto}    
                    >
                        <Text style={styles.textButton}>
                            Calcular
                        </Text>
                    </TouchableOpacity>
                </View>

                <Text style={[styles.textoInformacion, {color: Colors[theme].titulo}]}>
                    El valor a cobrar es: {Resultado !== null ? `$${Resultado.toFixed(3)}` : "..."}
                </Text>
            </View>

        </View>

        
    )
}

const styles = StyleSheet.create({
    contenedorPrincipal: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    contenedorSecundario: {
        margin: 15,
        borderRadius: 15,
        borderStyle: "solid",
        borderWidth: 2,
        width: 350,
        alignItems: "center"
    },
    contenedorTerceario: {
        marginLeft: 30,
        marginRight: 30,
        marginTop: 30,
        marginBottom: 0,
        alignItems: "center"
    },
    textTerceario: {
        fontSize: 15
    },
    inputText: {
        backgroundColor: "#ffffff",
        borderRadius: 10,
        padding: 10,
        color: "#000000",
        width: 250
    },
    contenedorButton: {
        alignItems: "center",
        margin: 30
    },
    button: {
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
        padding: 15,
    },
    textButton: {
        fontSize: 16,
    },
    textoInformacion: {
        fontSize: 17,
        marginBottom: 30,
    },
})