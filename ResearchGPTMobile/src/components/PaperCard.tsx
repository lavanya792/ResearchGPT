import React from "react";

import {
    TouchableOpacity,
    View,
    Text,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import GlassCard from "./GlassCard";

import Colors from "../theme/colors";

interface Props {

    paper: any;

    onPress: () => void;

}

export default function PaperCard({

    paper,

    onPress,

}: Props) {

    return (

        <TouchableOpacity

            activeOpacity={0.85}

            onPress={onPress}

            style={styles.container}

        >

            <GlassCard>

                <View style={styles.row}>

                    <View style={styles.iconContainer}>

                        <Ionicons

                            name="document-text-outline"

                            size={28}

                            color={Colors.primary}

                        />

                    </View>

                    <View style={styles.content}>

                        <Text

                            numberOfLines={2}

                            style={styles.title}

                        >

                            {paper.paper_name}

                        </Text>

                        <Text style={styles.subtitle}>

                            Uploaded Research Paper

                        </Text>

                    </View>

                    <Ionicons

                        name="chevron-forward"

                        size={22}

                        color={Colors.textSecondary}

                    />

                </View>

            </GlassCard>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    container: {

        marginBottom: 16,

    },

    row: {

        flexDirection: "row",

        alignItems: "center",

    },

    iconContainer: {

        width: 56,

        height: 56,

        borderRadius: 28,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(212,175,55,0.08)",

        borderWidth: 1,

        borderColor: Colors.glassBorder,

    },

    content: {

        flex: 1,

        marginLeft: 18,

    },

    title: {

        color: Colors.white,

        fontSize: 17,

        fontWeight: "700",

    },

    subtitle: {

        color: Colors.textSecondary,

        marginTop: 6,

        fontSize: 14,

    },

});