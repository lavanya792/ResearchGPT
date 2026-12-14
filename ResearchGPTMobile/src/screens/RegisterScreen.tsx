import React, { useState } from "react";

import {

    Alert,

    StyleSheet,

    Text,

    TouchableOpacity,

    View,

} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import AuthLayout from "../components/AuthLayout";

import GlassInput from "../components/GlassInput";

import GlassButton from "../components/GlassButton";

import api from "../services/api";

export default function RegisterScreen({
    navigation,
}: any) {
    const [name, setName] = useState("");
    const [email, setEmail] =
        useState("");
    const [password, setPassword] =
        useState("");
    const [
        confirmPassword,
        setConfirmPassword,
    ] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name.trim()) {
            Alert.alert(
                "Validation Error",
                "Name is required"
            );
            return;
        }

        if (!email.trim()) {
            Alert.alert(
                "Validation Error",
                "Email is required"
            );
            return;
        }

        if (!email.includes("@")) {
            Alert.alert(
                "Validation Error",
                "Enter a valid email"
            );
            return;
        }

        if (!password.trim()) {
            Alert.alert(
                "Validation Error",
                "Password is required"
            );
            return;
        }

        if (password.length < 6) {
            Alert.alert(
                "Validation Error",
                "Password must be at least 6 characters"
            );
            return;
        }

        if (
            password !==
            confirmPassword
        ) {
            Alert.alert(
                "Validation Error",
                "Passwords do not match"
            );
            return;
        }

        try {
            const response =
                await api.post(
                    "/register",
                    {
                        name: name.trim(),
                        email: email
                            .trim()
                            .toLowerCase(),
                        password,
                    }
                );

            Alert.alert(
                "Success",
                response.data.message
            );

            navigation.navigate(
                "Login"
            );
        } catch (error: any) {
            console.log(error);

            Alert.alert(
                "Registration Failed",
                JSON.stringify(
                    error.response?.data ||
                    error.message
                )
            );
        }
    };

    return (

        <AuthLayout

            title="ResearchGPT"

            subtitle="Create your AI Research account"

        >

            <GlassInput

                icon="person-outline"

                placeholder="Full Name"

                value={name}

                onChangeText={setName}

            />

            <GlassInput

                icon="mail-outline"

                placeholder="Email Address"

                keyboardType="email-address"

                value={email}

                onChangeText={setEmail}

            />

            <GlassInput

                icon="lock-closed-outline"

                placeholder="Password"

                secureTextEntry

                value={password}

                onChangeText={setPassword}

            />

            <GlassInput

                icon="shield-checkmark-outline"

                placeholder="Confirm Password"

                secureTextEntry

                value={confirmPassword}

                onChangeText={setConfirmPassword}

            />

            <GlassButton

                title="Create Account"

                loading={loading}

                onPress={handleRegister}

            />

            <TouchableOpacity

                style={styles.loginButton}

                onPress={() =>

                    navigation.goBack()

                }

            >

                <Text style={styles.loginText}>

                    Already have an account?

                </Text>

                <Text style={styles.loginLink}>

                    Login

                </Text>

            </TouchableOpacity>

        </AuthLayout>

    );

}

const styles = StyleSheet.create({

    loginButton: {

        marginTop: 24,

        alignItems: "center",

    },

    loginText: {

        color: "#BDBDBD",

        fontSize: 14,

    },

    loginLink: {

        color: "#D4AF37",

        fontWeight: "700",

        fontSize: 15,

        marginTop: 6,

    },

});