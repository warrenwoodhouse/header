# Header Plugin
Plugin by [Warren Woodhouse](https://warrenwoodhouse.github.io/).

This plugin adds a branded header that stays at the top of the page while you scroll. It displays the Warren Woodhouse logo, an optional project logo, the page title, and a dropdown populated from the Creations list on the [homepage](https://warrenwoodhouse.github.io/#creations).

You can support me by subscribing to my YouTube channel by [CLICKING HERE](https://youtube.com/user/warrenwoodhouse).

# Pages
* [Demo](https://warrenwoodhouse.github.io/header/demo)

# Installation Instructions
1. Copy this template to your own GitHub repository.
2. Replace `logo.png` with your own branding logo.
3. Add project logos in `logos/` using the `logos-<brand>.png` naming pattern.
4. Include the following code at the top of the `<body>` section of each page:

```
<body>
<!-- Header Plugin -->
<!-- Author: Warren Woodhouse - github.com/warrenwoodhouse -->
<!-- Documentation & Embed URL: warrenwoodhouse.github.io/header -->
<script src="https://warrenwoodhouse.github.io/header/plugin.js"></script>
<site-header data-brand="your-brand"></site-header>
```

The header uses the page's `<title>` automatically. Set `data-brand` to the project logo's name without the `logos-` prefix; omit it if you do not want a project logo. The dropdown stays in sync with the links under `#creations` on the homepage.

# Other Cool Projects
[CLICK HERE](https://warrenwoodhouse.github.io/#creations) to see more cool creations and projects by me.

# Copyright
&copy;2026 [Warren Woodhouse](https://warrenwoodhouse.github.io/).
