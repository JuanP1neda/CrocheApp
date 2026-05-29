import { Colors } from "@/constants/Colors";
import { useState, useEffect } from "react";
import { Image, Text, TextInput, useColorScheme, View, StyleSheet, TouchableOpacity, Alert, ScrollView } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'

interface ContadorData1 {
    id: number;
    nombre: string;
    puntosPorVueltas: string;
    totalPuntos: number;
    vueltas: number;
}

export default function contadorVueltas(){
    const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light';

    const [Contadores1, setContadores1] = useState<ContadorData1[]>([]);

    useEffect(() => {
        cargarDatos();
    }, []);

    useEffect(() => {
        guardarDatos();
    }, [Contadores1]);

    const guardarDatos = async () => {
        try {
            const jsonValue = JSON.stringify(Contadores1);
            await AsyncStorage.setItem("@mis_cuentas", jsonValue);
        }catch (e) { console.log("Error al guardar"); }
    };

    const cargarDatos = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('@mis_cuentas');
            if(jsonValue != null) setContadores1(JSON.parse(jsonValue));
        }catch (e) { console.log("Error al cargar"); }
    };
    
    const agregarContador = () => {
        const nuevo: ContadorData1 = {
            id: Date.now(),
            nombre: '',
            puntosPorVueltas: '',
            totalPuntos: 0,
            vueltas: 0,
        };

        setContadores1([...Contadores1, nuevo])
    };

    const sumarPuntos = (id: number) => {
        const nuevaLista = Contadores1.map(item => {
            if (item.id === id) {
                const p = parseFloat(item.puntosPorVueltas);
                if (isNaN(p)) return item;

                return{
                    ...item,
                    totalPuntos: item.totalPuntos + p,
                    vueltas: item.vueltas + 1
                };
            }
            return item;
        });
        setContadores1(nuevaLista);
    };

    const eliminarContador = (id: number) => {
    const listaFiltrada = Contadores1.filter(item => item.id !== id);
    
    setContadores1(listaFiltrada);
};

    const actualizarTexto = (id: number, campo: 'nombre' | 'puntosPorVueltas', valor: string) => {
        const nuevaLista = Contadores1.map(item => {
            if (item.id === id) {
                return {...item, [campo]: valor};
            }
            return item;
        });
        setContadores1(nuevaLista);
    }

    return (
        <View style={[styles.contenedorPrincipal, { backgroundColor: Colors[theme].contenedor1 }]}>
            <ScrollView style={{ width: '100%' }}>
                
                <Text style={[styles.titulo, {color: Colors[theme].titulo}]}>Mis Contadores</Text>

                {Contadores1.map((item) => (
                    <View key={item.id} style={[styles.contenedorSecundario, { backgroundColor: Colors[theme].contenedor2 }]}>
                        
                        <TouchableOpacity 
                            style={[styles.btn, styles.btnBorrar]} 
                            onPress={() => eliminarContador(item.id)}>
                            <Text style={styles.txtBtn}>Eliminar</Text>
                        </TouchableOpacity>


                        <Text style={{ color: Colors[theme].texto }}>
                            {item.nombre || "Sin nombre"}: {item.totalPuntos} | Vueltas: {item.vueltas}
                        </Text>

                        <TextInput
                            style={styles.inputText}
                            placeholder="¿Qué estás contando? (Manga, etc)"
                            value={item.nombre}
                            onChangeText={(t) => actualizarTexto(item.id, 'nombre', t)}
                        />

                        <TextInput
                            style={styles.inputText}
                            placeholder="Puntos por vuelta"
                            keyboardType="numeric"
                            value={item.puntosPorVueltas}
                            onChangeText={(t) => actualizarTexto(item.id, 'puntosPorVueltas', t)}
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

    botonVaciar:{
        backgroundColor: '#ff4444',
        padding: 10,
        borderRadius: 10,
        margin: 20,
        alignItems: 'center'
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
        padding: 15,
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
        width: '40%', 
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