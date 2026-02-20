import {MealOperations} from "../Controllers/mealOperations.js"
export const categories = document.getElementById('categorias')
export const modalTitle = document.querySelector('.modal-title')
export const modalBody = document.querySelector('.modal-body')
export const modalFooter = document.querySelector('.modal-footer.flex.justify-content-between')
export const mealContainer =  document.getElementById('resultado')

export const card = (imgUrl, nombreReceta, idMeal) =>{
    const mealContainer =  document.getElementById('resultado') 
    const cardContainer =  document.createElement('div');
    cardContainer.className=`col-md-4`   

    const Card = document.createElement('div'); 
    Card.className='card mb-4'       

    const image = document.createElement('img');
    image.className='card-img-top'
    image.setAttribute('src', imgUrl)   

    const cardBody = document.createElement('div');
    cardBody.className='card-body'

    const hTitle = document.createElement('h3')
    hTitle.className='mb-3 card-title'
    hTitle.textContent=nombreReceta

    const btnVerReceta = document.createElement('button')
    btnVerReceta.className='btn btn-danger w-50'
    btnVerReceta.style.display='block'
    btnVerReceta.style.margin='0 auto'
    btnVerReceta.textContent='Ver receta'

    btnVerReceta.onclick = async (e)=>{
        const modal = new bootstrap.Modal('#modal',{})
        modal.show()

        const details = await MealOperations.getMealDetails(idMeal)
        
        const measures = Object.keys(details)
        .filter(key=>key.includes('strMeasure') && details[key] != '')
        .map(key=>details[key])

        const ingredients = Object.keys(details)
        .filter(key=>key.includes('strIngredient') && details[key] != '')
        .map(key=>details[key])

        MealOperations.showDetails(details, measures, ingredients)

        modalFooter.innerHTML=''
        const btnFav = document.createElement('button')
        btnFav.className='btn btn-danger w-20'

        const existe = MealOperations.getMealFav(idMeal)

        if (existe) {
            btnFav.textContent="Quitar de Favoritos"
        }else{
            btnFav.textContent="Agregar a Favoritos"
        }

        btnFav.addEventListener('click',async function(){
            const toast = new bootstrap.Toast('#toast',{});
            toast.show()           

            const {strMeal, strMealThumb, idMeal} = details
            
            const existe = MealOperations.getMealFav(idMeal)

            if (existe) {
                MealOperations.RmFav(idMeal)
                document.querySelector('.toast-body').textContent = `Se quitó "${strMeal}" de Favoritos`
                btnFav.textContent="Agregar a Favoritos"
            }else{
                
                MealOperations.addFav(strMeal, strMealThumb, idMeal)
                document.querySelector('.toast-body').textContent = `Se agregó "${strMeal}" a Favoritos`
                btnFav.textContent="Quitar de Favoritos"
            }
        })

        modalFooter.appendChild(btnFav)
                
        MealOperations.addBtnClose(modal)
    }

    cardBody.appendChild(hTitle)
    cardBody.appendChild(btnVerReceta)
    Card.appendChild(image)
    Card.appendChild(cardBody)
    cardContainer.appendChild(Card)
    mealContainer.appendChild(cardContainer)

    return cardContainer

}
