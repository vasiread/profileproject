import axios from "axios";

const apiUrl = "http://localhost:8000"

export const emailcheck = async (email) => {
    const getResponse = await axios.post(`${apiUrl}/emailavailability`, { email });
    return getResponse.data;
};

export const postdata = async (email, password, firstname) => {
    const getResponse = await axios.post(`${apiUrl}/registerdata`, { email,password,firstname });
    return getResponse.data;
}

export const logincheck = async (email, password) => {
  const getResponse = await axios.post(`${apiUrl}/checklogin`, { email, password});
  return getResponse.data;
};