import React, {
    useEffect,
    useState,
} from "react";

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "../services/api";

import ProfileHeader from "../components/ProfileHeader";
import ProfileStatCard from "../components/ProfileStatCard";
import ProfileOption from "../components/ProfileOption";

import Colors from "../theme/colors";

export default function ProfileScreen({
    navigation,
}: any) {

    const [loading, setLoading] =
        useState(true);

    const [profile, setProfile] =
        useState({
            name: "",
            email: "",
        });

    const [stats, setStats] =
        useState({
            total_users: 0,
            total_papers: 0,
            total_questions: 0,
        });

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const token =
                await AsyncStorage.getItem(
                    "token"
                );

            const headers = {
                Authorization:
                    `Bearer ${token}`,
            };

            const [
                profileRes,
                dashboardRes,
            ] = await Promise.all([

                api.get(
                    "/me",
                    { headers }
                ),

                api.get(
                    "/dashboard",
                    { headers }
                ),

            ]);

            setProfile(
                profileRes.data
            );

            setStats(
                dashboardRes.data
            );

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const logout = async () => {

        await AsyncStorage.removeItem(
            "token"
        );

        navigation.replace(
            "Login"
        );

    };

    if (loading) {

        return (

            <View style={styles.loading}>

                <ActivityIndicator
                    size="large"
                    color={Colors.primary}
                />

            </View>

        );

    }

    return (

        <ScrollView
            style={styles.container}
            contentContainerStyle={
                styles.content
            }
            showsVerticalScrollIndicator={false}
        >

            {/* Profile */}

            <ProfileHeader
                profile={profile}
            />


            {/* Statistics */}

            <Text style={styles.sectionTitle}>
                Statistics
            </Text>

            <View style={styles.statsWrapper}>

                <ProfileStatCard
                    title="Papers"
                    value={stats.total_papers}
                    icon="document-text"
                    color="#2563EB"
                />

                <ProfileStatCard
                    title="Chats"
                    value={stats.total_questions}
                    icon="chatbubble"
                    color="#8B5CF6"
                />

                <ProfileStatCard
                    title="Users"
                    value={stats.total_users}
                    icon="people"
                    color="#22C55E"
                />

            </View>


            {/* Account */}

            <Text style={styles.sectionTitle}>
                Account
            </Text>

            <View style={styles.optionsContainer}>

                <ProfileOption
                    title="Edit Profile"
                    icon="person"
                    color="#2563EB"
                    onPress={() => {

                        Alert.alert(
                            "Coming Soon"
                        );

                    }}
                />

                <ProfileOption
                    title="Change Password"
                    icon="lock-closed"
                    color="#F59E0B"
                    onPress={() => {

                        Alert.alert(
                            "Coming Soon"
                        );

                    }}
                />

                <ProfileOption
                    title="Export Research Data"
                    icon="download"
                    color="#10B981"
                    onPress={() => {

                        Alert.alert(
                            "Coming Soon"
                        );

                    }}
                />

                <ProfileOption
                    title="Logout"
                    icon="log-out"
                    color="#EF4444"
                    onPress={logout}
                />

            </View>


            {/* Footer */}

            <View style={styles.footer}>

                <View style={styles.footerLine} />

                <Text style={styles.version}>
                    ResearchGPT v1.0.0
                </Text>

                <Text style={styles.copyright}>
                    © 2026 Lavanya Chhabra
                </Text>

            </View>

        </ScrollView>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    content: {
        paddingHorizontal: 20,
        paddingBottom: 35,
    },

    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.background,
    },

    sectionTitle: {
        color: Colors.text,
        fontSize: 21,
        fontWeight: "700",
        marginTop: 24,
        marginBottom: 16,
    },

    statsWrapper: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 8,
    },

    optionsContainer: {
        marginTop: 2,
    },

    footer: {
        alignItems: "center",
        marginTop: 28,
        paddingBottom: 15,
    },

    footerLine: {
        width: "100%",
        height: 1,
        backgroundColor: Colors.glassBorder,
        marginBottom: 20,
    },

    version: {
        color: Colors.textSecondary,
        fontSize: 14,
        fontWeight: "600",
    },

    copyright: {
        color: Colors.muted,
        marginTop: 7,
        fontSize: 12,
    },

});