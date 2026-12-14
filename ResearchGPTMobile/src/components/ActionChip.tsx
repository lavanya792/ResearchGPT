import React from "react";
import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ActionChip({
    title,
    icon,
    onPress,
}: any) {
    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.8}
            onPress={onPress}
        >
            <Ionicons
                name={icon}
                size={18}
                color="#C9A227"
            />

            <Text style={styles.text}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 46,
        paddingHorizontal: 18,
        borderRadius: 23,
        backgroundColor: "#18181B",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
        flexDirection: "row",
        alignItems: "center",
        marginRight: 10,
        marginBottom: 10,
    },

    text: {
        color: "#FFFFFF",
        fontWeight: "600",
        marginLeft: 8,
        fontSize: 15,
    },
});