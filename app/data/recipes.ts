
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Fresh basil"],
    steps: [
      "Prepare the pizza dough.",
      "Spread tomato sauce over the dough.",
      "Add mozzarella cheese.",
      "Bake until the crust is golden and add fresh basil.",
    ],
  },
  {
    id: "chicken-biryani",
    title: "Chicken Biryani",
    emoji: "🍛",
    minutes: 50,
    difficulty: "Hard",
    cuisine: "Indian",
    ingredients: ["Chicken", "Basmati rice", "Onions", "Yogurt", "Biryani spices"],
    steps: [
      "Marinate the chicken with yogurt and spices.",
      "Cook the rice until partially done.",
      "Cook the chicken with onions and spices.",
      "Layer the rice over the chicken and cook until done.",
    ],
  },
  {
    id: "pancakes",
    title: "Pancakes",
    emoji: "🥞",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: ["Flour", "Milk", "Egg", "Sugar", "Baking powder"],
    steps: [
      "Mix the flour, milk, egg, sugar, and baking powder.",
      "Heat a lightly greased pan.",
      "Pour the batter into the pan.",
      "Cook both sides until golden.",
    ],
  },
  {
    id: "sushi",
    title: "Sushi",
    emoji: "🍣",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Japanese",
    ingredients: ["Sushi rice", "Nori sheets", "Cucumber", "Avocado"],
    steps: [
      "Prepare and cool the sushi rice.",
      "Place a nori sheet on a rolling mat.",
      "Spread rice and add the vegetables.",
      "Roll firmly and cut into pieces.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}

