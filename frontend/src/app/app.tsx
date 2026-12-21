import { appRouter } from "@/app/app-router";
import { Provider } from "@/components/ui/provider";
import { Agentation } from "agentation";
import { RouterProvider } from "react-router/dom";

export const App = () => (
  <Provider>
    <RouterProvider router={appRouter} />
    {import.meta.env.DEV && <Agentation endpoint="http://localhost:4747" />}
  </Provider>
);
