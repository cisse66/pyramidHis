import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import AuthNavigator from "./navigation/AuthNavigator";
import AppNavigator from "./navigation/AppNavigator";

export default function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAuthData = async () => {
    const storedToken = await AsyncStorage.getItem("token");
    const storedRole = await AsyncStorage.getItem("role");

    setToken(storedToken);
    setRole(storedRole);
    setLoading(false);
  };

  useEffect(() => {
    loadAuthData();
  }, []);

  // 🔥 IMPORTANT : recharger après login
  useEffect(() => {
    const interval = setInterval(loadAuthData, 500);
    return () => clearInterval(interval);
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      {!token ? (
        <AuthNavigator />
      ) : (
        <AppNavigator
          initialRoute={role === "secretaire" ? "Accueil" : "Page1"}
        />
      )}
    </NavigationContainer>
  );
}
