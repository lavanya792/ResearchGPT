import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ContinueResearchCard({
    title,
    subtitle,
    onPress,
}: any) {
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            style={styles.card}
            onPress={onPress}
        >
            <View style={styles.topRow}>
                <View>
                    <Text style={styles.heading}>
                        Continue Research
                    </Text>

                    <Text style={styles.subtitle}>
                        {subtitle}
                    </Text>
                </View>

                <Ionicons
                    name="sparkles-outline"
                    size={24}
                    color="#C9A227"
                />
            </View>

            <Text style={styles.paper}>
                {title}
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={onPress}
            >
                <Text style={styles.buttonText}>
                    Continue
                </Text>

                <Ionicons
                    name="arrow-forward"
                    color="#FFFFFF"
                    size={18}
                />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: 24,
        backgroundColor: "#18181B",
        borderRadius: 24,
        padding: 22,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    heading: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "700",
    },

    subtitle: {
        color: "#9CA3AF",
        marginTop: 6,
        fontSize: 14,
    },

    paper: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "600",
        marginTop: 22,
    },

    button: {
        marginTop: 24,
        backgroundColor: "#C9A227",
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 18,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },

    buttonText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 16,
        marginRight: 8,
    },
});