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

    content: string;

};


export default function InsightCard({
    title,
    content,
}: Props) {


    /* =================================
       GET ICON
    ================================= */

    const getIcon = () => {

        const value =
            title.toLowerCase();


        if (
            value.includes("objective")
        ) {

            return "flag-outline";

        }


        if (
            value.includes("dataset")
        ) {

            return "bar-chart-outline";

        }


        if (
            value.includes("methodology")
        ) {

            return "settings-outline";

        }


        if (
            value.includes("results")
        ) {

            return "trending-up-outline";

        }


        if (
            value.includes("limitations")
        ) {

            return "warning-outline";

        }


        if (
            value.includes("future")
        ) {

            return "rocket-outline";

        }


        return "sparkles-outline";

    };


    /* =================================
       CLEAN TITLE
    ================================= */

    const cleanTitle =
        title
            .replace(
                /🎯|📊|⚙️|📈|⚠️|🚀/g,
                ""
            )
            .trim();


    return (

        <View style={styles.card}>


            {/* =========================
                HEADER
            ========================= */}

            <View
                style={styles.cardHeader}
            >

                <View
                    style={styles.iconBox}
                >

                    <Ionicons

                        name={
                            getIcon() as any
                        }

                        size={21}

                        color={
                            Colors.primary
                        }

                    />

                </View>


                <Text
                    style={styles.title}
                >

                    {cleanTitle}

                </Text>

            </View>


            {/* =========================
                CONTENT
            ========================= */}

            <Text
                style={styles.content}
            >

                {content ||
                    "No information available."}

            </Text>


        </View>

    );

}


/* ========================================
   STYLES
======================================== */

const styles = StyleSheet.create({

    card: {

        backgroundColor:
            Colors.surface,

        borderRadius: 22,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        padding: 20,

        marginBottom: 15,

    },


    cardHeader: {

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 16,

    },


    iconBox: {

        width: 46,

        height: 46,

        borderRadius: 14,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        borderWidth: 1,

        borderColor:
            "rgba(212,175,55,0.18)",

        justifyContent: "center",

        alignItems: "center",

    },


    title: {

        flex: 1,

        color:
            Colors.text,

        fontSize: 20,

        fontWeight: "700",

        marginLeft: 13,

    },


    content: {

        color:
            Colors.text,

        fontSize: 15,

        lineHeight: 25,

        fontWeight: "400",

    },

});