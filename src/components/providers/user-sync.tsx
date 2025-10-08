import { useEffect } from "react";
import { useMutation } from "convex/react";
import { useAuth } from "@/hooks/use-auth.ts";
import { api } from "@/convex/_generated/api.js";

export function UserSyncProvider({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const updateCurrentUser = useMutation(api.users.updateCurrentUser);

  useEffect(() => {
    if (!isLoading && user) {
      updateCurrentUser();
    }
  }, [user, isLoading, updateCurrentUser]);

  return <>{children}</>;
}
