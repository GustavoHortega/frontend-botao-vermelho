import React from "react";
import {
    Text,
    View,
    Image,
    TouchableOpacity,
} from "react-native";

import Botao from "../../assets/botao-vermelho.png";
import { MenuNav } from "../../components/menu-nav";
import { style } from "./styles";
import { enviaAlerta } from "../../services/envia-alerta";

export default function botaoVermelho() {
    return (
        <View style={style.container}>
            <View style={style.boxMid}>
                <Text style={style.Text}>Botão de Emergência</Text>
                <TouchableOpacity onPress={() => {
                    enviaAlerta();
                    }}>
                    <Image source={Botao} />
                </TouchableOpacity>
                
            </View>
            <MenuNav />
        </View>

    )
}