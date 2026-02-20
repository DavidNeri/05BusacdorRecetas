import {MealOperations} from "../Controllers/mealOperations.js"
import {categories } from "./domElements.js"

document.addEventListener('DOMContentLoaded', async ()=>{
    if (document.baseURI.includes('index')) {
        const recetas = await MealOperations.listCategories()

        recetas.categories.forEach(category =>{
            const opt = document.createElement('option')
            opt.value=category.idCategory
            opt.innerText = category.strCategory
            categories.appendChild(opt)
        })
        
        categories.addEventListener('change', async ()=>{        
        const listMeals = await MealOperations.listMeals(categories.options[categories.selectedIndex].innerText)       

        try {             
            MealOperations.showMeals(listMeals.meals)
            
        } catch (error) {
            console.log(error);
        }

    })
    }else{
        const listMeals = await MealOperations.getFavorites()
        try {
            MealOperations.showMeals(listMeals)
        } catch (error) {
            
        }
    }

})