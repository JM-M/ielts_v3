"use client";

import { Spinner } from "@/components/shared/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { addToWaitlist } from "../../../home/server/actions";

export const LandingCTA = () => {
  const [email, setEmail] = useState("");

  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const formData = new FormData();
      formData.append("email", email);
      return addToWaitlist(formData);
    },
    onSuccess: (result) => {
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(result.success);
        setEmail("");
      }
    },
    onError: () => {
      toast.error("Something went wrong. Please try again.");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    mutation.mutate(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="mx-auto flex w-fit max-w-[calc(100vw_-_48px)] items-center justify-center rounded-full border border-blue-600 bg-white p-1">
        <Input
          placeholder="Enter your email"
          className="min-w-[100px] border-none text-blue-600 shadow-none placeholder:text-blue-600/70"
          disableFocusRing
          autoGrow
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={mutation.isPending}
          type="email"
          required
        />
        <Button
          type="submit"
          size="lg"
          className="rounded-full bg-blue-600 px-4 py-4 font-medium text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl disabled:opacity-50"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <>
              <Spinner />
              Adding...
            </>
          ) : (
            "Get notified"
          )}
        </Button>
      </div>

      <p className="text-sm text-gray-500">Join 1750+ test takers</p>
    </form>
  );
};
