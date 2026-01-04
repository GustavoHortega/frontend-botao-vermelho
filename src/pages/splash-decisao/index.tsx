import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { checaPrimeiraVez } from "../../services/checa-primeira-vez";

export function SplashDecisao() {
  const navigation = useNavigation();

  useEffect(() => {
    const decidir = async () => {
      const rota = await checaPrimeiraVez();
      navigation.replace(rota);
    };

    decidir();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}