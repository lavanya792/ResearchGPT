import React from "react";

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";

type Props = {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    color: string;
    onPress: () => void;
};

export default function ProfileOption({
    icon,
    title,
    color,
    onPress,
}: Props) {

    const isDanger =
        title.toLowerCase() === "logout";

    return (

        <TouchableOpacity
            style={[
                styles.container,
                isDanger && styles.dangerContainer,
            ]}
            activeOpacity={0.75}
            onPress={onPress}
        >

            {/* Icon */}

            <View
                style={[
                    styles.iconContainer,
                    isDanger
                        ? styles.dangerIcon
                        : styles.normalIcon,
                ]}
            >

                <Ionicons
                    name={icon}
                    size={21}
                    color={
                        isDanger
                            ? Colors.danger
                            : Colors.primary
                    }
                />

            </View>


            {/* Title */}

            <Text
                style={[
                    styles.title,
                    isDanger && styles.dangerText,
                ]}
            >
                {title}
            </Text>


            {/* Arrow */}

            <Ionicons
                name="chevron-forward"
                size={20}
                color={
                    isDanger
                        ? Colors.danger
                        : Colors.muted
                }
            />

        </TouchableOpacity>

    );
}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.surface,
        padding: 15,
        borderRadius: 18,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },

    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 13,
        justifyContent: "center",
        alignItems: "center",
    },

    normalIcon: {
        backgroundColor:
            "rgba(201,162,39,0.10)",
        borderWidth: 1,
        borderColor:
            "rgba(201,162,39,0.15)",
    },

    dangerIcon: {
        backgroundColor:
            "rgba(220,38,38,0.08)",
        borderWidth: 1,
        borderColor:
            "rgba(220,38,38,0.15)",
    },

    title: {
        flex: 1,
        color: Colors.text,
        fontSize: 16,
        fontWeight: "600",
        marginLeft: 15,
    },

    dangerText: {
        color: Colors.danger,
    },

    dangerContainer: {
        borderColor:
            "rgba(220,38,38,0.15)",
    },

});