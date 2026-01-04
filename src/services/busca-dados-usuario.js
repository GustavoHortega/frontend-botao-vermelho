import AsyncStorage from "@react-native-async-storage/async-storage";

export const buscaDadosUsuario = async () => {
    const dados = await AsyncStorage.getItem('@usuario');

    if(dados) {
        const usuario = JSON.parse(dados);

        return usuario;
    }
    else{
       console.log("Usuário não existe");
       return false;
    }
};