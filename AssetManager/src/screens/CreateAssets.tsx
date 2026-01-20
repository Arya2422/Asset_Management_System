import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  ActivityIndicator,
} from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { Picker } from "@react-native-picker/picker";
import api from "../api/api";

type Props = {
  asset?: any;        // present when editing
  onBack: () => void; // go back to ManageAssets
};

export default function CreateAssets({ asset, onBack }: Props) {
  const isEdit = !!asset;

  const [image, setImage] = useState<string | null>(null);
  const [assetName, setAssetName] = useState("");
  const [assetDescription, setAssetDescription] = useState("");
  const [assetType, setAssetType] = useState<string>("");
  const [specifications, setSpecifications] = useState("");
  const [assetTypes, setAssetTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  useEffect(() => {
    if (asset) {
      setAssetName(asset.assetName);
      setAssetDescription(asset.assetDescription || "");
      setAssetType(asset.assetType);
      setSpecifications(asset.specifications || "");
    }
  }, [asset]);

  useEffect(() => {
    fetchAssetTypes();
  }, []);

  const fetchAssetTypes = async () => {
    try {
      const res = await api.get("/assets/types");
      setAssetTypes(res.data.data);
    } catch {
      Alert.alert("Error", "Failed to load asset types");
    }
  };


  const pickImageFromGallery = () => {
    launchImageLibrary({ mediaType: "photo", quality: 0.8 }, response => {
      if (response?.assets?.length) {
        setImage(response.assets[0].uri || null);
      }
    });
  };

  const takePhotoWithCamera = () => {
    launchCamera({ mediaType: "photo", quality: 0.8 }, response => {
      if (response?.assets?.length) {
        setImage(response.assets[0].uri || null);
      }
    });
  };

  const removeImage = () => {
    Alert.alert("Remove Image", "Remove selected image?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => setImage(null) },
    ]);
  };

  const resetForm = () => {
    setImage(null);
    setAssetName("");
    setAssetDescription("");
    setAssetType("");
    setSpecifications("");
  };

  const submitAsset = async () => {
    if (!assetName || !assetType) {
      Alert.alert("Validation Error", "Asset name and type are required");
      return;
    }

    try {
      setLoading(true);

      const data = {
        assetName,
        assetType,
        assetDescription: assetDescription || null,
        specifications: specifications ? { details: specifications } : {},
      };

      const formData = new FormData();
      formData.append("data", JSON.stringify(data));

      if (image) {
        formData.append("image", {
          uri: image,
          name: `asset_${Date.now()}.jpg`,
          type: "image/jpeg",
        } as any);
      }

      if (isEdit) {
        await api.put(`/assets/${asset.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/assets", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setSuccessModal(true);
      resetForm();
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to save asset"
      );
    } finally {
      setLoading(false);
    }
  };

 
  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          {isEdit ? "Update Asset" : "Create New Asset"}
        </Text>

        <View style={styles.card}>
          
          <View style={styles.imageWrapper}>
            <TouchableOpacity
              style={styles.imagePicker}
              onPress={pickImageFromGallery}
            >
              {image ? (
                <Image source={{ uri: image }} style={styles.image} />
              ) : (
                <Text style={styles.imageText}>Select Image</Text>
              )}
            </TouchableOpacity>

            {image && (
              <TouchableOpacity
                style={styles.removeIcon}
                onPress={removeImage}
              >
                <Text style={styles.removeIconText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={takePhotoWithCamera}
          >
            <Text style={styles.secondaryButtonText}>Use Camera</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Asset Name *"
            placeholderTextColor={"#000"}
            value={assetName}
            onChangeText={setAssetName}
          />
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={assetType} onValueChange={setAssetType}>
              <Picker.Item label="Select Asset Type *" value=""/>
              {assetTypes.map(type => (
                <Picker.Item key={type} label={type} value={type} />
              ))}
            </Picker>
          </View>

       
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Description"
            value={assetDescription}
                 placeholderTextColor={"#000"}
            onChangeText={setAssetDescription}
            multiline
          />

       
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Specifications"
            placeholderTextColor={"#000"}
            value={specifications}
            onChangeText={setSpecifications}
            multiline
          />

     
          <TouchableOpacity
            style={[
              styles.primaryButton,
              (!assetName || !assetType || loading) && styles.disabledButton,
            ]}
            onPress={submitAsset}
            disabled={!assetName || !assetType || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryButtonText}>
                {isEdit ? "Update Asset" : "Create Asset"}
              </Text>
            )}
          </TouchableOpacity>

    
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

    
      <Modal transparent visible={successModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>🎉 Success</Text>
            <Text style={styles.modalText}>
              Asset {isEdit ? "updated" : "created"} successfully
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => {
                setSuccessModal(false);
                onBack();
              }}
            >
              <Text style={styles.primaryButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}


const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f9fafb" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  imageWrapper: { position: "relative", marginBottom: 12 },
  imagePicker: {
    height: 170,
    borderRadius: 10,
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "100%", height: "100%", borderRadius: 10 },
  imageText: { color: "#6b7280" },
  removeIcon: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  removeIconText: { color: "#fff", fontWeight: "600" },
  secondaryButton: {
    backgroundColor: "#e5e7eb",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  secondaryButtonText: { fontWeight: "500" },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  textArea: { height: 90, textAlignVertical: "top" },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    marginBottom: 12,
    overflow: "hidden",
  
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: { backgroundColor: "#9ca3af" },
  primaryButtonText: { color: "#000", fontWeight: "600" },
  backButton: { marginTop: 12, alignItems: "center" },
  backText: { color: "#2563eb", fontWeight: "600" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    backgroundColor: "#fff",
    width: "80%",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  modalTitle: { fontSize: 22, fontWeight: "700" },
  modalText: { marginVertical: 12 },
});
