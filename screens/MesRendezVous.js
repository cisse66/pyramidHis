import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://10.0.2.2:8000/api";

export default function MesRendezVous({ navigation }) {
  const [rendezvous, setRendezvous] = useState([]);

  useEffect(() => {
  const init = async () => {
    const role = await AsyncStorage.getItem("role");
    const token = await AsyncStorage.getItem("token");

    if (role !== "patient") {
      Alert.alert("Accès refusé");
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

  const init = async () => {
    const role = await AsyncStorage.getItem("role");
    const token = await AsyncStorage.getItem("token");

    if (role !== "patient") {
      Alert.alert("Accès refusé car vous devez etre un patient!!");
      navigation.goBack();
      return;
    }

    if (!token) {
      Alert.alert("Erreur", "Utilisateur non authentifié");
      return;
    }

    fetchRendezvous(token);
  };

  const fetchRendezvous = async (token) => {
    try {
      const res = await axios.get(`${API_URL}/mes-rendezvous`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      setRendezvous(res.data);
    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", "Impossible de charger vos rendez-vous");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text>Date : {item.date_rendezvous}</Text>
      <Text>Heure : {item.heure_rendezvous}</Text>
      <Text>Motif : {item.motif || "-"}</Text>
      <Text style={styles.status}>Statut : {item.statut}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes rendez-vous</Text>

      <FlatList
        data={rendezvous}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Aucun rendez-vous trouvé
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
    color: "#3DC9B3",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  status: {
    marginTop: 5,
    fontWeight: "bold",
  },
});
