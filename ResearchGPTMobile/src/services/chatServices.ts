import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "./api";

export const askQuestion = async (

    question: string,

    paper: string,

) => {

    const token =
        await AsyncStorage.getItem(
            "token"
        );

    return api.get(

        "/ask",

        {

            params: {

                question,

                paper,

            },

            headers: {

                Authorization:
                    `Bearer ${token}`,

            },

        }

    );

};

export const loadHistory = async () => {

    const token =
        await AsyncStorage.getItem(
            "token"
        );

    return api.get(

        "/history",

        {

            headers: {

                Authorization:
                    `Bearer ${token}`,

            },

        }

    );

};