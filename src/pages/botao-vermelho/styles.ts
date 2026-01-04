import { Dimensions, StyleSheet } from "react-native";

import { themes } from "../../global/themes";


export const style = StyleSheet.create({

    container:{
        width: "100%",
        height: Dimensions.get('window').height,
        flex:1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: themes.colors.bgScreen,
    },
    boxMid:{
        height: Dimensions.get('screen').height/10*9,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        
    },
    Text:{
        fontWeight: "bold",
        fontSize: 35,
        color: "#141823",
    },
    botao: {
        width: 200,
        height: 200,
        borderRadius: 50,
        color: "red",
    },
});