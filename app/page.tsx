"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthButton from "@/components/AuthButton";
import Bookmarks from "@/components/Bookmarks";

export default function Home() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
  }, []);

  if (!user) return <AuthButton />;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        onClick={() => supabase.auth.signOut()}
        className="mb-4 text-sm underline"
      >
        Logout
      </button>

      <Bookmarks userId={user.id} />
    </div>
  );
}
