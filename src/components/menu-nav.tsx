import { View, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { Dimensions } from "react-native";

export function MenuNav(){
    const navigation = useNavigation();

    return(
        <View style={style.container}>
            <Ionicons name="home" size={40} color="gray" margin="auto" onPress={() => { 
                navigation.navigate('Botao') }} />
            <Ionicons name="information" size={40} color="gray" margin="auto" onPress={() => { 
                navigation.navigate('Informacoes') }} />
            <Ionicons name="settings" size={40} color="gray" margin="auto" onPress={() => { 
                navigation.navigate('Cadastro') }} />
        </View>
    );
};

const style = StyleSheet.create({
    container:{
        height: Dimensions.get('screen').height/10,
        width: "100%",
        backgroundColor: "white",
        display: "flex",
        flexDirection:"row",
        alignItems: "center",
    }
});