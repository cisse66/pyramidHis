import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  FlatList,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://10.0.2.2:8000/api";

export default function ListerRendezVous({ navigation }) {
  const [rendezvous, setRendezvous] = useState([]);
  const [token, setToken] = useState("");

 useEffect(() => {
  const init = async () => {
    const role = await AsyncStorage.getItem("role");
    const token = await AsyncStorage.getItem("token");

    if (role !== "secretaire") {
      Alert.alert("Accès refusé car vous devez etre un secretaire");
      navigation.goBack();
      return;
    }

    if (!token) {
      Alert.alert("Erreur", "Token manquant");
      return;
    }

    setToken(token);
    fetchRendezvous(token);
  };

  init();
}, []);


  const checkAccess = async () => {
    const role = await AsyncStorage.getItem("role");
    const storedToken = await AsyncStorage.getItem("token");

    if (role !== "secretaire") {
      Alert.alert("Accès refusé", "Page réservée au secrétaire");
      navigation.goBack();
      return;
    }

    if (!storedToken) {
      Alert.alert("Erreur", "Utilisateur non authentifié");
      return;
    }

    setToken(storedToken);
    fetchRendezvous(storedToken);
  };

  const fetchRendezvous = async (t) => {
    try {
      const res = await axios.get(`${API_URL}/rendezvous`, {
        headers: {
          Authorization: `Bearer ${t}`,
          Accept: "application/json",
        },
      });
      setRendezvous(res.data);
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", "Impossible de charger les rendez-vous");
    }
  };

  const validerRendezVous = async (id) => {
    try {
      await axios.put(
        `${API_URL}/rendezvous/${id}/valider`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRendezvous(token);
    } catch (error) {
      Alert.alert("Erreur", "Impossible de valider");
    }
  };

  const refuserRendezVous = async (id) => {
    try {
      await axios.put(
        `${API_URL}/rendezvous/${id}/refuser`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRendezvous(token);
    } catch (error) {
      Alert.alert("Erreur", "Impossible de refuser");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.label}>Patient ID : {item.patient_id}</Text>
      <Text>Date : {item.date_rendezvous}</Text>
      <Text>Heure : {item.heure_rendezvous}</Text>
      <Text>Motif : {item.motif || "-"}</Text>
      <Text style={styles.status}>Statut : {item.statut}</Text>

      {item.statut === "demandé" && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#3DC9B3" }]}
            onPress={() => validerRendezVous(item.id)}
          >
            <Text style={styles.buttonText}>Valider</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#FF6347" }]}
            onPress={() => refuserRendezVous(item.id)}
          >
            <Text style={styles.buttonText}>Refuser</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tous les rendez-vous</Text>

      <FlatList
        data={rendezvous}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Aucun rendez-vous
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#3DC9B3",
    textAlign: "center",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
  },
  status: {
    marginTop: 5,
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    marginTop: 10,
  },
  button: {
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
