import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, TextInput, Button, Text, Image, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { style } from "./styles"
import Botao from "../../assets/botao-vermelho.png"


export default function MeuFormularioTradicional() {
  const [celular, setCelular] = useState('');
  const [nome, setNome] = useState('');
  
  const navigation = useNavigation();
  
  const handleSubmeter = async () => {
    try {
      const dadosUsuario = {
        nome: nome,
        celular: celular
      };

      if (dadosUsuario.celular == '' || dadosUsuario.nome == '') {

        Alert.alert('Os campos não podem estar vazios');
      }
      else if (dadosUsuario.celular.length == 11) {

        await AsyncStorage.setItem(
          '@usuario',
          JSON.stringify(dadosUsuario)
        );

        console.log('Dados salvos com sucesso:', dadosUsuario);
        navigation.navigate("Botao");

      }
      else {

        Alert.alert('Informe um celular válido: DDD + Celular (Somente números)');

      }

    } catch (error) {
      console.log('Erro ao salvar dados:', error);
    }

  };

  return (
    <View style={style.container}>
      <Image source={Botao} style={{ resizeMode: "contain", width: "70%" }} />
      <Text style={{ fontSize: 30, fontWeight: "bold" }}>Cadastro</Text>
      <TextInput
        style={style.textInput}
        placeholder=" Celular"
        value={celular}
        onChangeText={setCelular}
        keyboardType='phone-pad'
        maxLength={11}
      />
      <TextInput
        style={style.textInput}
        placeholder=" Nome completo"
        value={nome}
        onChangeText={setNome}
      />
      <Button title="Salvar"
        onPress={async () => {
          await handleSubmeter();
        }} />
    </View>
  );
};
