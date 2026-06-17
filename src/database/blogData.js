// src/database/blogData.js
// Initial "database" for the Journal CRUD app: an array of post objects.
// On first load this seeds localStorage; after that, the saved (edited)
// copy in localStorage is used instead.

export const CATEGORIES = [
  "Style Tips",
  "New Arrivals",
  "DIY & Crafts",
  "Behind the Brand",
  "Customer Stories",
];

export const initialPosts = [
  {
    id: 1,
    title: "5 Pastel Outfit Ideas for Spring",
    author: "Aisha Khan",
    category: "Style Tips",
    excerpt:
      "Soft pinks, muted lilacs and cream tones are everywhere this season. Here is how to wear them without looking washed out.",
    content:
      "Soft pinks, muted lilacs and cream tones are everywhere this season. Pair a blush sweater with denim for an easy daytime look, or layer pastel accessories over neutral basics for an evening event. Our PinkNest scrunchies and tote bags are an easy way to add a pop of colour without committing to a full pastel outfit.",
    date: "2026-03-02",
    readTime: 4,
    views: 612,
    featured: true,
    image: "https://placehold.co/480x300/fbcfe8/831843?text=Style+Tips",
  },
  {
    id: 2,
    title: "Introducing the Bloom Tote Collection",
    author: "Sara Malik",
    category: "New Arrivals",
    excerpt:
      "Our newest tote bags are here, hand-embroidered with little cherry blossoms and lined with recycled cotton.",
    content:
      "Our newest tote bags are here, hand-embroidered with little cherry blossoms and lined with recycled cotton. Each bag takes about three hours to make and comes in three colourways: Petal Pink, Cream Sakura and Dusty Rose. Limited stock, so grab yours before they're gone!",
    date: "2026-03-10",
    readTime: 3,
    views: 845,
    featured: true,
    image: "https://placehold.co/480x300/f9a8d4/500724?text=New+Arrivals",
  },
  {
    id: 3,
    title: "DIY: Turn Old Scarves into Hair Bows",
    author: "Hina Tariq",
    category: "DIY & Crafts",
    excerpt:
      "Got an old scarf you never wear? Here is a 20 minute project to turn it into a set of cute hair bows.",
    content:
      "Got an old scarf you never wear? Here is a 20 minute project to turn it into a set of cute hair bows. All you need is fabric scissors, a hot glue gun, and a few alligator clips. Cut the scarf into rectangles, fold into a bow shape, glue the centre, and attach the clip. A perfect weekend craft for beginners!",
    date: "2026-02-20",
    readTime: 6,
    views: 301,
    featured: false,
    image: "https://placehold.co/480x300/fce7f3/9d174d?text=DIY+%26+Crafts",
  },
  {
    id: 4,
    title: "Meet the Maker: Behind Every PinkNest Stitch",
    author: "Sara Malik",
    category: "Behind the Brand",
    excerpt:
      "A peek into our tiny home studio, where every PinkNest piece is cut, sewn and packed by hand.",
    content:
      "A peek into our tiny home studio, where every PinkNest piece is cut, sewn and packed by hand. We started PinkNest in 2024 from a spare bedroom with one sewing machine and a dream of making pastel accessories that feel as good as they look. Today our small team of three still hand-checks every single order before it ships.",
    date: "2026-01-15",
    readTime: 5,
    views: 540,
    featured: false,
    image: "https://placehold.co/480x300/f472b6/500724?text=Behind+the+Brand",
  },
  {
    id: 5,
    title: "Customer Spotlight: Layla's Pink Corner Desk",
    author: "Aisha Khan",
    category: "Customer Stories",
    excerpt:
      "Layla shared her dreamy pink desk setup featuring our mini octopus plushie and ceramic pen holder.",
    content:
      "Layla shared her dreamy pink desk setup featuring our mini octopus plushie and ceramic pen holder. She says the plushie 'Inky' now sits proudly next to her monitor and makes long study sessions a little more bearable. Tag us in your setup for a chance to be featured next month!",
    date: "2026-02-05",
    readTime: 2,
    views: 198,
    featured: false,
    image: "https://placehold.co/480x300/fbcfe8/be185d?text=Customer+Story",
  },
  {
    id: 6,
    title: "How to Style the Octo Charm Bracelet 3 Ways",
    author: "Hina Tariq",
    category: "Style Tips",
    excerpt:
      "One little octopus charm, three completely different looks - from minimal to maximal.",
    content:
      "One little octopus charm, three completely different looks - from minimal to maximal. Wear it alone on a thin gold chain for everyday minimalism, stack it with two beaded bracelets for a boho look, or pair it with our matching earrings for a fully coordinated set.",
    date: "2026-03-18",
    readTime: 3,
    views: 423,
    featured: false,
    image: "https://placehold.co/480x300/f9a8d4/831843?text=Charm+Bracelet",
  },
  {
    id: 7,
    title: "Restock Alert: Cloud Pink Hoodies are Back",
    author: "Sara Malik",
    category: "New Arrivals",
    excerpt:
      "Our most-requested hoodie is finally back in stock in all sizes, including the new XXL option.",
    content:
      "Our most-requested hoodie is finally back in stock in all sizes, including the new XXL option. Made from a brushed cotton-poly blend, the Cloud Pink Hoodie features an embroidered Inky the Octopus on the chest pocket. Comes in Blush, Lavender Mist and Soft Charcoal.",
    date: "2026-03-22",
    readTime: 2,
    views: 760,
    featured: true,
    image: "https://placehold.co/480x300/db2777/fdf2f8?text=Restock",
  },
  {
    id: 8,
    title: "5 Minute Desk Refresh with Pastel Stationery",
    author: "Hina Tariq",
    category: "DIY & Crafts",
    excerpt:
      "A tiny budget, five minutes, and a few pastel sticky notes can completely change how your desk feels.",
    content:
      "A tiny budget, five minutes, and a few pastel sticky notes can completely change how your desk feels. Swap your plain pens for our blush gel pens, add a small washi tape roll to your pen cup, and keep a single fresh flower (or our felt flower!) in a tiny vase. Small changes, big mood boost.",
    date: "2026-01-30",
    readTime: 3,
    views: 275,
    featured: false,
    image: "https://placehold.co/480x300/fdf2f8/db2777?text=Desk+Refresh",
  },
];
