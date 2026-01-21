import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Page1Screen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dalal ak Jammu ci e-rendez-vous!!!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("DemandeRendezVous")}
      >
        <Text style={styles.buttonText}>Demander</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("MesRendezVous")}  >
        <Text style={styles.buttonText}>Mes rendez-vous</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} 
        onPress={() => navigation.navigate("ProgrammerRendezVous")}>
        <Text style={styles.buttonText}>Programmer</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}  onPress={() => navigation.navigate("ListerRendezVous")}>
        <Text style={styles.buttonText}>Tous les rendez-vous</Text>
      </TouchableOpacity>
    </View>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",        // permet le retour à la ligne
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#3DC9B3",
    margin: 10,
    width: 140,
    height: 100,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f5f5",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 30,
//   },
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "center",
//   },
//   button: {
//     backgroundColor: "#3DC9B3",
//     margin: 10,
//     width: 120,
//     height: 120,
//     borderRadius: 15,
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 3, // ombre sur Android
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 16,
//   },
// });
// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFFFFF" },
//   title: { fontSize: 22, fontWeight: "bold", marginBottom: 40 },
//   button: { backgroundColor: "#3DC9B3", padding: 15, borderRadius: 10, marginVertical: 10 },
//   buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
// });
