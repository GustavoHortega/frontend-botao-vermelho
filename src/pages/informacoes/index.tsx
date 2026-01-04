import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity, Linking } from 'react-native';
import Ionicons from "@expo/vector-icons/Ionicons";

import Botao from "../../assets/botao-vermelho.png"
import { MenuNav } from '../../components/menu-nav';

import { themes } from '../../global/themes';


export default function Informacoes() {

    return (
        <View style={style.container}>
            <View style={style.top}>
                <Image source={Botao} style={{ resizeMode: "contain", width: "40%", height: "40%" }} />
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>Botão Vermelho 0.0.1</Text>
                <Text style={{ fontSize: 18, textAlign: "center"}} >Este aplicativo foi desenvolvido para fins acadêmicos e está em fase de testes.</Text>

            </View>
            <View style={style.middle}>
                <Text style={{ fontSize: 15 }}>
                    Desenvolvido informações do desenvolvedor:
                    {"\n \n"}
                    Nome: Gustavo Dellamare Hortega da Silva
                    {"\n"}
                    RA: 5220700
                    {"\n"}
                    Faculdade: Uninter | Campo Grande - MS
                    {"\n"}
                </Text>
                <TouchableOpacity style={{ alignItems: "center", marginTop: 50 }} onPress={ () =>{
                    Linking.openURL("https://github.com/GustavoHortega");
                }} >
                    <Ionicons name="logo-github" size={100} color="#030C1F" margin={0} />
                    <Text style={{ fontSize: 15 }} >github.com/GustavoHortega</Text>
                </TouchableOpacity>
            </View>

            <MenuNav />
        </View>

    )
};

const style = StyleSheet.create({
    container: {
        width: "100%",
        height: Dimensions.get('window').height,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: themes.colors.bgScreen,
    },
    top: {
        height: Dimensions.get('screen').height / 10 * 4.5,
        width: "90%",
        alignItems: "center",
        justifyContent: "center",
        gap: 10
    },
    middle: {
        height: Dimensions.get('screen').height / 10 * 4.5,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    }
})
