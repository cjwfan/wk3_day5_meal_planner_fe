import { useEffect, useState } from "react";

function App() {
  const [meals, setMeals] = useState([]);
  const [day, setDay] = useState("");
  const [meal, setMeal] = useState("");

  async function getMeals() {
    const res = await fetch("http://127.0.0.1:5000/api/meals");
    const data = await res.json();
    setMeals(data);
  }

  async function addMeal(event) {
    event.preventDefault();

    await fetch("http://127.0.0.1:5000/api/meals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        day: day,
        meal: meal,
      }),
    });

    getMeals();
    setDay("");
    setMeal("");
  }
  useEffect(() => {
    getMeals();
  }, []);

  return (
    <>
      <h1>Meal Planner</h1>

      <form onSubmit={addMeal}>
        <input
          value={day}
          onChange={(event) => setDay(event.target.value)}
          placeholder="Day"
        />
        <input
          value={meal}
          onChange={(event) => setMeal(event.target.value)}
          placeholder="Meal"
        />

        <button type="submit">Add Meal</button>
      </form>

      {meals.map((meal) => (
        <p key={meal.id}>
          {meal.day}: {meal.meal}
        </p>
      ))}
    </>
  );
}

export default App;
