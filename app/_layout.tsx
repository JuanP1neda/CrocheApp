import { Stack } from "expo-router";
import { useColorScheme} from "react-native";
import { Colors } from "../constants/Colors";

export default function RootLayout(){
    const colorScheme = useColorScheme();
    const theme = colorScheme ?? 'light';


    return(
        <Stack
            screenOptions={{
                contentStyle: {backgroundColor: Colors[theme].contenedor1},
                headerShown: false,
            }}
        >
            <Stack.Screen name="index"/>
            <Stack.Screen name="(tabs)"/>
            
        </Stack>
    )
}