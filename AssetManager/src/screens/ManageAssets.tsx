import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import api from "../api/api";

type Props = {
  onEdit: (asset: any) => void;
};

const ManageAssets: React.FC<Props> = ({ onEdit }) => {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await api.get("/assets");
      setAssets(res.data.data);
    } catch {
      console.log("Failed to fetch assets");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      {/* EDIT BUTTON */}
      <TouchableOpacity
  activeOpacity={0.7}
  style={styles.editButton}
  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
  onPress={() => onEdit(item)}
>
  <View pointerEvents="none">
    <Image
      source={require("../assets/edit.png")}
      style={styles.editIcon}
    />
  </View>
</TouchableOpacity>


      <Text style={styles.name}>{item.assetName}</Text>
      <Text style={styles.type}>{item.assetType}</Text>

      {item.assetDescription && (
        <Text style={styles.desc}>{item.assetDescription}</Text>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Assets</Text>

      <FlatList
        data={assets}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default ManageAssets;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111827",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    position: "relative",
  },
  editButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 8,
    backgroundColor: "#f3f4f6",
    borderRadius: 20,

    // 🔥 CRITICAL FIX
    zIndex: 10,
    elevation: 10,
  },
  editIcon: {
    width: 20,
    height: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  type: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
  desc: {
    fontSize: 14,
    color: "#374151",
    marginTop: 6,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
