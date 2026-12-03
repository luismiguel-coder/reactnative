import TelaMural from './src/screens/telaMural/TelaMural';
import TelaCadastro from './src/screens/telaCadastro/TelaCadastro';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';

export default function App() {
  const Stack = createNativeStackNavigator();

  const Cores = ['#FF5733', '#33FF57', '#5733FF', '#FF33A1'];
  const [perfil, setPerfil] = useState([
    { id: '1', nome: 'Luis Miguel', position: 'Desenvolvedor', bio: 'Sou um desenvolvedor de software apaixonado por criar soluções inovadoras e eficientes. Com experiência em diversas tecnologias, busco constantemente aprimorar minhas habilidades e contribuir para projetos desafiadores.', color: '#FF5733' },
    { id: '2', nome: 'Ana Luisa', position: 'Engenheira de Software', bio: 'Sou uma engenheira de software dedicada a criar soluções tecnológicas robustas e escaláveis. Com expertise em linguagens de programação e frameworks modernos, busco constantemente aprimorar minhas habilidades e contribuir para projetos inovadores.', color: '#33FF57' },
    { id: '3', nome: 'Carlos Silva', position: 'Designer de Interface', bio: 'Sou um designer de interface criativo e orientado a detalhes, especializado em criar experiências de usuário intuitivas e atraentes. Com conhecimento em ferramentas de design e desenvolvimento, busco constantemente inovar e melhorar a usabilidade dos produtos.', color: '#5733FF' },
    { id: '4', nome: 'Mariana Costa', position: 'Analista de Dados', bio: 'Sou uma analista de dados apaixonada por transformar informações em insights valiosos. Com habilidades em estatística, machine learning e visualização de dados, busco constantemente aprimorar minhas competências e contribuir para decisões estratégicas baseadas em evidências.', color: '#FF33A1' },
  ]);

  const SalvarPerfil = (novoPerfil: any) => {
    const novoUsuario = {
      id: Date.now().toString(),
      color: Cores[perfil.length % Cores.length],
      ...novoPerfil,
    };
    setPerfil([...perfil, novoUsuario]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Mural" options={{ title: 'Mural de Perfis' }}>
          {(props) => <TelaMural {...props} perfil={perfil} />}
        </Stack.Screen>

        <Stack.Screen name="Cadastro" options={{ title: 'Cadastro de Perfil' }}>
          {(props) => <TelaCadastro {...props} onSave={SalvarPerfil} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
