# Hofer Haus reusable block library

Copy one block at a time into an HTML page. This is a reference library, not a page builder: moving blocks means cutting and pasting HTML in VS Code. These examples reflect the current site as of November 30, 2026.

All examples below use paths relative to the project root. Load `css/Hofer.css` and `js/Hofer.js` once per page. Copies are independent: updating this file does not update the live pages.

## Where each block belongs

| Block                                                                                                                    | Current page                                      |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| Hero carousel, seasonal introduction, Farm/Table/Garden discovery, featured cards, short Alaina welcome, project preview | `index.html`                                      |
| Full growing-guides layout and Alaina's garden tip                                                                       | `plant-care/farm-landing.html`                    |
| Three recipe cards                                                                                                       | `recipes/table-landing.html`                      |
| Herbs, Vegetables, and Perennials cards                                                                                  | `shop/shopping.html`                              |
| Full Alaina introduction                                                                                                 | `about/our-story.html`                            |
| Current and upcoming project journal                                                                                     | `projects/projects-landing.html`                  |
| Watch & Learn callouts                                                                                                   | Growing Guides, Recipes, and Kitchen Garden pages |

The homepage Watch banner was removed. Add a direct official YouTube channel link when the channel is ready; do not substitute a YouTube search URL.

### Page review status

All 21 HTML pages have been reviewed. Each main content area has `id="main-content"`; preserve that ID when replacing sections. Page descriptions belong in the head, and editable content is grouped into named folding regions.

Alaina's personal picks, the official YouTube link, and confirmed upcoming projects are still pending. The three recipe articles remain sample recipes until replaced with finalized recipes. Keep those preview labels accurate when editing or publishing.

The shop currently leads to growing resources and essentials rather than a product checkout. Label new cards for their actual destinations.

## Placement and editing

- Put the announcement and header inside `<body>`, before `<main>`.
- Put content sections inside `<main>`. The article and page-shell examples already include `<main>`; do not nest them inside another main.
- Put the footer after `</main>`. Use one header and footer per page.
- Copy dropdowns only inside the header's navigation.
- Use `index.html` as the source of truth for shared navigation and the minimal footer. Propagate shared changes to all pages.
- Preserve your chosen wording unless you are deliberately updating the copy.

### Paths and destinations

Navigation should lead to dedicated pages, not removed homepage sections:

| Destination    | Root-page path                   |
| -------------- | -------------------------------- |
| Growing guides | `plant-care/farm-landing.html`   |
| Recipes        | `recipes/table-landing.html`     |
| Shop           | `shop/shopping.html`             |
| Projects       | `projects/projects-landing.html` |
| Our Story      | `about/our-story.html`           |
| Watch & Learn  | `watch/watch-and-grow.html`      |
| Favorites      | `shop/favorites.html`            |

For a page one folder deep, prefix these root-based example paths with `../`, including images, CSS, JavaScript, and the favicon. For example, `img/library/sunlit-seedling.jpg` becomes `../img/library/sunlit-seedling.jpg`. A link within the same folder can instead use just its filename. Leave external URLs unchanged.

### Navigation behavior

On desktop, hover over a category to open its dropdown; click its label to visit the landing page. A separate arrow button toggles the submenu on touchscreens and with Enter or Space. Escape closes the menu and returns focus to its arrow. Tab moves through links normally. Pointer exit uses a 180ms closing delay.

Each `.nav-dropdown` must contain its landing-page `.nav-dropdown-link`, a `.nav-dropdown-toggle` button with `aria-expanded` and `aria-controls`, and a `.nav-submenu` with the matching unique ID and initial `hidden` attribute. The shared script manages visibility and permits only one open submenu. Keep the header links and relative paths synchronized across pages.

### Cards, IDs, and accessibility

- Featured, recipe, shop, and project-preview cards use a single wrapping link. Edit that one `href`; do not add nested links or buttons. Link-looking text inside the card is a `<span>`.
- When swapping a card, update its destination, image `src`, accurate `alt` text, eyebrow/category, title, description, and call-to-action label. Check recipe times against the recipe.
- Keep IDs unique within the page and update matching `aria-labelledby`/`aria-controls` values. Examples reuse IDs from the live site, so do not paste a second copy without renaming them.
- The discovery section uses `discovery`, `discovery-heading`, `discovery-title`, `discovery-cards`, `farm-discovery`, `table-discovery`, and `garden-discovery`.
- For new page templates, use the page title as the main `<h1>`. The copied live homepage header currently includes a logo `<h1>` as well; account for that if adjusting heading structure.
- `aria-live="polite"` lets screen readers announce updates without interrupting. Preserve it on search results; the carousel script manages its own live announcements.

### Images and carousel sizing

Browse [the photo library](img/library/README.md) and [source records](img/library/sources.json). Photography should match the subject of the card. Images and their source credits are separate from the card markup.

Keep `.hofer-slide-media` around every carousel image. The shared stylesheet fixes image frames and text sizing; the script reserves equal space across slides and recalculates after fonts load or the window resizes. Preserve the carousel classes and `data-hero-*` attributes.

The carousel rotates every six seconds. It pauses on hover, keyboard focus, hidden browser tabs, and the Pause control; reduced-motion users start paused. There must be one numbered dot per slide. When adding a slide, update slide labels, dots, and their accessible names. Keep only the initial slide without `hidden`.

Load hero images immediately (`fetchpriority="high"` for the first, `loading="eager"` for the others). Use `loading="lazy"` for images farther down the page.

### Folding, formatting, and review

Wrap editable sections with named folding comments:

```html
<!-- #region Section name -->
<section>
  <h2>Your section heading</h2>
</section>
<!-- #endregion -->
```

The region label is an editor aid; it does not enable or disable the HTML. In VS Code, focus the editor and press **Ctrl+K, then Ctrl+8** to fold all regions, or **Ctrl+K, then Ctrl+9** to unfold. **Ctrl+F** searches the current file; **Ctrl+Shift+F** searches the site.

Prettier is the project's default formatter and format on save is enabled in `.vscode/settings.json`. Press **Ctrl+S** to save and format, or **Shift+Alt+F** to format manually.

For temporary review, keep a section visible until it has been reviewed. To hide it later, add the boolean `hidden` attribute to its opening tag and confirm its CSS does not override it. Do not nest HTML comments to disable a section. Moved landing-page content is active, not awaiting a hide operation.

Before deployment, preview the edited page on desktop and mobile, follow its links, check image paths/alt text, and remove any remaining sample copy that is not intended for publication.

---

## Page assets

Put inside `<head>`. Adjust paths for nested pages.

```html
<link rel="icon" href="img/site/tab-logo/favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="css/Hofer.css" />
<script src="js/Hofer.js" defer></script>
```

---

## Announcement

Put before the header.

```html
<div class="announcement">A SEASON FOR GROWING</div>
```

---

## Site header

Current logo, search, mobile menu, dropdowns, and dedicated-page navigation.

```html
<header class="header">
  <div class="header-main">
    <a class="wordmark" href="index.html" aria-label="Hofer Haus home">
      <h1>Hofer Haus</h1>
      <small>Seed to Table</small>
    </a>
    <div class="site-search">
      <input
        id="site-search"
        aria-label="Search Hofer Haus"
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
    <a class="header-link" href="about/our-story.html">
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
    <!-- Dropdown: Gardening Help -->
    <div class="nav-dropdown">
      <div class="nav-dropdown-heading">
        <a class="nav-dropdown-link" href="plant-care/farm-landing.html"
          >Gardening Help</a
        >
        <button
          class="nav-dropdown-toggle"
          type="button"
          aria-label="Toggle Gardening Help menu"
          aria-expanded="false"
          aria-controls="nav-gardening-submenu"
        >
          <span aria-hidden="true">&#8964;</span>
        </button>
      </div>
      <div id="nav-gardening-submenu" class="nav-submenu mega-menu" hidden>
        <div class="menu-column">
          <p>Search by Plant</p>
          <a href="plant-care/tomatoes.html">Tomatoes</a>
          <a href="plant-care/basil.html">Basil & herbs</a>
        </div>

        <div class="menu-column">
          <p>Find your beginning</p>
          <a href="plant-care/kitchen-garden.html"> Start a kitchen garden </a>
          <a href="plant-care/basil.html">Grow in a pot</a>
          <a href="plant-care/farm-landing.html">All growing guides</a>
        </div>

        <div class="menu-column">
          <p>From garden to table</p>
          <a href="recipes/tomato-toast.html">Put your tomatoes to work</a>
          <a href="recipes/herb-butter.html"> Make the most of fresh herbs </a>
        </div>
      </div>
    </div>

    <!-- Dropdown: Recipes -->
    <div class="nav-dropdown">
      <div class="nav-dropdown-heading">
        <a class="nav-dropdown-link" href="recipes/table-landing.html"
          >Recipes</a
        >
        <button
          class="nav-dropdown-toggle"
          type="button"
          aria-label="Toggle Recipes menu"
          aria-expanded="false"
          aria-controls="nav-recipes-submenu"
        >
          <span aria-hidden="true">&#8964;</span>
        </button>
      </div>
      <div id="nav-recipes-submenu" class="nav-submenu mega-menu" hidden>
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
    </div>

    <!-- Dropdown: Shop -->
    <div class="nav-dropdown">
      <div class="nav-dropdown-heading">
        <a class="nav-dropdown-link" href="shop/shopping.html">Shop</a>
        <button
          class="nav-dropdown-toggle"
          type="button"
          aria-label="Toggle Shop menu"
          aria-expanded="false"
          aria-controls="nav-shop-submenu"
        >
          <span aria-hidden="true">&#8964;</span>
        </button>
      </div>
      <div id="nav-shop-submenu" class="nav-submenu mega-menu" hidden>
        <div class="menu-column">
          <p>Seeds</p>
          <a href="shop/herbs.html">Herbs</a>
          <a href="shop/vegetables.html">Vegetables</a>
          <a href="shop/perennials.html">Perennials</a>
        </div>

        <div class="menu-column">
          <p>Items We Love</p>
          <a href="essentials/gardening-essentials.html"
            >Gardening Essentials</a
          >

          <a href="essentials/kitchen-essentials.html">Kitchen Essentials</a>
        </div>

        <div class="menu-column">
          <p>More inspiration</p>
          <a href="watch/watch-and-grow.html">Watch & grow</a>
          <a href="shop/favorites.html">Alaina's favorites</a>
        </div>
      </div>
    </div>

    <!-- Direct navigation links -->
    <a href="projects/projects-landing.html">Projects</a>
    <a href="about/our-story.html">Our story</a>
  </nav>
</header>
```

---

## Hero carousel

Homepage hero. Copy the entire section, including its image wrappers and controls.

```html
<section
  class="hofer-hero"
  aria-label="Featured on Hofer Haus"
  aria-roledescription="carousel"
  data-hero-carousel
>
  <div id="hofer-slides" aria-live="polite" aria-atomic="false">
    <!-- #region Hero slide 1 -->
    <div
      class="hofer-slide"
      role="group"
      aria-roledescription="slide"
      aria-label="1 of 3"
      data-hero-slide
    >
      <div class="hofer-slide-copy">
        <p class="eyebrow">IN THE GARDEN</p>
        <h1 id="hero-title">A little closer to the garden.</h1>
        <p>A sunny corner and a few good plants are enough to get started.</p>
        <a class="button light" href="plant-care/kitchen-garden.html"
          >Read the growing guide <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="hofer-slide-media">
        <img src="img/site/garden-hero.jpg" alt="" fetchpriority="high" />
      </div>
    </div>
    <!-- #endregion -->
    <!-- #region Hero slide 2 -->
    <div
      class="hofer-slide"
      role="group"
      aria-roledescription="slide"
      aria-label="2 of 3"
      data-hero-slide
      hidden
    >
      <div class="hofer-slide-copy">
        <p class="eyebrow">AT THE TABLE</p>
        <h2>Something fresh for the table.</h2>
        <p>Put ripe tomatoes and fresh basil to work on a simple lunch.</p>
        <a class="button light" href="recipes/tomato-toast.html"
          >Make tomato &amp; herb toast <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="hofer-slide-media">
        <img src="img/recipes/tomato-toast.jpg" alt="" loading="eager" />
      </div>
    </div>
    <!-- #endregion -->
    <!-- #region Hero slide 3 -->
    <div
      class="hofer-slide"
      role="group"
      aria-roledescription="slide"
      aria-label="3 of 3"
      data-hero-slide
      hidden
    >
      <div class="hofer-slide-copy">
        <p class="eyebrow">THE PROJECT JOURNAL</p>
        <h2>A season in the making.</h2>
        <p>Follow the garden ideas we’re working on next.</p>
        <a class="button light" href="projects/upcoming-project.html"
          >See what’s taking shape <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="hofer-slide-media">
        <img
          src="img/library/seedlings-in-pots.jpg"
          alt="Young plants growing in individual pots"
          loading="eager"
        />
      </div>
    </div>
    <!-- #endregion -->
  </div>
  <!-- #region Carousel controls -->
  <div class="hofer-hero-controls" data-hero-controls hidden>
    <button
      type="button"
      aria-label="Previous slide"
      aria-controls="hofer-slides"
      data-hero-prev
    >
      <span aria-hidden="true">←</span>
    </button>
    <button
      type="button"
      aria-label="Slide 1: in the garden"
      aria-controls="hofer-slides"
      data-hero-dot
      aria-current="true"
    >
      1
    </button>
    <button
      type="button"
      aria-label="Slide 2: at the table"
      aria-controls="hofer-slides"
      data-hero-dot
    >
      2
    </button>
    <button
      type="button"
      aria-label="Slide 3: the project journal"
      aria-controls="hofer-slides"
      data-hero-dot
    >
      3
    </button>
    <button
      type="button"
      aria-label="Next slide"
      aria-controls="hofer-slides"
      data-hero-next
    >
      <span aria-hidden="true">→</span>
    </button>
    <button
      type="button"
      class="hofer-hero-rotation"
      aria-controls="hofer-slides"
      data-hero-rotation
    >
      Pause
    </button>
  </div>
  <!-- #endregion -->
</section>
```

---

## Seasonal introduction

Homepage strip below the carousel. Meet Alaina remains a plain link.

```html
<div class="season-strip">
  <span>
    A slower pace.
    <br />
    <em>A fuller life.</em>
  </span>
  <p>
    From the dirt under your fingernails to the table you eat at, a homegrown
    life is within reach.
  </p>
  <a href="about/our-story.html">
    Meet Alaina
    <span aria-hidden="true">↗</span>
  </a>
</div>
```

---

## Discovery: Farm, Table, Garden

Three image cards with the original eyebrow/title treatment. Preserve the small text and large card titles.

```html
<section
  id="discovery"
  class="discovery section"
  aria-labelledby="discovery-title"
>
  <div id="discovery-heading" class="browse-heading">
    <p class="eyebrow">A HOMEGROWN LIFE</p>
    <h2 id="discovery-title">Plant it. Grow it. Cook it.</h2>
    <p>
      Find practical guides, fresh recipes, and a little help getting started.
    </p>
  </div>
  <div id="discovery-cards" class="category-grid">
    <a
      id="farm-discovery"
      class="category-tile"
      href="plant-care/farm-landing.html"
    >
      <div class="category-image">
        <img
          src="img/library/farmers-market-vegetables.jpg"
          alt="Farmers market baskets filled with broccoli, carrots, beans, and other fresh vegetables"
          loading="lazy"
        />
      </div>
      <div class="category-copy">
        <p class="eyebrow">FROM THE</p>
        <h3>Farm</h3>
      </div>
    </a>
    <a
      id="table-discovery"
      class="category-tile"
      href="recipes/table-landing.html"
    >
      <div class="category-image">
        <img
          src="img/library/fresh-herbs-on-cutting-board.jpg"
          alt="Fresh herbs, a knife, garlic, and shallots on a wooden cutting board"
          loading="lazy"
        />
      </div>
      <div class="category-copy">
        <p class="eyebrow">TO THE</p>
        <h3>Table</h3>
      </div>
    </a>
    <a
      id="garden-discovery"
      class="category-tile"
      href="plant-care/kitchen-garden.html"
    >
      <div class="category-image">
        <img
          src="img/library/sunlit-seedling.jpg"
          alt="A young seedling growing in a sunlit pot"
          loading="lazy"
        />
      </div>
      <div class="category-copy">
        <p class="eyebrow">AND BACK INTO YOUR</p>
        <h3>Garden</h3>
      </div>
    </a>
  </div>
</section>
```

---

## Featured guides and recipe

Optional homepage features. Copy or reorder a complete Featured card region; each card has one destination link.

```html
<section class="seasonal-browse section" aria-labelledby="seasonal-title">
  <div class="editorial-heading">
    <h2 id="seasonal-title">Good things start here.</h2>
    <span class="editorial-rule" aria-hidden="true"></span>
    <a href="plant-care/farm-landing.html">All growing guides</a>
  </div>
  <!--
    FEATURED CARDS: each article below is one complete clickable card.
    To swap a feature, update its single href, image src and alt text,
    eyebrow, h3 title, description, and the final link-style span.
    Keep each title ID unique and matched to its aria-labelledby.
    Copy or move an entire Featured card region to add or reorder cards.
    To hide this optional section, add hidden to the opening section tag.
  -->
  <div class="grower-grid">
    <!-- #region Featured card 1 -->
    <article>
      <a
        class="grower-card"
        href="plant-care/kitchen-garden.html"
        aria-labelledby="featured-card-1-title"
      >
        <div class="grower-image">
          <img
            src="img/library/young-seedling-trays.jpg"
            alt="Fresh green seedlings growing in trays"
            loading="lazy"
          />
        </div>
        <p class="eyebrow">YOUR FIRST GROWING SEASON</p>
        <h3 id="featured-card-1-title">A kitchen garden of your own</h3>
        <p>A sunny corner, a few good plants, and a place to begin.</p>
        <span class="grower-link">Start your garden</span>
      </a>
    </article>
    <!-- #endregion -->
    <!-- #region Featured card 2 -->
    <article>
      <a
        class="grower-card"
        href="plant-care/tomatoes.html"
        aria-labelledby="featured-card-2-title"
      >
        <div class="grower-image">
          <img
            src="img/plants/tomatoes.jpg"
            alt="Freshly picked tomatoes"
            loading="lazy"
          />
        </div>
        <p class="eyebrow">GROW SOMETHING YOU LOVE</p>
        <h3 id="featured-card-2-title">Make room for tomatoes</h3>
        <p>Sunshine, steady watering, and a little support go a long way.</p>
        <span class="grower-link">Read the tomato guide</span>
      </a>
    </article>
    <!-- #endregion -->
    <!-- #region Featured card 3 -->
    <article>
      <a
        class="grower-card"
        href="recipes/herb-butter.html"
        aria-labelledby="featured-card-3-title"
      >
        <div class="grower-image">
          <img
            src="img/library/assorted-fresh-herbs.jpg"
            alt="Fresh parsley, chives, rosemary, and dill arranged on a dark surface"
            loading="lazy"
          />
        </div>
        <p class="eyebrow">BRING THE GARDEN INSIDE</p>
        <h3 id="featured-card-3-title">A handful of herbs, a little magic</h3>
        <p>Turn a small harvest into lemon and garden herb butter.</p>
        <span class="grower-link">Make the recipe</span>
      </a>
    </article>
    <!-- #endregion -->
  </div>
</section>
```

---

## Short Alaina welcome

Homepage preview with a plain Meet Alaina link to the full story.

```html
<section class="about-section" id="about">
  <div class="about-image">
    <img
      src="img/site/alaina-profile.jpg"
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
      Hofer Haus is born out of a love for the garden, the kitchen, and the simple
      pleasures of good, real food.
    </p>
    <p>Come for a recipe. Stay for the next little project.</p>
    <span class="signature">Alaina</span>
    <a class="text-link" href="about/our-story.html">
      Meet Alaina <span aria-hidden="true">↗</span>
    </a>
  </div>
</section>
```

---

## Projects preview

One fully clickable homepage card that opens the Projects landing page.

```html
<section class="section" aria-labelledby="projects-preview-title">
  <a
    class="project-preview-card"
    href="projects/projects-landing.html"
    aria-labelledby="projects-preview-title"
  >
    <div class="project-preview-image">
      <img
        src="img/library/tools-and-wheelbarrow.jpg"
        alt="Garden tools and a wheelbarrow ready for the next project"
        loading="lazy"
      />
    </div>
    <div class="project-preview-copy">
      <p class="eyebrow">THE PROJECT JOURNAL</p>
      <h2 id="projects-preview-title">See what we're working on.</h2>
      <p>
        Follow our current projects and the ideas taking shape for next season.
      </p>
      <span class="text-link"
        >Explore our projects <span aria-hidden="true">&#8599;</span></span
      >
    </div>
  </a>
</section>
```

---

## Growing guides landing section

Moved from the homepage to Growing Guides. For a landing page, use `<main class="section">` around this block to give the two-column layout enough width.

```html
<section id="garden" aria-labelledby="growing-guides-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">A LITTLE DIRT DOES WONDERS</p>
      <h2 id="growing-guides-title">Good things take growing.</h2>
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
        <span>START HERE</span>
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

## Recipe cards

Moved to the Recipes landing page. All three cards are fully clickable and retain the View Recipe cue. Use within `<main class="section">`.

```html
<section class="table-section" id="table" aria-labelledby="recipes-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">FRESH FROM THE GARDEN</p>
      <h2 id="recipes-title">Something lovely for the table.</h2>
    </div>
    <p>
      Simple ingredients. Seasonal pleasures.
      <br />
      Recipes worth making again.
    </p>
  </div>
  <!-- To swap a recipe, edit its single href, image and alt text, category, time, title, and description. -->
  <div class="recipe-grid">
    <!-- #region Recipe card 1 -->
    <article class="recipe-card">
      <a
        class="recipe-card-link"
        href="recipes/tomato-toast.html"
        aria-labelledby="recipe-card-1-title"
      >
        <div class="recipe-image">
          <img
            src="img/recipes/tomato-toast.jpg"
            alt="Rustic toast topped with fresh ingredients"
            loading="lazy"
          />
          <span>VIEW RECIPE ↗</span>
        </div>
        <div class="card-meta">
          THE EVERYDAY TABLE
          <span>15 MIN</span>
        </div>
        <h3 id="recipe-card-1-title">Garden tomato & herb toast</h3>
        <p>A very good reason to keep basil by the door.</p>
      </a>
    </article>
    <!-- #endregion -->
    <!-- #region Recipe card 2 -->
    <article class="recipe-card">
      <a
        class="recipe-card-link"
        href="recipes/herb-butter.html"
        aria-labelledby="recipe-card-2-title"
      >
        <div class="recipe-image">
          <img
            src="img/recipes/herb-butter.jpg"
            alt="Fresh ingredients and herbs on a kitchen worktop"
            loading="lazy"
          />
          <span>VIEW RECIPE ↗</span>
        </div>
        <div class="card-meta">
          LITTLE KITCHEN LUXURIES
          <span>10 MIN</span>
        </div>
        <h3 id="recipe-card-2-title">Lemon & garden herb butter</h3>
        <p>Turn a handful of herbs into something special.</p>
      </a>
    </article>
    <!-- #endregion -->
    <!-- #region Recipe card 3 -->
    <article class="recipe-card">
      <a
        class="recipe-card-link"
        href="recipes/green-salad.html"
        aria-labelledby="recipe-card-3-title"
      >
        <div class="recipe-image">
          <img
            src="img/recipes/green-salad.jpg"
            alt="Colorful fresh vegetable salad in a bowl"
            loading="lazy"
          />
          <span>VIEW RECIPE ↗</span>
        </div>
        <div class="card-meta">
          GATHER & SHARE
          <span>20 MIN</span>
        </div>
        <h3 id="recipe-card-3-title">The just-picked green salad</h3>
        <p>A little crunch, a bright dressing, a fresh start.</p>
      </a>
    </article>
    <!-- #endregion -->
  </div>
</section>
```

---

## Shop categories

Moved to the Shop landing page. Each card is fully clickable. Keep essentials and favorites links elsewhere on that landing page.

```html
<section id="shop" aria-labelledby="shop-categories-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">A LITTLE HELP FROM FRIENDS</p>
      <h2 id="shop-categories-title">
        Tools, seeds, and a few favorite things.
      </h2>
    </div>
    <span class="section-note">SHOP ALAINA'S PICKS</span>
  </div>
  <!-- To swap a category, update its single href, image and alt text, title, description, and Explore label. -->
  <div class="shop-grid">
    <!-- #region Shop card 1 -->
    <article class="shop-card">
      <a
        class="shop-card-link"
        href="shop/herbs.html"
        aria-labelledby="shop-card-1-title"
      >
        <div class="shop-card-image">
          <img
            src="img/plants/basil.jpg"
            alt="Fresh green basil leaves"
            loading="lazy"
          />
        </div>
        <h3 id="shop-card-1-title">Herbs</h3>
        <p>Fresh, fragrant, and easy to grow.</p>
        <span class="text-link">Explore herbs</span>
      </a>
    </article>
    <!-- #endregion -->

    <!-- #region Shop card 2 -->
    <article class="shop-card">
      <a
        class="shop-card-link"
        href="shop/vegetables.html"
        aria-labelledby="shop-card-2-title"
      >
        <div class="shop-card-image">
          <img
            src="img/library/vegetable-basket-on-grass.jpg"
            alt="A harvest basket of fresh vegetables and flowers on the grass"
            loading="lazy"
          />
        </div>
        <h3 id="shop-card-2-title">Vegetables</h3>
        <p>From the first seed to the last bite.</p>
        <span class="text-link">Explore vegetables</span>
      </a>
    </article>
    <!-- #endregion -->

    <!-- #region Shop card 3 -->
    <article class="shop-card">
      <a
        class="shop-card-link"
        href="shop/perennials.html"
        aria-labelledby="shop-card-3-title"
      >
        <div class="shop-card-image">
          <img
            src="img/library/lavender-garden-path.jpg"
            alt="Lavender and perennial flowers bordering a garden path"
            loading="lazy"
          />
        </div>
        <h3 id="shop-card-3-title">Perennials</h3>
        <p>Plants that come back year after year.</p>
        <span class="text-link">Explore perennials</span>
      </a>
    </article>
    <!-- #endregion -->
  </div>
</section>
```

---

## Full Our Story introduction

Use on the Our Story page rather than duplicating this full copy on the homepage. Review the existing sample notice before launch.

```html
<section class="about-section" id="about">
  <div class="about-image">
    <img
      src="img/site/alaina-profile.jpg"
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
      Hofer Haus is born out of a love for the garden, the kitchen, and the simple
      pleasures of good, real food. I wanted to start a place where I could
      share my love for organic gardening, and home-made cooking with others who
      are looking for a reminder of the good things in life.
    </p>
    <p>Come for a recipe. Stay for the next little project.</p>
    <span class="signature">Alaina</span>
    <small>Introducing a new lifestyle concept · Sample welcome</small>
  </div>
</section>
```

---

## Project journal

Current and upcoming project details belong on the Projects landing page. Check titles and descriptions against the linked articles; refresh seasonal wording as needed.

```html
<section class="journal-section" id="journal">
  <div class="section-heading">
    <div>
      <p class="eyebrow">NOTES FROM Hofer Haus</p>
      <h2>A season in the making.</h2>
    </div>
    <span class="section-note">THE PROJECT JOURNAL</span>
  </div>
  <div class="journal-grid">
    <article>
      <span class="journal-type">CURRENT PROJECT</span>
      <h3>
        Our recipe book,
        <br />
        one page at a time.
      </h3>
      <p>
        Curating our favorite recipes, all inspired by our garden. A few pages
        are ready to share, and more are on the way.
      </p>
      <a class="text-link" href="projects/current-project.html">
        Read our journal
        <span>↗</span>
      </a>
    </article>
    <article>
      <span class="journal-type">ON THE HORIZON</span>
      <h3>
        Making room for
        <br />
        the next season.
      </h3>
      <p>
        As winter fast approaches, we are in the planning stages for our next
        garden project. Stay tuned for a few new ideas, and follow along as we
        turn our space into something living and full.
      </p>
      <a class="text-link" href="projects/upcoming-project.html">
        See what's taking shape
        <span>↗</span>
      </a>
    </article>
  </div>
</section>
```

---

## Watch & Learn callout

Use on relevant landing/guide pages. This opens the Watch & Grow page; a direct official YouTube link can be added once available.

```html
<section class="learning-callout" aria-labelledby="learning-title">
  <p class="eyebrow">KEEP LEARNING</p>
  <h2 id="learning-title">Watch &amp; Learn</h2>
  <p>Explore garden tours, plant care, and growing inspiration with Alaina.</p>
  <a class="text-link" href="watch/watch-and-grow.html">
    Explore Watch &amp; Learn <span aria-hidden="true">&#8599;</span>
  </a>
</section>
```

---

## Article page

Complete main layout from the green-salad article. Replace the recipe content when adapting it. Paths below are normalized for a root-level page.

```html
<main id="main-content" class="article-page">
  <!-- Breadcrumbs: links back to the homepage and this article category. -->
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="index.html">Home</a>
    <span>/</span>
    <a href="recipes/table-landing.html">At the table</a>
  </nav>
  <!-- Article: the full recipe, growing guide, or project story. -->
  <article>
    <!-- Article heading: the title, category, and byline. -->
    <header class="article-heading">
      <p class="eyebrow">SAMPLE RECIPE · 20 MINUTES · SERVES 4</p>
      <h1>The just-picked green salad</h1>
      <p class="article-byline">Hofer Haus · Concept preview</p>
    </header>
    <!-- Article body: the main text, instructions, and lists. -->
    <div class="article-body">
      <p>A flexible bowl for whatever is fresh, crisp, and ready to gather.</p>
      <!-- Article topic: Gather. -->
      <h2>Gather</h2>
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
      <!-- Article topic: Make it. -->
      <h2>Make it</h2>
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
    <!-- Article actions: return to the category or print this page. -->
    <div class="article-actions">
      <a class="text-link" href="recipes/table-landing.html">
        Back to at the table
        <span aria-hidden="true">&#8599;</span>
      </a>
      <button class="text-link print-button" type="button">
        Print this page
      </button>
    </div>
  </article>
  <!-- Keep exploring: links to related growing guides and stories. -->
  <aside class="related-stories" aria-label="More from Hofer Haus">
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

## Footer

Current minimal footer. Keep the copyright owner wording consistent across pages and update the year when appropriate.

```html
<footer>
  <a class="footer-logo" href="index.html">Hofer Haus</a>
  <p>A homegrown life, one season at a time.</p>
  <p class="footer-copyright"><small>&copy; 2026 Hofer Haus</small></p>
</footer>
```

---

## One dropdown

Example from the live navigation. Put inside `<nav id="navigation">`; do not nest dropdowns.

```html
<div class="nav-dropdown">
  <div class="nav-dropdown-heading">
    <a class="nav-dropdown-link" href="plant-care/farm-landing.html"
      >Gardening Help</a
    >
    <button
      class="nav-dropdown-toggle"
      type="button"
      aria-label="Toggle Gardening Help menu"
      aria-expanded="false"
      aria-controls="nav-gardening-submenu"
    >
      <span aria-hidden="true">&#8964;</span>
    </button>
  </div>
  <div id="nav-gardening-submenu" class="nav-submenu mega-menu" hidden>
    <div class="menu-column">
      <p>Search by Plant</p>
      <a href="plant-care/tomatoes.html">Tomatoes</a>
      <a href="plant-care/basil.html">Basil & herbs</a>
    </div>

    <div class="menu-column">
      <p>Find your beginning</p>
      <a href="plant-care/kitchen-garden.html"> Start a kitchen garden </a>
      <a href="plant-care/basil.html">Grow in a pot</a>
      <a href="plant-care/farm-landing.html">All growing guides</a>
    </div>

    <div class="menu-column">
      <p>From garden to table</p>
      <a href="recipes/tomato-toast.html">Put your tomatoes to work</a>
      <a href="recipes/herb-butter.html"> Make the most of fresh herbs </a>
    </div>
  </div>
</div>
```

---

## New landing-page main

Use instead of an existing main; add a shared header and footer outside it. The wide section class accommodates card grids.

```html
<main class="section">
  <div class="landing-intro">
    <h1>Section name</h1>
    <p>A short introduction to this page.</p>
  </div>
  <!-- Add the relevant reusable blocks here. -->
</main>
```

---
