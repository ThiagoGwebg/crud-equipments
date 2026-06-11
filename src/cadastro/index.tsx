import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './style';

const CadastroScreen = () => {
  const navigation = useNavigation();
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [sala, setSala] = useState('')

  const handleSalvar = async () => {
    if (!nome || !descricao) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos!');
      return;
    }

    try {
      // 1. Busca as tarefas. Se não existir nada, inicializa um array vazio []
      const savedTasks = await AsyncStorage.getItem('@tasks');
      const tasks = savedTasks ? JSON.parse(savedTasks) : [];

      // 2. Cria a nova tarefa com o ID corrigido (usando .slice)
      const newTask = {
        id: Math.random().toString(36).slice(2, 11),
        nome,
        descricao,
        sala,
        executada: false,
      };

      // 3. Adiciona ao array
      const updatedTasks = [...tasks, newTask];

      // 4. Salva de volta
      await AsyncStorage.setItem('@tasks', JSON.stringify(updatedTasks));

      Alert.alert('Sucesso', 'Tarefa cadastrada!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Houve um problema ao salvar localmente.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Novo Equipamento</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome do equipamento"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Descrição completa"
          value={descricao}
          onChangeText={setDescricao}
          multiline
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Sala onde está alocado"
          value={sala}
          onChangeText={setSala}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={handleSalvar}>
          <Text style={styles.buttonText}>Salvar Tarefa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CadastroScreen;