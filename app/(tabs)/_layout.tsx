import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from "react-native";
import { Colors } from "../../constants/Colors";

export default function Tablayout(){
    const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light'



    return(
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors[theme].titulo,
                tabBarInactiveTintColor: theme === 'dark' ? '#888' : '#ccc',
                headerStyle: {
                    backgroundColor: Colors[theme].headerFooter,
                },
                headerShadowVisible: false,
                headerTintColor: Colors[theme].titulo,
                tabBarStyle:{
                    backgroundColor: Colors[theme].headerFooter,
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Casa',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'home' : 'home'} color={color} size={24}/>
                    )
                }}
            />
            <Tabs.Screen
                name="contadores"
                options={{
                    title: 'Contadores',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'apps' : 'apps'} color={color} size={24}/>
                    )
                }}
            />
            <Tabs.Screen
                name="tiempo"
                options={{
                    title: 'Contador de Tiempo',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'alarm' : 'alarm'} color={color} size={24}/>
                    )
                }}
            />
            <Tabs.Screen
                name="calculadora"
                options={{
                    title: 'Calculadora',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'calculator' : 'calculator'} color={color} size={24}/>
                    )
                }}
            />
            <Tabs.Screen
                name="subirPdf"
                options={{
                    title: 'Subir Pdf',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'document-text' : 'document-text'} color={color} size={24}/>
                    )
                }}
            />
        </Tabs>
    )
}