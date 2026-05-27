import Link from "next/link"

import styles from "./coffee.module.css"

async function getData(id) {

  const res = await fetch(
    "https://api.sampleapis.com/coffee/hot",
    {
      cache: "no-store",
    }
  )

  const data = await res.json()

  const found =
    data.find(
      (item) => item.id == id
    )

  return found
}

export default async function CoffeePage({ params }) {

  const { id } = await params

  const coffee = await getData(id)

  return (

    <div className={styles.container}>

      {/* BACK BUTTON */}

      <Link
        href="/"
        className={styles.backBtn}
      >
        ← Back
      </Link>

      {/* MAIN BOX */}

      <div className={styles.box}>

        {/* LEFT */}

        <div className={styles.left}>

          <img
            src={coffee.image}
            alt={coffee.title}
          />

        </div>

        {/* RIGHT */}

        <div className={styles.right}>

          <h1>

            {coffee.title}

          </h1>

          <p className={styles.desc}>

            {coffee.description}

          </p>

          <h3>

            Ingredients:

          </h3>

          <ul className={styles.ingredientsList}>

            {
              coffee.ingredients.map(
                (item, index) => (

                  <li key={index}>

                    {item}

                  </li>
                )
              )
            }

          </ul>

          <div className={styles.rating}>

            ⭐ 4.8 Rating

          </div>

          <p className={styles.price}>

            Price :

            <span className={styles.priceValue}>

              ₹{coffee.id * 199}

            </span>

          </p>

          <button className={styles.orderBtn}>

            Order Coffee

          </button>

        </div>

      </div>

    </div>
  )
}