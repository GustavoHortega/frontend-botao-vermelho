import AsyncStorage from "@react-native-async-storage/async-storage"

export const buscaDadosContatos = async () => {
    const dados = await AsyncStorage.getItem('@contatos');

    if(dados) {
        const contatos = JSON.parse(dados);
        console.log("Contatos encontrados com sucesso", contatos);
        return contatos
    }
    else {
        const contatos = JSON.parse(dados);
        console.log("Contatos não cadastrados", contatos);
        return null;
    }
}