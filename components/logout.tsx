"use client";

import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const Logout = () => {
  const router = useRouter();
  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully!");
    router.push("/login");
  };
  return (
    <Button
      variant="destructive"
      onClick={handleLogout}
      className="bg-red-600 hover:bg-red-700 text-white"
    >
      <LogOut className="size-4 mr-2" />
      Logout
    </Button>
  );
};

export default Logout;
