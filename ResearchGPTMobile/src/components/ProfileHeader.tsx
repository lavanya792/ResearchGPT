import React from "react";

import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";

type Props = {
    profile: any;
};

export default function ProfileHeader({
    profile,
}: Props) {

    return (

        <View style={styles.container}>

            {/* Avatar */}

            <View style={styles.avatarOuter}>

                <View style={styles.avatar}>

                    <Ionicons
                        name="person"
                        size={52}
                        color={Colors.primary}
                    />

                </View>

            </View>


            {/* Name */}

            <Text style={styles.name}>
                {profile.name}
            </Text>


            {/* Email */}

            <Text style={styles.email}>
                {profile.email}
            </Text>


            {/* Role */}

            <View style={styles.roleBadge}>

                <Ionicons
                    name="sparkles"
                    size={14}
                    color={Colors.primary}
                />

                <Text style={styles.role}>
                    ResearchGPT User
                </Text>

            </View>

        </View>

    );
}

const styles = StyleSheet.create({

    container: {
        alignItems: "center",
        marginTop: 35,
        marginBottom: 28,
    },

    avatarOuter: {
        width: 116,
        height: 116,
        borderRadius: 58,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:
            "rgba(201,162,39,0.08)",
        borderWidth: 1,
        borderColor:
            "rgba(201,162,39,0.25)",
        marginBottom: 18,
    },

    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: Colors.surface,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },

    name: {
        color: Colors.text,
        fontSize: 25,
        fontWeight: "700",
        textAlign: "center",
    },

    email: {
        color: Colors.textSecondary,
        marginTop: 7,
        fontSize: 14,
        textAlign: "center",
    },

    roleBadge: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 13,
        paddingHorizontal: 13,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor:
            "rgba(201,162,39,0.08)",
        borderWidth: 1,
        borderColor:
            "rgba(201,162,39,0.18)",
    },

    role: {
        color: Colors.primaryLight,
        marginLeft: 6,
        fontSize: 13,
        fontWeight: "600",
    },

});