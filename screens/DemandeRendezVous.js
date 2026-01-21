import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, FlatList } from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://10.0.2.2:8000/api";

export default function DemandeRendezVous({ navigation }) {
  const [date, setDate] = useState("");
  const [heure, setHeure] = useState("");
  const [motif, setMotif] = useState("");
  const [rendezvous, setRendezvous] = useState([]);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  // Vérifier le rôle et récupérer le token
  useEffect(() => {
    const init = async () => {
      const role = await AsyncStorage.getItem("role");
      if (role !== "patient") {
        Alert.alert("Accès refusé", "Seul le patient peut demander un rendez-vous");
        navigation.goBack();
        return;
      }
      const t = await AsyncStorage.getItem("token");
      if (!t) {
        Alert.alert("Erreur", "Vous devez vous reconnecter");
        navigation.replace("Bienvenue");
        return;
      }
      setToken(t);
      fetchRendezvous(t);
    };
    init();
  }, []);

  // Récupérer les rendez-vous du patient
  // const fetchRendezvous = async (t) => {
  //   try {
  //     const res = await axios.get(`${API_URL}/rendezvous`, {
  //       headers: { Authorization: `Bearer ${t}` },
  //     });
  //     // Filtrer uniquement les rendez-vous du patient connecté
  //     const user = await AsyncStorage.getItem("user");
  //     const userId = JSON.parse(user).id;
  //     const patientRdv = res.data.filter(r => r.patient_id === userId);
  //     setRendezvous(patientRdv);
  //   } catch (error) {
  //     console.log(error.response?.data);
  //   }
  // };

  const handleDemande = async () => {
    if (!date || !heure) {
      Alert.alert("Erreur", "Tous les champs sont obligatoires !");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/rendezvous`, {
        date_rendezvous: date,
        heure_rendezvous: heure,
        motif,
      }, { headers: { Authorization: `Bearer ${token}` } });

      Alert.alert("Succès", "Rendez-vous demandé !");
      setDate(""); setHeure(""); setMotif("");
      fetchRendezvous(token);
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", error.response?.data?.message || "Impossible de demander !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demande de rendez-vous</Text>

      <TextInput placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} style={styles.input} />
      <TextInput placeholder="Heure (HH:MM)" value={heure} onChangeText={setHeure} style={styles.input} />
      <TextInput placeholder="Motif" value={motif} onChangeText={setMotif} style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={handleDemande}>
        <Text style={styles.buttonText}>{loading ? "Chargement..." : "Demander"}</Text>
      </TouchableOpacity>

      {/* <Text style={{ marginTop:20, fontWeight:"bold" }}>Mes demandes :</Text>
      <FlatList
        data={rendezvous}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.rdvItem}>
            <Text>Date: {item.date_rendezvous} à {item.heure_rendezvous}</Text>
            <Text>Motif: {item.motif}</Text>
            <Text>Statut: {item.statut}</Text>
          </View>
        )}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:"#fff" },
  title: { fontSize:22, fontWeight:"bold", marginBottom:20, color:"#3DC9B3" },
  input: { borderWidth:1, borderColor:"#ccc", borderRadius:10, padding:12, marginBottom:15 },
  button: { backgroundColor:"#3DC9B3", padding:15, borderRadius:10, alignItems:"center" },
  buttonText: { color:"#fff", fontWeight:"bold", fontSize:16 },
  rdvItem: { borderWidth:1, borderColor:"#ccc", borderRadius:10, padding:10, marginVertical:5 },
});
