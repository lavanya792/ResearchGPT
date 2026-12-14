import React, {
    useEffect,
    useState,
} from "react";

import {
    View,
    StyleSheet,
    ActivityIndicator,
    Text,
    TouchableOpacity,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { WebView } from "react-native-webview";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";

export default function PDFViewerScreen({
    route,
    navigation,
}: any) {

    const { paperName } =
        route.params;

    const [token, setToken] =
        useState("");

    useEffect(() => {

        const loadToken = async () => {

            const savedToken =
                await AsyncStorage.getItem(
                    "token"
                );

            if (savedToken) {

                setToken(savedToken);

            }

        };

        loadToken();

    }, []);


    /* ============================
       TOKEN LOADING
    ============================ */

    if (!token) {

        return (

            <View style={styles.loading}>

                <ActivityIndicator
                    size="large"
                    color={Colors.primary}
                />

            </View>

        );

    }


    /* ============================
       PDF VIEWER
    ============================ */

    return (

        <View style={styles.container}>

            {/* Header */}

            <View style={styles.header}>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() =>
                        navigation.goBack()
                    }
                >

                    <Ionicons
                        name="arrow-back"
                        size={23}
                        color={Colors.primary}
                    />

                </TouchableOpacity>


                <View style={styles.titleContainer}>

                    <Ionicons
                        name="document-text"
                        size={19}
                        color={Colors.primary}
                    />

                    <Text
                        style={styles.title}
                        numberOfLines={1}
                    >
                        {decodeURIComponent(
                            paperName
                        )}
                    </Text>

                </View>

            </View>


            {/* PDF */}

            <WebView

                source={{

                    uri:
                        `http://172.20.10.5:8000/view-pdf/${encodeURIComponent(
                            paperName
                        )}`,

                    headers: {

                        Authorization:
                            `Bearer ${token}`,

                    },

                }}

                startInLoadingState

                renderLoading={() => (

                    <View style={styles.pdfLoading}>

                        <ActivityIndicator
                            size="large"
                            color={Colors.primary}
                        />

                        <Text style={styles.loadingText}>
                            Loading research paper...
                        </Text>

                    </View>

                )}

            />

        </View>

    );

}


const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor:
            Colors.background,

    },


    /* ============================
       HEADER
    ============================ */

    header: {

        height: 65,

        flexDirection: "row",

        alignItems: "center",

        paddingHorizontal: 15,

        backgroundColor:
            Colors.background,

        borderBottomWidth: 1,

        borderBottomColor:
            Colors.glassBorder,

    },

    backButton: {

        width: 42,

        height: 42,

        borderRadius: 13,

        backgroundColor:
            Colors.surface,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        justifyContent: "center",

        alignItems: "center",

    },

    titleContainer: {

        flex: 1,

        flexDirection: "row",

        alignItems: "center",

        marginLeft: 13,

    },

    title: {

        flex: 1,

        color:
            Colors.text,

        fontSize: 15,

        fontWeight: "600",

        marginLeft: 8,

    },


    /* ============================
       LOADING
    ============================ */

    loading: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor:
            Colors.background,

    },

    pdfLoading: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor:
            Colors.background,

    },

    loadingText: {

        color:
            Colors.textSecondary,

        fontSize: 14,

        marginTop: 12,

    },

});