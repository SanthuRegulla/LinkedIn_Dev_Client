import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUserMe } from "@/store/auth/auth.service";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUserMe());
  }, [dispatch]);

  return <AppRoutes />;
}

export default App;
