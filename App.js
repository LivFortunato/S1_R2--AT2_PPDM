import React, { useState } from "react";
import { View,Text,TextInput,StyleSheet,Pressable,Alert} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  const salvarCadastro = () => {
    Alert.alert("Sucesso", "Registro salvo com sucesso!");
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>Cadastro de usuário</Text>

      <View style={styles.card}>

        <Text>Nome</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu nome"
        />

        <Text>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Digite seu e-mail"
        />

        <Text>Telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          placeholder="Digite seu telefone"
        />

        <Text>Data de nascimento</Text>
        <TextInput
          style={styles.input}
          value={dataNascimento}
          onChangeText={setDataNascimento}
          placeholder="DD/MM/AAAA"
        />

        <Pressable style={styles.botao} onPress={salvarCadastro}>
          <Text style={styles.textoBotao}>Salvar</Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e5c5ed",
    alignItems: "center",
    justifyContent: "center",
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 26,
  },

  card: {
    width: "95%",
    backgroundColor: "#c18ade",
    borderWidth: 1,
    borderColor: "#3e0560",
    borderRadius: 15,
    padding: 25,
    shadowColor: "#c39fd6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    alignItems: "center",
  },

  input: {
    width: "95%",
    borderWidth: 1,
    borderColor: "#a82fd1",
    borderRadius: 5,
    padding: 15,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#833197",
    padding: 12,
    borderRadius: 5,
    width: "95%",
    alignItems: "center",
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
