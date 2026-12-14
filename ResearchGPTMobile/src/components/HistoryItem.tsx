import React from "react";

import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from "react-native";

import {
    Ionicons,
} from "@expo/vector-icons";

import Colors from "../theme/colors";

type Props = {

    title: string;

    onPress: () => void;

};

export default function HistoryItem({

    title,

    onPress,

}: Props) {

    return (

        <TouchableOpacity

            style={styles.container}

            onPress={onPress}

        >

            <Ionicons

                name="chatbubble-ellipses"

                size={18}

                color={Colors.primary}

            />

            <Text

                numberOfLines={1}

                style={styles.text}

            >

                {title}

            </Text>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    container: {

        flexDirection: "row",

        alignItems: "center",

        paddingVertical: 12,

        borderBottomWidth: 1,

        borderBottomColor: Colors.glassBorder,

    },

    text: {

        color: Colors.text,

        marginLeft: 10,

        flex: 1,

    },

});