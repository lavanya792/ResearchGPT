import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Alert,
    StyleSheet,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AuthLayout from "../components/AuthLayout";
import GlassInput from "../components/GlassInput";
import GlassButton from "../components/GlassButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../services/api";

export default function LoginScreen({ navigation }: any) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        try {
            if (!email.trim()) {
                Alert.alert("Validation Error", "Please enter your email.");
                return;
            }

            if (!password.trim()) {
                Alert.alert("Validation Error", "Please enter your password.");
                return;
            }

            const formData = new URLSearchParams();

            formData.append(
                "username",
                email.trim().toLowerCase()
            );

            formData.append(
                "password",
                password
            );

            const response = await api.post(
                "/login",
                formData.toString(),
                {
                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded",
                    },
                }
            );

            console.log("LOGIN RESPONSE");
            console.log(response.data);

            if (!response.data.access_token) {
                Alert.alert(
                    "Login Failed",
                    response.data.message || "Invalid email or password."
                );
                return;
            }

            await AsyncStorage.setItem(
                "token",
                response.data.access_token
            );

            console.log("TOKEN SAVED");

            navigation.replace("Dashboard");

        } catch (error: any) {

            console.log("LOGIN ERROR");
            console.log(error);

            Alert.alert(
                "Login Failed",
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Something went wrong."
            );
        }
    };

    return (

        <AuthLayout

            title="ResearchGPT"

            subtitle="AI-Powered Research Assistant"

        >


            <View style={styles.featureRow}></View>

            <View style={styles.featureRow}>

                <View style={styles.chip}>
                    <Ionicons
                        name="document-text-outline"
                        size={18}
                        color='#D4AF37'
                    />

                    <Text style={styles.chipText}>
                        Analyze
                    </Text>

                </View>

                <View style={styles.chip}>
                    <Ionicons
                        name="chatbubble-ellipses-outline"
                        size={18}
                        color="#D4AF37"
                    />

                    <Text style={styles.chipText}>
                        AI Chat
                    </Text>

                </View>

            </View>

            <View style={styles.featureRow}>

                <View style={styles.chip}>
                    <Ionicons
                        name="analytics-outline"
                        size={18}
                        color="#D4AF37"
                    />

                    <Text style={styles.chipText}>
                        Insights
                    </Text>

                </View>

                <View style={styles.chip}>
                    <Ionicons
                        name="albums-outline"
                        size={18}
                        colors="#D4AF37"
                    />

                    <Text style={styles.chipText}>
                        Reports
                    </Text>

                </View>

            </View>

            <GlassInput

                icon="mail"

                placeholder="Email Address"

                value={email}

                keyboardType="email-address"

                onChangeText={setEmail}

            />

            <GlassInput

                icon="lock-closed"

                placeholder="Password"

                value={password}

                secureTextEntry

                onChangeText={setPassword}

            />

            <GlassButton

                title="Login"
                loading={loading}

                onPress={handleLogin}

            />

            <TouchableOpacity

                style={styles.registerButton}

                onPress={() =>
                    navigation.navigate("Register")
                }

            >

                <Text style={styles.registerText}>

                    Don't have an account?

                </Text>

                <Text style={styles.createText}>

                    Create Account

                </Text>

            </TouchableOpacity>

        </AuthLayout>

    );
}

const styles = StyleSheet.create({

    logo: {
        width: 100,
        height: 100,
        resizeMode: "contain",
        alignSelf: "center",
        marginBottom: 20,
    },

    featureRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 16,
    },

    chip: {
        flex: 1,
        height: 50,
        borderRadius: 16,
        borderWidth: 1,
        backgroundColor: "rgba(212,175,55,0.08)",
        marginHorizontal: 5,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
    },

    chipText: {
        color: "#fff",
        fontSize: 13,
        fontWeight: "600",
        marginLeft: 8,
    },

    registerButton: {
        marginTop: 20,
        alignItems: "center",
    },

    registerText: {
        color: "#BDBDBD",
        fontSize: 14,
    },

    createText: {
        color: "#D4AF37",
        fontSize: 15,
        fontWeight: "700",
        marginTop: 6,
    },

});