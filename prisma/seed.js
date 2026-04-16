import { prisma } from "../src/config/db.js";

const userId = "6e8cfb64-0213-45a4-83f4-859284e6a3c3";

const movies = [
  {
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    releaseYear: 1994,
    genres: ["Sci-Fi"],
    runtime: 136,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/2/28/Inception_poster.jpg/250px-Inception_poster.jpg",
    createdBy: userId,
  },
  {
    title: "The Matrix",
    overview:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    releaseYear: 1999,
    genres: ["Sci-Fi"],
    runtime: 136,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/5/50/The_Matrix_poster.jpg/250px-The_Matrix_poster.jpg",
    createdBy: userId,
  },
  {
    title: "The Dark Knight",
    overview:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    releaseYear: 2008,
    genres: ["Action"],
    runtime: 152,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/The_Dark_Knight_poster.jpg/250px-The_Dark_Knight_poster.jpg",
    createdBy: userId,
  },
  {
    title: "The Godfather",
    overview:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    releaseYear: 1972,
    genres: ["Crime", "Drama"],
    runtime: 175,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/1/1c/The_Godfather_Part_II.jpg/250px-The_Godfather_Part_II.jpg",
    createdBy: userId,
  },
  {
    title: "The Lord of the Rings: The Return of the King",
    overview:
      "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom.",
    releaseYear: 2003,
    genres: ["Fantasy", "Adventure"],
    runtime: 233,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/9/9d/The_Lord_of_the_Rings_The_Return_of_the_King.jpg/250px-The_Lord_of_the_Rings_The_Return_of_the_King.jpg",
    createdBy: userId,
  },
  {
    title: "The Lord of the Rings: The Two Towers",
    overview:
      "While Frodo and Sam continue their journey to Mordor, Aragorn, Legolas and Gimli help the kingdom of Rohan battle the evil Uruk-hai.",
    releaseYear: 2002,
    genres: ["Fantasy", "Adventure"],
    runtime: 179,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/The_Lord_of_the_Rings_The_Two_Towers.jpg/250px-The_Lord_of_the_Rings_The_Two_Towers.jpg",
    createdBy: userId,
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    overview:
      "A young hobbit, Frodo Baggins, inherits a powerful ring that could destroy the world if it falls into the wrong hands.",
    releaseYear: 2001,
    genres: ["Fantasy", "Adventure"],
    runtime: 178,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/thumb/9/9d/The_Lord_of_the_Rings_The_Fellowship_of_the_Ring.jpg/250px-The_Lord_of_the_Rings_The_Fellowship_of_the_Ring.jpg",
    createdBy: userId,
  },
  {
    title: "Interstellar",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    releaseYear: 2014,
    genres: ["Sci-Fi", "Drama"],
    runtime: 169,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    createdBy: userId,
  },
  {
    title: "Pulp Fiction",
    overview:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    releaseYear: 1994,
    genres: ["Crime", "Drama"],
    runtime: 154,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg",
    createdBy: userId,
  },
  {
    title: "The Shawshank Redemption",
    overview:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    releaseYear: 1994,
    genres: ["Drama"],
    runtime: 142,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    createdBy: userId,
  },
  {
    title: "Forrest Gump",
    overview:
      "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    releaseYear: 1994,
    genres: ["Drama", "Romance"],
    runtime: 142,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
    createdBy: userId,
  },
  {
    title: "The Silence of the Lambs",
    overview:
      "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    releaseYear: 1991,
    genres: ["Thriller", "Crime"],
    runtime: 118,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg",
    createdBy: userId,
  },
  {
    title: "Gladiator",
    overview:
      "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    releaseYear: 2000,
    genres: ["Action", "Drama"],
    runtime: 155,
    posterURL:
      "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png",
    createdBy: userId,
  },
];


const main = async () => {
    console.log("seeding movies");

   for(const movie of movies){
    await prisma.movie.create({
        data: movie,
   })

   console.log("movie seeded")
    
}
};

main().catch((err) => {
    console.error(err);
    process.exit(1);
})
.finally(async () => {
    await prisma.$disconnect();
})