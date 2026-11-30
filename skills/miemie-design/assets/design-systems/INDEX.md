# Design systems

Bundled brand packages from OpenDesign. Per system: `USAGE.md` (read order), `DESIGN.md`
(visual intent, constraints, anti-patterns), `tokens.css` / `tailwind-v4.css`
(copyable tokens), `design-tokens.json` (machine tree), `manifest.json` (metadata).

Pick by intent, then read `USAGE.md` and `DESIGN.md` before writing any markup, and copy the
tokens into `:root` instead of inventing values.

| id | name | category | suggested craft | what it looks like |
|---|---|---|---|---|
| `claude` | Claude (Anthropic) | AI & LLM | color, accessibility-baseline | Anthropic's AI assistant. Warm terracotta accent, clean editorial layout. |
| `cohere` | Cohere | AI & LLM | color, accessibility-baseline | Enterprise AI platform. Vibrant gradients, data-rich dashboard aesthetic. |
| `elevenlabs` | ElevenLabs | AI & LLM | color, accessibility-baseline | AI voice platform. Dark cinematic UI, audio-waveform aesthetics. |
| `huggingface` | Hugging Face | AI & LLM | color, accessibility-baseline | ML community hub. Sunny yellow accent, monospace identity, cheerful and dense. |
| `minimax` | MiniMax | AI & LLM | color, accessibility-baseline | AI model provider. Bold dark interface with neon accents. |
| `mistral-ai` | Mistral AI | AI & LLM | color, accessibility-baseline | Open-weight LLM provider. French-engineered minimalism, purple-toned. |
| `ollama` | Ollama | AI & LLM | color, accessibility-baseline | Run LLMs locally. Terminal-first, monochrome simplicity. |
| `openai` | OpenAI | AI & LLM | color, accessibility-baseline | Calm, near-monochrome system anchored in deep teal-black with generous white space and editorial typography. |
| `opencode-ai` | OpenCode | AI & LLM | color, accessibility-baseline | AI coding platform. Developer-centric dark theme. |
| `perplexity` | Perplexity AI | AI & LLM | color, accessibility-baseline | Conversational AI search engine. Deep-dark canvas, sharp typography, single violet accent, dense information hierarchy. |
| `replicate` | Replicate | AI & LLM | color, accessibility-baseline | Run ML models via API. Clean white canvas, code-forward. |
| `runwayml` | Runway | AI & LLM | color, accessibility-baseline | AI video generation. Cinematic dark UI, media-rich layout. |
| `together-ai` | Together AI | AI & LLM | color, accessibility-baseline | Open-source AI infrastructure. Technical, blueprint-style design. |
| `voltagent` | VoltAgent | AI & LLM | color, accessibility-baseline | AI agent framework. Void-black canvas, emerald accent, terminal-native. |
| `x-ai` | xAI | AI & LLM | color, accessibility-baseline | Elon Musk's AI lab. Stark monochrome, futuristic minimalism. |
| `bmw` | BMW | Automotive | color, accessibility-baseline | Luxury automotive. Dark premium surfaces, precise German engineering aesthetic. |
| `bmw-m` | BMW M | Automotive | color, accessibility-baseline | Motorsport performance sub-brand. Near-black cockpit surfaces, BMW M tricolor accents, sharp engineering geometry. |
| `bugatti` | Bugatti | Automotive | color, accessibility-baseline | Hypercar brand. Cinema-black canvas, monochrome austerity, monumental display type. |
| `ferrari` | Ferrari | Automotive | color, accessibility-baseline | Luxury automotive. Chiaroscuro editorial, Ferrari Red accents, cinematic black. |
| `lamborghini` | Lamborghini | Automotive | color, accessibility-baseline | Supercar brand. True black surfaces, gold accents, dramatic uppercase typography. |
| `renault` | Renault | Automotive | color, accessibility-baseline | French automotive. Vibrant aurora gradients, NouvelR typography, bold energy. |
| `tesla` | Tesla | Automotive | color, accessibility-baseline | Electric automotive. Radical subtraction, full-viewport photography, near-zero UI. |
| `cisco` | Cisco | Backend & Data | color, accessibility-baseline | Enterprise infrastructure brand. Dark trust surfaces, Cisco Blue signal, technical clarity. |
| `clickhouse` | ClickHouse | Backend & Data | color, accessibility-baseline | Fast analytics database. Yellow-accented, technical documentation style. |
| `composio` | Composio | Backend & Data | color, accessibility-baseline | Tool integration platform. Modern dark with colorful integration icons. |
| `hashicorp` | HashiCorp | Backend & Data | color, accessibility-baseline | Infrastructure automation. Enterprise-clean, black and white. |
| `mongodb` | MongoDB | Backend & Data | color, accessibility-baseline | Document database. Green leaf branding, developer documentation focus. |
| `posthog` | PostHog | Backend & Data | color, accessibility-baseline | Product analytics. Playful hedgehog branding, developer-friendly dark UI. |
| `sanity` | Sanity | Backend & Data | color, accessibility-baseline | Headless CMS. Red accent, content-first editorial layout. |
| `sentry` | Sentry | Backend & Data | color, accessibility-baseline | Error monitoring. Dark dashboard, data-dense, pink-purple accent. |
| `supabase` | Supabase | Backend & Data | color, accessibility-baseline | Open-source Firebase alternative. Dark emerald theme, code-first. |
| `bold` | Bold | Bold & Expressive | color, accessibility-baseline | Strong visual presence with heavyweight typography, high-contrast colors, and commanding layouts. |
| `brutalism` | Brutalism | Bold & Expressive | color, accessibility-baseline | Raw, anti-design aesthetic inspired by concrete architecture with unadorned elements, jarring layouts, and functional minimalism. |
| `colorful` | Colorful | Bold & Expressive | color, accessibility-baseline | Vibrant, high-contrast palettes and gradients for engaging, memorable, and modern user experiences. |
| `dramatic` | Dramatic | Bold & Expressive | color, accessibility-baseline | High-contrast, theatrical design with bold layouts, immersive visuals, and unconventional compositions that command attention. |
| `energetic` | Energetic | Bold & Expressive | color, accessibility-baseline | Dynamic, vibrant style with thick borders, geometric shapes, high-contrast colors, and expressive typography conveying motion and vitality. |
| `expressive` | Expressive | Bold & Expressive | color, accessibility-baseline | Vibrant, personality-driven design with bold colors, playful graphics, and dynamic layouts that balance creativity with structure. |
| `neobrutalism` | Neobrutalism | Bold & Expressive | color, accessibility-baseline | Modern take on brutalism with bold borders, vivid accent colors, and raw, high-contrast layouts on warm surfaces. |
| `vibrant` | Vibrant | Bold & Expressive | color, accessibility-baseline | Lively, colorful design with bold playful typography, warm accents, and dynamic visual energy. |
| `artistic` | Artistic | Creative & Artistic | color, accessibility-baseline | High-contrast, expressive style with creative typography and bold color choices for visually striking interfaces. |
| `cafe` | Cafe | Creative & Artistic | color, accessibility-baseline | Cozy cafe-inspired interface with warm tones, soft typography, and clean layouts for a relaxed browsing experience. |
| `cosmic` | Cosmic | Creative & Artistic | color, accessibility-baseline | Futuristic sci-fi aesthetic with dark themes, vibrant neon accents, and immersive spatial elements. |
| `creative` | Creative | Creative & Artistic | color, accessibility-baseline | Playful, character-driven design with expressive typography and bold graphics for landing pages and creative projects. |
| `doodle` | Doodle | Creative & Artistic | color, accessibility-baseline | Hand-drawn, sketch-like style with doodles, handwritten fonts, and imperfect lines for a playful, informal feel. |
| `editorial` | Editorial | Creative & Artistic | color, accessibility-baseline | Magazine-inspired editorial layout with refined serif typography, structured grids, and elegant reading experiences. |
| `fantasy` | Fantasy | Creative & Artistic | color, accessibility-baseline | Game-inspired fantasy aesthetic with bold, premium visuals, rich color palettes, and immersive thematic elements. |
| `friendly` | Friendly | Creative & Artistic | color, accessibility-baseline | Approachable, intuitive design with rounded elements, ample whitespace, and soft pastel color palettes. |
| `lingo` | Lingo | Creative & Artistic | color, accessibility-baseline | Playful, minimal design with bright colors, rounded shapes, tactile 3D borders, and friendly illustrations for approachable interfaces. |
| `publication` | Publication | Creative & Artistic | color, accessibility-baseline | Print-inspired visual language for books, magazines, and reports with editorial grids and expressive typography. |
| `storytelling` | Storytelling | Creative & Artistic | color, accessibility-baseline | Narrative-driven design using visuals, copy, and interaction to guide users through engaging, emotionally resonant journeys. |
| `airtable` | Airtable | Design & Creative | color, accessibility-baseline | Spreadsheet-database hybrid. Colorful, friendly, structured data aesthetic. |
| `canva` | Canva | Design & Creative | color, accessibility-baseline | Visual creation platform. Vivid purple-blue gradient, generous spacing, friendly geometry. |
| `clay` | Clay | Design & Creative | color, accessibility-baseline | Creative agency. Organic shapes, soft gradients, art-directed layout. |
| `figma` | Figma | Design & Creative | color, accessibility-baseline | Collaborative design tool. Vibrant multi-color, playful yet professional. |
| `framer` | Framer | Design & Creative | color, accessibility-baseline | Website builder. Bold black and blue, motion-first, design-forward. |
| `miro` | Miro | Design & Creative | color, accessibility-baseline | Visual collaboration. Bright yellow accent, infinite canvas aesthetic. |
| `webflow` | Webflow | Design & Creative | color, accessibility-baseline | Visual web builder. Blue-accented, polished marketing site aesthetic. |
| `cloudflare-kumo` | Cloudflare Kumo UI | Developer Tools | color, accessibility-baseline | A compact, semantic component language for modern web applications: layered neutral surfaces, precise Inter typography, accessible controls, automatic light/dark color roles, and task-appropriate chart palettes. |
| `cursor` | Cursor | Developer Tools | color, accessibility-baseline | AI-first code editor. Sleek dark interface, gradient accents. |
| `expo` | Expo | Developer Tools | color, accessibility-baseline | React Native platform. Dark theme, tight letter-spacing, code-centric. |
| `github` | GitHub | Developer Tools | color, accessibility-baseline | Code-forward platform. Functional density, blue-on-white precision, Primer foundations. |
| `lovable` | Lovable | Developer Tools | color, accessibility-baseline | AI full-stack builder. Playful gradients, friendly dev aesthetic. |
| `mission-control` | Mission Control Design System | Developer Tools | color, accessibility-baseline | Space/aerospace mission monitoring. Dark command center, amber telemetry, monospace precision. Functional clarity above all else. |
| `raycast` | Raycast | Developer Tools | color, accessibility-baseline | Productivity launcher. Sleek dark chrome, vibrant gradient accents. |
| `superhuman` | Superhuman | Developer Tools | color, accessibility-baseline | Fast email client. Premium dark UI, keyboard-first, purple glow. |
| `vercel` | Vercel | Developer Tools | color, accessibility-baseline | Frontend deployment. Black and white precision, Geist font. |
| `warp` | Warp | Developer Tools | color, accessibility-baseline | Modern terminal. Dark IDE-like interface, block-based command UI. |
| `airbnb` | Airbnb | E-Commerce & Retail | color, accessibility-baseline | Travel marketplace. Warm coral accent, photography-driven, rounded UI. |
| `meta` | Meta (Store) | E-Commerce & Retail | color, accessibility-baseline | Tech retail store. Photography-first, binary light/dark surfaces, Meta Blue CTAs. |
| `nike` | Nike | E-Commerce & Retail | color, accessibility-baseline | Athletic retail. Monochrome UI, massive uppercase type, full-bleed photography. |
| `shopify` | Shopify | E-Commerce & Retail | color, accessibility-baseline | E-commerce platform. Dark-first cinematic, neon green accent, ultra-light type. |
| `starbucks` | Starbucks | E-Commerce & Retail | color, accessibility-baseline | Global coffee retail brand. Four-tier green system, warm cream canvas, full-pill buttons. |
| `atelier-zero` | Atelier Zero | Editorial · Studio | color, accessibility-baseline | A magazine-grade, collage-driven visual system: warm paper canvas, surreal |
| `urdu` | Urdu Modern (Indus Script System) | Editorial / Personal / Publication | color, accessibility-baseline |  |
| `kami` | kami (紙 / 纸) | Editorial & Print | color, accessibility-baseline | Editorial paper system: warm parchment canvas, ink-blue accent, serif-led hierarchy. Built for resumes, one-pagers, white papers, portfolios, slide decks — anything that should feel like high-quality print rather than UI. Multilingual by design (EN · zh-CN · ja). |
| `binance` | Binance.US | Fintech & Crypto | color, accessibility-baseline | Crypto exchange. Bold yellow accent on monochrome, trading-floor urgency. |
| `coinbase` | Coinbase | Fintech & Crypto | color, accessibility-baseline | Crypto exchange. Clean blue identity, trust-focused, institutional feel. |
| `kraken` | Kraken | Fintech & Crypto | color, accessibility-baseline | Crypto trading. Purple-accented dark UI, data-dense dashboards. |
| `mastercard` | Mastercard | Fintech & Crypto | color, accessibility-baseline | Global payments network. Warm cream canvas, orbital pill shapes, editorial warmth. |
| `revolut` | Revolut | Fintech & Crypto | color, accessibility-baseline | Digital banking. Sleek dark interface, gradient cards, fintech precision. |
| `stripe` | Stripe | Fintech & Crypto | color, accessibility-baseline | Payment infrastructure. Signature purple gradients, weight-300 elegance. |
| `wise` | Wise | Fintech & Crypto | color, accessibility-baseline | Money transfer. Bright green accent, friendly and clear. |
| `bento` | Bento | Layout & Structure | color, accessibility-baseline | Modular grid layout with card-like blocks, clear hierarchy, soft spacing, and subtle visual contrast for organized, scannable interfaces. |
| `levels` | Levels | Layout & Structure | color, accessibility-baseline | Conversion-focused design that removes friction and guides users toward action through clarity, trust, and speed. |
| `perspective` | Perspective | Layout & Structure | color, accessibility-baseline | Spatial depth design with isometric views, vanishing points, and layered elements that guide attention through 3D-like realism. |
| `spacious` | Spacious | Layout & Structure | color, accessibility-baseline | Generous whitespace, consistent padding, and grid-based layouts for clean, readable, and breathing interfaces. |
| `apple` | Apple | Media & Consumer | color, accessibility-baseline | Consumer electronics. Premium white space, SF Pro, cinematic imagery. |
| `ibm` | IBM | Media & Consumer | color, accessibility-baseline | Enterprise technology. Carbon design system, structured blue palette. |
| `nvidia` | NVIDIA | Media & Consumer | color, accessibility-baseline | GPU computing. Green-black energy, technical power aesthetic. |
| `pinterest` | Pinterest | Media & Consumer | color, accessibility-baseline | Visual discovery. Red accent, masonry grid, image-first. |
| `playstation` | PlayStation | Media & Consumer | color, accessibility-baseline | Gaming console retail. Three-surface channel layout, quiet-authority display type, cyan hover-scale. |
| `spacex` | SpaceX | Media & Consumer | color, accessibility-baseline | Space technology. Stark black and white, full-bleed imagery, futuristic. |
| `spotify` | Spotify | Media & Consumer | color, accessibility-baseline | Music streaming. Vibrant green on dark, bold type, album-art-driven. |
| `theverge` | The Verge | Media & Consumer | color, accessibility-baseline | Tech editorial media. Acid-mint and ultraviolet accents, Manuka display, rave-flyer story tiles. |
| `uber` | Uber | Media & Consumer | color, accessibility-baseline | Mobility platform. Bold black and white, tight type, urban energy. |
| `vodafone` | Vodafone | Media & Consumer | color, accessibility-baseline | Global telecom brand. Monumental uppercase display, Vodafone Red chapter bands. |
| `wired` | WIRED | Media & Consumer | color, accessibility-baseline | Tech magazine. Paper-white broadsheet density, custom serif display, mono kickers, ink-blue links. |
| `xiaohongshu` | Xiaohongshu | Media & Consumer | color, accessibility-baseline | Lifestyle UGC social platform. Singular brand red, generous radius, content-first. |
| `clean` | Clean | Modern & Minimal | color, accessibility-baseline | Simplicity-focused design with ample whitespace, legible typography, and a limited color palette to reduce visual clutter. |
| `contemporary` | Contemporary | Modern & Minimal | color, accessibility-baseline | Current-era minimalist design with bento grids, dark mode support, and high-performance accessible layouts. |
| `flat` | Flat | Modern & Minimal | color, accessibility-baseline | Two-dimensional minimalist style with vibrant colors, clean typography, and no 3D effects for fast, user-friendly interfaces. |
| `minimal` | Minimal | Modern & Minimal | color, accessibility-baseline | Stripped-back design emphasizing whitespace, clean typography, and restrained color for maximum clarity and focus. |
| `modern` | Modern | Modern & Minimal | color, accessibility-baseline | Contemporary editorial style with serif typography, minimal palettes, and clean layouts for polished digital products. |
| `mono` | Mono | Modern & Minimal | color, accessibility-baseline | Monospace-driven, matrix-inspired design with high-contrast elements, compact density, and a hacker-chic aesthetic. |
| `refined` | Refined | Modern & Minimal | color, accessibility-baseline | Carefully curated, modern minimal style with elegant serif typography and understated, sophisticated palettes. |
| `shadcn` | Shadcn | Modern & Minimal | color, accessibility-baseline | Shadcn/ui-inspired design with minimal, clean components, monochrome palette, and utility-first patterns. |
| `simple` | Simple | Modern & Minimal | color, accessibility-baseline | Straightforward, no-frills design with clean typography, neutral colors, and intuitive layouts that stay out of the way. |
| `sleek` | Sleek | Modern & Minimal | color, accessibility-baseline | Modern minimalist aesthetic with clean lines, intentional color palette, subtle interactions, and consistent spacing. |
| `claymorphism` | Claymorphism | Morphism & Effects | color, accessibility-baseline | Soft, rounded 3D-like shapes mimicking malleable clay with playful, puffy elements and colorful surfaces. |
| `glassmorphism` | Glassmorphism | Morphism & Effects | color, accessibility-baseline | Frosted glass effect with translucent layers, subtle blur, and luminous borders for depth and modern elegance. |
| `gradient` | Gradient | Morphism & Effects | color, accessibility-baseline | Smooth color transitions and gradient-rich surfaces for modern, playful interfaces with visual depth. |
| `neon` | Neon | Morphism & Effects | color, accessibility-baseline | Electric neon glow effects with high-contrast color pairings for bold, attention-grabbing interfaces. |
| `neumorphism` | Neumorphism | Morphism & Effects | color, accessibility-baseline | Soft, extruded UI elements with inner and outer shadows on monochromatic surfaces for a tactile, embedded look. |
| `skeumorphism` | Skeumorphism | Morphism & Effects | color, accessibility-baseline | Real-world mimicry with textured surfaces, 3D effects, and familiar physical metaphors for intuitive digital interfaces. |
| `arc` | Arc Browser | Productivity & SaaS | color, accessibility-baseline | "The browser that browses for you." Translucent surfaces, gradient warmth, sidebar-first layout. |
| `cal` | Cal.com | Productivity & SaaS | color, accessibility-baseline | Open-source scheduling. Clean neutral UI, developer-oriented simplicity. |
| `discord` | Discord | Productivity & SaaS | color, accessibility-baseline | Voice / chat platform. Deep blurple, dark-first surfaces, playful accent moments. |
| `duolingo` | Duolingo | Productivity & SaaS | color, accessibility-baseline | Language-learning platform. Bright owl green, chunky shadows, gamified joy. |
| `intercom` | Intercom | Productivity & SaaS | color, accessibility-baseline | Customer messaging. Friendly blue palette, conversational UI patterns. |
| `linear-app` | Linear | Productivity & SaaS | color, accessibility-baseline | Project management. Ultra-minimal, precise, purple accent. |
| `mintlify` | Mintlify | Productivity & SaaS | color, accessibility-baseline | Documentation platform. Clean, green-accented, reading-optimized. |
| `notion` | Notion | Productivity & SaaS | color, accessibility-baseline | All-in-one workspace. Warm minimalism, serif headings, soft surfaces. |
| `resend` | Resend | Productivity & SaaS | color, accessibility-baseline | Email API. Minimal dark theme, monospace accents. |
| `slack` | Slack | Productivity & SaaS | color, accessibility-baseline | Workplace communication platform. Aubergine-primary, multi-accent logo palette, light surfaces with dark sidebar, warm and approachable. |
| `webex` | Webex | Productivity & SaaS | color, accessibility-baseline | Collaboration platform. Momentum typography, blue action system, multi-user accent spectrum. |
| `zapier` | Zapier | Productivity & SaaS | color, accessibility-baseline | Automation platform. Warm orange, friendly illustration-driven. |
| `ant` | Ant | Professional & Corporate | color, accessibility-baseline | Structured, enterprise-focused design system emphasizing clarity, consistency, and efficiency for data-dense web applications. |
| `application` | Application | Professional & Corporate | color, accessibility-baseline | App dashboard with purple-themed aesthetic, top-bar navigation, card-based layouts, and developer-first workflows. |
| `corporate` | Corporate | Professional & Corporate | color, accessibility-baseline | Professional, brand-aligned design with structured grids, minimalist layouts, and consistent enterprise patterns. |
| `dashboard` | Dashboard | Professional & Corporate | color, accessibility-baseline | Dark-themed cloud-platform aesthetic with modular grids, glass-like panels, and strong data hierarchy for productivity dashboards. |
| `elegant` | Elegant | Professional & Corporate | color, accessibility-baseline | Graceful, refined aesthetic with delicate typography, minimal palettes, and polished layouts that exude sophistication. |
| `enterprise` | Enterprise | Professional & Corporate | color, accessibility-baseline | Clean, high-contrast enterprise design for data-driven workflows with intuitive drag-and-drop patterns and structured layouts. |
| `luxury` | Luxury | Professional & Corporate | color, accessibility-baseline | High-end dark aesthetic with bold headings, monochromatic palette, and premium feel for luxury brand experiences. |
| `material` | Material | Professional & Corporate | color, accessibility-baseline | Google's Material Design with layered surfaces, dynamic theming, built-in motion, and responsive cross-platform patterns. |
| `premium` | Premium | Professional & Corporate | color, accessibility-baseline | Apple-inspired premium aesthetic with precise spacing, modern typography, and a refined, polished visual language. |
| `professional` | Professional | Professional & Corporate | color, accessibility-baseline | Polished, business-ready design with modern typography, structured layouts, and a trustworthy visual identity. |
| `dithered` | Dithered | Retro & Nostalgic | color, accessibility-baseline | Dot-pattern rendering technique that simulates shades with a limited palette for nostalgic, retro, high-contrast visuals. |
| `paper` | Paper | Retro & Nostalgic | color, accessibility-baseline | Paper-textured, print-inspired design with minimal colors, clean serif/sans typography, and tactile surface qualities. |
| `retro` | Retro | Retro & Nostalgic | color, accessibility-baseline | Throwback design with vintage-inspired typography, high-contrast retro palettes, and nostalgic visual elements. |
| `vintage` | Vintage | Retro & Nostalgic | color, accessibility-baseline | 1950s-1990s nostalgia with skeuomorphic touches, grainy textures, retro color palettes, and pixel-style typography. |
| `wechat` | WeChat Design System | Social & Messaging | color, accessibility-baseline | Brand visual language for WeChat Mini Programs, official accounts, and open ecosystem extensions. |
| `default` | Neutral Modern | Starter | color, accessibility-baseline | A clean, product-oriented default. Use when the brief doesn't call for a |
| `tom-modern` | Tom Modern Design | Starter | — | Editorial-technical design system. Neutral canvas, single vermillion accent, sharp corners, Geist typography, hard shadows, structured composition. |
| `warm-editorial` | Warm Editorial | Starter | color, accessibility-baseline | A serif-led magazine aesthetic. Terracotta accent on warm off-white paper — |
| `agentic` | Agentic | Themed & Unique | color, accessibility-baseline | Conversational AI-first interface with minimal controls, clear outcomes, and delegated task flows for agentic workflows. |
| `futuristic` | Futuristic | Themed & Unique | color, accessibility-baseline | Forward-looking design with tech-inspired typography, modern layouts, and a sleek, innovation-driven aesthetic. |
| `hud` | HUD Design System | Themed & Unique | color, accessibility-baseline | Fighter jet / helicopter head-up display. Phosphor green on near-black, all-caps data overlays, angular geometry. Zero ambiguity at speed and altitude. |
| `loom` | Loom Design System | Themed & Unique | color, accessibility-baseline | Loom async video. Purple primary, friendly surfaces, video-first layout. Clean and professional without being corporate. |
| `pacman` | Pacman | Themed & Unique | color, accessibility-baseline | Retro arcade-inspired design with pixel fonts, dotted borders, playful high-contrast colors, and 8-bit game aesthetics. |
| `tetris` | Tetris | Themed & Unique | color, accessibility-baseline | Classic block-game inspired design with playful colors, bold display fonts, and compact, high-energy layouts. |
| `totality-festival` | Totality Festival | Themed & Unique | color, accessibility-baseline | Surface: web |
| `trading-terminal` | Trading Terminal Design System | Themed & Unique | color, accessibility-baseline | Bloomberg-style financial trading terminal. Dark-only, data-dense, cyan/coral buy/sell signals. Everything readable at a glance from two meters away. |
