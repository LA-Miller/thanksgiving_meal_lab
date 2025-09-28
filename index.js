const thanksgivingMeal = {
    starter : { 
        fruit: "honeydew melon",
        wine: "moscato",
        calories: 180
    },
    entree : {
        meat: "Turkey",
        alt: "Stuffed green peppers",
        vegetables : {
            potatoes: "Creamed mashed potatoes",
            greens: "French beans",
            salad: "Radacchio"
            },
        sides : {
            bread: "garlic bread rolls",
            pasta: "Macaroni and Cheese"
            },
        calories: 450
        },
    dessert : {
        ice_cream: "pumpkin-vanilla",
        cake: "frosted pumpkin pie",
        calories: 300
    },
    total_cost : 25.0,
    senior_discount: .10,
    prettyPrint : function(){
        // Collate the menu here
       // display the content of the starter, the entree and the dessert
        let menuStr = document.querySelector(".fullMeal");

       menuStr.innerHTML = `The menu is: <br>
       Meat:
       <br>
       ${this.entree.meat} <br>
       ${this.entree.alt} <br> 
       Vegetables: <br>
       ${this.entree.vegetables.potatoes}<br>
       ${this.entree.vegetables.greens} <br>
       ${this.entree.vegetables.salad} <br>
       Sides: <br>
       ${this.entree.sides.bread}<br>
       ${this.entree.sides.pasta} <br>
       Dessert: <br>
       ${this.dessert.ice_cream}<br>
       ${this.dessert.cake} `;
       console.log(menuStr);
    },
    totalPrice(isSenior) {
        let price = this.total_cost;
        let priceStr = document.querySelector(".priceInfo");
        // display the total price, given indicator isSenior - true or false
        if (isSenior) {
            price -= price * this.senior_discount;
            priceStr.innerHTML = `The price is: $${price}` 
            console.log(priceStr);
        } else {
            priceStr.innerHTML = `The price is: $${price}`;
            console.log(priceStr);
        }
    },
    totalCalories : function() {
        // Add the total calories
        return (this.starter.calories + this.entree.calories + this.dessert.calories)    },
    caloriesFrom: function(indicator) {
        // get the total calories for the indicator
        // 1 - starter, 2 - entree, 3 - dessert
        if(indicator == 1) {
            return this.starter.calories;
        } else if (indicator == 2) {
            return this.entree.calories;
        } else if (indicator == 3) {
            return this.dessert.calories;
        } else {
            console.log("Invalid input");
        }
    } 
};

thanksgivingMeal.prettyPrint();

thanksgivingMeal.totalPrice(false);

let calorieStr = document.querySelector(".calorieInfo");
calorieStr.innerHTML = `Total calories: ${thanksgivingMeal.totalCalories()}.`;

let specificCalorieStr = document.querySelector(".specificCalorieInfo");
let partOfMeal = "dessert";

if(partOfMeal == "entree") {
    specificCalorieStr.innerHTML =`The calories from the entree is: ${thanksgivingMeal.entree.calories}`;
} else if(partOfMeal == "starter") {
    specificCalorieStr.innerHTML = `The calories from the starter is: ${thanksgivingMeal.starter.calories}`;
} else if(partOfMeal == "dessert") {
    specificCalorieStr.innerHTML = `The calories from the dessert is: ${thanksgivingMeal.dessert.calories}`;
}



