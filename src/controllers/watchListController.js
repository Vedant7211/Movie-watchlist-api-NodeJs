import { prisma } from "../config/db.js";

const addWatchListItem = async (req, res) => {
  const { movieId, rating,  notes, status } = req.body;

  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({ error: "movie not found" });
  }

  const existingInWatchList = await prisma.watchListItem.findFirst({
    where: {
      userId: req.user.id,
      movieId: movieId,
    },
  });

  if (existingInWatchList) {
    return res.status(404).json("already exisits in watchlist");
  }

  const watchListMovie = await prisma.watchListItem.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  res.status(200).json({
    status: "success",
    data: {
      watchListMovie,
    },
  });



};

const updateWatchListItem = async(req , res) => { 
  console.log("id" , req.params.id);

  const {status , rating , notes} = req.body;
  
   const watchlistItem = await prisma.watchListItem.findUnique({
    where :{
      id: req.params.id
    }
   })

   if(!watchlistItem){
    return res.status(404).json({message : "WatchList item not found"});
   }

   if (watchlistItem.userId !== req.user.id){
    return res.status(403).json({
      error : "Not allowed to update this watchlist item"
    })
   }

   await prisma.watchListItem.update({
    where: {
      id: req.params.id
    },
    data :{
      rating,
      status,
      notes
    }
   })

   res.status(200).json({
    status: "success",
    message: "WatchList item updated successfully"
   })


}

const removeWatchListItem = async (req, res) => {
  console.log("id", req.params.id);

  const watchlistItem = await prisma.watchListItem.findUnique({
    where: {
      id: req.params.id,
    },
  });

  if (!watchlistItem) {
    return res.status(404).json({ message: "WatchList item not found" });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res.status(403).json({
      error: "Not allowed to update this watchlist item",
    });
  }

  await prisma.watchListItem.delete({
    where: {
      id: req.params.id,
    },
  });

  res.status(200).json({
    status: "success",
    message: "WatchList item removed successfully",
  });
};

export { addWatchListItem , removeWatchListItem , updateWatchListItem};

