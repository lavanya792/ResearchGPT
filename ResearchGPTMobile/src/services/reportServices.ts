import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";

export const getReport = async (
    paper: string
) => {

    const token =
        await AsyncStorage.getItem(
            "token"
        );

    return api.get(
        "/report",
        {
            params: {
                paper,
            },

            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );

};