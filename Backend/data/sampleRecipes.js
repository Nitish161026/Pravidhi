const recipes = [
  {
    id: 1,
    title: "Chicken Tandoori",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "3 Hours",
    image: "/uploads/chicken_tandoori.jpg",
    ingredients: [
      {
        name: "Chicken (whole or pieces)",
        quantity: "1 kg",
        image: "/uploads/ingredients/chicken.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Tandoori masala",
        quantity: "3 tbsp",
        image: "/uploads/ingredients/tandoori_masala.jpg",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/ginger_garlic.jpg",
      },
      {
        name: "Lemon juice",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/lemon.jpg",
      },
      {
        name: "Salt",
        quantity: "to taste",
        image: "/uploads/ingredients/salt.jpg",
      },
      {
        name: "Oil",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/oil.jpg",
      },
    ],
    steps: [
      "Step 1: Clean and pat dry the chicken thoroughly using paper towels. Score deep cuts on the chicken pieces so the marinade can penetrate well.",
      "Step 2: In a large bowl, combine yogurt, tandoori masala, ginger-garlic paste, lemon juice, salt, and oil. Mix until it forms a smooth, thick marinade.",
      "Step 3: Add the chicken to the marinade and coat each piece evenly, ensuring the cuts are filled with the masala. Cover the bowl with plastic wrap.",
      "Step 4: Refrigerate the marinated chicken for at least 3 hours to let the flavors soak in. For best results, marinate overnight.",
      "Step 5: Preheat your oven to 200°C (392°F). Line a baking tray with foil and place a wire rack on top. Arrange the chicken pieces on the rack.",
      "Step 6: Roast the chicken in the oven for 25–35 minutes, turning once halfway through. Brush lightly with oil or butter while roasting to keep it juicy.",
      "Step 7: Once the chicken is cooked through and slightly charred, turn on the broiler for 3–5 minutes for that smoky tandoor-style finish.",
      "Step 8: Remove from oven and let rest for 5 minutes. Serve hot with sliced onions, lemon wedges, and mint chutney.",
    ],
    video: "https://youtu.be/8KTtVA8luJU",
  },
  {
    id: 2,
    title: "Creamy Truffle Pasta",
    type: "Modern",
    category: "Vegetarian",
    time: "45 Mins",
    image: "/uploads/creamy_truffle_pasta.jpg",
    ingredients: [
      {
        name: "Pasta (penne or tagliatelle)",
        quantity: "200 g",
        image: "/uploads/ingredients/pasta.jpg",
      },
      {
        name: "Cream",
        quantity: "1 cup",
        image: "/uploads/ingredients/cream.jpg",
      },
      {
        name: "Parmesan cheese (grated)",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/parmesan.jpg",
      },
      {
        name: "Truffle oil",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/truffle_oil.jpg",
      },
      {
        name: "Butter",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/butter.jpg",
      },
      {
        name: "Salt & pepper",
        quantity: "to taste",
        image: "/uploads/ingredients/salt_pepper.jpg",
      },
      {
        name: "Parsley",
        quantity: "for garnish",
        image: "/uploads/ingredients/parsley.jpg",
      },
    ],
    steps: [
      "Step 1: Bring a large pot of salted water to a boil. Add pasta and cook until al dente, following the package instructions. Before draining, reserve about half a cup of the pasta water.",
      "Step 2: In a large pan, melt butter over medium heat. Pour in the cream and stir continuously, allowing it to gently simmer for 2–3 minutes without boiling.",
      "Step 3: Add grated Parmesan cheese to the pan and whisk until the sauce becomes smooth and slightly thickened. Add a splash of reserved pasta water to adjust consistency.",
      "Step 4: Toss the cooked pasta into the sauce, coating it evenly. Drizzle in truffle oil and season with salt and freshly cracked pepper to taste.",
      "Step 5: Serve immediately, garnished with chopped parsley and an extra sprinkle of Parmesan for that gourmet finish.",
    ],
    video: "https://youtu.be/nl7z9JMFGrc",
  },
  {
    id: 3,
    title: "Authentic Vegetable Curry",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour",
    image: "/uploads/authentic_vegetable_curry.jpg",
    ingredients: [
      {
        name: "Mixed vegetables (carrot, potato, beans, peas)",
        quantity: "500 g",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Onion (finely chopped)",
        quantity: "1 large",
        image: "/uploads/ingredients/onion.jpg",
      },
      {
        name: "Tomatoes (pureed)",
        quantity: "2 medium",
        image: "/uploads/ingredients/tomato.jpg",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/ginger_garlic_paste.jpg",
      },
      {
        name: "Turmeric powder",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/turmeric.jpg",
      },
      {
        name: "Coriander powder",
        quantity: "1 tsp",
        image: "/uploads/ingredients/coriander.jpg",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/garam_masala.jpg",
      },
      { name: "Oil", quantity: "3 tbsp" ,
        image: "/uploads/ingredients/oil.jpg",
       },
    ],
    steps: [
      "Step 1: Heat oil in a deep pan over medium heat. Add the chopped onions and sauté until they turn golden brown and slightly caramelized.",
      "Step 2: Stir in the ginger-garlic paste and sauté for 30 seconds until fragrant. Add the tomato puree and cook for 5–7 minutes, stirring occasionally, until the oil begins to separate from the masala.",
      "Step 3: Add turmeric powder and coriander powder, mixing well to release the flavors of the spices.",
      "Step 4: Add the mixed vegetables and about 1 cup of water. Stir to coat the veggies evenly in the masala. Cover the pan and cook for 15–20 minutes until all vegetables are tender.",
      "Step 5: Sprinkle garam masala and give it a final stir. Garnish with fresh coriander leaves and serve hot with steamed rice, roti, or naan.",
    ],
    video: "https://youtu.be/P7YgWojG1rc",
  },
  {
    id: 4,
    title: "Paneer Butter Masala",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour 10 Mins",
    image: "/uploads/paneer_butter_masala.jpg",
    ingredients: [
      {
        name: "Paneer (cubed)",
        quantity: "300 g",
        image: "/uploads/ingredients/paneer.jpg",
      },
      {
        name: "Tomatoes (pureed)",
        quantity: "3 medium",
        image: "/uploads/ingredients/tomato.jpg",
      },
      {
        name: "Butter",
        quantity: "3 tbsp",
        image: "/uploads/ingredients/butter.jpg",
      },
      {
        name: "Cream",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/cream.jpg",
      },
      {
        name: "Kasuri methi",
        quantity: "1 tsp",
        image: "/uploads/ingredients/kasuri_methi.jpg",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/garam_masala.jpg",
      },
    ],
    steps: [
      "Step 1: Heat butter in a deep pan over medium heat. Add the tomato puree and cook it slowly for 8–10 minutes until the raw smell disappears and oil separates from the mixture.",
      "Step 2: Add a pinch of salt and stir in the cream to make a rich, smooth gravy. Let it simmer gently for 2–3 minutes while stirring occasionally.",
      "Step 3: Add the paneer cubes and coat them evenly with the gravy. Simmer for another 5–7 minutes on low heat so the paneer absorbs the flavors.",
      "Step 4: Sprinkle kasuri methi (crushed between your palms) and garam masala. Mix well, remove from heat, and let it rest for a few minutes before serving.",
      "Step 5: Serve hot with butter naan, jeera rice, or parathas, garnished with a drizzle of cream and fresh coriander leaves.",
    ],
    video: "https://www.youtube.com/watch?v=U1LVDFwi8qI",
  },
  {
    id: 5,
    title: "Grilled Salmon with Lemon",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "40 Mins",
    image: "/uploads/grilled_salmon_with_lemon.jpg",
    ingredients: [
      {
        name: "Salmon fillets",
        quantity: "4 pieces (150 g each)",
        image: "/uploads/ingredients/salmon.jpg",
      },
      {
        name: "Lemon",
        quantity: "1 (juice + zest)",
        image: "/uploads/ingredients/lemon.jpg",
      },
      {
        name: "Olive oil",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/olive_oil.jpg",
      },
      {
        name: "Garlic (minced)",
        quantity: "1 tsp",
        image: "/uploads/ingredients/garlic.jpg",
      },
      {
        name: "Salt & pepper",
        quantity: "to taste",
        image: "/uploads/ingredients/salt_pepper.jpg",
      },
    ],
    steps: [
      "Step 1: Preheat the grill or grill pan over medium-high heat. Pat the salmon fillets dry with paper towels to ensure a nice sear.",
      "Step 2: In a small bowl, mix olive oil, minced garlic, lemon zest, salt, and pepper. Brush this mixture generously over the salmon fillets.",
      "Step 3: Place the salmon on the grill, skin-side down, and cook for 4–5 minutes without moving it. Carefully flip and grill for another 2–3 minutes until the fish flakes easily with a fork.",
      "Step 4: Remove from the grill and immediately drizzle with fresh lemon juice for a bright, tangy flavor.",
      "Step 5: Serve hot with roasted vegetables, salad, or buttered rice, and garnish with lemon wedges.",
    ],
    video: "https://youtu.be/bfEpp-QjIbg",
  },
  {
    id: 6,
    title: "Mutton Rogan Josh",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "2 Hours",
    image: "/uploads/mutton_rogan_josh.jpg",
    ingredients: [
      {
        name: "Mutton (with bone)",
        quantity: "1 kg",
        image: "/uploads/ingredients/mutton.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Onions (sliced)",
        quantity: "2 large",
        image: "/uploads/ingredients/onion.jpg",
      },
      {
        name: "Rogan josh masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/rogan_josh_masala.jpg",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/ginger_garlic_paste.jpg",
      },
      {
        name: "Ghee",
        quantity: "3 tbsp",
        image: "/uploads/ingredients/ghee.jpg",
      },
    ],
    steps: [
      "Step 1: Heat ghee in a heavy-bottomed pot over medium heat. Add the sliced onions and cook slowly until they turn deep golden brown.",
      "Step 2: Stir in the ginger-garlic paste and sauté for about 1 minute until aromatic.",
      "Step 3: Add the mutton pieces and sear on high heat for 5–7 minutes, stirring occasionally, until they are browned on all sides.",
      "Step 4: Lower the heat and add the yogurt gradually while stirring to prevent curdling. Mix in the rogan josh masala and continue to sauté until the oil starts to separate.",
      "Step 5: Pour in enough hot water to cover the mutton. Bring it to a boil, then reduce the heat, cover, and let it simmer for 1.5–2 hours until the meat becomes tender and flavorful.",
      "Step 6: Adjust salt and spice level, garnish with fresh coriander, and serve hot with steamed rice or naan.",
    ],
    video: "https://youtu.be/ZaZNZdehT0E",
  },

  {
    id: 7,
    title: "Vegetable Biryani",
    type: "Classic",
    category: "Vegetarian",
    time: "1 Hour 30 Mins",
    image: "/uploads/vegetable_biryani.jpg",
    ingredients: [
      {
        name: "Basmati rice",
        quantity: "2 cups",
        image: "/uploads/ingredients/basmati_rice.jpg",
      },
      {
        name: "Mixed vegetables",
        quantity: "3 cups (carrot, beans, peas, potato)",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Onions (fried)",
        quantity: "2 large",
        image: "/uploads/ingredients/onion.jpg",
      },
      {
        name: "Biryani masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/biryani_masala.jpg",
      },
      {
        name: "Mint & coriander",
        quantity: "a handful each",
        image: "/uploads/ingredients/mint_coriander.jpg",
      },
      {
        name: "Ghee",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/ghee.jpg",
      },
    ],
    steps: [
      "Step 1: Rinse the basmati rice thoroughly and soak for 20 minutes. Boil it with salt and whole spices (cardamom, cloves, bay leaf) until it's 80% cooked. Drain and set aside.",
      "Step 2: In a large pan, heat ghee and sauté the mixed vegetables with biryani masala for 5–7 minutes until slightly tender but not mushy.",
      "Step 3: In a heavy-bottomed pot, layer half the rice, then spread the sautéed vegetables on top. Add fried onions, chopped mint, and coriander leaves. Repeat with the remaining rice and garnish again.",
      "Step 4: Drizzle ghee over the top, cover tightly with a lid or foil, and cook on very low flame (dum) for 20–25 minutes.",
      "Step 5: Gently fluff up the biryani before serving. Serve hot with raita, papad, or salad.",
    ],
    video: "https://youtu.be/Do7ZdUodDdw",
  },

  {
    id: 8,
    title: "Butter Chicken",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "1 Hour 15 Mins",
    image: "/uploads/butter_chicken.jpg",
    ingredients: [
      {
        name: "Chicken (boneless pieces)",
        quantity: "500 g",
        image: "/uploads/ingredients/chicken.jpg",
      },
      {
        name: "Tomato puree",
        quantity: "2 cups",
        image: "/uploads/ingredients/tomato_puree.jpg",
      },
      {
        name: "Butter",
        quantity: "4 tbsp",
        image: "/uploads/ingredients/butter.jpg",
      },
      {
        name: "Cream",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/cream.jpg",
      },
      {
        name: "Kasuri methi",
        quantity: "1 tsp",
        image: "/uploads/ingredients/kasuri_methi.jpg",
      },
    ],
    steps: [
      "Step 1: Marinate the chicken pieces with a pinch of salt, chili powder, and a spoon of yogurt (optional). Set aside for 15–20 minutes.",
      "Step 2: Heat 2 tablespoons of butter in a pan and cook the chicken until lightly seared. Remove and set aside.",
      "Step 3: In the same pan, add the remaining butter and pour in the tomato puree. Cook for 8–10 minutes until the oil separates from the sauce.",
      "Step 4: Stir in the cream and mix well to form a smooth, rich gravy. Add salt and chili powder to taste.",
      "Step 5: Add the seared chicken pieces and simmer gently for another 10 minutes until the chicken is fully cooked and tender.",
      "Step 6: Crush kasuri methi between your palms and sprinkle over the top before serving. Enjoy with butter naan or steamed rice.",
    ],
    video: "https://youtu.be/tKeMMG32ATo",
  },

  {
    id: 9,
    title: "Pesto Penne Pasta",
    type: "Modern",
    category: "Vegetarian",
    time: "30 Mins",
    image: "/uploads/pesto_penne_pasta.jpg",
    ingredients: [
      {
        name: "Penne pasta",
        quantity: "250 g",
        image: "/uploads/ingredients/penne_pasta.jpg",
      },
      {
        name: "Basil pesto",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/basil_pesto.jpg",
      },
      {
        name: "Cherry tomatoes",
        quantity: "1 cup",
        image: "/uploads/ingredients/cherry_tomatoes.jpg",
      },
      {
        name: "Olive oil",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/olive_oil.jpg",
      },
      {
        name: "Parmesan",
        quantity: "to serve",
        image: "/uploads/ingredients/parmesan.jpg",
      },
    ],
    steps: [
      "Step 1: Bring salted water to a boil and cook the penne pasta until al dente. Reserve a small cup of the pasta water before draining.",
      "Step 2: In a large mixing bowl or pan, combine the hot pasta with basil pesto. Add a splash of the reserved pasta water to loosen the sauce and coat the pasta evenly.",
      "Step 3: Add halved cherry tomatoes and a drizzle of olive oil. Toss gently to mix everything together without breaking the tomatoes.",
      "Step 4: Serve warm, topped generously with freshly grated Parmesan cheese and a few basil leaves for garnish.",
    ],
    video: "https://youtu.be/JAsC2A8rBzA",
  },

  {
    id: 10,
    title: "Egg Curry",
    type: "Traditional",
    category: "Non-Vegetarian",
    time: "50 Mins",
    image: "/uploads/egg_curry.jpg",
    ingredients: [
      {
        name: "Boiled eggs",
        quantity: "6",
        image: "/uploads/ingredients/boiled_eggs.jpg",
      },
      {
        name: "Onion",
        quantity: "1 large, finely chopped",
        image: "/uploads/ingredients/onion.jpg",
      },
      {
        name: "Tomato puree",
        quantity: "1 cup",
        image: "/uploads/ingredients/tomato_puree.jpg",
      },
      {
        name: "Curry powder",
        quantity: "1 tsp",
        image: "/uploads/ingredients/curry_powder.jpg",
      },
      {
        name: "Turmeric",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/turmeric.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a pan and sauté the chopped onions until they turn golden brown.",
      "Step 2: Add turmeric and curry powder, stir briefly, then pour in the tomato puree. Cook for 8–10 minutes until the oil begins to separate from the gravy.",
      "Step 3: Make small slits on the boiled eggs. Optionally, pan-fry them lightly in a separate pan until golden for extra flavor.",
      "Step 4: Add the eggs to the simmering curry and coat them well with the gravy. Cook for another 5–7 minutes on low heat so the flavors infuse.",
      "Step 5: Garnish with chopped coriander and serve hot with steamed rice or chapati.",
    ],
    video: "https://www.youtube.com/watch?v=ZmX21OsRCRQ",
  },

  {
    id: 11,
    title: "Veg Manchurian",
    type: "Fusion",
    category: "Vegetarian",
    time: "35 Mins",
    image: "/uploads/veg_manchurian.jpg",
    ingredients: [
      {
        name: "Grated cabbage & carrots",
        quantity: "2 cups",
        image: "/uploads/ingredients/cabbage_carrot.jpg",
      },
      {
        name: "All-purpose flour",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/all_purpose_flour.jpg",
      },
      {
        name: "Soy sauce",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/soy_sauce.jpg",
      },
      {
        name: "Ginger garlic paste",
        quantity: "1 tsp",
        image: "/uploads/ingredients/ginger_garlic_paste.jpg",
      },
      {
        name: "Green chilies",
        quantity: "2, chopped",
        image: "/uploads/ingredients/green_chilies.jpg",
      },
    ],
    steps: [
      "Step 1: In a mixing bowl, combine grated cabbage, carrots, ginger-garlic paste, chopped chilies, and a pinch of salt. Add all-purpose flour and mix until it binds together.",
      "Step 2: Shape the mixture into small balls using your hands. Heat oil in a pan and shallow-fry the balls until golden brown. Remove and drain on paper towels.",
      "Step 3: In another pan, heat a tablespoon of oil and sauté ginger, garlic, and green chilies for a few seconds. Add soy sauce, chili sauce, and water to create a tangy gravy.",
      "Step 4: Add the fried Manchurian balls to the sauce and toss gently. Simmer for 2–3 minutes so they absorb the flavors.",
      "Step 5: Garnish with chopped spring onions and serve hot with fried rice or noodles.",
    ],
    video: "https://youtu.be/2-uu7l3Qwuo",
  },

  {
    id: 12,
    title: "Spicy Shrimp Tacos",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "25 Mins",
    image: "/uploads/spicy_shrimp_tacos.jpg",
    ingredients: [
      {
        name: "Shrimp (peeled)",
        quantity: "400 g",
        image: "/uploads/ingredients/shrimp.jpg",
      },
      {
        name: "Taco shells",
        quantity: "8",
        image: "/uploads/ingredients/taco_shells.jpg",
      },
      {
        name: "Cabbage slaw",
        quantity: "1 cup",
        image: "/uploads/ingredients/cabbage_slaw.jpg",
      },
      {
        name: "Taco seasoning",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/taco_seasoning.jpg",
      },
      {
        name: "Lime",
        quantity: "1 (juice)",
        image: "/uploads/ingredients/lime.jpg",
      },
    ],
    steps: [
      "Step 1: Toss shrimp with taco seasoning and a drizzle of olive oil until evenly coated.",
      "Step 2: Heat a pan over medium-high heat and sear the shrimp for 2–3 minutes on each side until pink and slightly charred. Remove from heat.",
      "Step 3: Warm taco shells in a dry skillet or microwave for a few seconds to make them soft.",
      "Step 4: Fill each shell with cabbage slaw, add cooked shrimp, and drizzle with lime juice or crema.",
      "Step 5: Optionally top with chopped cilantro, avocado slices, or hot sauce. Serve immediately.",
    ],
    video: "https://youtu.be/qjYP5-ZutEk",
  },

  {
    id: 13,
    title: "Aloo Gobi",
    type: "Traditional",
    category: "Vegetarian",
    time: "45 Mins",
    image: "/uploads/aloo_gobi.jpg",
    ingredients: [
      {
        name: "Potato (cubed)",
        quantity: "2 medium",
        image: "/uploads/ingredients/potato.jpg",
      },
      {
        name: "Cauliflower florets",
        quantity: "300 g",
        image: "/uploads/ingredients/cauliflower.jpg",
      },
      {
        name: "Turmeric",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/turmeric.jpg",
      },
      {
        name: "Cumin seeds",
        quantity: "1 tsp",
        image: "/uploads/ingredients/cumin_seeds.jpg",
      },
      {
        name: "Coriander powder",
        quantity: "1 tsp",
        image: "/uploads/ingredients/coriander_powder.jpg",
      },
    ],
    steps: [
      "Step 1: Heat 2 tablespoons of oil in a pan and add cumin seeds. Let them crackle for a few seconds.",
      "Step 2: Add cubed potatoes and sauté for 5 minutes, followed by cauliflower florets. Stir well to coat them with oil.",
      "Step 3: Sprinkle turmeric, coriander powder, salt, and mix everything together. Cover and cook on low heat for 15–20 minutes, stirring occasionally until tender.",
      "Step 4: Once the vegetables are soft and lightly browned, sprinkle a pinch of garam masala and toss well.",
      "Step 5: Garnish with fresh coriander leaves and serve hot with chapati or steamed rice.",
    ],
    video: "https://www.youtube.com/watch?v=Z0R9iu_Am4s",
  },

  {
    id: 14,
    title: "Pigeon Curry",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "1 Hour",
    image: "/uploads/pigeon_curry.jpg",
    ingredients: [
      {
        name: "Pigeon (cleaned & cut)",
        quantity: "1.2 kg",
        image: "/uploads/ingredients/pigeon.jpg",
      },
      {
        name: "Onions",
        quantity: "2 large (sliced)",
        image: "/uploads/ingredients/onions.jpg",
      },
      {
        name: "Curry powder",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/curry_powder.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/ginger_garlic_paste.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a heavy pan and sear the pigeon pieces on medium-high heat until lightly browned. Remove and set aside.",
      "Step 2: In the same pan, sauté sliced onions until golden brown. Add ginger-garlic paste and cook for another minute.",
      "Step 3: Add curry powder and mix well, then stir in yogurt slowly to create a rich base.",
      "Step 4: Return the pigeon pieces to the pan, add water if needed, cover, and simmer for 40–45 minutes until the meat becomes tender.",
      "Step 5: Adjust seasoning, garnish with coriander leaves, and serve hot with steamed rice or roti.",
    ],
    video: "https://youtu.be/tRjs82_pyY4",
  },

  {
    id: 15,
    title: "Paneer Tikka",
    type: "Modern",
    category: "Vegetarian",
    time: "40 Mins",
    image: "/uploads/paneer_tikka.jpg",
    ingredients: [
      {
        name: "Paneer cubes",
        quantity: "300 g",
        image: "/uploads/ingredients/paneer.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Tikka masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/tikka_masala.jpg",
      },
      {
        name: "Bell peppers",
        quantity: "1 cup (chopped)",
        image: "/uploads/ingredients/bell_peppers.jpg",
      },
      {
        name: "Onion",
        quantity: "1 (chopped)",
        image: "/uploads/ingredients/onion.jpg",
      },
    ],
    steps: [
      "Step 1: In a mixing bowl, combine yogurt, tikka masala, salt, and a drizzle of oil. Add paneer cubes, bell peppers, and onions. Mix well and marinate for at least 30 minutes.",
      "Step 2: Skewer the marinated paneer and vegetables alternately onto skewers.",
      "Step 3: Grill on a barbecue or bake in a preheated oven at 200°C for 15–20 minutes, turning occasionally, until golden and slightly charred.",
      "Step 4: Brush with melted butter or ghee before serving, and serve hot with mint chutney and lemon wedges.",
    ],
    video: "https://youtu.be/pgnFBet5pbo",
  },

  {
    id: 16,
    title: "Fish Curry",
    type: "Traditional",
    category: "Non-Vegetarian",
    time: "55 Mins",
    image: "/uploads/fish_curry.jpg",
    ingredients: [
      {
        name: "Firm fish fillets",
        quantity: "600 g",
        image: "/uploads/ingredients/fish_fillet.jpg",
      },
      {
        name: "Curry paste",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/curry_paste.jpg",
      },
      {
        name: "Coconut milk",
        quantity: "1 cup",
        image: "/uploads/ingredients/coconut_milk.jpg",
      },
      {
        name: "Tamarind",
        quantity: "1 tbsp (optional)",
        image: "/uploads/ingredients/tamarind.jpg",
      },
      {
        name: "Curry leaves",
        quantity: "a few",
        image: "/uploads/ingredients/curry_leaves.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a pan and lightly sear the fish fillets for about 2 minutes on each side. Remove and set aside.",
      "Step 2: In the same pan, sauté curry paste for a minute, then add coconut milk and tamarind pulp (if using). Bring to a gentle simmer.",
      "Step 3: Add the fish fillets carefully into the sauce and cook on low heat for 10–12 minutes until the fish is cooked through and tender.",
      "Step 4: Add curry leaves and stir gently. Let the curry rest for a few minutes before serving with steamed rice.",
    ],
    video: "https://youtu.be/8oo_oUDdiMY",
  },

  {
    id: 17,
    title: "Hakka Noodles",
    type: "Fusion",
    category: "Vegetarian",
    time: "25 Mins",
    image: "/uploads/hakka_noodles.jpg",
    ingredients: [
      {
        name: "Hakka noodles",
        quantity: "250 g",
        image: "/uploads/ingredients/hakka_noodles.jpg",
      },
      {
        name: "Mixed vegetables (carrot, cabbage, capsicum)",
        quantity: "2 cups",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Soya sauce",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/soya_sauce.jpg",
      },
      {
        name: "Vinegar",
        quantity: "1 tsp",
        image: "/uploads/ingredients/vinegar.jpg",
      },
      {
        name: "Spring onion",
        quantity: "for garnish",
        image: "/uploads/ingredients/spring_onion.jpg",
      },
    ],
    steps: [
      "Step 1: Boil noodles in salted water until al dente. Drain and toss with a teaspoon of sesame oil to prevent sticking.",
      "Step 2: Heat oil in a wok on high flame, add chopped vegetables, and stir-fry for 2–3 minutes while keeping them crunchy.",
      "Step 3: Add soy sauce, vinegar, salt, and pepper. Mix well.",
      "Step 4: Add cooked noodles, toss everything together quickly on high heat, and garnish with chopped spring onions.",
      "Step 5: Serve hot with chili sauce or Manchurian.",
    ],
    video: "https://youtu.be/xWZeQBLV6q4",
  },

  {
    id: 18,
    title: "Chicken Biryani",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "2 Hours",
    image: "/uploads/chicken_biryani.jpg",
    ingredients: [
      {
        name: "Basmati rice",
        quantity: "3 cups",
        image: "/uploads/ingredients/basmati_rice.jpg",
      },
      {
        name: "Chicken pieces",
        quantity: "1 kg",
        image: "/uploads/ingredients/chicken.jpg",
      },
      {
        name: "Biryani masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/biryani_masala.jpg",
      },
      {
        name: "Fried onions",
        quantity: "1 cup",
        image: "/uploads/ingredients/fried_onions.jpg",
      },
      {
        name: "Saffron soaked in milk",
        quantity: "a pinch",
        image: "/uploads/ingredients/saffron.jpg",
      },
    ],
    steps: [
      "Step 1: Marinate the chicken with yogurt, biryani masala, salt, and a dash of lemon juice. Let it rest for at least 1 hour.",
      "Step 2: In a large pan, sear the marinated chicken until partially cooked, then set aside.",
      "Step 3: Boil basmati rice with whole spices (bay leaf, cloves, cardamom) until 80% cooked. Drain and keep aside.",
      "Step 4: In a heavy-bottomed pot, layer rice and chicken alternately. Add fried onions, saffron milk, mint, and coriander leaves between layers.",
      "Step 5: Cover tightly with a lid or foil and cook on low flame (dum) for 30–40 minutes. Fluff gently before serving with raita.",
    ],
    video: "https://www.youtube.com/embed/https://youtu.be/DOjNC_BkZiM",
  },

  {
    id: 19,
    title: "Dal Makhani",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour 20 Mins",
    image: "/uploads/dal_makhani.jpg",
    ingredients: [
      {
        name: "Whole black lentils (urad)",
        quantity: "1 cup",
        image: "/uploads/ingredients/whole_black_lentils.jpg",
      },
      {
        name: "Red kidney beans",
        quantity: "1/4 cup",
        image: "/uploads/ingredients/red_kidney_beans.jpg",
      },
      {
        name: "Tomato puree",
        quantity: "1 cup",
        image: "/uploads/ingredients/tomato_puree.jpg",
      },
      {
        name: "Butter & cream",
        quantity: "3 tbsp butter + 1/4 cup cream",
        image: "/uploads/ingredients/butter_cream.jpg",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/garam_masala.jpg",
      },
    ],
    steps: [
      "Step 1: Soak lentils and kidney beans overnight, then pressure cook them until tender.",
      "Step 2: Heat butter in a pan, sauté onions and tomato puree until the mixture thickens and oil separates.",
      "Step 3: Add the cooked dal and beans, along with salt, chili powder, and garam masala. Simmer gently for 30–40 minutes, stirring occasionally.",
      "Step 4: Stir in cream just before serving and simmer for 5 more minutes.",
      "Step 5: Garnish with a swirl of cream and butter, and serve with naan or basmati rice.",
    ],
    video: "https://www.youtube.com/embed/https://youtu.be/uroZD_cJ7Us",
  },

  {
    id: 20,
    title: "Thai Green Curry (Chicken)",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "50 Mins",
    image: "/uploads/thai_green_curry_chicken.jpg",
    ingredients: [
      {
        name: "Chicken pieces",
        quantity: "500 g",
        image: "/uploads/ingredients/chicken.jpg",
      },
      {
        name: "Thai green curry paste",
        quantity: "2–3 tbsp",
        image: "/uploads/ingredients/thai_green_curry_paste.jpg",
      },
      {
        name: "Coconut milk",
        quantity: "1 can",
        image: "/uploads/ingredients/coconut_milk.jpg",
      },
      {
        name: "Bamboo shoots & vegetables",
        quantity: "1 cup",
        image: "/uploads/ingredients/bamboo_shoots.jpg",
      },
      {
        name: "Thai basil",
        quantity: "a handful",
        image: "/uploads/ingredients/thai_basil.jpg",
      },
    ],
    steps: [
      "Step 1: Heat a tablespoon of oil in a pan and add Thai green curry paste. Stir-fry for 1–2 minutes until fragrant.",
      "Step 2: Pour in half the coconut milk and whisk until smooth. Add chicken pieces and cook until they start turning white.",
      "Step 3: Add remaining coconut milk, bamboo shoots, and vegetables. Simmer for 15–20 minutes until the chicken is fully cooked and the sauce thickens slightly.",
      "Step 4: Stir in Thai basil and a squeeze of lime juice before serving.",
      "Step 5: Serve hot with steamed jasmine rice for an authentic Thai experience.",
    ],
    video: "https://www.youtube.com/watch?v=qzlQnqVw39c",
  },
  {
    id: 21,
    title: "Veg Pulao",
    type: "Classic",
    category: "Vegetarian",
    time: "45 Mins",
    image: "/uploads/veg_pulao.jpg",
    ingredients: [
      {
        name: "Basmati rice",
        quantity: "2 cups",
        image: "/uploads/ingredients/basmati_rice.jpg",
      },
      {
        name: "Mixed vegetables",
        quantity: "2 cups",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Whole spices",
        quantity: "2 bay leaves, 4 cloves, 1",
        image: "/uploads/ingredients/whole_spices.jpg",
      },
      {
        name: "Ghee",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/ghee.jpg",
      },
    ],
    steps: [
      "Step 1: Heat ghee in a pan and sauté whole spices until fragrant.",
      "Step 2: Add mixed vegetables and sauté for 2–3 minutes.",
      "Step 3: Add rinsed rice and water, then cook until rice turns soft and fluffy.",
      "Step 4: Garnish with fried onions and coriander; serve hot.",
    ],
    video: "https://youtu.be/_cza_T_rK3A",
  },

  {
    id: 22,
    title: "Chicken Chops",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "1 Hour",
    image: "/uploads/chicken_chops.jpg",
    ingredients: [
      {
        name: "Chicken cutlets",
        quantity: "8 pieces",
        image: "/uploads/ingredients/chicken_cutlets.jpg",
      },
      {
        name: "Breadcrumbs",
        quantity: "1 cup",
        image: "/uploads/ingredients/breadcrumbs.jpg",
      },
      {
        name: "Eggs (beaten)",
        quantity: "2",
        image: "/uploads/ingredients/eggs.jpg",
      },
      {
        name: "Seasoning",
        quantity: "salt, pepper, mixed herbs",
        image: "/uploads/ingredients/seasoning.jpg",
      },
    ],
    steps: [
      "Step 1: Season chicken cutlets with salt, pepper, and herbs.",
      "Step 2: Dip each cutlet in beaten egg, then coat evenly with breadcrumbs.",
      "Step 3: Shallow fry or deep fry until golden brown and fully cooked, or bake at 200°C for 20–25 minutes.",
      "Step 4: Serve hot with ketchup or your favorite gravy.",
    ],
    video: "https://youtu.be/ekxi8Zb0_l0",
  },

  {
    id: 23,
    title: "Chole Bhature",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour 15 Mins",
    image: "/uploads/chole_bhature.jpg",
    ingredients: [
      {
        name: "Chickpeas (soaked & boiled)",
        quantity: "2 cups",
        image: "/uploads/ingredients/chickpeas.jpg",
      },
      {
        name: "Chole masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/chole_masala.jpg",
      },
      {
        name: "Bhature dough (flour, yogurt)",
        quantity: "for 6 bhatures",
        image: "/uploads/ingredients/bhature_dough.jpg",
      },
      {
        name: "Oil for frying",
        quantity: "as needed",
        image: "/uploads/ingredients/oil.jpg",
      },
    ],
    steps: [
      "Step 1: Prepare a spicy gravy by sautéing onions and tomatoes, then add chole masala.",
      "Step 2: Add boiled chickpeas and simmer until the gravy thickens.",
      "Step 3: Roll out portions of bhature dough and deep fry until puffed and golden brown.",
      "Step 4: Serve hot chole with freshly fried bhature and pickles.",
    ],
    video: "https://youtu.be/ITVlXSCXIMk",
  },

  {
    id: 24,
    title: "Grilled Chicken Sandwich",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "25 Mins",
    image: "/uploads/grilled_chicken_sandwich.jpg",
    ingredients: [
      {
        name: "Grilled chicken strips",
        quantity: "200 g",
        image: "/uploads/ingredients/grilled_chicken_strips.jpg",
      },
      {
        name: "Bread slices",
        quantity: "4",
        image: "/uploads/ingredients/bread_slices.jpg",
      },
      {
        name: "Lettuce, tomato, mayo",
        quantity: "as needed",
        image: "/uploads/ingredients/lettuce_tomato_mayo.jpg",
      },
      {
        name: "Cheese slices (optional)",
        quantity: "2",
        image: "/uploads/ingredients/cheese_slices.jpg",
      },
    ],
    steps: [
      "Step 1: Place lettuce, tomato slices, and grilled chicken strips on a slice of bread.",
      "Step 2: Spread mayonnaise evenly and add cheese slices if desired.",
      "Step 3: Cover with another bread slice and grill until golden and crisp.",
      "Step 4: Cut diagonally and serve hot with fries or salad.",
    ],
    video: "https://www.youtube.com/watch?v=DQXpvQ8mktM",
  },

  {
    id: 25,
    title: "Palak Paneer",
    type: "Classic",
    category: "Vegetarian",
    time: "50 Mins",
    image: "/uploads/palak_paneer.jpg",
    ingredients: [
      {
        name: "Spinach (blanched & pureed)",
        quantity: "500 g",
        image: "/uploads/ingredients/spinach.jpg",
      },
      {
        name: "Paneer cubes",
        quantity: "250 g",
        image: "/uploads/ingredients/paneer.jpg",
      },
      {
        name: "Onion & tomato (fried)",
        quantity: "1 each",
        image: "/uploads/ingredients/onion_tomato.jpg",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/garam_masala.jpg",
      },
    ],
    steps: [
      "Step 1: Blanch spinach leaves and blend into a smooth puree.",
      "Step 2: In a pan, sauté onion and tomato until golden, then add spinach puree.",
      "Step 3: Simmer for a few minutes and add paneer cubes to the mixture.",
      "Step 4: Finish with butter and sprinkle garam masala. Serve with roti or rice.",
    ],
    video: "https://youtu.be/BfE4S5XVKC0",
  },

  {
    id: 26,
    title: "Bacon Cheeseburger",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "35 Mins",
    image: "/uploads/bacon_cheeseburger.jpg",
    ingredients: [
      {
        name: "Burger patties",
        quantity: "4",
        image: "/uploads/ingredients/burger_patties.jpg",
      },
      { name: "Buns", quantity: "4", image: "/uploads/ingredients/buns.jpg" },
      {
        name: "Bacon strips",
        quantity: "8",
        image: "/uploads/ingredients/bacon_strips.jpg",
      },
      {
        name: "Cheese slices",
        quantity: "4",
        image: "/uploads/ingredients/cheese_slices.jpg",
      },
      {
        name: "Lettuce & tomato",
        quantity: "as needed",
        image: "/uploads/ingredients/lettuce_tomato.jpg",
      },
    ],
    steps: [
      "Step 1: Cook bacon strips in a skillet until crisp and golden.",
      "Step 2: Grill burger patties to desired doneness on both sides.",
      "Step 3: Toast buns lightly and assemble with patty, bacon, cheese, lettuce, and tomato.",
      "Step 4: Serve immediately with fries and ketchup.",
    ],
    video: "https://youtu.be/jwocMzixWYk",
  },

  {
    id: 27,
    title: "Veggie Pizza",
    type: "Modern",
    category: "Vegetarian",
    time: "45 Mins",
    image: "/uploads/veggie_pizza.jpg",
    ingredients: [
      {
        name: "Pizza dough",
        quantity: "1 (for 12-inch pizza)",
        image: "/uploads/ingredients/pizza_dough.jpg",
      },
      {
        name: "Tomato sauce",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/tomato_sauce.jpg",
      },
      {
        name: "Mixed vegetables & cheese",
        quantity: "as needed",
        image: "/uploads/ingredients/mixed_vegetables_cheese.jpg",
      },
    ],
    steps: [
      "Step 1: Preheat the oven to 220°C and prepare your pizza tray.",
      "Step 2: Roll out the pizza dough into a 12-inch base.",
      "Step 3: Spread tomato sauce evenly and top with chopped vegetables and cheese.",
      "Step 4: Bake for 12–15 minutes or until the crust is golden and cheese melts.",
      "Step 5: Slice and serve hot.",
    ],
    video: "https://youtu.be/kSb62MGJSI4",
  },

  {
    id: 28,
    title: "Tandoori Fish",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "1 Hour",
    image: "/uploads/tandoori_fish.jpg",
    ingredients: [
      {
        name: "Firm fish steaks",
        quantity: "600 g",
        image: "/uploads/ingredients/firm_fish_steaks.jpg",
      },
      {
        name: "Tandoori masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/tandoori_masalas.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Lemon juice",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/lemon_juice.jpg",
      },
    ],
    steps: [
      "Step 1: Combine yogurt, tandoori masala, and lemon juice to form a marinade.",
      "Step 2: Coat fish steaks with the marinade and refrigerate for 30–45 minutes.",
      "Step 3: Grill or bake the marinated fish until fully cooked and slightly charred.",
      "Step 4: Serve hot with salad and lemon wedges.",
    ],
    video: "https://youtu.be/oGaOGMFC4Sc",
  },

  {
    id: 29,
    title: "Kadai Paneer",
    type: "Traditional",
    category: "Vegetarian",
    time: "55 Mins",
    image: "/uploads/kadai_paneer.jpg",
    ingredients: [
      {
        name: "Paneer cubes",
        quantity: "300 g",
        image: "/uploads/ingredients/paneer.jpg",
      },
      {
        name: "Kadai masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/kadai_masala.jpg",
      },
      {
        name: "Bell peppers",
        quantity: "1 cup",
        image: "/uploads/ingredients/bell_peppers.jpg",
      },
      {
        name: "Onion & tomato base",
        quantity: "as needed",
        image: "/uploads/ingredients/onion_tomato.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a pan and sauté chopped onions until golden.",
      "Step 2: Add tomatoes and kadai masala, then cook until it forms a thick gravy.",
      "Step 3: Add diced bell peppers and paneer cubes, mixing gently to coat with gravy.",
      "Step 4: Simmer for 5 minutes and serve hot with naan or roti.",
    ],
    video: "https://youtu.be/Thszxxg00qs",
  },

  {
    id: 30,
    title: "Butter Garlic Prawns",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "30 Mins",
    image: "/uploads/butter_garlic_prawns.jpg",
    ingredients: [
      {
        name: "Prawns (cleaned)",
        quantity: "500 g",
        image: "/uploads/ingredients/prawns.jpg",
      },
      {
        name: "Butter",
        quantity: "3 tbsp",
        image: "/uploads/ingredients/butter.jpg",
      },
      {
        name: "Garlic (minced)",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/garlic.jpg",
      },
      {
        name: "Lemon juice",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/lemon_juice.jpg",
      },
    ],
    steps: [
      "Step 1: Heat butter in a pan and sauté minced garlic until aromatic.",
      "Step 2: Add cleaned prawns and cook for 3–4 minutes until they turn pink.",
      "Step 3: Sprinkle lemon juice and garnish with parsley or coriander.",
      "Step 4: Serve hot with toasted bread or steamed rice.",
    ],
    video: "https://youtu.be/NWrnnNBFhSI",
  },

  {
    id: 31,
    title: "Samosa Chaat",
    type: "Street Style",
    category: "Vegetarian",
    time: "40 Mins",
    image: "/uploads/samosa_chaat.jpg",
    ingredients: [
      {
        name: "Samosas",
        quantity: "6",
        image: "/uploads/ingredients/samosas.jpg",
      },
      {
        name: "Chickpea curry (chole)",
        quantity: "1 cup",
        image: "/uploads/ingredients/chickpea_curry.jpg",
      },
      {
        name: "Yogurt",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/yogurt.jpg",
      },
      {
        name: "Tamarind chutney & mint chutney",
        quantity: "as needed",
        image: "/uploads/ingredients/tamarind_mint_chutney.jpg",
      },
    ],
    steps: [
      "Step 1: Place 1–2 samosas on a serving plate and break them into large chunks.",
      "Step 2: Pour hot chickpea curry evenly over the broken samosas.",
      "Step 3: Add a generous spoonful of yogurt, followed by tamarind and mint chutneys.",
      "Step 4: Sprinkle sev and garnish with coriander leaves. Serve immediately.",
    ],
    video: "https://youtu.be/ki7PeD7bKvQ",
  },

  {
    id: 32,
    title: "Chicken Shawarma",
    type: "Fusion",
    category: "Non-Vegetarian",
    time: "1 Hour",
    image: "/uploads/chicken_shawarma.jpg",
    ingredients: [
      {
        name: "Chicken strips",
        quantity: "500 g",
        image: "/uploads/ingredients/chicken.jpg",
      },
      {
        name: "Shawarma spice mix",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/shawarma_spice.jpg",
      },
      {
        name: "Pita bread",
        quantity: "6",
        image: "/uploads/ingredients/pita_bread.jpg",
      },
      {
        name: "Garlic sauce",
        quantity: "as needed",
        image: "/uploads/ingredients/garlic_sauce.jpg",
      },
    ],
    steps: [
      "Step 1: Marinate chicken strips with shawarma spice mix and a drizzle of oil.",
      "Step 2: Grill or pan-fry the marinated chicken until cooked and slightly charred.",
      "Step 3: Warm pita bread and spread garlic sauce generously inside.",
      "Step 4: Fill with chicken and veggies, roll up tightly, and serve warm.",
    ],
    video: "https://youtu.be/vH2hYVTKL2k",
  },
  {
    id: 33,
    title: "Paneer Frankie Roll",
    type: "Modern",
    category: "Vegetarian",
    time: "30 Mins",
    image: "/uploads/paneer_frankie_roll.jpg",
    ingredients: [
      {
        name: "Tawa paratha or tortilla",
        quantity: "6",
        image: "/uploads/ingredients/tawa_paratha.jpg",
      },
      {
        name: "Paneer masala",
        quantity: "300 g",
        image: "/uploads/ingredients/paneer_masala.jpg",
      },
      {
        name: "Onion, capsicum",
        quantity: "as needed",
        image: "/uploads/ingredients/onion_capsicum.jpg",
      },
      {
        name: "Mint chutney",
        quantity: "as needed",
        image: "/uploads/ingredients/mint_chutney.jpg",
      },
    ],
    steps: [
      "Step 1: Heat a tablespoon of oil in a pan and sauté onions and capsicum until slightly soft but still crisp.",
      "Step 2: Add the paneer masala and cook for 3–4 minutes, allowing the flavors to blend well.",
      "Step 3: Warm the parathas or tortillas on a tawa and spread mint chutney evenly on each.",
      "Step 4: Place a generous portion of paneer filling in the center, roll tightly, and lightly grill until golden and crisp.",
      "Step 5: Cut diagonally and serve hot with extra chutney or sauce.",
    ],
    video: "https://youtu.be/wKi7Xx5Lwx0",
  },

  {
    id: 34,
    title: "BBQ Ribs",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "3 Hours",
    image: "/uploads/bbq_ribs.jpg",
    ingredients: [
      {
        name: "Pork ribs",
        quantity: "1.5 kg",
        image: "/uploads/ingredients/pork_ribs.jpg",
      },
      {
        name: "BBQ sauce",
        quantity: "1 cup",
        image: "/uploads/ingredients/bbq_sauce.jpg",
      },
      {
        name: "Dry rub",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/dry_rub.jpg",
      },
      {
        name: "Honey",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/honey.jpg",
      },
    ],
    steps: [
      "Step 1: Pat the ribs dry and generously coat them with dry rub on both sides. Let them marinate for at least 1 hour.",
      "Step 2: Preheat oven to 150°C and place ribs on a baking tray. Cover tightly with foil to retain moisture.",
      "Step 3: Slow-cook for 2.5 hours until the meat becomes tender and starts to separate from the bones.",
      "Step 4: Brush with BBQ sauce mixed with honey and grill for 10–15 minutes until caramelized and slightly charred.",
      "Step 5: Slice between the bones and serve hot with coleslaw or potato wedges.",
    ],
    video: "https://youtu.be/fM32U7zoJTg",
  },

  {
    id: 35,
    title: "Stuffed Bell Peppers",
    type: "Modern",
    category: "Vegetarian",
    time: "50 Mins",
    image: "/uploads/stuffed_bell_peppers.jpg",
    ingredients: [
      {
        name: "Bell peppers (halved)",
        quantity: "6",
        image: "/uploads/ingredients/bell_peppers.jpg",
      },
      {
        name: "Filling (rice, veggies, cheese)",
        quantity: "2 cups",
        image: "/uploads/ingredients/filling.jpg",
      },
      {
        name: "Tomato sauce",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/tomato_sauce.jpg",
      },
    ],
    steps: [
      "Step 1: Cut bell peppers in half and remove seeds. Lightly brush with oil and pre-bake for 10 minutes at 180°C.",
      "Step 2: Prepare the filling by combining cooked rice, sautéed vegetables, spices, and shredded cheese.",
      "Step 3: Spoon the filling into each pepper half and top with tomato sauce and extra cheese if desired.",
      "Step 4: Bake for another 25–30 minutes until the peppers are tender and the tops are golden.",
      "Step 5: Let cool slightly, then serve warm with a drizzle of tomato sauce.",
    ],
    video: "https://youtu.be/6lS07K0TVfw",
  },

  {
    id: 36,
    title: "Mutton Korma",
    type: "Traditional",
    category: "Non-Vegetarian",
    time: "1 Hour 30 Mins",
    image: "/uploads/mutton_korma.jpg",
    ingredients: [
      {
        name: "Mutton pieces",
        quantity: "1 kg",
        image: "/uploads/ingredients/mutton_pieces.jpg",
      },
      {
        name: "Korma masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/korma_masala.jpg",
      },
      {
        name: "Yogurt & nuts paste",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/yogurt_nuts_paste.jpg",
      },
      {
        name: "Ghee",
        quantity: "3 tbsp",
        image: "/uploads/ingredients/ghee.jpg",
      },
    ],
    steps: [
      "Step 1: Heat ghee in a heavy-bottomed pan and sear mutton pieces until browned on all sides.",
      "Step 2: Add korma masala and cook for a few minutes until the spices release their aroma.",
      "Step 3: Stir in the yogurt-nut paste, mixing continuously to prevent curdling.",
      "Step 4: Add water as needed, cover, and simmer for 60–70 minutes until the mutton becomes tender.",
      "Step 5: Finish with a spoon of ghee and garnish with fried onions and coriander before serving with naan or pulao.",
    ],
    video: "https://youtu.be/tGHwiy5UNpw",
  },

  {
    id: 37,
    title: "Veg Cutlet",
    type: "Classic",
    category: "Vegetarian",
    time: "35 Mins",
    image: "/uploads/veg_cutlet.jpg",
    ingredients: [
      {
        name: "Mashed potatoes",
        quantity: "2 cups",
        image: "/uploads/ingredients/mashed_potatoes.jpg",
      },
      {
        name: "Boiled veggies (peas, carrots)",
        quantity: "1 cup",
        image: "/uploads/ingredients/boiled_veggies.jpg",
      },
      {
        name: "Breadcrumbs",
        quantity: "1 cup",
        image: "/uploads/ingredients/breadcrumbs.jpg",
      },
      {
        name: "Spices",
        quantity: "to taste",
        image: "/uploads/ingredients/spices.jpg",
      },
    ],
    steps: [
      "Step 1: In a large bowl, combine mashed potatoes, boiled veggies, and spices. Mix until a smooth dough forms.",
      "Step 2: Shape the mixture into round or oval cutlets and coat each with breadcrumbs for a crispy exterior.",
      "Step 3: Heat oil in a pan and shallow fry the cutlets on medium flame until both sides turn golden brown.",
      "Step 4: Drain excess oil on a paper towel and serve hot with ketchup or green chutney.",
    ],
    video: "https://youtu.be/IDvYQnift_c",
  },

  {
    id: 38,
    title: "Chicken Alfredo Pasta",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "40 Mins",
    image: "/uploads/chicken_alfredo_pasta.jpg",
    ingredients: [
      {
        name: "Fettuccine or pasta",
        quantity: "250 g",
        image: "/uploads/ingredients/fettuccine.jpg",
      },
      {
        name: "Chicken strips",
        quantity: "300 g",
        image: "/uploads/ingredients/chicken_strips.jpg",
      },
      {
        name: "Cream and butter",
        quantity: "1 cup cream + 2 tbsp butter",
        image: "/uploads/ingredients/cream_butter.jpg",
      },
      {
        name: "Parmesan",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/parmesan.jpg",
      },
    ],
    steps: [
      "Step 1: Boil pasta in salted water until al dente, then drain and set aside with a drizzle of olive oil.",
      "Step 2: In a skillet, cook seasoned chicken strips in butter until golden brown and fully cooked. Remove and keep aside.",
      "Step 3: In the same pan, add butter and cream to make Alfredo sauce. Simmer gently until slightly thickened.",
      "Step 4: Add Parmesan cheese and whisk until the sauce becomes creamy and smooth.",
      "Step 5: Toss the pasta and chicken in the sauce, ensuring an even coating. Serve hot with extra Parmesan.",
    ],
    video: "https://www.youtube.com/embed/VIDEO_ChickenAlfredo",
  },

  {
    id: 39,
    title: "Rajma Chawal",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour 10 Mins",
    image: "/uploads/rajma_chawal.jpg",
    ingredients: [
      {
        name: "Red kidney beans (soaked & boiled)",
        quantity: "2 cups",
        image: "/uploads/ingredients/red_kidney_beans.jpg",
      },
      {
        name: "Onion-tomato base",
        quantity: "as needed",
        image: "/uploads/ingredients/onion_tomato_base.jpg",
      },
      {
        name: "Rajma masala",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/rajma_masala.jpg",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
        image: "/uploads/ingredients/garam_masala.jpg",
      },
    ],
    steps: [
      "Step 1: In a pan, sauté onions and tomatoes with ginger-garlic paste until the mixture turns aromatic and soft.",
      "Step 2: Add rajma masala, garam masala, and salt. Cook for a few minutes to release the flavors.",
      "Step 3: Add boiled rajma and water to the mixture, then simmer on low flame for 20–25 minutes until creamy.",
      "Step 4: Mash a few beans for thicker texture, garnish with coriander, and serve hot with steamed rice and ghee.",
    ],
    video: "https://youtu.be/m-zT9H9I-gc",
  },

  {
    id: 40,
    title: "Fried Calamari",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "25 Mins",
    image: "/uploads/fried_calamari.jpg",
    ingredients: [
      {
        name: "Calamari rings",
        quantity: "500 g",
        image: "/uploads/ingredients/calamari_rings.jpg",
      },
      {
        name: "Flour & cornflour mix",
        quantity: "1 cup",
        image: "/uploads/ingredients/flour_cornflour_mix.jpg",
      },
      {
        name: "Seasoning",
        quantity: "salt, pepper, paprika",
        image: "/uploads/ingredients/seasoning.jpg",
      },
      {
        name: "Oil for frying",
        quantity: "as needed",
        image: "/uploads/ingredients/oil_frying.jpg",
      },
    ],
    steps: [
      "Step 1: Pat calamari rings dry and season lightly with salt and pepper.",
      "Step 2: Coat each ring in the flour-cornflour mixture seasoned with paprika for extra flavor.",
      "Step 3: Heat oil in a pan and deep fry calamari in small batches until light golden and crispy.",
      "Step 4: Drain excess oil and serve hot with lemon wedges and garlic mayo or tartar sauce.",
    ],
    video: "https://youtu.be/Faczs0_YW3Q",
  },

  {
    id: 41,
    title: "Veg Hakka Fried Rice",
    type: "Fusion",
    category: "Vegetarian",
    time: "30 Mins",
    image: "/uploads/veg_hakka_fried_rice.jpg",
    ingredients: [
      {
        name: "Cooked rice (day-old)",
        quantity: "3 cups",
        image: "/uploads/ingredients/cooked_rice.jpg",
      },
      {
        name: "Mixed vegetables",
        quantity: "2 cups",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Soy sauce & sesame oil",
        quantity: "to taste",
        image: "/uploads/ingredients/soy_sauce_sesame_oil.jpg",
      },
      {
        name: "Spring onion",
        quantity: "for garnish",
        image: "/uploads/ingredients/spring_onion.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a wok and stir-fry finely chopped vegetables on high heat for 2–3 minutes.",
      "Step 2: Add soy sauce, vinegar, and a pinch of pepper. Mix quickly to coat the veggies.",
      "Step 3: Add cooked rice and toss vigorously so that the grains stay separate.",
      "Step 4: Finish with sesame oil and chopped spring onions, and serve hot immediately.",
    ],
    video: "https://youtu.be/H6Xk5MGitfg",
  },

  {
    id: 42,
    title: "Chicken Seekh Kebab",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "50 Mins",
    image: "/uploads/chicken_seekh_kebab.jpg",
    ingredients: [
      {
        name: "Minced chicken",
        quantity: "500 g",
        image: "/uploads/ingredients/minced_chicken.jpg",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "1 tbsp",
        image: "/uploads/ingredients/ginger_garlic_paste.jpg",
      },
      {
        name: "Spices & herbs",
        quantity: "to taste",
        image: "/uploads/ingredients/spices_herbs.jpg",
      },
      {
        name: "Skewers",
        quantity: "as needed",
        image: "/uploads/ingredients/skewers.jpg",
      },
    ],
    steps: [
      "Step 1: Mix minced chicken with ginger-garlic paste, chopped herbs, and spices until evenly blended.",
      "Step 2: Grease your hands lightly and shape the mixture around skewers into long kebab forms.",
      "Step 3: Grill or bake the kebabs, turning occasionally, until golden brown and cooked through.",
      "Step 4: Brush lightly with butter or ghee before serving with mint chutney and onion rings.",
    ],
    video: "https://www.youtube.com/watch?v=dDMoU2XjTwE",
  },

  {
    id: 43,
    title: "Masala Dosa",
    type: "Traditional",
    category: "Vegetarian",
    time: "1 Hour",
    image: "/uploads/masala_dosa.jpg",
    ingredients: [
      {
        name: "Dosa batter",
        quantity: "as needed",
        image: "/uploads/ingredients/dosa_batter.jpg",
      },
      {
        name: "Potato masala",
        quantity: "2 cups",
        image: "/uploads/ingredients/potato_masala.jpg",
      },
      {
        name: "Oil or ghee",
        quantity: "for cooking",
        image: "/uploads/ingredients/oil_ghee.jpg",
      },
    ],
    steps: [
      "Step 1: Heat a tawa and pour a ladle of dosa batter, spreading it in a circular motion to make a thin layer.",
      "Step 2: Drizzle oil or ghee around the edges and let it cook until golden and crisp.",
      "Step 3: Place a spoonful of potato masala in the center, fold the dosa, and gently press.",
      "Step 4: Serve hot with coconut chutney and sambar.",
    ],
    video: "https://youtu.be/Q5D2l2yRPBo",
  },

  {
    id: 44,
    title: "Fish Tikka",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "45 Mins",
    image: "/uploads/fish_tikka.jpg",
    ingredients: [
      {
        name: "Fish cubes",
        quantity: "600 g",
        image: "/uploads/ingredients/fish_cubes.jpg",
      },
      {
        name: "Tikka masala & yogurt",
        quantity: "for marinade",
        image: "/uploads/ingredients/tikka_masala_yogurt.jpg",
      },
      {
        name: "Lemon and herbs",
        quantity: "for garnish",
        image: "/uploads/ingredients/lemon_herbs.jpg",
      },
    ],
    steps: [
      "Step 1: Marinate fish cubes in a mixture of tikka masala, yogurt, lemon juice, and salt for at least 30 minutes.",
      "Step 2: Skewer the marinated fish pieces and grill or bake until golden brown and lightly charred.",
      "Step 3: Brush with melted butter or ghee for added flavor.",
      "Step 4: Serve hot with mint chutney and lemon slices.",
    ],
    video: "https://youtu.be/0wL6RL2gjzE",
  },

  {
    id: 45,
    title: "Mushroom Risotto",
    type: "Modern",
    category: "Vegetarian",
    time: "1 Hour",
    image: "/uploads/mushroom_risotto.jpg",
    ingredients: [
      {
        name: "Arborio rice",
        quantity: "1 cup",
        image: "/uploads/ingredients/arborio_rice.jpg",
      },
      {
        name: "Mushrooms",
        quantity: "200 g",
        image: "/uploads/ingredients/mushrooms.jpg",
      },
      {
        name: "Vegetable stock",
        quantity: "3 cups (warm)",
        image: "/uploads/ingredients/vegetable_stock.jpg",
      },
      {
        name: "Parmesan & butter",
        quantity: "to finish",
        image: "/uploads/ingredients/parmesan_butter.jpg",
      },
    ],
    steps: [
      "Step 1: Heat butter in a pan and sauté mushrooms until they release their moisture and turn golden.",
      "Step 2: Add Arborio rice and toast lightly until translucent, stirring constantly.",
      "Step 3: Gradually add warm vegetable stock, one ladle at a time, stirring until absorbed before adding more.",
      "Step 4: Continue this process for 20–25 minutes until the rice becomes creamy and tender.",
      "Step 5: Finish with butter and grated Parmesan cheese, then serve immediately.",
    ],
    video: "https://youtu.be/EJRW5tZeIOM",
  },
  {
    id: 46,
    title: "Chicken Caesar Salad",
    type: "Modern",
    category: "Non-Vegetarian",
    time: "20 Mins",
    image: "/uploads/chicken_caesar_salad.jpg",
    ingredients: [
      {
        name: "Romaine lettuce",
        quantity: "1 head",
        image: "/uploads/ingredients/romaine_lettuce.jpg",
      },
      {
        name: "Grilled chicken strips",
        quantity: "250 g",
        image: "/uploads/ingredients/grilled_chicken_strips.jpg",
      },
      {
        name: "Caesar dressing",
        quantity: "1/2 cup",
        image: "/uploads/ingredients/caesar_dressing.jpg",
      },
      {
        name: "Croutons & Parmesan",
        quantity: "to serve",
        image: "/uploads/ingredients/croutons_parmesan.jpg",
      },
    ],
    steps: [
      "Step 1: Wash and chop the romaine lettuce into bite-sized pieces. Pat dry to remove excess moisture for a crisp salad base.",
      "Step 2: In a large mixing bowl, toss the lettuce with Caesar dressing until evenly coated.",
      "Step 3: Add grilled chicken strips, toss gently, and top with crunchy croutons and grated Parmesan cheese.",
      "Step 4: Chill for 10 minutes before serving to enhance the freshness and flavor.",
    ],
    video: "https://www.youtube.com/shorts/YeAmLOShY74?feature=share",
  },

  {
    id: 47,
    title: "Aloo Paratha",
    type: "Traditional",
    category: "Vegetarian",
    time: "40 Mins",
    image: "/uploads/aloo_paratha.jpg",
    ingredients: [
      {
        name: "Wheat flour dough",
        quantity: "as needed",
        image: "/uploads/ingredients/wheat_flour_dough.jpg",
      },
      {
        name: "Stuffing (spiced mashed potato)",
        quantity: "2 cups",
        image: "/uploads/ingredients/stuffing_spiced_mashed_potato.jpg",
      },
      {
        name: "Ghee or oil",
        quantity: "for cooking",
        image: "/uploads/ingredients/ghee_oil.jpg",
      },
    ],
    steps: [
      "Step 1: Divide the wheat flour dough into equal portions and roll each into a small disc.",
      "Step 2: Place a spoonful of the spiced mashed potato filling in the center and carefully seal the edges.",
      "Step 3: Gently roll the stuffed dough into a flat paratha, ensuring the filling spreads evenly without tearing.",
      "Step 4: Heat a tawa and cook the paratha with ghee or oil on both sides until golden brown.",
      "Step 5: Serve hot with yogurt, pickle, or a dollop of butter for the ultimate comfort meal.",
    ],
    video: "https://www.youtube.com/watch?v=eYGu32LVd6Q",
  },
  {
    id: 48,
    title: "Prawn Curry",
    type: "Classic",
    category: "Non-Vegetarian",
    time: "1 Hour",
    image: "/uploads/prawn_curry.jpg",
    ingredients: [
      {
        name: "Prawns",
        quantity: "600 g",
        image: "/uploads/ingredients/prawns.jpg",
      },
      {
        name: "Onion-tomato base",
        quantity: "as needed",
        image: "/uploads/ingredients/onion_tomato_base.jpg",
      },
      {
        name: "Curry powder & coconut milk",
        quantity: "1 cup coconut milk",
        image: "/uploads/ingredients/curry_powder_coconut_milk.jpg",
      },
    ],
    steps: [
      "Step 1: Heat oil in a pan and sauté the onion-tomato base until golden brown and aromatic.",
      "Step 2: Add curry powder, turmeric, and salt. Stir well to release the spices’ aroma.",
      "Step 3: Pour in the coconut milk and bring to a gentle simmer.",
      "Step 4: Add cleaned prawns and cook for 6–8 minutes until they turn pink and tender.",
      "Step 5: Garnish with coriander leaves and serve hot with steamed rice or chapati.",
    ],
    video: "https://youtu.be/fkSF9nALVpg",
  },

  {
    id: 49,
    title: "Veg Sandwich",
    type: "Modern",
    category: "Vegetarian",
    time: "20 Mins",
    image: "/uploads/veg_sandwich.jpg",
    ingredients: [
      {
        name: "Bread slices",
        quantity: "8",
        image: "/uploads/ingredients/bread_slices.jpg",
      },
      {
        name: "Veggie filling",
        quantity: "as needed",
        image: "/uploads/ingredients/veggie_filling.jpg",
      },
      {
        name: "Chutney or mayo",
        quantity: "as needed",
        image: "/uploads/ingredients/chutney_mayo.jpg",
      },
    ],
    steps: [
      "Step 1: Spread butter or chutney on one side of each bread slice for a flavorful base.",
      "Step 2: Layer the veggie filling (like cucumber, tomato, onion, and lettuce) evenly on one slice.",
      "Step 3: Add a layer of chutney or mayo and top with another bread slice.",
      "Step 4: Toast on a tawa or sandwich press until golden, or serve fresh as a cold sandwich.",
      "Step 5: Cut diagonally and serve with chips, ketchup, or salad on the side.",
    ],
    video: "https://youtu.be/DoeenfPeZdc",
  },
  {
    id: 50,
    title: "Chicken Fried Rice",
    type: "Fusion",
    category: "Non-Vegetarian",
    time: "35 Mins",
    image: "/uploads/chicken_fried_rice.jpg",
    ingredients: [
      {
        name: "Cooked rice",
        quantity: "3 cups",
        image: "/uploads/ingredients/cooked_rice.jpg",
      },
      {
        name: "Chicken pieces (cooked)",
        quantity: "250 g",
        image: "/uploads/ingredients/chicken_pieces_cooked.jpg",
      },
      {
        name: "Mixed vegetables",
        quantity: "1 cup",
        image: "/uploads/ingredients/mixed_vegetables.jpg",
      },
      {
        name: "Soy sauce",
        quantity: "2 tbsp",
        image: "/uploads/ingredients/soy_sauce.jpg",
      },
    ],
    steps: [
      "Step 1: Heat a wok with a little oil and stir-fry the mixed vegetables until just tender.",
      "Step 2: Add the cooked chicken pieces and toss for a minute to combine flavors.",
      "Step 3: Add the cooked rice and break up any clumps with a spatula.",
      "Step 4: Pour in soy sauce and optional sesame oil, tossing everything on high heat for a smoky flavor.",
      "Step 5: Garnish with spring onions and serve hot immediately.",
    ],
    video: "https://youtu.be/maXUBQNL47M",
  },
];
export default recipes;
