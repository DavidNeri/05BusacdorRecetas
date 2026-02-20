import {modalTitle,modalBody, modalFooter, card, mealContainer} from '../js/domElements.js'
export class MealOperations{
    
    static async listCategories(){

        return  await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
                .then(async (result)=>{
                    const data = await result.json()
                    return data
                })
                .catch(err=>err)
    }

    static async listMeals(cat){
        return fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`)
        .then(async response =>{
            const data = await response.json()
            return data
        })
    }

    static async getMealDetails(mealId){
        return fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        .then(async response =>{
            const data = await response.json();            
            return data.meals[0];
        })
    }

    static showDetails (details, measures, ingredients){
        const {strMeal, strInstructions, strYoutube, strSource, strMealThumb } = details
        const image = document.createElement('img');
        image.className='card-img-top'
        image.src = strMealThumb
        modalTitle.textContent = strMeal

        const instruccions = document.createElement('p');

        instruccions.innerHTML = `<span style='font-weight:bold'><h2>Instructions:</h2> </span>${strInstructions}`

        modalBody.appendChild(image)       
        
        const div = document.createElement('div')
        const ingredientsTitle = document.createElement('H2')

        ingredientsTitle.textContent="Ingredients"

        div.append(ingredientsTitle)
        const ingredientsDetail = document.createElement('p')

        for (let i = 0; i <= measures.length; i += 1) {
            if (ingredients[i]) {
                ingredientsDetail.innerHTML += `<p><span style='font-weight:bold'>${ingredients[i]}:</span> ${measures[i]}</p>`                
            }            
        }
        instruccions.appendChild(div)
        div.appendChild(ingredientsDetail)

        modalBody.appendChild(instruccions)   
    }

    static RmFav(idMeal){
        const historyFav = JSON.parse(localStorage.getItem('FavMeals')) ?? [];
        const nuevoHist = historyFav.filter(meal => meal.idMeal != idMeal)
        localStorage.setItem('FavMeals', JSON.stringify(nuevoHist))
    }

    static addFav(strMeal, strMealThumb, idMeal){

        const historyFav = JSON.parse(localStorage.getItem('FavMeals')) ?? [];
        const existe = historyFav.some(item=>item.idMeal == idMeal);

        if (!existe) {
                localStorage.setItem('FavMeals', JSON.stringify([...historyFav, {
                idMeal,
                strMeal, 
                strMealThumb
            }]))
        }            
    }

    static addBtnClose(modal){
        const btnClose = document.createElement('button')
        btnClose.textContent="Cerrar"
        btnClose.className='btn btn-secondary w-20'
        modalFooter.appendChild(btnClose)

        btnClose.onclick=()=>{
            modal.hide()
        }
    }

    static getMealFav (idMeal)  {
        return JSON.parse(localStorage.getItem('FavMeals'))?.some(item=>item.idMeal == idMeal)
    }
    
    static getFavorites = async ()=> JSON.parse(localStorage.getItem('FavMeals'))    

    static async showMeals(listMeals){
        try {
            mealContainer.innerHTML=''

            if (listMeals) {
                listMeals.forEach(meal=>
                    card(meal.strMealThumb, meal.strMeal, meal.idMeal)
                )
            }
            
        } catch (error) {
            console.log(error);
        }
    }
}