import { Colors } from "@/constants/Colors";
import { useState, useEffect } from "react";
import { Image, Text, TextInput, useColorScheme, View, StyleSheet, TouchableOpacity, Alert, ScrollView } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'

interface ContadorData {
    id: number;
    nombre: string;
    numeroPuntos: string;
    metaPuntos: string;
    totalPuntos: number;
}

export default function controlVueltas(){
     const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light';

    const [Contadores, setContadores] = useState<ContadorData[]>([]);

    useEffect(() => {
        cargarDatos();
    }, []);

    useEffect(() => {
        guardarDatos();
    }, [Contadores]);

    const guardarDatos = async () => {
        try {
            const jsonValue = JSON.stringify(Contadores);
            await AsyncStorage.setItem("@mis_cuentas", jsonValue);
        }catch (e) { console.log("Error al guardar"); }
    };

    const cargarDatos = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('@mis_cuentas');
            if(jsonValue != null) setContadores(JSON.parse(jsonValue));
        }catch (e) { console.log("Error al cargar"); }
    };
    
    const agregarContador = () => {
        const nuevo: ContadorData = {
            id: Date.now(),
            nombre: '',
            numeroPuntos: '',
            metaPuntos: '',
            totalPuntos: 0,
        };

        setContadores([...Contadores, nuevo])
    };

    const sumarPuntos = (id: number) => {
        const nuevaLista = Contadores.map(item => {
            if (item.id === id) {
                const p = parseFloat(item.numeroPuntos);
                const meta = parseFloat(item.metaPuntos);
                if (isNaN(p)) return item;
                if (item.totalPuntos + p === meta){
                    Alert.alert("¡Bien Echo!", "Terminaste una vuelta")
                    return {
                        ...item,
                        totalPuntos: item.totalPuntos + p
                    };
                }
                if(item.totalPuntos + p > meta){
                    Alert.alert("¡Pasaste el limite!", "Ya llegaste a las meta establecida")
                    return{
                        ...item,
                        totalPuntos: item.totalPuntos
                    }
                }

                return{
                    ...item,
                    totalPuntos: item.totalPuntos + p
                };
            }
            return item;
        });
        setContadores(nuevaLista);
    };

    

    const eliminarContador = (id: number) => {
    const listaFiltrada = Contadores.filter(item => item.id !== id);
    
    setContadores(listaFiltrada);
};

    const actualizarTexto = (id: number, campo: 'nombre' | 'numeroPuntos'| 'metaPuntos' , valor: string) => {
        const nuevaLista = Contadores.map(item => {
            if (item.id === id) {
                return {...item, [campo]: valor};
            }
            return item;
        });
        setContadores(nuevaLista);
    }

    return (
        <View style={[styles.contenedorPrincipal, { backgroundColor: Colors[theme].contenedor1 }]}>
            <ScrollView style={{ width: '100%' }}>
                
                <Text style={[styles.titulo, {color: Colors[theme].titulo}]}>Mis Controles</Text>

                {Contadores.map((item) => (
                    <View key={item.id} style={[styles.contenedorSecundario, { backgroundColor: Colors[theme].contenedor2 }]}>

                        <TouchableOpacity 
                            style={[styles.btn, styles.btnBorrar]} 
                            onPress={() => eliminarContador(item.id)}>
                            <Text style={styles.txtBtn}>Eliminar</Text>
                        </TouchableOpacity>

                        <Text style={[styles.texto, {color: Colors[theme].texto}]}>
                            {item.nombre || "Sin nombre"}: {item.totalPuntos}
                        </Text>

                        <TextInput
                            style={styles.inputText}
                            placeholder="¿Qué estás contando? (Manga, etc)"
                            value={item.nombre}
                            onChangeText={(t) => actualizarTexto(item.id, 'nombre', t)}
                        />

                        <TextInput
                            style={styles.inputText}
                            placeholder="Digite el numero total de puntos por vueltas"
                            keyboardType="numeric"
                            value={item.metaPuntos}
                            onChangeText={(t) => actualizarTexto(item.id, 'metaPuntos', t)}
                        />

                        <TextInput
                            style={styles.inputText}
                            placeholder="¿En cuantos puntos deseas dividir la vuelta?"
                            keyboardType="numeric"
                            value={item.numeroPuntos}
                            onChangeText={(t) => actualizarTexto(item.id, 'numeroPuntos', t)}
                        />

                        <TouchableOpacity onPress={() => sumarPuntos(item.id)}>
                            <Image style={styles.imagen} source={require('@/assets/images/mas.png')} />
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity style={styles.fab} onPress={agregarContador}>
                <Text style={styles.txtFab}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedorPrincipal: { 
        flex: 1, 
        paddingVertical: 50 
    },
    texto: {
        fontSize: 18,
    },
    textoVaciar: {
        color: 'white',
        fontWeight: 'bold'
    },
    titulo: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        textAlign: 'center', 
        marginBottom: 20 
    },
    
    contenedorSecundario: {
        margin: 20,
        padding: 12,
        borderRadius: 20,
        alignItems: "center",
        elevation: 3,
    },

    imagen: { 
        margin: 10,
        width: 80, 
        height: 80 
    },

    inputText: {
        backgroundColor: "#fff",
        borderRadius: 8,
        width: '100%',
        marginVertical: 5,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
    },
     btn: { 
        padding: 10, 
        borderRadius: 8, 
        width: '25%', 
        alignItems: 
        'center',
        margin: 20,
    },
    btnBorrar: {
        backgroundColor: '#F44336' 
    },
    txtBtn: { 
        color: 'white', 
        fontWeight: 'bold' 
    },
    fab: { 
        position: 'absolute', 
        bottom: 30, 
        right: 30, 
        backgroundColor: '#2196F3', 
        width: 60, 
        height: 60, 
        borderRadius: 30, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    txtFab: { 
        color: 'white', 
        fontSize: 30 
    },

    logoMas: { width: 80, 
        height: 80 
    },
});