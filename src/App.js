import logo from './logo.svg';
import './App.css';

function App() {
  return(
     <body id="ie8xuf" class="gjs-t-body body">
    <header class="header-navbar" id="is43lr">
      <div class="navbar-container" id="i0jhzs">
        <img src="https://api.iconify.design/lucide-pizza.svg?color=%230f172a" alt="Pizza Icon" id="iagt6j" class="navbar-brand-icon" />
        <span class="gjs-t-h2 navbar-brand-title" id="isb7dn">DOMINOS PIZZA</span>
        <nav class="navbar-links" id="iavy0o">
          <a href="./pizza-order.html" class="gjs-t-link navbar-link-current" id="i5sxb7">Pizza Order</a>
        </nav>
        <div class="navbar-actions" id="iqgt2i">
          <a href="tel:+910000000000" class="navbar-call-button" id="i2xc85">
            <img src="https://api.iconify.design/lucide-phone.svg?color=%230f172a" alt="Phone" class="navbar-call-icon" id="i5z3y3" />
            <span id="ioi96t">Call to Order</span>
          </a>
        </div>
      </div>
    </header>
    <main id="id2sql">
      <section class="hero-poster" id="i3nfky">
        <div class="hero-container" id="iggmty">
          <div class="hero-grid" id="ihdxcr">
            <div class="hero-text-block" id="ivf336">
              <h1 class="gjs-t-h1 hero-title" id="igpf4f">DOMINOS PIZZA</h1>
              <div class="hero-slash-offer" id="ifegdu">
                <span class="offer-badge" id="ikuxsl">/ TODAY OFFER /</span>
              </div>
              <div class="hero-ctas" id="i6qhjo">
                <a href="#menu" class="gjs-t-button hero-cta-order-now" id="ijvgux">
                  <img src="https://api.iconify.design/lucide-shopping-cart.svg?color=%23ffffff" alt="Cart" class="cta-icon" id="ivg05b" />
                  <span id="izq87e">Order Now</span>
                </a>
                <a href="#offers" class="hero-cta-view-offers" id="i0xq6e">
                  <img src="https://api.iconify.design/lucide-percent.svg?color=%230f172a" alt="Offer" class="cta-icon" id="itgach" />
                  <span id="ijby3v">View Offers</span>
                </a>
              </div>
            </div>
            <div class="hero-poster-image-wrapper" id="iuu4og">
              <div class="poster-frame" id="iw6elc">
                <img src="https://app.grapesjs.com/api/assets/random-image?query=%22dominos%20pizza%20poster%22&amp;w=1100&amp;h=520" alt="Dominos Pizza Poster" class="poster-image" id="icnpjt" />
                <div class="poster-overlay" id="ikm822"></div>
                <div class="poster-labels" id="i3hnzh">
                  <div class="poster-badge-group" id="ihpm9w">
                    <span class="poster-badge" id="ih4nvf">Free Delivery above ₹499</span>
                    <span class="poster-badge" id="i9d5ne">30-min Delivery*</span>
                  </div>
                  <span class="poster-promo" id="iivjaa">Use code: SLICE20</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="offers" class="offers-section"></section>
    </main>
    <section id="menu" class="menu-section">
      <div class="menu-container" id="iqa6lv">
        <form method="post" action="#" class="order-form" id="i4fqde">
          <div class="menu-grid-wrapper" id="iuxfdn">
            <div class="menu-grid" id="ippjex">
              <div class="pizza-card" id="iglf3o">
                <div class="card-frame" id="iubmqv">
                  <img id="iafdnf" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3R5bGU9ImZpbGw6IHJnYmEoMCwwLDAsMC4xNSk7IHRyYW5zZm9ybTogc2NhbGUoMC43NSkiPgogICAgICAgIDxwYXRoIGQ9Ik04LjUgMTMuNWwyLjUgMyAzLjUtNC41IDQuNSA2SDVtMTYgMVY1YTIgMiAwIDAgMC0yLTJINWMtMS4xIDAtMiAuOS0yIDJ2MTRjMCAxLjEuOSAyIDIgMmgxNGMxLjEgMCAyLS45IDItMnoiPjwvcGF0aD4KICAgICAgPC9zdmc+" />
                  <div class="card-content" id="ixzvtp">
                    <div class="card-header" id="icplik">
                      <div class="card-titles" id="ipza7d">
                        <h3 class="pizza-name" id="iao0vd">Chicken Pizza</h3>
                        <p class="pizza-desc" id="imekyh">
                          <br id="if3x85" />
                        </p>
                      </div>
                      <span class="pizza-price" id="imk7dl">₹399</span>
                    </div>
                    <div class="card-options" id="izel6g">
                      <fieldset class="size-fieldset" id="iwsx73">
                        <legend class="size-legend" id="is08gm">Size</legend>
                        <label class="size-option" id="ivm6vx">
                          <input type="radio" name="chicken_size" value="regular" aria-label="Regular" class="peer" id="icm8qy" />
                          <span class="peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-200 size-label" id="iuqvig">Regular</span>
                        </label>
                        <label class="size-option" id="i46rfl">
                          <input type="radio" name="chicken_size" value="large" aria-label="Large" class="peer" id="i5fktq" />
                          <span class="size-label" id="icyisb">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="ips39y">
                        <span class="quantity-label" id="i182ok">Qty</span>
                        <input type="number" name="chicken_qty" min="1" max="10" value="1" class="quantity-input" id="id2bq2" />
                      </label>
                    </div>
                    <div class="card-actions" id="il56wp">
                      <label class="add-checkbox" id="i2fewi">
                        <input type="checkbox" name="chicken_add" aria-label="Add Chicken Pizza" class="peer" id="i42t1g" />
                        <span class="peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-200 add-label" id="ikkxnq">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="iwh1ch">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="i29gol">
                <div class="card-frame" id="i5f8kc">
                  <img id="ioiqbm" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3R5bGU9ImZpbGw6IHJnYmEoMCwwLDAsMC4xNSk7IHRyYW5zZm9ybTogc2NhbGUoMC43NSkiPgogICAgICAgIDxwYXRoIGQ9Ik04LjUgMTMuNWwyLjUgMyAzLjUtNC41IDQuNSA2SDVtMTYgMVY1YTIgMiAwIDAgMC0yLTJINWMtMS4xIDAtMiAuOS0yIDJ2MTRjMCAxLjEuOSAyIDIgMmgxNGMxLjEgMCAyLS45IDItMnoiPjwvcGF0aD4KICAgICAgPC9zdmc+" />
                  <div class="card-content" id="ia2qvs">
                    <div class="card-header" id="ic7yfg">
                      <div class="card-titles" id="i2kzr7">
                        <h3 class="pizza-name" id="ivf1dp">Cheese Pizza</h3>
                        <p class="pizza-desc" id="i72sdl">
                          <br id="ichlkh" />
                        </p>
                      </div>
                      <span class="pizza-price" id="igiksn">₹349</span>
                    </div>
                    <div class="card-options" id="ixu2wm">
                      <fieldset class="size-fieldset" id="ifx24q">
                        <legend class="size-legend" id="iyt787">Size</legend>
                        <label class="size-option" id="i35rt9">
                          <input type="radio" name="cheese_size" value="regular" aria-label="Regular" class="peer" id="iis4vm" />
                          <span class="size-label" id="ilneym">Regular</span>
                        </label>
                        <label class="size-option" id="ilzk4r">
                          <input type="radio" name="cheese_size" value="large" aria-label="Large" class="peer" id="i7zheq" />
                          <span class="size-label" id="i04ewf">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="i4a74w">
                        <span class="quantity-label" id="ij2xbj">Qty</span>
                        <input type="number" name="cheese_qty" min="1" max="10" value="1" class="quantity-input" id="ig1hhx" />
                      </label>
                    </div>
                    <div class="card-actions" id="io5g56">
                      <label class="add-checkbox" id="izaghq">
                        <input type="checkbox" name="cheese_add" aria-label="Add Cheese Pizza" class="peer" id="ii9nvn" />
                        <span class="add-label" id="iw5f9f">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="i70w2m">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="ij2qzf">
                <div class="card-frame" id="itbpll">
                  <img id="ivewik" src="https://cdn.grapesjs.com/workspaces/cmjayfgml0bzpxbuna7ngre1h/assets/0d22305b-9719-4b5b-a24f-3d5b772cc98a__pizza-background-9ap56qtgj8rfsdb0.jpg" />
                  <div class="card-content" id="io8hmy">
                    <div class="card-header" id="ioixr1">
                      <div class="card-titles" id="iajfwf">
                        <h3 class="pizza-name" id="igosbk">Veg Pizza</h3>
                      </div>
                      <span class="pizza-price" id="ie8a0n">₹329</span>
                    </div>
                    <div class="card-options" id="iqkd1f">
                      <fieldset class="size-fieldset" id="iiywa1">
                        <legend class="size-legend" id="iz64ve">Size</legend>
                        <label class="size-option" id="iq21l6">
                          <input type="radio" name="veg_size" value="regular" aria-label="Regular" class="peer" id="inn69k" />
                          <span class="size-label" id="iwc5e7">Regular</span>
                        </label>
                        <label class="size-option" id="ixq79e">
                          <input type="radio" name="veg_size" value="large" aria-label="Large" class="peer" id="izsj6z" />
                          <span class="size-label" id="ips36i">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="ist6f3">
                        <span class="quantity-label" id="itxr4j">Qty</span>
                        <input type="number" name="veg_qty" min="1" max="10" value="1" class="quantity-input" id="id48dh" />
                      </label>
                    </div>
                    <div class="card-actions" id="ihvipl">
                      <label class="add-checkbox" id="i7q0gr">
                        <input type="checkbox" name="veg_add" aria-label="Add Veg Pizza" class="peer" id="iwqpnu" />
                        <span class="add-label" id="i103dp">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="i6l12g">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="ip2uqg">
                <div class="card-frame" id="itt4ki">
                  <img id="ida647" src="https://cdn.grapesjs.com/workspaces/cmjayfgml0bzpxbuna7ngre1h/assets/a4ab030c-c9e4-4fc2-9d10-77f0c269a134__pizza7.webp" />
                  <div class="card-content" id="is0sq9">
                    <div class="card-header" id="ih4r4m">
                      <div class="card-titles" id="ine1qv">
                        <h3 class="pizza-name" id="i94a4e">Butter Pizza</h3>
                      </div>
                      <span class="pizza-price" id="it7jgm">₹359</span>
                    </div>
                    <div class="card-options" id="iv3dwj">
                      <fieldset class="size-fieldset" id="ibafxl">
                        <legend class="size-legend" id="iduobh">Size</legend>
                        <label class="size-option" id="ii4zcd">
                          <input type="radio" name="butter_size" value="regular" aria-label="Regular" class="peer" id="ilhixr" />
                          <span class="size-label" id="ibqpf6">Regular</span>
                        </label>
                        <label class="size-option" id="ivy4zz">
                          <input type="radio" name="butter_size" value="large" aria-label="Large" class="peer" id="i3yf07" />
                          <span class="size-label" id="ih513k">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="idhxgw">
                        <span class="quantity-label" id="igdgri">Qty</span>
                        <input type="number" name="butter_qty" min="1" max="10" value="1" class="quantity-input" id="i5yyq2" />
                      </label>
                    </div>
                    <div class="card-actions" id="ilrrei">
                      <label class="add-checkbox" id="ipsb2b">
                        <input type="checkbox" name="butter_add" aria-label="Add Butter Pizza" class="peer" id="ix2oti" />
                        <span class="add-label" id="isxklj">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="i1e24s">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="ixp5mj">
                <div class="card-frame" id="ih0uur">
                  <img id="ibu661" src="https://cdn.grapesjs.com/workspaces/cmjayfgml0bzpxbuna7ngre1h/assets/3290169c-f3e0-44f5-8add-5778290c4167__pizza-4.jpg" />
                  <div class="card-content" id="ivo2s9">
                    <div class="card-header" id="isx7nt">
                      <div class="card-titles" id="ixwync">
                        <h3 class="pizza-name" id="ixmdu8">Cold Pizza</h3>
                      </div>
                    </div>
                    <span class="pizza-price" id="i1in0f">₹289</span>
                    <div class="card-options" id="itmoa7">
                      <fieldset class="size-fieldset" id="iyrgrm">
                        <legend class="size-legend" id="ikb8tg">Size</legend>
                        <label class="size-option" id="icdh94">
                          <input type="radio" name="cold_size" value="regular" aria-label="Regular" class="peer" id="i9m3n2" />
                          <span class="size-label" id="id3fcf">Regular</span>
                        </label>
                        <label class="size-option" id="i70ogx">
                          <input type="radio" name="cold_size" value="large" aria-label="Large" class="peer" id="ilnhb2" />
                          <span class="size-label" id="iq5men">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="iz6wdk">
                        <span class="quantity-label" id="ibh6ew">Qty</span>
                        <input type="number" name="cold_qty" min="1" max="10" value="1" class="quantity-input" id="inuwp4" />
                      </label>
                    </div>
                    <div class="card-actions" id="isgkpg">
                      <label class="add-checkbox" id="i6a82a">
                        <input type="checkbox" name="cold_add" aria-label="Add Cold Pizza" class="peer" id="iz9pnf" />
                        <span class="add-label" id="ikdqhg">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="i2apsr">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="iqm4lm">
                <div class="card-frame" id="i5oi9h">
                  <img id="i1igmg" src="https://cdn.grapesjs.com/workspaces/cmjayfgml0bzpxbuna7ngre1h/assets/13eb3d08-488c-45a7-8be1-377a23fed535__pizza7.webp" />
                  <div class="card-content" id="i36sl2">
                    <div class="card-header" id="iufjnm">
                      <div class="card-titles" id="iprciz">
                        <h3 class="pizza-name" id="i393rh">Pepperoni Delight</h3>
                        <span class="pizza-price" id="igo2bg">₹429</span>
                      </div>
                    </div>
                    <div class="card-options" id="ivohts">
                      <fieldset class="size-fieldset" id="ilgem6">
                        <legend class="size-legend" id="i8hsmo">Size</legend>
                        <label class="size-option" id="iyqlwh">
                          <input type="radio" name="pepperoni_size" value="regular" aria-label="Regular" class="peer" id="iqcbvk" />
                          <span class="size-label" id="i2e878">Regular</span>
                        </label>
                        <label class="size-option" id="i4737s">
                          <input type="radio" name="pepperoni_size" value="large" aria-label="Large" class="peer" id="i4gt4l" />
                          <span class="size-label" id="if7t2g">Large</span>
                        </label>
                      </fieldset>
                      <label class="quantity-control" id="inp2ew">
                        <span class="quantity-label" id="imggi2">Qty</span>
                        <input type="number" name="pepperoni_qty" min="1" max="10" value="1" class="quantity-input" id="idfzsb" />
                      </label>
                    </div>
                    <div class="card-actions" id="itciuc">
                      <label class="add-checkbox" id="irqbsl">
                        <input type="checkbox" name="pepperoni_add" aria-label="Add Pepperoni Delight" class="peer" id="i2ev4z" />
                        <span class="add-label" id="ilo0sj">Add to Order</span>
                      </label>
                      <button type="submit" class="gjs-t-button add-button" id="i67zye">Add</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pizza-card" id="isifl8"></div>
              <div class="pizza-card" id="iqyinh"></div>
            </div>
          </div>
          <aside id="order-summary" class="order-summary-sidebar">
            <div class="order-summary-card" id="igi8q8">
              <div class="summary-header" id="izxj3c">
                <h3 class="summary-title" id="inacvg">Your Order</h3>
                <img src="https://api.iconify.design/lucide-shopping-bag.svg?color=%230f172a" alt="Bag" class="summary-icon" id="i9r22p" />
              </div>
              <div class="summary-content" id="inxpzn">
                <p id="ivrjxd">Select "Add to Order" for each pizza, choose size and quantity, then place your order.</p>
                <ul class="summary-list" id="itvryj">
                  <li id="ihz7vl">Free delivery above ₹499</li>
                  <li id="iudtjm">Use code SLICE20 for 20% off</li>
                  <li id="i7xc6h">Delivery within 30 mins*</li>
                </ul>
              </div>
              <div class="summary-actions" id="iyb8va">
                <label class="coupon-field" id="ix8n8u">
                  <img src="https://api.iconify.design/lucide-ticket.svg?color=%230f172a" alt="Coupon" class="coupon-icon" id="i8erv3" />
                  <input type="text" name="coupon_code" placeholder="Apply Coupon (e.g., SLICE20)" class="coupon-input" id="iqopdo" />
                </label>
                <button type="submit" class="gjs-t-button place-order-button" id="i9tp6h">Place Order</button>
              </div>
              <p class="summary-terms" id="i436xw">By placing the order, you agree to our terms and privacy policy.</p>
            </div>
            <div class="support-card" id="i51c8q">
              <div class="support-header" id="ij2d7g">
                <img src="https://api.iconify.design/lucide-headset.svg?color=%230f172a" alt="Support" class="support-icon" id="inflsi" />
                <h4 class="support-title" id="iiomwj">Need Help?</h4>
              </div>
              <p class="support-text" id="i6kx75">Call us or chat for order assistance and customization.</p>
              <div class="support-actions" id="i8zi4n">
                <a href="tel:+910000000000" class="support-call-button" id="i7g7el">
                  <img src="https://api.iconify.design/lucide-phone-call.svg?color=%230f172a" alt="Call" class="support-call-icon" id="icq7f2" />
                  <span id="i3o9k1">+919876543210</span>
                </a>
                <a href="#" class="support-chat-button" id="iqp98y">
                  <img src="https://api.iconify.design/lucide-message-circle.svg?color=%230f172a" alt="Chat" class="support-chat-icon" id="i6xjcx" />
                  <span id="iryp71">Live Chat</span>
                </a>
              </div>
            </div>
            <img id="iphzb6" src="https://cdn.grapesjs.com/workspaces/cmjayfgml0bzpxbuna7ngre1h/assets/ab33f8a0-458c-4849-a5e2-e7757c4da852__domino-logo-9.jpg" />
            <h1 id="ia9g1j">DEVELOPED BY,</h1>
            <h1 id="idjcqq">PRANESH KUMAR S</h1>
          </aside>
        </form>
      </div>
    </section>
    <footer class="footer" id="i9ecze">
      <div class="footer-bottom" id="incgws">
        <div class="footer-bottom-container" id="izo2di">
          <span class="footer-copyright" id="iij34c">© 2025 Dominos Pizza. All rights reserved.</span>
          <div class="footer-social" id="ii8h6o">
            <a href="#" class="footer-social-link" id="irbefn">
              <img src="https://api.iconify.design/lucide-instagram.svg?color=%230f172a" alt="Instagram" class="footer-social-icon" id="iyv51l" />
              <span class="footer-social-text" id="iyijqk">Instagram</span>
            </a>
            <a href="#" class="footer-social-link" id="iphdsg">
              <img src="https://api.iconify.design/lucide-facebook.svg?color=%230f172a" alt="Facebook" class="footer-social-icon" id="i8p0so" />
              <span class="footer-social-text" id="i5ht8c">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  </body>

  );
}

export default App;
