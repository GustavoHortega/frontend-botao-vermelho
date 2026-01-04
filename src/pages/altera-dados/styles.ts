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
    boxTop:{
        height: Dimensions.get('screen').height/10*4.5,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: 20
    },  
    boxMid:{
        height: Dimensions.get('screen').height/10*4.5,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: 20
        
    },
    textInput: {
        backgroundColor: "lightgray",
        borderRadius: 15,
        width: "70%",
    },
    textUsuario: {
        fontSize: 15,
        backgroundColor: "lightgray",
        padding: 15,
        borderRadius: 15,
    },
})