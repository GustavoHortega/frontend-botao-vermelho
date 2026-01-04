import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BotaoVermelho from './src/pages/botao-vermelho';
import CadastroContato from './src/pages/altera-dados';
import MeuFormularioTradicional from './src/pages/cadastro-usuario';
import Informacoes from './src/pages/informacoes'
import { SplashDecisao } from './src/pages/splash-decisao';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        name="Splash"
        component={SplashDecisao}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Botao"
        component={BotaoVermelho}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Cadastro"
        component={CadastroContato}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="MeuFormularioTradicional"
        component={MeuFormularioTradicional}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Informacoes"
        component={Informacoes}
        options={{ headerShown: false }}
      />


    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  )
};
