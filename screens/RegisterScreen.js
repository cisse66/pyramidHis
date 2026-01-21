import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity, StyleSheet, Alert,ImageBackground} from "react-native";
import { Picker } from "@react-native-picker/picker"; // npm install @react-native-picker/picker
import axios from "axios";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
// import { ImageBackground } from "react-native/types_generated/index";


const API_URL = "http://10.0.2.2:8000/api/register";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [role, setRole] = useState("patient"); // rôle par défaut
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);


  const handleRegister = async () => {
    if (!name || !email || !password || !passwordConfirm || !role) {
      Alert.alert("Erreur", "Tous les champs sont obligatoires");
      return;
    }
    if (password !== passwordConfirm) {
      Alert.alert("Erreur", "Les mots de passe ne correspondent pas");
      return;
    }

    setLoading(true);

    try {
      await axios.post(API_URL, {
        name,
        email,
        password,
        password_confirmation: passwordConfirm,
        role, //  envoi du rôle
      });

      Alert.alert("Succès", "Compte créé avec succès !");
      navigation.replace("Bienvenue");
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert(
        "Erreur",
        error.response?.data?.message || "Impossible de créer le compte"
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
      <Text style={styles.title}>Créer un compte</Text>

      <TextInput
        placeholder="Nom"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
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

{/* CONFIRMATION */}
<View style={styles.passwordContainer}>
  <TextInput
    placeholder="Confirmer le mot de passe"
    value={passwordConfirm}
    onChangeText={setPasswordConfirm}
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


      {/* PICKER ROLE */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={role}
          onValueChange={(itemValue) => setRole(itemValue)}
          style={{ color: "#333" }}
        >
          <Picker.Item label="Patient" value="patient" />
          <Picker.Item label="Secrétaire" value="secretaire" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>
          {loading ? "Création..." : "S'inscrire"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Bienvenue")}>
        <Text style={styles.link}>
          Déjà un compte ? Connectez-vous
        </Text>
      </TouchableOpacity>
      
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#b7aaaaff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 40, textAlign: "center", color: "#3DC9B3" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, marginBottom: 15, fontSize: 16 },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 15,
    overflow: "hidden",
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

  button: { backgroundColor: "#3DC9B3", padding: 15, borderRadius: 12, alignItems: "center", marginTop: 10, elevation: 3 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  link: { marginTop: 20, textAlign: "center", color: "#2E8B57", fontSize: 16, fontWeight: "bold", textDecorationLine: "underline" },
});
