import PerfilCartao from '../../components/perfilCartao/perfilCartão';
import { View, ScrollView } from 'react-native';
import Cartao from '../../components/cartao/cartao';
import Botao from '../../components/botao/botao';
import { styles } from './styles';

export default function TelaMural({navigation, perfil }: any) {
  return (
    <ScrollView contentContainerStyle={styles.tela}>
      <Cartao>
        <View style={styles.linhaBotao}>
          <Botao
            text="Adicionar Perfil"
            onPress={() => navigation.navigate('Cadastro')}
          />
        </View>
      </Cartao>

      {perfil.map((p: any) => (
        <PerfilCartao
          key={p.id}
          nome={p.nome}
          position={p.position}
          bio={p.bio}
          color={p.color}
        />
      ))}
    </ScrollView>
  );
}
