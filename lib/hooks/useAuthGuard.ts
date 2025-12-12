import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/lib/store/hooks";

export const useAuthGuard = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated;
};
