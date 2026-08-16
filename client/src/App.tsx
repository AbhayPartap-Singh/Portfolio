import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";

import { router } from "./app/router";
import { store } from "./app/store";
import CustomCursor from "./components/cursor/CustomCursor";
const App = () => {
  return (
    <Provider store={store}>
        <CustomCursor />
      <RouterProvider router={router} />
    </Provider>
  );
};

export default App;