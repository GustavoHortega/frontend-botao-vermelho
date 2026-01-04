import { buscaDadosContatos } from "./busca-dados-contato"
import { buscaDadosUsuario } from "./busca-dados-usuario";
import { Alert } from "react-native";



export const enviaAlerta = async () => {
   const contatos = await buscaDadosContatos();
   const usuario = await buscaDadosUsuario();

   try {

      if(contatos === null) {
         await Alert.alert('Contatos não cadastrados, vá até a tela de configurações!');

      }
      else {
         console.log("ALERTA - O SR(A).", usuario.nome, "DONO DO CELULAR:", usuario.celular, "ESTA EM PERIGO!!!!!!");
         Alert.alert('O sinal está funcionando');
         
      }
      
   } catch (error) {
      console.log('Um erro inesperado ocorreu:', error);
   }
   
};