import React from "react";

import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import {
    Ionicons,
} from "@expo/vector-icons";

import Colors from "../theme/colors";

type Props = {

    title: string;

    content: any;

};


export default function ReportCard({

    title,

    content,

}: Props) {

    const getIcon = () => {

        const name =
            title.toLowerCase();

        if (name.includes("title")) {
            return "document-text-outline";
        }

        if (name.includes("abstract")) {
            return "reader-outline";
        }

        if (name.includes("objective")) {
            return "flag-outline";
        }

        if (name.includes("problem")) {
            return "help-circle-outline";
        }

        if (name.includes("methodology")) {
            return "settings-outline";
        }

        if (name.includes("dataset")) {
            return "bar-chart-outline";
        }

        if (name.includes("experimental")) {
            return "flask-outline";
        }

        if (name.includes("results")) {
            return "trending-up-outline";
        }

        if (name.includes("strengths")) {
            return "checkmark-circle-outline";
        }

        if (name.includes("limitations")) {
            return "warning-outline";
        }

        if (name.includes("future")) {
            return "rocket-outline";
        }

        if (name.includes("conclusion")) {
            return "flag-outline";
        }

        return "document-outline";
    };


    return (

        <View style={styles.card}>

            {/* =========================
                HEADER
            ========================= */}

            <View style={styles.header}>

                <View style={styles.iconBox}>

                    <Ionicons
                        name={getIcon() as any}
                        size={20}
                        color={Colors.primary}
                    />

                </View>


                <Text style={styles.title}>

                    {title}

                </Text>

            </View>


            {/* =========================
                CONTENT
            ========================= */}

            <Text style={styles.content}>
                {
                    typeof content === "string"
                        ? content
                        : JSON.stringify(
                            content,
                            null,
                            2
                        )
                }

            </Text>

        </View>

    );

}


const styles = StyleSheet.create({

    card: {

        backgroundColor:
            Colors.surface,

        borderRadius: 20,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        padding: 19,

        marginBottom: 14,

    },


    /* =========================
       HEADER
    ========================= */

    header: {

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 15,

    },


    /* =========================
       ICON
    ========================= */

    iconBox: {

        width: 44,

        height: 44,

        borderRadius: 14,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        borderWidth: 1,

        borderColor:
            "rgba(212,175,55,0.15)",

        justifyContent: "center",

        alignItems: "center",

    },


    /* =========================
       TITLE
    ========================= */

    title: {

        flex: 1,

        color:
            Colors.text,

        fontSize: 18,

        fontWeight: "700",

        marginLeft: 13,

    },


    /* =========================
       CONTENT
    ========================= */

    content: {

        color:
            Colors.text,

        fontSize: 15,

        lineHeight: 25,

        fontWeight: "400",

    },

});