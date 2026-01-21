import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Alert,ImageBackground} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const API_URL = "http://10.0.2.2:8000/api/login";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);
  

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Erreur", "Tous les champs sont obligatoires");
    return;
  }

  setLoading(true);

  try {
    const response = await axios.post(
      API_URL,
      { email, password },
      { headers: { Accept: "application/json" } }
    );

    const { user, token } = response.data;
    const role = user?.role; 

    if (!role) {
      Alert.alert("Erreur", "Rôle utilisateur introuvable");
      return;
    }

    // Stockage local
    await AsyncStorage.setItem("user", JSON.stringify(user));
    await AsyncStorage.setItem("role", role);
    await AsyncStorage.setItem("token", token);


  } catch (error) {
    Alert.alert(
      "Connexion échouée",
      error.response?.data?.message || "Erreur serveur"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <ImageBackground
      source={require("../assets/images/sante-sau-sl.jpeg")}
      style={styles.background}
      resizeMode="cover"
    >
      
    <View style={styles.overlay}>
      <Text style={styles.title}>Connexion</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />

      {/* MOT DE PASSE */}
<View style={styles.passwordContainer}>
  <TextInput
    placeholder="Mot de passe"
    value={password}
    onChangeText={setPassword}
    style={styles.passwordInput}
    secureTextEntry={secure}
  />

  <TouchableOpacity onPress={() => setSecure(!secure)}>
    <MaterialCommunityIcons
      name={secure ? "eye-off-outline" : "eye-outline"}
      size={22}
      color="#666"
    />
  </TouchableOpacity>
</View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
          {loading ? "Connexion..." : "Se connecter"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>
           Pas de compte ? Créez-en un
     </Text>
</TouchableOpacity>

    </View>
    </ImageBackground>
  );
}


const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
    color: "#3DC9B3",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#3DC9B3",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  passwordContainer: {
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 10,
  paddingHorizontal: 12,
  marginBottom: 15,
},
passwordInput: {
  flex: 1,
  paddingVertical: 12,
  fontSize: 16,
},

  link: {
  marginTop: 20,
  textAlign: "center",
  color: "#3DC9B3",
  fontSize: 16,
  fontWeight: "bold",
  textDecorationLine: "underline", // 🔹 ajout pour ressembler à un lien
}
});
