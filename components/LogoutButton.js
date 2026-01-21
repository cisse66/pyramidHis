import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function NavBarUser() {
  const [name, setName] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    const loadUser = async () => {
      const userJson = await AsyncStorage.getItem("user");
      if (userJson) {
        const user = JSON.parse(userJson);
        setName(user.name);
      }
    };
    loadUser();
  }, []);

   const handleLogout = async () => {
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Oui",
          onPress: async () => {
            await AsyncStorage.clear();
          }
        }
      ]
    );
  };
  
  return (
    <View style={{ flexDirection: "row", alignItems: "center", marginRight: 10 }}>
      <Text
        style={{
          color: "#fff",
          fontWeight: "bold",
          marginRight: 12,
          fontSize: 16,
        }}
      >
        {name}
      </Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: "#fff",
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.5,
          elevation: 5,
        }}
      >
        <Text style={{ color: "#3DC9B3", fontWeight: "bold" }}>
          Déconnexion
        </Text>
      </TouchableOpacity>
    </View>
  );
}
