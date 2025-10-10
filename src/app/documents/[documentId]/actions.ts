"use server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import {ConvexHttpClient} from "convex/browser"
import { Id } from "../../../../convex/_generated/dataModel";
import { api } from "../../../../convex/_generated/api";



const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export async function getDocuments(ids: Id<"document">[]){
    return await convex.query(api.documents.getByIds, {ids})
}
export async function getUsers() {
  try {
    const { userId, sessionClaims } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const clerk = await clerkClient();
    const response = await clerk.users.getUserList(
      sessionClaims?.org_id 
        ? { organizationId: [sessionClaims.org_id] } 
        : undefined // Fallback if no org
    );

    
    const users =  response.data.map(user => ({
      id: user.id,
      name: user.fullName ?? user.emailAddresses[0]?.emailAddress ?? "Anonymous",
      avatar: user.imageUrl,
      color: ""
    }));

    return users;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
}