import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { jwtDecode } from "jwt-decode";

import { getToken, removeToken } from "./src/utils/authStorage";

import Navbar from "./src/components/Navbar";
import AuthScreen from "./src/screens/AuthScreen";
import SettingsScreen from "./src/screens/ProfileScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AdminSidebar from "./src/components/admin/AdminSidebar";
import Sidebar from "./src/components/employee/Sidebar";
import MyAssets from "./src/screens/MyAssets";
import CreateAssets from "./src/screens/CreateAssets";
import ManageAssets from "./src/screens/ManageAssets";
import Dashboard from "./src/screens/Dashboard";

type Screen =
  | "home"
  | "profile"
  | "dashboard"
  | "assets"
  | "createAsset"
  | "manageAssets";

type Role = "ADMIN" | "EMPLOYEE";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [activeScreen, setActiveScreen] = useState<Screen>("home");
  const [role, setRole] = useState<Role>("EMPLOYEE");


  const [editingAsset, setEditingAsset] = useState<any | null>(null);


  useEffect(() => {
    const init = async () => {
      const token = await getToken();
      if (!token) return;

      try {
        const decoded: any = jwtDecode(token);
        setRole(decoded.role);
        setIsLoggedIn(true);
      } catch {
        await removeToken();
      }
    };
    init();
  }, []);

  const handleLoginSuccess = async () => {
    const token = await getToken();
    if (!token) return;

    const decoded: any = jwtDecode(token);
    setRole(decoded.role);
    setIsLoggedIn(true);
    setActiveScreen("home");
  };


  const logout = async () => {
    await removeToken();
    setIsLoggedIn(false);
    setSidebarVisible(false);
    setActiveScreen("home");
    setRole("EMPLOYEE");
    setEditingAsset(null);
  };

  if (!isLoggedIn) {
    return (
      <AuthScreen
        onAuthSuccess={handleLoginSuccess}
        onBackToHome={() => {}}
      />
    );
  }


  return (
    <View style={{ flex: 1 }}>
  
      <Navbar
        title={role === "ADMIN" ? "Admin Panel" : "Asset Manager"}
        onMenuPress={() => setSidebarVisible(true)}
        isLoggedIn
        onProfilePress={() => setActiveScreen("profile")}
      />

    
      {role === "ADMIN" ? (
        <AdminSidebar
          visible={sidebarVisible}
          onClose={() => setSidebarVisible(false)}
          onNavigate={(screen) => {
            setActiveScreen(screen as Screen);
            setSidebarVisible(false);
            setEditingAsset(null);
          }}
          onLogout={logout}
        />
      ) : (
        <Sidebar
          visible={sidebarVisible}
          onClose={() => setSidebarVisible(false)}
          onNavigate={(screen) => {
            setActiveScreen(screen as Screen);
            setSidebarVisible(false);
          }}
          onLogout={logout}
        />
      )}

     
      {activeScreen === "home" && <HomeScreen role={role} />}

      {activeScreen === "profile" && <SettingsScreen />}

      {activeScreen === "dashboard" && <Dashboard />}

      {activeScreen === "assets" && <MyAssets />}

      {activeScreen === "manageAssets" && (
        <ManageAssets
          onEdit={(asset: any) => {
            setEditingAsset(asset);
            setActiveScreen("createAsset");
          }}
        />
      )}

      {activeScreen === "createAsset" && (
        <CreateAssets
          asset={editingAsset}
          onBack={() => {
            setEditingAsset(null);
            setActiveScreen("manageAssets");
          }}
        />
      )}
    </View>
  );
};

export default App;
