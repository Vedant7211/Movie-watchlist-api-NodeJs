import {z} from "zod";

const addWatchListSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(["PLANNED" , "WATCHING" , "COMPLETED" , "DROPPED"]),
    rating: z.number().min(1).max(10).optional(),
    notes: z.string().optional(),
    
})

const updateWatchListSchema = z.object({
    status: z.enum(["PLANNED" , "WATCHING" , "COMPLETED" , "DROPPED"]),
    rating: z.number().min(1).max(10).optional(),
    notes: z.string().optional(),
    
})

export {addWatchListSchema , updateWatchListSchema}