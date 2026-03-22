import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import image1 from '/online shopping.jpg'
import image2 from '/electronics.jpg'
import image3 from '/fashion.jpg'
import electronics from '/electornic phone and laptop.jpg'
import clothing from '/clothes or shoes.jpg'
import appliances from '/home appiances or furniture.jpg'
import groceries from '/groceries or food items.jpg'
import smartphone from '/smartphone.jpg'
import sneaker from '/sneakers.jpg'
import microwave from '/microwave.jpg'
import headphones from '/headphones.jpg'
import delivery from '/delivery logistics.jpg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='site'>
        {/* HEADER */}
        <header className='header'>
          <div>
            <h2>ShopEase</h2>
          </div>
          <nav>
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#products">Products</a>
            <a href="#deals">Deals</a>
            <a href="#contacts">Contacts</a>
          </nav>
        </header>

        <h2 className='sub_title'>Everything you need, One click away</h2>


        {/* HERO SECTION (WITH IMAGE) */}
        <section className='home' id='home'>
          <div className='text_hero'>
            <h3>Shop Smarter, Live Better</h3>
            <p>Discover amaizing deals on electonics, fashion and everyday
              essentials.
            </p>
            <button>Shop Now</button>
          </div>

          <div className='image_hero'>
            <img className='photo' src={image1} alt="1" />
            <img className='photo' src={image2} alt="2" />
            <img className='photo' src={image3} alt="3" />
          </div>
        </section>

        {/* CATEGORIES */}
        <section id='categories'>
          <h3 className='category_title'>Shop by Categories</h3>

          <div className='card_contents'>
            {/* category 1 */}
            <div>
              <img className='electronics' src={electronics} alt="4" />
              <p>Electronics</p>
            </div>

            {/* category 2 */}
            <div>
              <img className='clothing' src={clothing} alt="5" />
              <p>Fashion</p>
            </div>
            {/* category 3 */}
            <div>
              <img className='appliances' src={appliances} alt="6" />
              <p>Home Appliances</p>
            </div>
            {/* category 4 */}
            <div>
              <img className='groceries' src={groceries} alt="7" />
              <p>Groceries</p>
            </div>
          </div>
        </section>

        {/* PRODUCT SECTION */}
        <section className='products' id='products'>
          <h3>Featured Products</h3>

          <div className='products_container'>
            {/* Product 1 */}
            <div>
              <img src={smartphone} alt="8" />
              <h3>SmartPhone</h3>
              <p>KES 25,000</p>
              <button>Add to Cart</button>
            </div>

            {/* product 2 */}
            <div>
              <img src={sneaker} alt="8" />
              <h3>Sneakers</h3>
              <p>KES 4,500</p>
              <button>Add to Cart</button>
            </div>

            {/* product 3 */}
            <div>
              <img src={microwave} alt="8" />
              <h3>Microwave Oven</h3>
              <p>KES 12,000</p>
              <button>Add to Cart</button>
            </div>

            {/* product 4 */}
            <div>
              <img src={headphones} alt="8" />
              <h3>Headphones</h3>
              <p>KES 3,200</p>
              <button>Add to Cart</button>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id='deals'>
          <div className='about'>
            <div>
              <h4>About ShopEase</h4>
              <p>ShopEase is a trusted online market place offering a wide range of quality products
                at competitive prices. Our goal is to make online shopping easy, fast and accesible
                for everyone.
              </p>
            </div>
            <img className='delivery' src={delivery} alt="" />
          </div>
        </section>

        {/* Contacts */}
        <section id='contacts'>
          <form className='contact-card'>
            <h2>Contact Us</h2>

            <label>Full Name</label>
            <input type="text" placeholder='Your Name' required />

            <label >Email Address</label>
            <input type="text" placeholder='Your Email' required />

            <label>Subject</label>
            <input type="text" placeholder='Subject' />

            <label>Message</label>
            <textarea rows="5" placeholder='Write your message ....' required></textarea>

            <button type='submit'>Send Message</button>
          </form>
        </section>

        {/* FOOTER */}
        <footer className='footer'>@ 2026. All rights reserved.</footer>
      </div>
    </>
  )
}

export default App
