// Deal data for the Black Friday Deal Finder.
// Every price below was read from the store page itself or from a deals
// source that names the store, on 27 Nov 2026 (WIB times noted per deal).
// "usual" is the store's own list / comparable value at check time.
// "verdict" is the honest call: genuine = a real low or rare cut,
// strong = a solid saving, check-first = good price but verify elsewhere first.

export const CHECKED_DATE = "27 Nov 2026";
export const CHECKED_TIME_WIB = "15:20 WIB";

export const DEALS = [
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.0, usual: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    source: "9to5Toys + MacRumors (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "genuine",
    reason: "All-time low at Amazon: $20 below the previous low of $169. 9to5Toys and MacRumors both call it the best AirPods price ever tracked."
  },
  {
    id: "macbook-air-m5-13",
    product: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    store: "Amazon",
    category: "Laptops",
    sale: 989.0, usual: 1299.0,
    url: "https://www.amazon.com/dp/B0GR1JTFP8",
    source: "9to5Toys + 9to5Mac (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "genuine",
    reason: "$310 off and the lowest price in nearly 6 months. Best Buy has the same model at $1,049, so Amazon is $60 cheaper."
  },
  {
    id: "apple-watch-series-12",
    product: "Apple Watch Series 12 (GPS, 42mm)",
    store: "Amazon",
    category: "Wearables",
    sale: 299.0, usual: 399.0,
    url: "https://www.amazon.com/dp/B0HJBCX8VS",
    source: "9to5Toys + CNN Underscored (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "genuine",
    reason: "New Amazon all-time low: $100 off and $30 under the previous price cut, per CNN Underscored."
  },
  {
    id: "airpods-max-2",
    product: "Apple AirPods Max 2 (Midnight)",
    store: "Amazon",
    category: "Audio",
    sale: 419.0, usual: 549.0,
    url: "https://www.amazon.com/dp/B0GSS4SGZR",
    source: "9to5Toys (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "strong",
    reason: "$130 off the current over-ear flagship. Target lists the same pair at $449.99, so Amazon is $31 cheaper."
  },
  {
    id: "airtag-2",
    product: "Apple AirTag 2 (2nd Generation, 1-pack)",
    store: "Amazon",
    category: "Wearables",
    sale: 23.0, usual: 29.0,
    url: "https://www.amazon.com/dp/B0GJTFXNRX",
    source: "9to5Toys (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "check-first",
    reason: "Matches the $23 low 9to5Toys tracked, but another tracker reported $18 for the same listing, so check the live price at checkout before buying."
  },
  {
    id: "apple-pencil-usbc",
    product: "Apple Pencil (USB-C)",
    store: "Amazon",
    category: "Accessories",
    sale: 49.0, usual: 79.0,
    url: "https://www.amazon.com/dp/B0CL7J12YK",
    source: "9to5Toys + 9to5Mac (Amazon listing)",
    checked: "27 Nov 2026, 15:12 WIB",
    verdict: "strong",
    reason: "$30 off and the best price of the year for the USB-C Pencil, per 9to5Mac."
  },
  {
    id: "ninja-air-fryer-xl",
    product: "Ninja Air Fryer XL (5.5-quart)",
    store: "Amazon",
    category: "Kitchen",
    sale: 89.99, usual: 179.99,
    url: "https://www.amazon.com/dp/B08QKTXT1N",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "genuine",
    reason: "Exactly half price on a 5.5-quart fryer that fits 3 lb of wings. A straight 50% cut with no coupon needed."
  },
  {
    id: "dyson-v9-motorbar",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    sale: 269.95, usual: 599.99,
    url: "https://www.amazon.com/dp/B0HGNPTSMT",
    source: "Popular Science + CNN Underscored (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "genuine",
    reason: "55% off. CNN Underscored notes this matches the lowest price ever, reached only twice this year. Target lists it at the same $269.99."
  },
  {
    id: "beats-studio-pro",
    product: "Beats Studio Pro Headphones",
    store: "Amazon",
    category: "Audio",
    sale: 149.0, usual: 299.99,
    url: "https://www.amazon.com/dp/B0C8PR4W22",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "check-first",
    reason: "50% off at Amazon is real, but Walmart lists the same headphones at $99 (Benzinga/TradingView Black Friday roundup). Check Walmart first."
  },
  {
    id: "kindle-paperwhite",
    product: "Amazon Kindle Paperwhite (16GB)",
    store: "Amazon",
    category: "E-readers",
    sale: 129.99, usual: 199.99,
    url: "https://www.amazon.com/dp/B0CFPJYX7P",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "strong",
    reason: "35% off Amazon's own e-reader. Target lists it at the same $129.99, so the price is consistent across stores."
  },
  {
    id: "fire-tv-stick-4k-plus",
    product: "Amazon Fire TV Stick 4K Plus",
    store: "Amazon",
    category: "Streaming",
    sale: 29.99, usual: 69.99,
    url: "https://www.amazon.com/dp/B0F7Z4QZTT",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "genuine",
    reason: "57% off Amazon's own 4K stick. A first-party device at well under half price is a genuine Black Friday cut."
  },
  {
    id: "lego-battle-droid",
    product: "LEGO Star Wars Battle Droid with STAP (75434)",
    store: "Amazon",
    category: "Toys",
    sale: 83.99, usual: 139.99,
    url: "https://www.amazon.com/dp/B0DRW6VY43",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:15 WIB",
    verdict: "strong",
    reason: "40% off a current LEGO Star Wars set. LEGO rarely discounts 40% outside the holidays."
  },
  {
    id: "dyson-v15-detect",
    product: "Dyson V15 Detect Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    sale: 598.5, usual: 849.99,
    url: "https://www.amazon.com/dp/B0GXX8KQY7",
    source: "Popular Science + Product Bible (Amazon listing)",
    checked: "27 Nov 2026, 15:18 WIB",
    verdict: "strong",
    reason: "Lowest price on this Amazon listing and about $130 below its average, per Product Bible. A real cut, but not half price like the V9."
  },
  {
    id: "shark-powerdetect-robot",
    product: "Shark PowerDetect NeverTouch Robot Vacuum and Mop",
    store: "Amazon",
    category: "Home",
    sale: 349.99, usual: 899.99,
    url: "https://www.amazon.com/dp/B0DDYZ4VK4",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:18 WIB",
    verdict: "genuine",
    reason: "61% off a self-emptying robot vacuum and mop. The deepest percentage cut in this finder, on a current model."
  },
  {
    id: "kitchenaid-artisan-5qt",
    product: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer",
    store: "Amazon",
    category: "Kitchen",
    sale: 349.0, usual: 499.99,
    url: "https://www.amazon.com/dp/B00007G309",
    source: "Popular Science + BuzzFeed (Amazon listing)",
    checked: "27 Nov 2026, 15:18 WIB",
    verdict: "strong",
    reason: "30% off the classic Artisan. BuzzFeed calls it the best price in over a year in most colours."
  },
  {
    id: "breville-barista-express",
    product: "Breville Barista Express Espresso Machine",
    store: "Amazon",
    category: "Kitchen",
    sale: 494.95, usual: 699.95,
    url: "https://www.amazon.com/dp/B00CH9QWOU",
    source: "Popular Science (Amazon listing)",
    checked: "27 Nov 2026, 15:18 WIB",
    verdict: "strong",
    reason: "$205 off the grind-and-brew espresso machine (model BES870XL). A solid cut on a machine that rarely drops this far."
  },
  {
    id: "sony-wh1000xm5",
    product: "Sony WH-1000XM5 Noise Cancelling Headphones (Black)",
    store: "Best Buy",
    category: "Audio",
    sale: 169.99, usual: 398.0,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727",
    source: "Best Buy product page (SKU 6505727) + Slickdeals",
    checked: "27 Nov 2026, 15:20 WIB",
    verdict: "genuine",
    reason: "All-time low doorbuster: $169.99 against a $398 comparable value, read straight off Best Buy's own product page. Ends 28 Nov."
  },
  {
    id: "tcl-65-s4cf",
    product: "TCL 65-inch S4CF Series 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99, usual: 469.99,
    url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112",
    source: "Best Buy product page (SKU 6687112) + DealNews",
    checked: "27 Nov 2026, 15:22 WIB",
    verdict: "genuine",
    reason: "Doorbuster at $229.99, $240 off. DealNews calls it the best deal seen for this model, another $40 lower than two weeks ago. Ends 28 Nov."
  },
  {
    id: "hp-omnibook-5",
    product: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop (Core 5, 8GB / 256GB)",
    store: "Best Buy",
    category: "Laptops",
    sale: 449.99, usual: 799.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6",
    source: "Best Buy product page + Best Buy corporate Black Friday release",
    checked: "27 Nov 2026, 15:22 WIB",
    verdict: "genuine",
    reason: "$350 off (44%) on an OLED touchscreen laptop, confirmed in Best Buy's own Black Friday announcement. Ends 28 Nov."
  },
  {
    id: "hisense-65-h5r1",
    product: "Hisense 65-inch H5R1 Series 4K UHD HDR Smart Roku TV (2026)",
    store: "Walmart",
    category: "TVs",
    sale: 228.0, usual: 398.0,
    url: "https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665",
    source: "Walmart product page + DealNews (verified 47 min before check)",
    checked: "27 Nov 2026, 15:25 WIB",
    verdict: "genuine",
    reason: "$170 off a 65-inch 4K Roku TV with HDR10 and Dolby Vision, read off Walmart's own page. 4.4 stars from 3,000+ ratings. Deal ends 28 Nov."
  },
  {
    id: "bose-quietcomfort",
    product: "Bose QuietComfort Bluetooth Noise Cancelling Headphones",
    store: "Target",
    category: "Audio",
    sale: 169.99, usual: 359.99,
    url: "https://www.target.com/p/bose-quietcomfort-bluetooth-wireless-noise-cancelling-headphones-black/-/A-88914380",
    source: "Target product page + MacRumors (Target Black Friday)",
    checked: "27 Nov 2026, 15:25 WIB",
    verdict: "strong",
    reason: "53% off Bose's flagship noise-cancelling headphones, read off Target's own product page. Same $169.99 is also reported at Amazon and Best Buy."
  }
];
