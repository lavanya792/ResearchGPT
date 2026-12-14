import AsyncStorage from "@react-native-async-storage/async-storage";

export const savePaper = async (

    paper: string,

) => {

    await AsyncStorage.setItem(

        "selectedPaper",

        paper

    );

};

export const getPaper = async () => {

    return await AsyncStorage.getItem(

        "selectedPaper"

    );

};

export const clearPaper = async () => {

    await AsyncStorage.removeItem(

        "selectedPaper"

    );

};