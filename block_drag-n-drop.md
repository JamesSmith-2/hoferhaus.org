# Hofer reusable block library

Copy one block at a time into an HTML page. This file is a reference library,
not a complete page. Each block uses the existing css/Hofer.css styles.
Load js/Hofer.js for search, the mobile menu, the hero carousel, and print behavior.

## Placement
- Announcement and site header: inside `<body>`, before `<main>`.
- Homepage sections: inside `<main>`, in your preferred order.
- Article layout: use as the page's `<main>`, instead of the homepage sections.
- Footer: inside `<body>`, after `</main>`.
- Dropdown: inside the header's `<nav>`, not inside another dropdown.

## Customizing
Change the visible text, images, image descriptions, and link destinations.
These examples use paths for a page in the project root, such as index.html.
For a page inside recipes/ or plant-care/, prefix local paths with ../.
For example: recipes/green-salad.html becomes ../recipes/green-salad.html.
On inner pages, point homepage sections at ../index.html#about or ../index.html#journal.
Keep external https:// links as they are.

Use the header and footer once per page. Give repeated sections unique IDs,
and update matching aria-labelledby values and links to those IDs.
Use one `<h1>` per page; change the hero heading to `<h2>` if it is not the page title.
The examples include sample content. Replace it when creating your own section.
Copying a block makes an independent copy; later edits do not update other pages.
Use index.html as the source of truth for the live navigation.

---

## ANNOUNCEMENT

Place before the site header.

```html
<div class="announcement">
  A SEASON FOR GROWING
  <span>—</span>
  Good things begin at home.
</div>
```

---

## SITE HEADER

Includes logo, search, mobile menu, and all dropdowns.

```html
<header class="header">
  <div class="header-main">
    <a class="wordmark" href="index.html" aria-label="Hofer home">
      Hofer
      <small>Seed to Table</small>
    </a>
    <div class="site-search">
      <input
        id="site-search"
            aria-label="Search Hofer"
        type="search"
        placeholder="Search gardening guides, recipes, and more"
        aria-controls="search-results"
        autocomplete="off"
      />
      <div
        id="search-results"
        class="search-results"
        hidden
        aria-live="polite"
      ></div>
    </div>
    <a class="header-link" href="index.html#about">
      Meet Alaina
      <span>↗</span>
    </a>
    <button
      class="menu-toggle"
      aria-expanded="false"
      aria-controls="navigation"
    >
      Menu
      <span aria-hidden="true">☰</span>
    </button>
  </div>
  <!-- Main navigation: three dropdowns, followed by direct links. -->
  <nav id="navigation" aria-label="Main navigation">
    <!-- Dropdown: Plants & growing -->
    <details class="nav-dropdown">
      <summary>
        Gardening Help
        <span aria-hidden="true">⌄</span>
      </summary>
      <div class="nav-submenu mega-menu">
        <div class="menu-column">
          <p>Search by Plant</p>
          <a href="plant-care/tomatoes.html">Tomatoes</a>
          <a href="plant-care/basil.html">Basil & herbs</a>
        </div>

        <div class="menu-column">
          <p>Find your beginning</p>
          <a href="plant-care/kitchen-garden.html">
            Start a kitchen garden
          </a>
          <a href="plant-care/basil.html">Grow in a pot</a>
          <a href="plant-care/farm-landing.html">All growing guides</a>
        </div>

        <div class="menu-column">
          <p>From garden to table</p>
          <a href="recipes/tomato-toast.html">Put your tomatoes to work</a>
          <a href="recipes/herb-butter.html">
            Make the most of fresh herbs
          </a>
        </div>
      </div>
    </details>
    <!-- Dropdown: Recipes -->
    <details class="nav-dropdown">
      <summary>
        Recipes
        <span aria-hidden="true">⌄</span>
      </summary>
      <div class="nav-submenu mega-menu">
        <div class="menu-column">
          <p>Fresh from the garden</p>
          <a href="recipes/tomato-toast.html">Garden tomato & herb toast</a>
          <a href="recipes/green-salad.html">Just-picked green salad</a>
        </div>

        <div class="menu-column">
          <p>Simple things to make</p>
          <a href="recipes/herb-butter.html">Lemon & garden herb butter</a>
          <a href="recipes/table-landing.html">All recipes</a>
        </div>

        <div class="menu-column">
          <p>Grow your ingredients</p>
          <a href="plant-care/tomatoes.html">Get started with tomatoes</a>
          <a href="plant-care/basil.html">Care for your basil</a>
        </div>
      </div>
    </details>
    <!-- Dropdown: Learn & plan -->
    <details class="nav-dropdown">
      <summary>
        Shop
        <span aria-hidden="true">⌄</span>
      </summary>
      <div class="nav-submenu mega-menu">
        <div class="menu-column">
          <p>Seeds</p>
          <a href="shop/herbs.html">Herbs</a>
          <a href="shop/vegetables.html">Vegetables</a>
          <a href="shop/perennials.html">Perennials</a>
        </div>

        <div class="menu-column">
          <p>Items We Love</p>
          <a href="essentials/gardening-essentials.html">Gardening Essentials</a>

          <a href="essentials/kitchen-essentials.html">Kitchen Essentials</a>

          </div>

        <div class="menu-column">
          <p>More inspiration</p>
          <a href="index.html#watch">Watch & grow</a>
          <a href="shop/shopping.html#favorites">Alaina's favorites</a>
        </div>
      </div>
    </details>

    <!-- Direct navigation links -->
    <a href="index.html#journal">Projects</a>
    <a href="index.html#about">Our story</a>
  </nav>
</header>
```

---

## WELCOME / HERO

Place inside `<main>`.

```html
<section class="hofer-hero" aria-label="Featured on Hofer" aria-roledescription="carousel" data-hero-carousel>
  <div id="hofer-slides" aria-live="polite" aria-atomic="false">
    <div class="hofer-slide" role="group" aria-roledescription="slide" aria-label="1 of 3" data-hero-slide>
      <div class="hofer-slide-copy">
        <p class="eyebrow">IN THE GARDEN</p>
        <h1 id="hero-title">A little closer to the garden.</h1>
        <p>A sunny corner and a few good plants are enough to get started.</p>
        <a class="button light" href="plant-care/kitchen-garden.html">Read the growing guide <span aria-hidden="true">↗</span></a>
      </div>
      <img src="img/site/garden-hero.jpg" alt="" fetchpriority="high" />
    </div>
    <div class="hofer-slide" role="group" aria-roledescription="slide" aria-label="2 of 3" data-hero-slide hidden>
      <div class="hofer-slide-copy">
        <p class="eyebrow">AT THE TABLE</p>
        <h2>Something fresh for the table.</h2>
        <p>Put ripe tomatoes and fresh basil to work on a simple lunch.</p>
        <a class="button light" href="recipes/tomato-toast.html">Make tomato &amp; herb toast <span aria-hidden="true">↗</span></a>
      </div>
      <img src="img/recipes/tomato-toast.jpg" alt="" loading="lazy" />
    </div>
    <div class="hofer-slide" role="group" aria-roledescription="slide" aria-label="3 of 3" data-hero-slide hidden>
      <div class="hofer-slide-copy">
        <p class="eyebrow">THE PROJECT JOURNAL</p>
        <h2>A season in the making.</h2>
        <p>Follow the garden ideas we’re working on next.</p>
        <a class="button light" href="upcoming-project.html">See what’s taking shape <span aria-hidden="true">↗</span></a>
      </div>
      <img src="img/plants/kitchen-garden.jpg" alt="" loading="lazy" />
    </div>
  </div>
  <div class="hofer-hero-controls" data-hero-controls hidden>
    <button type="button" aria-label="Previous slide" aria-controls="hofer-slides" data-hero-prev><span aria-hidden="true">←</span></button>
    <button type="button" aria-label="Slide 1: in the garden" aria-controls="hofer-slides" data-hero-dot aria-current="true">1</button>
    <button type="button" aria-label="Slide 2: at the table" aria-controls="hofer-slides" data-hero-dot>2</button>
    <button type="button" aria-label="Slide 3: the project journal" aria-controls="hofer-slides" data-hero-dot>3</button>
    <button type="button" aria-label="Next slide" aria-controls="hofer-slides" data-hero-next><span aria-hidden="true">→</span></button>
  </div>
</section>
```

---

## DISCOVERY CARDS

Place inside `<main>`.

```html
<section class="discovery section" aria-labelledby="discovery-title">
  <div class="section-heading">
    <div>
      <!-- <p class="eyebrow">FOLLOW SOMETHING GOOD</p> -->
      <h2 id="discovery-title">Plant it. Grow it. Cook it.</h2>
    </div>
    <p>
      Start with a seed. Raise it well.
      <br/>
      Bring something fresh to the table.
    </p>
  </div>
  <div class="discovery-grid">
    <article class="discovery-card" id="seed-discovery">
      <a href="plant-care/farm-landing.html">
        <img
          src="img/plants/tomatoes.jpg"
          alt="Fresh ripe tomatoes"
          loading="lazy"
        />
      </a>
      <div>
        <p class="eyebrow">FROM THE</p>
        <h3>Farm</h3>
      </div>
    </article>

    <article class="discovery-card" id="recipe-discovery">
      <a href="recipes/table-landing.html">
        <img
          src="img/plants/basil.jpg"
          alt="Fresh green basil leaves"
          loading="lazy"
        />
      </a>
      <div>
        <p class="eyebrow">TO THE</p>
        <h3>Table</h3>
      </div>
    </article>

    <article class="discovery-card" id="shop-discovery">
      <a href="shop/shopping.html">
        <img
          src="img/plants/kitchen-garden.jpg"
          alt="Raised beds in a kitchen garden"
          loading="lazy"
        />
      </a>
      <div>
        <p class="eyebrow">AND BACK INTO YOUR</p>
        <h3>Garden</h3>
      </div>
    </article>

  </div>
</section>
```

---

## GROWING GUIDES

Place inside `<main>`.

```html
<section class="section" id="garden">
  <div class="section-heading">
    <div>
      <p class="eyebrow">A LITTLE DIRT DOES WONDERS</p>
      <h2>Good things take growing.</h2>
    </div>
    <span class="section-note">YOUR NEXT SMALL BEGINNING</span>
  </div>
  <div class="garden-grid">
    <article class="feature-card">
      <div class="image-wrap">
        <img
          src="img/plants/kitchen-garden.jpg"
          alt="Raised vegetable beds filled with lush garden plants"
          loading="lazy"
        />
        <span class="tag">START HERE</span>
      </div>
      <div class="card-meta">
        THE GARDEN GUIDE
        <span>8 MIN READ</span>
      </div>
      <h3>Your first kitchen garden</h3>
      <p>
        A sunny corner, a few good plants, and a plan you can actually stick to.
      </p>
      <a class="text-link" href="plant-care/kitchen-garden.html">
        Dig into the guide
        <span>↗</span>
      </a>
    </article>
    <div class="small-guides">
      <article class="guide-row">
        <span class="guide-number">01</span>
        <div>
          <p class="eyebrow">HERB NOTES</p>
          <h3>Basil, from pot to pesto</h3>
          <p>Keep your favorite summer herb happy.</p>
          <a class="text-link" href="plant-care/basil.html">
            Get growing
            <span>↗</span>
          </a>
        </div>
        <span class="plant-icon" aria-hidden="true">♧</span>
      </article>
      <article class="guide-row">
        <span class="guide-number">02</span>
        <div>
          <p class="eyebrow">GARDEN NOTES</p>
          <h3>A good start for tomatoes</h3>
          <p>Sunshine, steady watering, a little support.</p>
          <a class="text-link" href="plant-care/tomatoes.html">
            Get growing
            <span>↗</span>
          </a>
        </div>
        <span class="plant-icon" aria-hidden="true">☼</span>
      </article>
      <div class="garden-tip">
        <span>ALAINA'S LITTLE REMINDER</span>
        <p>
          “You don't need a perfect garden.
          <br />
          Just a place to begin.”
        </p>
        <small>Sample brand copy</small>
      </div>
    </div>
  </div>
</section>
```

---

## RECIPES

Place inside `<main>`.

```html
<section class="table-section" id="table">
  <div class="section-heading">
    <div>
      <p class="eyebrow">FRESH FROM THE GARDEN</p>
      <h2>Something lovely for the table.</h2>
    </div>
    <p>
      Simple ingredients. Seasonal pleasures.
      <br />
      Recipes worth making again.
    </p>
  </div>
  <div class="recipe-grid">
    <article class="recipe-card">
      <a
        class="recipe-image"
        href="recipes/tomato-toast.html"
        aria-label="Read garden tomato toast recipe"
      >
        <img
          src="img/recipes/tomato-toast.jpg"
          alt="Rustic toast topped with fresh ingredients"
          loading="lazy"
        />
        <span>VIEW RECIPE ↗</span>
      </a>
      <div class="card-meta">
        THE EVERYDAY TABLE
        <span>15 MIN</span>
      </div>
      <h3>
        <a href="recipes/tomato-toast.html">Garden tomato & herb toast</a>
      </h3>
      <p>A very good reason to keep basil by the door.</p>
    </article>
    <article class="recipe-card">
      <a
        class="recipe-image"
        href="recipes/herb-butter.html"
        aria-label="Read lemon herb butter recipe"
      >
        <img
          src="img/recipes/herb-butter.jpg"
          alt="Fresh ingredients and herbs on a kitchen worktop"
          loading="lazy"
        />
        <span>VIEW RECIPE ↗</span>
      </a>
      <div class="card-meta">
        LITTLE KITCHEN LUXURIES
        <span>10 MIN</span>
      </div>
      <h3>
        <a href="recipes/herb-butter.html">Lemon & garden herb butter</a>
      </h3>
      <p>Turn a handful of herbs into something special.</p>
    </article>
    <article class="recipe-card">
      <a
        class="recipe-image"
        href="recipes/green-salad.html"
        aria-label="Read green salad recipe"
      >
        <img
          src="img/recipes/green-salad.jpg"
          alt="Colorful fresh vegetable salad in a bowl"
          loading="lazy"
        />
        <span>VIEW RECIPE ↗</span>
      </a>
      <div class="card-meta">
        GATHER & SHARE
        <span>20 MIN</span>
      </div>
      <h3>
        <a href="recipes/green-salad.html">The just-picked green salad</a>
      </h3>
      <p>A little crunch, a bright dressing, a fresh start.</p>
    </article>
  </div>
</section>
```

---

## ABOUT ALAINA

Place inside `<main>`.

```html
<section class="about-section" id="about">
  <div class="about-image">
    <img
      src="img/site/about-garden.jpg"
      alt="A peaceful collection of plants and gardening pots"
      loading="lazy"
    />
    <span>A NOTE FROM ALAINA</span>
  </div>
  <div class="about-copy">
    <p class="eyebrow">WELCOME TO MY LITTLE CORNER</p>
    <h2>
      A home that grows
      <br />
      <em>along with you.</em>
    </h2>
    <p>
      Puurehof is an idea for a life with more growing, more gathering, and more
      joy in the everyday. A place to learn your garden's rhythms, try something
      new in the kitchen, and make home feel a little more like you.
    </p>
    <p>Come for a recipe. Stay for the next little project.</p>
    <span class="signature">Alaina</span>
    <small>Introducing a new lifestyle concept · Sample welcome</small>
  </div>
</section>
```

---

## PROJECT JOURNAL

Place inside `<main>`.

```html
<section class="section journal-section" id="journal">
  <div class="section-heading">
    <div>
      <p class="eyebrow">NOTES FROM Puurehof</p>
      <h2>A season in the making.</h2>
    </div>
    <span class="section-note">THE PROJECT JOURNAL</span>
  </div>
  <div class="journal-grid">
    <article>
      <span class="journal-type">CURRENT PROJECT · SAMPLE STORY</span>
      <h3>
        A kitchen garden,
        <br />
        one bed at a time.
      </h3>
      <p>
        Sketching the beds, choosing the herbs, and leaving a little room for
        happy accidents. A look at where this homegrown idea could begin.
      </p>
      <a class="text-link" href="current-project.html">
        Read the journal
        <span>↗</span>
      </a>
    </article>
    <article>
      <span class="journal-type">ON THE HORIZON · SAMPLE STORY</span>
      <h3>
        Making room for
        <br />
        the next season.
      </h3>
      <p>
        A potting bench, a gathering table, and a few new things to grow. The
        projects on our someday-soon list.
      </p>
      <a class="text-link" href="upcoming-project.html">
        See what's taking shape
        <span>↗</span>
      </a>
    </article>
  </div>
</section>
```

---

## WATCH AND LEARN

Place inside `<main>`.

```html
<section class="watch-section" id="watch">
  <div class="watch-symbol" aria-hidden="true">▷</div>
  <div>
    <p class="eyebrow">A LITTLE COMPANY IN THE GARDEN</p>
    <h2>Watch. Learn. Grow along.</h2>
    <p>
      Make room for garden tours, kitchen moments, and projects with Alaina.
    </p>
  </div>
  <div class="watch-action">
    <a
      class="button light"
      href="https://www.youtube.com/results?search_query=h%C3%B6fer+Alaina+gardening"
      target="_blank"
      rel="noopener noreferrer"
    >
      Find Puurehof on YouTube
      <span>↗</span>
    </a>
    <small>YouTube search · Official channel links coming soon</small>
  </div>
</section>
```

---

## FAVORITES

Place inside `<main>`.

```html
<section class="section favorites-section" id="favorites">
  <div class="section-heading">
    <div>
      <p class="eyebrow">GOOD TOOLS, SIMPLE PLEASURES</p>
      <h2>The everyday favorites.</h2>
    </div>
    <p>
      A place for Alaina's tried-and-loved finds.
      <br />
      Sample collection · Links coming soon.
    </p>
  </div>
  <div class="favorites-grid">
    <article>
      <span>01 / IN THE GARDEN</span>
      <h3>A trusty pair of snips</h3>
      <p>For gathering herbs and keeping things tidy.</p>
      <span class="coming-soon">Affiliate link to come ↗</span>
    </article>
    <article>
      <span>02 / AT THE TABLE</span>
      <h3>The everyday linen apron</h3>
      <p>A little flour, a little soil, a lot of character.</p>
      <span class="coming-soon">Affiliate link to come ↗</span>
    </article>
    <article>
      <span>03 / ON THE WINDOWSILL</span>
      <h3>Simple terracotta pots</h3>
      <p>A timeless little home for something green.</p>
      <span class="coming-soon">Affiliate link to come ↗</span>
    </article>
  </div>
  <p class="disclosure">
    A note on links: when affiliate links are added, Puurehof may earn a
    commission from qualifying purchases at no extra cost to you. No affiliate
    links are active in this preview.
  </p>
</section>
```

---

## CLOSING INVITATION

Place inside `<main>`.

```html
<section class="closing">
  <p class="eyebrow">MAKE SOMETHING OF THE SEASON</p>
  <h2>
    Start small.
    <br />
    <em>Grow something lovely.</em>
  </h2>
  <a class="text-link" href="#garden">
    Back to the garden
    <span>↑</span>
  </a>
</section>
```

---

## ARTICLE PAGE

Complete main layout; customize the sample recipe below.

```html
<main id="main-content" class="article-page">
  

  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="index.html">Home</a>
    <span>/</span>
    <a href="index.html#table">At the table</a>
  </nav>
  

  <article>
    

    <header class="article-heading">
      <p class="eyebrow">SAMPLE RECIPE · 20 MINUTES · SERVES 4</p>
      <h1>The just-picked green salad</h1>
      <p class="article-byline">Puurehof · Concept preview</p>
    </header>
    

    <div class="article-body">
      <p>A flexible bowl for whatever is fresh, crisp, and ready to gather.</p>
      

      <h3>Gather</h3>
      <ul>
        <li>6 cups washed and dried mixed salad greens</li>
        <li>1 cucumber, thinly sliced</li>
        <li>4 radishes, thinly sliced</li>
        <li>A small handful of parsley or dill</li>
        <li>3 tablespoons olive oil</li>
        <li>1 tablespoon lemon juice</li>
        <li>1 teaspoon Dijon mustard</li>
        <li>Salt and pepper, to taste</li>
      </ul>
      

      <h3>Make it</h3>
      <ol>
        <li>
          Whisk the olive oil, lemon juice, mustard, salt, and pepper in a small
          bowl.
        </li>
        <li>
          Place the greens, cucumber, radishes, and herbs in a serving bowl.
        </li>
        <li>
          Add a little dressing, toss gently, and taste. Add more dressing as
          needed and serve right away.
        </li>
      </ol>
      <p>
        <small>
          Illustrative recipe; photography is for mood and may differ from the
          finished dish.
        </small>
      </p>
    </div>
    

    <div class="article-actions">
      <a class="text-link" href="index.html#table">
        Back to at the table
        <span aria-hidden="true">&#8599;</span>
      </a>
      <button class="text-link print-button" type="button">
        Print this page
      </button>
    </div>
  </article>
  

  <aside class="related-stories" aria-label="More from Puurehof">
    <p class="eyebrow">KEEP EXPLORING</p>
    <h2>A little more inspiration.</h2>
    <div>
      <a class="related-link" href="plant-care/kitchen-garden.html">
        Your first kitchen garden
        <span aria-hidden="true">&#8599;</span>
      </a>
      <a class="related-link" href="plant-care/basil.html">
        Basil, from pot to pesto
        <span aria-hidden="true">&#8599;</span>
      </a>
      <a class="related-link" href="plant-care/tomatoes.html">
        A good start for tomatoes
        <span aria-hidden="true">&#8599;</span>
      </a>
    </div>
  </aside>
</main>
```

---

## FOOTER

Place after `</main>`.

```html
<footer>
  <a class="footer-logo" href="#">Puurehof</a>
  <p>A homegrown life, one season at a time.</p>
  <span>CONCEPT PREVIEW · SAMPLE CONTENT & PHOTOGRAPHY</span>
</footer>
```

---

## ONE DROPDOWN

Copy into the header navigation; customize its label and links.

```html
<details class="nav-dropdown">
  <summary>
    Gardening Help
    <span aria-hidden="true">⌄</span>
  </summary>
  <div class="nav-submenu mega-menu">
    <div class="menu-column">
      <p>Search by Plant</p>
      <a href="plant-care/tomatoes.html">Tomatoes</a>
      <a href="plant-care/basil.html">Basil & herbs</a>
    </div>

    <div class="menu-column">
      <p>Find your beginning</p>
      <a href="plant-care/kitchen-garden.html">
        Start a kitchen garden
      </a>
      <a href="plant-care/basil.html">Grow in a pot</a>
      <a href="plant-care/farm-landing.html">All growing guides</a>
    </div>

    <div class="menu-column">
      <p>From garden to table</p>
      <a href="recipes/tomato-toast.html">Put your tomatoes to work</a>
      <a href="recipes/herb-butter.html">
        Make the most of fresh herbs
      </a>
    </div>
  </div>
</details>
```


## NEW-SECTION PLACEHOLDER

Put this inside the shared header and footer, in place of the page main. Adjust the title and description before publishing a finished page.

```html
<main class="section article-body">
  <h1>Section name</h1>
  <p>Text goes here about X, Y, and Z.</p>
</main>
```
