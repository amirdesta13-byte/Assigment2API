/*
  Enkel kod som hämtar information från ett API (TheMealDB)
  och använder några array-metoder.
*/

async function getMeals() {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken");
  const data = await res.json();
  const meals = data.meals;

  // 1. De 5 första i alfabetisk ordning
  const firstFive = meals.sort((a,b)=>a.strMeal.localeCompare(b.strMeal))
    .slice(0,5)
    .map(m=>m.strMeal);
  console.log("Första 5 i alfabetisk ordning:", firstFive);

  // 2. skapar kategori (t.ex. Chicken)
  const chosen = "Chicken";
  const filtered = meals.filter(m=>m.strCategory.toLowerCase()===chosen.toLowerCase());
  console.log("Måltider i kategorin:", chosen, filtered.map(m=>m.strMeal));

  // 3. Räkna hur många måltider per kategori
  const count = meals.reduce((acc,m)=>{
    acc[m.strCategory]=(acc[m.strCategory]||0)+1;
    return acc;
  },{});
  console.log("Antal per kategori:", count);
}

getMeals();
