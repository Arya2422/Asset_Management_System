import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Dashboard = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome Admin 🎉</Text>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff", 
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#000000", 
    fontSize: 22,
    fontWeight: "600",
  },
});
