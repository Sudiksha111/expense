import { useState } from "react";
import AuthPage from "@/components/AuthPage";
import ExpenseTracker from "@/components/ExpenseTracker";

interface UserData {
  name: string;
  email: string;
}

const Index = () => {
  const [user, setUser] = useState<UserData | null>(null);

  if (user) {
    return <ExpenseTracker userName={user.name} userEmail={user.email} />;
  }

  return <AuthPage onAuthSuccess={setUser} />;
};

export default Index;
