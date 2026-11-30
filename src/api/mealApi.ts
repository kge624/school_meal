import axios from "axios";

const key = import.meta.env.VITE_KEY;

const API = axios.create({
  baseURL: "https://open.neis.go.kr/hub",
  headers: {
    "Content-Type": "application/json",
  },
});

export const MealApi = async (today: string) => {
  try {
    const response = await API.get("/mealServiceDietInfo", {
      params: {
        KEY: key,
        Type: "json",
        pIndex: "1",
        pSize: "5",
        ATPT_OFCDC_SC_CODE: "G10",
        SD_SCHUL_CODE: 7430310,
        MLSV_YMD: today,
      },
    });

    return response;
  } catch (error) {
    console.log(error);
  }
};
