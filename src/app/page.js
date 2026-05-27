import Link from "next/link"

import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram
} from "react-icons/fa"

async function getCoffee() {

  try {

    const response = await fetch(
      "https://api.sampleapis.com/coffee/hot",
      {
        cache: "no-store"
      }
    )

    if (!response.ok) {

      return []
    }

    const data = await response.json()

    return data

  } catch (error) {

    console.log(error)

    return []
  }
}

export default async function Home() {

  const coffee = await getCoffee()

  return (

    <div className="container">

      {/* TOP BAR */}

      <div className="topBar">

        <p>
          📍 Plot No. 355, Behram Nagar,
          Bandra East, Mumbai - 400058
        </p>

        <p>
          📞 +91 9876543210
        </p>

        <p>
          ✉️ brewheaven@gmail.com
        </p>

        <p>
          🕒 Open: 8 AM - 11 PM
        </p>

      </div>

      {/* LINE */}

      <hr className="line" />

      {/* HEADER */}

      <div className="header">

        {/* LEFT */}

        <div className="leftHeader">

          <h1 className="logo">

            ☕ Brew Heaven

          </h1>

          <p className="tagline">

            Fresh Coffee • Good Mood • Great Taste

          </p>

          <p className="description">

            Welcome to Brew Heaven —
            premium coffee experience
            with delicious hot coffee
            and relaxing vibes.

          </p>

          {/* SOCIAL ICONS */}

          <div className="socialIcons">

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
            >

              <FaWhatsapp />

              WhatsApp

            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >

              <FaFacebook />

              Facebook

            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >

              <FaInstagram />

              Instagram

            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div className="rightHeader">

          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="coffee"
            className="headerImage"
          />

        </div>

      </div>

      {/* HEADING */}

      <h1 className="heading">

        Coffee Variants

      </h1>

      {/* CARDS */}

      <div className="cardContainer">

        {
          Array.isArray(coffee) &&

          coffee.map((item) => (

            <Link
              key={item.id}
              href={`/coffee/${item.id}`}
              className="link"
            >

              <div className="card">

                <img
                  src={item.image}
                  alt={item.title}
                  className="coffeeImage"
                  referrerPolicy="no-referrer"
                />

                <h2>

                  {item.title}

                </h2>

                <p className="coffeeDesc">

                  Delicious hot coffee
                  with rich aroma and
                  premium taste.

                </p>

                <div className="rating">

                  ⭐ 4.5 Rating

                </div>

                <h3 className="price">

                  ₹299

                </h3>

                <button className="buyBtn">

                  Order Now

                </button>

              </div>

            </Link>
          ))
        }

      </div>

    </div>
  )
}