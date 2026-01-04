import {buscaDadosUsuario} from "./busca-dados-usuario";

export const checaPrimeiraVez = async () =>{

    const usuario = await buscaDadosUsuario();
    console.log(usuario);
    
    if(usuario === false){
        return "MeuFormularioTradicional"
    } 
    else{
        return "Botao"
    }
};