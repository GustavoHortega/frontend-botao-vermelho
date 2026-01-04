import { Dimensions, StyleSheet } from "react-native";

import { themes } from "../../global/themes";


export const style = StyleSheet.create({

    container:{
        width: "100%",
        paddingTop: 30,
        height: Dimensions.get('window').height,
        flex:1,
        alignItems: "center",
        backgroundColor: themes.colors.bgScreen,
        gap: 30
    },
    textInput: {
        width: "70%",
        backgroundColor: "lightgray",
        borderRadius: 50,
    }
})