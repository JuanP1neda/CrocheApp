import { Colors } from "@/constants/Colors";
import { useState, useEffect, useRef } from "react";
import { Text, TextInput, useColorScheme, View, StyleSheet, TouchableOpacity, ScrollView, AppState } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CronometroData {
    id: number;
    nombre: string;
    segundos: number;
    corriendo: boolean;
    ultimaMarca?: number;
}

export default function App() {
    const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light';
    const [cronometros, setCronometros] = useState<CronometroData[]>([]);
    const intervalos = useRef<{ [key: number]: any }>({});
    const appState = useRef(AppState.currentState);


    useEffect(() => {
        cargarDatos();
        
        const subscription = AppState.addEventListener("change", nextAppState => {
            if (appState.current.match(/inactive|background/) && nextAppState === "active") {
                sincronizarTiempos();
            }
            appState.current = nextAppState;
        });

        return () => subscription.remove();
    }, []);

    useEffect(() => {
        if (cronometros.length > 0) {
            guardarDatos();
        }
    }, [cronometros]);

    const guardarDatos = async () => {
        try {
            await AsyncStorage.setItem("@mis_tiempos", JSON.stringify(cronometros));
        } catch (e) { console.log("Error al guardar"); }
    };

    const cargarDatos = async () => {
        try {
            const data = await AsyncStorage.getItem('@mis_tiempos');
            if (data) {
                const listaCargada: CronometroData[] = JSON.parse(data);
                setCronometros(listaCargada);
                listaCargada.forEach(c => {
                    if (c.corriendo) iniciarIntervaloFisico(c.id);
                });
                sincronizarTiempos();
            }
        } catch (e) { console.log("Error al cargar"); }
    };

    const sincronizarTiempos = () => {
        setCronometros(prev => prev.map(c => {
            if (c.corriendo && c.ultimaMarca) {
                const ahora = Date.now();
                const diferenciaSegundos = Math.floor((ahora - c.ultimaMarca) / 1000);
                return { 
                    ...c, 
                    segundos: c.segundos + diferenciaSegundos, 
                    ultimaMarca: ahora 
                };
            }
            return c;
        }));
    };

    const iniciarIntervaloFisico = (id: number) => {
        if (intervalos.current[id]) clearInterval(intervalos.current[id]);
        intervalos.current[id] = setInterval(() => {
            setCronometros(actual => actual.map(item => 
                item.id === id ? { ...item, segundos: item.segundos + 1, ultimaMarca: Date.now() } : item
            ));
        }, 1000);
    };

    const agregarCronometro = () => {
        const nuevo: CronometroData = {
            id: Date.now(),
            nombre: '',
            segundos: 0,
            corriendo: false
        };
        setCronometros([...cronometros, nuevo]);
    };

    const toggleCronometro = (id: number) => {
        setCronometros(prev => prev.map(c => {
            if (c.id === id) {
                if (!c.corriendo) {
                    iniciarIntervaloFisico(id);
                    return { ...c, corriendo: true, ultimaMarca: Date.now() };
                } else {
                    clearInterval(intervalos.current[id]);
                    delete intervalos.current[id];
                    return { ...c, corriendo: false };
                }
            }
            return c;
        }));
    };

    const eliminarCronometro = (id: number) => {
        clearInterval(intervalos.current[id]);
        setCronometros(prev => prev.filter(c => c.id !== id));
    };

    const formatearTiempo = (seg: number) => {
        const horas = Math.floor(seg / 3600);
        const min = Math.floor((seg % 3600) / 60);
        const s = seg % 60;
        const pad = (n: number) => n < 10 ? `0${n}` : n;
        return `${horas > 0 ? pad(horas) + ':' : ''}${pad(min)}:${pad(s)}`;
    };

    return (
        <View style={[styles.principal, { backgroundColor: Colors[theme].contenedor1 }]}>
            <ScrollView style={{ width: '100%' }}>
                <Text style={[styles.titulo, {color: Colors[theme].texto}]}>Mis Tiempos</Text>
                
                {cronometros.map((item) => (
                    <View key={item.id} style={[styles.card, {backgroundColor: Colors[theme].contenedor2}]}>
                        <TextInput
                            style={[styles.input, {color: Colors[theme].texto}]}
                            placeholder="¿Qué mides?"
                            value={item.nombre}
                            onChangeText={(t) => setCronometros(prev => prev.map(c => c.id === item.id ? {...c, nombre: t} : c))}
                        />
                        
                        <Text style={[styles.reloj, {color: Colors[theme].texto}]}>{formatearTiempo(item.segundos)}</Text>

                        <View style={styles.filaBotones}>
                            <TouchableOpacity 
                                style={[styles.btn, item.corriendo ? styles.btnPausa : styles.btnPlay]} 
                                onPress={() => toggleCronometro(item.id)}
                            >
                                <Text style={styles.txtBtn}>{item.corriendo ? "Pausar" : "Iniciar"}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={[styles.btn, styles.btnBorrar]} onPress={() => eliminarCronometro(item.id)}>
                                <Text style={styles.txtBtn}>Eliminar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity style={styles.fab} onPress={agregarCronometro}>
                <Text style={styles.txtFab}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    principal: { 
        flex: 1, 
        paddingTop: 60 },
    titulo: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        textAlign: 'center',
         marginBottom: 20 
        },
    card: { 
        marginHorizontal: 20, 
        marginVertical: 10, 
        padding: 20, 
        borderRadius: 25, 
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    input: { 
        borderBottomWidth: 1, 
        borderColor: '#eee', 
        marginBottom: 15, 
        fontSize: 18, 
        textAlign: 'center',
        padding: 5
    },
    reloj: { 
        fontSize: 48, 
        fontWeight: '300', 
        textAlign: 'center', 
        marginVertical: 15, 
        fontFamily: 'monospace' 
    },
    filaBotones: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginTop: 10 
    },
    btn: { 
        padding: 12, 
        borderRadius: 15, 
        width: '45%', 
        alignItems: 'center' 
    },
    btnPlay: { 
        backgroundColor: '#4CAF50' 
    },
    btnPausa: { 
        backgroundColor: '#FF9800' 
    },
    btnBorrar: { 
        backgroundColor: '#F44336' 
    },
    txtBtn: { 
        color: 'white', 
        fontWeight: 'bold', 
        fontSize: 16 
    },
    fab: { 
        position: 'absolute', 
        bottom: 40,
        right: 30, 
        backgroundColor: '#2196F3',
        width: 65, height: 65, 
        borderRadius: 33, 
        justifyContent: 'center', 
        alignItems: 'center',
        elevation: 8
    },
    txtFab: { 
        color: 'white', 
        fontSize: 35 }
});