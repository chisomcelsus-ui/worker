import './App.css'
import img from './assets/image-omelette.jpeg'

function App() {
  return (
    <div className="page">
      <main className="recipe-card">
        <div className="image-container">
          <img src={img} alt="Recipe omelette" />
        </div>

        <div className="title">
          <h1>Simple Omelette Recipe</h1>
          <p>
            An easy and quick dish, perfect for any meal. This classic omelette combines
            beaten eggs cooked to perfection, optionally filled with cheese, vegetables, or herbs.
          </p>
        </div>

        <section className="preparation">
          <h2>Preparation time</h2>
          <ul>
            <li><p><strong>Total:</strong> Approximately 10 minutes</p></li>
            <li><p><strong>Preparation:</strong> 5 minutes</p></li>
            <li><p><strong>Cooking:</strong> 5 minutes</p></li>
          </ul>
        </section>

        <section className="ingredients">
          <h2>Ingredients</h2>
          <ul>
            <li>2-3 large eggs</li>
            <li>Salt to taste</li>
            <li>Pepper to taste</li>
            <li>1 tablespoon butter or oil</li>
            <li>Optional fillings: cheese, diced vegetables, cooked meats, herbs</li>
          </ul>
        </section>

        <section className="instructions">
          <h2>Instructions</h2>
          <ol>
            <li>Beat the eggs: in a bowl, beat the eggs with a pinch of salt and pepper until well mixed. You can add a tablespoon of water or milk for a fluffier texture.</li>
            <li>Heat the pan: place a non-stick frying pan over medium heat and add butter or oil.</li>
            <li>Cook the omelette: once the butter is melted and bubbling, pour in the eggs and tilt the pan to ensure the eggs evenly coat the surface.</li>
            <li>Add fillings (optional): when the eggs begin to set at the edges but are still slightly runny in the middle, sprinkle your chosen fillings over one half of the omelette.</li>
            <li>Fold and serve: as the omelette continues to cook, carefully lift one edge and fold it over the fillings. Let it cook for another minute, then slide it onto a plate.</li>
            <li>Enjoy: serve hot, with additional salt and pepper if needed.</li>
          </ol>
        </section>

        <section className="nutrition">
          <h2>Nutrition</h2>
          <p>
            The table below shows nutritional values per serving without the additional fillings.
          </p>

          <div className="nutrition-row">
            <span>Calories</span>
            <b>277 kcal</b>
          </div>

          <div className="nutrition-row">
            <span>Carbs</span>
            <b>0g</b>
          </div>

          <div className="nutrition-row">
            <span>Protein</span>
            <b>20g</b>
          </div>

          <div className="nutrition-row">
            <span>Fat</span>
            <b>22g</b>
          </div>
        </section>
      </main>
    </div>  

  )
 
}


export default App
