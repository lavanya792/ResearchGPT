import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import {
    DrawerContentScrollView,
    DrawerItemList,
} from "@react-navigation/drawer";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface CustomDrawerProps {
    profile: {
        name: string;
        email: string;
    };
    navigation: any;
    state: any;
    descriptors: any;
}

export default function CustomDrawer({
    profile,
    ...props
}: CustomDrawerProps) {

    const logout = async () => {
        await AsyncStorage.removeItem("token");
        props.navigation.replace("Login");
    };

    return (
        <View style={styles.container}>

            <DrawerContentScrollView
                {...props}
                showsVerticalScrollIndicator={false}
            >

                {/* Logo */}

                <View style={styles.header}>

                    <View style={styles.logo}>

                        <Ionicons
                            name="sparkles"
                            size={32}
                            color="#D4AF37"
                        />

                    </View>

                    <Text style={styles.appName}>
                        ResearchGPT
                    </Text>

                    <Text style={styles.subtitle}>
                        AI Research Workspace
                    </Text>

                </View>

                {/* User */}

                <View style={styles.profileContainer}>

                    <View style={styles.avatar}>

                        <Text style={styles.avatarText}>
                            {(profile?.name?.charAt(0) || "R").toUpperCase()}
                        </Text>

                    </View>

                    <View style={{ flex: 1 }}>

                        <Text style={styles.name}>
                            {profile?.name || "Researcher"}
                        </Text>

                        <Text style={styles.email}>
                            {profile?.email || ""}
                        </Text>

                    </View>

                </View>

                {/* Drawer Items */}

                <View style={styles.menu}>
                    <DrawerItemList {...props} />
                </View>

            </DrawerContentScrollView>

            {/* Footer */}

            <View style={styles.footer}>

                <TouchableOpacity
                    style={styles.logout}
                    onPress={logout}
                >

                    <Ionicons
                        name="log-out-outline"
                        size={22}
                        color="#EF4444"
                    />

                    <Text style={styles.logoutText}>
                        Logout
                    </Text>

                </TouchableOpacity>

                <Text style={styles.version}>
                    Version 1.0.0
                </Text>

                <Text style={styles.copy}>
                    © 2026 ResearchGPT
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0A0A0D",
    },

    header: {
        alignItems: "center",
        marginTop: 20,
        marginBottom: 35,
    },

    logo: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: "rgba(212,175,55,0.10)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },

    appName: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "700",
    },

    subtitle: {
        color: "#D4AF37",
        fontSize: 14,
        marginTop: 6,
    },

    profileContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 20,
        marginBottom: 25,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.08)",
    },

    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#18181B",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },

    avatarText: {
        color: "#D4AF37",
        fontSize: 22,
        fontWeight: "700",
    },

    name: {
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: 17,
    },

    email: {
        color: "#A1A1AA",
        marginTop: 3,
        fontSize: 13,
    },

    menu: {
        flex: 1,
        paddingHorizontal: 8,
    },

    footer: {
        padding: 22,
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.08)",
    },

    logout: {
        flexDirection: "row",
        alignItems: "center",
    },

    logoutText: {
        color: "#EF4444",
        fontSize: 16,
        fontWeight: "600",
        marginLeft: 10,
    },

    version: {
        color: "#71717A",
        marginTop: 24,
        fontSize: 13,
    },

    copy: {
        color: "#52525B",
        marginTop: 6,
        fontSize: 12,
    },

});