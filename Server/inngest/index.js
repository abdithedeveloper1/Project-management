//  this is an Inngest + Clerk + Prisma integration file that defines
//  background tasks (functions) for syncing user data between
//  Clerk (authentication) and your database efficiently, without slowing down your backend

import Prisma from "../configs/prisma.js"
import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "project-management" });

// Inngest function to save user data to a database
const syncUserCreation=inngest.createFunction(
    {id:'sync-user-from-clerk'},
    {event:'clerk/user.created'},
    async({event})=>{
        const {data}=event
        await Prisma.User.create({
            data:{
                id:data.id,
                email:data?.email_addresses[0]?.email_address,
                name:data?.first_name + " " + data?.last_name,
                image:data?.image_url,
            }
        })
    }
)

// Inngest function to  use delete user from a database

const syncUserDeletion=inngest.createFunction(
    {id:'delete-user-with-clerk'},
    {event:'clerk/user.deleted'},
    async({event})=>{
        const {data}=event
        await Prisma.User.delete({
            where:{
                id:data.id 
            }
        })
    }
)

// Inngest function to update user data to a database
const syncUserUpdation=inngest.createFunction(
    {id:'update-user-from-clerk'},
    {event:'clerk/user.update'},
    async({event})=>{
        const {data}=event
        await Prisma.User.update({

                where:{
                    id:data.id 
                },

            data:{
                id:data.id,
                email:data?.email_addresses[0]?.email_addres,
                name:data?.first_name + " " + data?.last_name,
                image:data?.image_url,
            }
        })
    }
)


// Create an empty array where we'll export future Inngest functions
export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation


];