import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "../services/api";
import Colors from "../theme/colors";

export default function UploadScreen({
    navigation,
}: any) {

    const [file, setFile] =
        useState<any>(null);

    const [loading, setLoading] =
        useState(false);

    const pickPDF = async () => {

        const result =
            await DocumentPicker.getDocumentAsync({

                type: "application/pdf",

                copyToCacheDirectory: true,

            });

        if (result.canceled)
            return;

        setFile(
            result.assets[0]
        );

    };

    const uploadPaper = async () => {

        if (!file) {

            Alert.alert(
                "Please select a PDF first."
            );

            return;

        }

        try {

            setLoading(true);

            const token =
                await AsyncStorage.getItem(
                    "token"
                );

            const formData = new FormData();

            formData.append(
                "file",
                {
                    uri: file.uri,
                    type: "application/pdf",
                    name: file.name,
                } as any
            );

            const headers = {

                Authorization:
                    `Bearer ${token}`,

                "Content-Type":
                    "multipart/form-data",

            };

            const uploadResponse =
                await api.post(
                    "/upload",
                    formData,
                    {
                        headers,
                    }
                );

            console.log(
                uploadResponse.data
            );

            const indexResponse =
                await api.get(
                    "/index",
                    {
                        headers,
                    }
                );

            console.log(
                indexResponse.data
            );

            Alert.alert(
                "Success",
                "Paper uploaded successfully."
            );

            navigation.goBack();

        } catch (e: any) {

            console.log(e);

            Alert.alert(
                "Upload Failed",
                JSON.stringify(
                    e.response?.data ||
                    e.message
                )
            );

        } finally {

            setLoading(false);

        }

    };

    const styles = StyleSheet.create({

        container: {
            flex: 1,
            backgroundColor: Colors.background,
            paddingHorizontal: 24,
            paddingTop: 60,
        },

        backButton: {
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 28,
        },

        backText: {
            color: Colors.primary,
            fontSize: 16,
            fontWeight: "600",
            marginLeft: 8,
        },

        title: {
            color: Colors.text,
            fontSize: 30,
            fontWeight: "700",
        },

        subtitle: {
            color: Colors.textSecondary,
            fontSize: 15,
            marginTop: 8,
            marginBottom: 35,
            lineHeight: 22,
        },

        uploadCard: {
            backgroundColor: Colors.surface,
            borderRadius: 24,
            paddingVertical: 40,
            paddingHorizontal: 24,
            alignItems: "center",
            borderWidth: 1,
            borderColor: Colors.glassBorder,
        },

        iconCircle: {
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: Colors.card,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 22,
        },

        uploadTitle: {
            color: Colors.text,
            fontSize: 22,
            fontWeight: "700",
        },

        uploadDescription: {
            color: Colors.textSecondary,
            fontSize: 15,
            marginTop: 10,
            textAlign: "center",
        },

        supported: {
            color: Colors.primary,
            marginTop: 22,
            fontWeight: "600",
            fontSize: 14,
        },

        fileCard: {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: Colors.surface,
            borderRadius: 20,
            padding: 18,
            marginTop: 30,
            borderWidth: 1,
            borderColor: Colors.glassBorder,
        },

        fileIcon: {
            width: 50,
            height: 50,
            borderRadius: 14,
            backgroundColor: Colors.card,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 15,
        },

        fileName: {
            color: Colors.text,
            fontSize: 16,
            fontWeight: "600",
        },

        fileSize: {
            color: Colors.textSecondary,
            fontSize: 13,
            marginTop: 5,
        },

        uploadButton: {
            marginTop: 35,
            backgroundColor: Colors.primary,
            borderRadius: 18,
            paddingVertical: 18,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
        },

        uploadText: {
            color: Colors.background,
            fontWeight: "700",
            fontSize: 16,
            marginLeft: 10,
        },

        disabledButton: {
            opacity: 0.45,
        },

    });

    return (
        <View style={styles.container}>

            {/* Header */}

            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons
                    name="arrow-back"
                    size={22}
                    color={Colors.primary}
                />

                <Text style={styles.backText}>
                    Back
                </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
                Upload Research Paper
            </Text>

            <Text style={styles.subtitle}>
                Upload PDF documents for AI-powered analysis
            </Text>

            {/* Upload Area */}

            <TouchableOpacity
                activeOpacity={0.9}
                style={styles.uploadCard}
                onPress={pickPDF}
            >

                <View style={styles.iconCircle}>

                    <Ionicons
                        name="cloud-upload-outline"
                        size={42}
                        color={Colors.primary}
                    />

                </View>

                <Text style={styles.uploadTitle}>
                    Choose PDF File
                </Text>

                <Text style={styles.uploadDescription}>
                    Tap here to browse your files
                </Text>

                <Text style={styles.supported}>
                    Supported format • PDF
                </Text>

            </TouchableOpacity>

            {/* Selected File */}

            {file && (

                <View style={styles.fileCard}>

                    <View style={styles.fileIcon}>

                        <Ionicons
                            name="document-text"
                            size={24}
                            color={Colors.primary}
                        />

                    </View>

                    <View style={{ flex: 1 }}>

                        <Text
                            numberOfLines={1}
                            style={styles.fileName}
                        >
                            {file.name}
                        </Text>

                        <Text style={styles.fileSize}>
                            {file.size
                                ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                                : "PDF Document"}
                        </Text>

                    </View>

                    <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={Colors.success}
                    />

                </View>

            )}

            <TouchableOpacity
                disabled={!file || loading}
                style={[
                    styles.uploadButton,
                    !file && styles.disabledButton,
                ]}
                onPress={uploadPaper}
            >

                {loading ? (

                    <ActivityIndicator
                        color={Colors.white}
                    />

                ) : (

                    <>

                        <Ionicons
                            name="arrow-up-circle"
                            size={22}
                            color={Colors.white}
                        />

                        <Text style={styles.uploadText}>
                            Upload Paper
                        </Text>

                    </>

                )}

            </TouchableOpacity>

        </View>
    )
};
