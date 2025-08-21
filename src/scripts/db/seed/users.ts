import { db } from "@/db";
import { user } from "@/db/schema/auth";
import { authClient } from "@/lib/auth-client";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

export interface UserData {
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
}

export async function seedUsers() {
  console.log("👥 Creating users with passwords...");
  const password = "12345678";

  const userData: UserData[] = [
    {
      name: "John Doe",
      email: "john.doe@example.com",
      emailVerified: true,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      emailVerified: true,
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    // {
    //   name: "Mike Johnson",
    //   email: "mike.johnson@example.com",
    //   emailVerified: false,
    //   image: null,
    // },
    // {
    //   name: "Sarah Wilson",
    //   email: "sarah.wilson@example.com",
    //   emailVerified: true,
    //   image:
    //     "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    // },
    // {
    //   name: "Alex Chen",
    //   email: "alex.chen@example.com",
    //   emailVerified: false,
    //   image: null,
    // },
  ];

  // Create users one by one using better-auth signup
  const createdUsers = [];
  for (const userInfo of userData) {
    try {
      console.log(`Creating user: ${userInfo.email}`);

      // Use better-auth to create user with password
      const result = await authClient.signUp.email({
        name: userInfo.name,
        email: userInfo.email,
        password: password,
      });

      if (result.error) {
        console.warn(
          `⚠️ Could not create user ${userInfo.email}: ${result.error.message}`,
        );
        // Fallback: create user manually without password
        const manualUser = await db
          .insert(user)
          .values({
            id: uuidv4(),
            name: userInfo.name,
            email: userInfo.email,
            emailVerified: userInfo.emailVerified,
            image: userInfo.image,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
          .returning();
        createdUsers.push(manualUser[0]);
      } else {
        console.log(`✅ Created user: ${userInfo.email}`);
        // The user was created successfully by better-auth
        // We can fetch it from the database using a simple select
        const dbUser = await db
          .select()
          .from(user)
          .where(eq(user.email, userInfo.email))
          .limit(1);
        if (dbUser.length > 0) {
          createdUsers.push(dbUser[0]);
        }
      }
    } catch (error) {
      console.warn(`⚠️ Error creating user ${userInfo.email}:`, error);
      // Fallback: create user manually
      const manualUser = await db
        .insert(user)
        .values({
          id: uuidv4(),
          name: userInfo.name,
          email: userInfo.email,
          emailVerified: userInfo.emailVerified,
          image: userInfo.image,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();
      createdUsers.push(manualUser[0]);
    }
  }

  console.log(`✅ Created ${createdUsers.length} users`);
  console.log(`🔑 All users can now login with password: ${password}`);

  return createdUsers;
}
