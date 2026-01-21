import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue au PyramidHIS-Mobile</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Page1")}
      >
        <Text style={styles.buttonText}>Gestion de Rendez-vous</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Gestion des Patients</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Toujours à votre service de la santé</Text>
    </View>
  );
}

// const styles = StyleSheet.create({
//   container: { 
//     flex: 1, 
//     justifyContent: "center", 
//     alignItems: "center", 
//     backgroundColor: "#f5f5f5" 
//   },
//   title: { 
//     fontSize: 22, 
//     fontWeight: "bold", 
//     marginBottom: 40
//    },
//   button: { 
//     backgroundColor: "#3DC9B3", 
//     padding: 15, 
//     borderRadius: 10, 
//     marginVertical: 10 
//   },
//   buttonText: { 
//     color: "#fff",
//     fontSize: 16, 
//     fontWeight: "600" 
//   },
//   footer: {
//     marginTop: 60,
//     fontSize: 14,
//     color: "#666",
//   },
// });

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
