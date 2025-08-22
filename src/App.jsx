import { Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Registration from "./pages/Registration";
import ProductsList from "./pages/ProductsList";
import PageNotFound from "./pages/PageNotFound";
import ProductsProvider from "./context/ProductsProvider";

function App() {
  return (
    <>
      <ProductsProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="/" element={<Registration />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="/products" element={<ProductsList />} />
        </Routes>
      </ProductsProvider>
    </>
  );
}

export default App;
