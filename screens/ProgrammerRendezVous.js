import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, FlatList } from "react-native";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://10.0.2.2:8000/api";

export default function ProgrammerRendezVous({ navigation }) {
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");
  const [heure, setHeure] = useState("");
  const [motif, setMotif] = useState("");
  const [rendezvous, setRendezvous] = useState([]);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    const init = async () => {
      const role = await AsyncStorage.getItem("role");
      if (role !== "secretaire") {
        Alert.alert("Accès refusé. Seul le secrétaire peut programmer un rendez-vous");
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

      // Récupérer la liste des patients
      try {
        const resPatients = await axios.get(`${API_URL}/users`, {
          headers: { Authorization: `Bearer ${t}` }
        });
        setPatients(resPatients.data);
        if (resPatients.data.length > 0) setPatientId(resPatients.data[0].id.toString());
      } catch (err) {
        console.log(err.response?.data);
        Alert.alert("Erreur", "Impossible de charger la liste des patients");
      }

      fetchRendezvous(t);
    };
    init();
  }, []);

  const fetchRendezvous = async (t) => {
    try {
      const res = await axios.get(`${API_URL}/rendezvous`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      setRendezvous(res.data);
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", "Impossible de charger les rendez-vous");
    }
  };

  const handleProgrammer = async () => {
    if (!patientId || !date || !heure) {
      Alert.alert("Erreur", "Tous les champs obligatoires !");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/rendezvous`, {
        patient_id: patientId,
        date_rendezvous: date,
        heure_rendezvous: heure,
        motif,
      }, { headers: { Authorization: `Bearer ${token}` } });

      Alert.alert("Succès", "Rendez-vous programmé !");
      setDate(""); setHeure(""); setMotif("");
      fetchRendezvous(token);
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", error.response?.data?.message || "Impossible de programmer !");
    } finally {
      setLoading(false);
    }
  };

  // const handleValider = async (id) => {
  //   try {
  //     await axios.put(`${API_URL}/rendezvous/${id}/valider`, {}, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     fetchRendezvous(token);
  //   } catch (error) {
  //     console.log(error.response?.data);
  //   }
  // };

  // const handleRefuser = async (id) => {
  //   try {
  //     await axios.put(`${API_URL}/rendezvous/${id}/refuser`, {}, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     fetchRendezvous(token);
  //   } catch (error) {
  //     console.log(error.response?.data);
  //   }
  // };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Programmer un rendez-vous</Text>

      <Text style={{ marginBottom:5 }}>Sélectionner un patient :</Text>
      <Picker
        selectedValue={patientId}
        onValueChange={(value) => setPatientId(value)}
        style={styles.picker}
      >
        {patients.map((p) => (
          <Picker.Item key={p.id} label={p.name} value={p.id.toString()} />
        ))}
      </Picker>

      <TextInput placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} style={styles.input} />
      <TextInput placeholder="Heure (HH:MM)" value={heure} onChangeText={setHeure} style={styles.input} />
      <TextInput placeholder="Motif" value={motif} onChangeText={setMotif} style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={handleProgrammer}>
        <Text style={styles.buttonText}>{loading ? "Chargement..." : "Programmer"}</Text>
      </TouchableOpacity>

      {/* <Text style={{ marginTop: 20, fontWeight: "bold" }}>Rendez-vous existants :</Text> */}
      {/* <FlatList
        data={rendezvous}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.rdvItem}>
            <Text>Patient: {item.patient?.name || item.patient_id}</Text>
            <Text>Date: {item.date_rendezvous} à {item.heure_rendezvous}</Text>
            <Text>Motif: {item.motif}</Text>
            <Text>Statut: {item.statut}</Text>
            {item.statut === "demandé" && (
              <View style={{ flexDirection: "row", marginTop: 5 }}>
                <TouchableOpacity style={[styles.actionButton, {backgroundColor:"#3DC9B3"}]} onPress={() => handleValider(item.id)}>
                  <Text style={styles.actionText}>Valider</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, {backgroundColor:"#FF6347"}]} onPress={() => handleRefuser(item.id)}>
                  <Text style={styles.actionText}>Refuser</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:"#fff" },
  title: { fontSize:22, fontWeight:"bold", marginBottom:20, color:"#3DC9B3" },
  picker: { borderWidth:1, borderColor:"#ccc", borderRadius:10, marginBottom:15 },
  input: { borderWidth:1, borderColor:"#ccc", borderRadius:10, padding:12, marginBottom:15 },
  button: { backgroundColor:"#3DC9B3", padding:15, borderRadius:10, alignItems:"center" },
  buttonText: { color:"#fff", fontWeight:"bold", fontSize:16 },
  rdvItem: { borderWidth:1, borderColor:"#ccc", borderRadius:10, padding:10, marginVertical:5 },
  actionButton: { padding:8, borderRadius:6, marginRight:5 },
  actionText: { color:"#fff", fontWeight:"bold" }
});
