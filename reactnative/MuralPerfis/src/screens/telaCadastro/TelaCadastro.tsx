import { ScrollView, View, Text, TextInput } from "react-native";
import { useState } from "react";
import { styles } from "./styles";
import Botao from "../../components/botao/botao";

export default function TelaCadastro({ navigation, onSave }: any) {
  const [text, setText] = useState("");
  const [position, setPosition] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");

  const salvar = () => {
    if (text.trim() === '' || position.trim() === '' || bio.trim() === '') {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    setError("");
    onSave({ nome: text, position, bio });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.tela}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        placeholder="Digite seu nome completo"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />

      <Text style={styles.label}>Cargo</Text>
      <TextInput
        placeholder="Digite seu cargo"
        value={position}
        onChangeText={setPosition}
        style={styles.input}
      />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        placeholder="Digite sua bio"
        value={bio}
        onChangeText={setBio}
        style={styles.input}
      />

      {error !== "" && <Text style={styles.erro}>{error}</Text>}

      <View style={styles.linhaBotao}>
        <Botao text="Salvar Perfil" active onPress={salvar} />
      </View>
    </ScrollView>
  );
}
