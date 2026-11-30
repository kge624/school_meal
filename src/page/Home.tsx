import { useEffect, useState } from "react";
import { MealApi } from "../api/mealApi";

interface Meal {
  MMEAL_SC_NM: string;
  DDISH_NM: string;
}

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate).padStart(2, "0");

  return `${year}${month}${date}`;
}

function Home() {
  const [meal, setMeal] = useState<Meal[]>([]);

  useEffect(() => {
    const getMeal = async () => {
      const today = getToday();
      // const today = 20261130;   확인
      const res = await MealApi(today);
      console.log("res:", res);
      setMeal(res?.data?.mealServiceDietInfo?.[1]?.row || []);
    };

    getMeal();
  }, []);

  return (
    <div>
      <h1>오늘 급식</h1>
      {meal.length === 0 ? (
        <p>급식 없는 날</p>
      ) : (
        meal.map((item, index) => (
          <div key={index}>
            <h2>{item.MMEAL_SC_NM}</h2>
            <p>{item.DDISH_NM.split("<br/>").join(", ")}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
