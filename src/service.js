import axios from "axios";

const apiUrl = "http://localhost:8000"

export const emailcheck = async (email) => {
    const getResponse = await axios.post(`${apiUrl}/emailavailability`, { email });
    return getResponse.data;
};

