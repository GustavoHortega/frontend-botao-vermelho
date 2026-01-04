import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import {
  Text,
  TextInput,
  View,
  Button,
  Alert,
} from "react-native";

import { MenuNav } from "../../components/menu-nav";
import { style } from "./styles";

export default function CadastroContato() {

  // =========================
  // Estados dos contatos e usuario
  // =========================
  const [contato1, setContato1] = useState('');
  const [contato2, setContato2] = useState('');
  const [contato3, setContato3] = useState('');
  const [usuario, setUsuario] = useState({ nome: '', celular: '' });

  // ==========================================
  // Carrega os contatos ao abrir a tela
  // ==========================================
  useEffect(() => {
    const carregarDados = async () => {
      try {
        //contatos
        const dadosSalvosContatos = await AsyncStorage.getItem('@contatos');
        if (dadosSalvosContatos) {
          const contatos = JSON.parse(dadosSalvosContatos);

          setContato1(contatos.contato1 || '');
          setContato2(contatos.contato2 || '');
          setContato3(contatos.contato3 || '');
        }
        //usuario
        const dadosUsuario = await AsyncStorage.getItem('@usuario');
        if (dadosUsuario) {
          setUsuario(JSON.parse(dadosUsuario));
        }

      } catch (error) {
        console.log('Erro ao carregar contatos:', error);
      }
    };

    carregarDados();
  }, []);

  // ==================================
  // Salva os contatos no storage
  // ==================================
  const handleSubmeter = async () => {
    try {
      const dadosContatos = {
        contato1,
        contato2,
        contato3,
      };

      if (dadosContatos.contato1 == '' || dadosContatos.contato2 == '' || dadosContatos.contato3 == '') {
        Alert.alert("Contatos não podem estar vazios!")
      }
      else if (dadosContatos.contato1.length == 11 && dadosContatos.contato2.length == 11 && dadosContatos.contato3.length == 11) {
        await AsyncStorage.setItem(
          '@contatos',
          JSON.stringify(dadosContatos)
        );

        Alert.alert('Dados alterados com sucesso');
        console.log('Dados alterados com sucesso:', dadosContatos);
      }
      else {
        Alert.alert('Informe um celular válido: DDD + Celular (Somente números)')
      }

    } catch (error) {
      console.log('Erro ao salvar dados:', error);
    }
  };

  // =========================
  // Renderização da tela
  // =========================
  const navigation = useNavigation();
  return (
    <View style={style.container}>

      <View style={style.boxTop}>
        <Text style={{ fontSize: 25 }}>Meus dados</Text>
        <Text style={style.textUsuario}>Nome: {usuario.nome}</Text>
        <Text style={style.textUsuario}>Celular: {usuario.celular}</Text>
        <Button
          title="Editar"
          color="red"
          onPress={() => {
            navigation.navigate('MeuFormularioTradicional');
          }} />
      </View>

      <View style={style.boxMid}>
        <Text style={{ fontSize: 25 }}>Contatos de Emergência</Text>

        <TextInput
          placeholder="Digite o contato 1"
          style={style.textInput}
          value={contato1}
          onChangeText={setContato1}
          keyboardType="phone-pad"
          maxLength={11}
        />

        <TextInput
          placeholder="Digite o contato 2"
          style={style.textInput}
          value={contato2}
          onChangeText={setContato2}
          keyboardType="phone-pad"
          maxLength={11}
        />

        <TextInput
          placeholder="Digite o contato 3"
          style={style.textInput}
          value={contato3}
          onChangeText={setContato3}
          keyboardType="phone-pad"
          maxLength={11}
        />

        <Button
          title="Alterar"
          onPress={handleSubmeter}
        />
      </View>

      <MenuNav />
    </View>
  );
}
