import { useState } from "react";
import { View, Text } from "react-native";
import Cartao from "../cartao/cartao";
import Botao from "../botao/botao";
import Cabecalho from "../cabecalho/cabecalho"; // ajuste o caminho se a pasta tiver outro nome
import  {estilo}  from "./style"; // ajuste o nome/caminho se o arquivo de estilo for diferente

export default function PerfilCartao({ nome, position, color, bio }: any) {
  const [curtidas, setCurtidas] = useState(0);
  const [seguir, setSeguir] = useState(false);
  const [mostrarBio, setMostrarBio] = useState(false);

  return (
    <Cartao>
      <Cabecalho nome={nome} position={position} color={color} />

      {mostrarBio && <Text style={estilo.bio}>{bio}</Text>}

      <Text style={estilo.contadorCurtidas}>❤️ {curtidas} Curtidas: </Text>

      <View style={estilo.linhaBotoes}>
        <Botao
          text="Curtir"
          onPress={() => setCurtidas(curtidas + 1)}
        />

        <Botao
          text={seguir ? 'Seguindo ✓' : 'Seguir'}
          active={seguir}
          onPress={() => setSeguir(!seguir)}
        />

        <Botao
          text={mostrarBio ? 'Ocultar Bio' : 'Ver Bio'}
          onPress={() => setMostrarBio(!mostrarBio)}
        />
      </View>
    </Cartao>
  );
}


