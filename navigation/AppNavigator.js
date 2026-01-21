import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import Page1Screen from "../screens/Page1Screen";
import LoginScreen from "../screens/LoginScreen";  
import DemandeRendezVous from "../screens/DemandeRendezVous";
import ProgrammerRendzVous from "../screens/ProgrammerRendezVous";
import LogoutButton from "../components/LogoutButton";
import RegisterScreen from "../screens/RegisterScreen";
import ListerRendezVous from "../screens/ListerRendezVous";
import MesRendezVous from "../screens/MesRendezVous";

const Stack = createNativeStackNavigator();

export default function AppNavigator({initialRoute }) {
  return (
    <Stack.Navigator initialRouteName={initialRoute}  screenOptions={{
        headerRight: () => <LogoutButton />,
        headerStyle: {
          backgroundColor: '#3DC9B3',elevation:0,shadowOpacity:0,// ta couleur personnalisée
        },
        headerTransparent: false,
        headerTintColor: '#fff', // couleur du texte et des icônes
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      
    
      <Stack.Screen name="Accueil" component={HomeScreen}/>
      <Stack.Screen name="DemandeRendezVous" component={DemandeRendezVous} options={{ title: "Demande de rendez-vous" }}/>
      <Stack.Screen name="ProgrammerRendezVous" component={ProgrammerRendzVous} options={{ title: "Programmer des rendez-vous" }}/>
      <Stack.Screen name="ListerRendezVous" component={ListerRendezVous} options={{ title: " Les rendez-vous" }}/>
      <Stack.Screen name="MesRendezVous" component={MesRendezVous} options={{ title: " Mes rendez-vous" }}/>

      {/* <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Veuillez vous inscrire" }}/> */}




      <Stack.Screen name="Page1" component={Page1Screen}  options={{ title: "Gestion des rendez-Vous" }}/>
    </Stack.Navigator>
  );
}
