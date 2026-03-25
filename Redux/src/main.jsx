import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { store } from "./redux/store";
import { Provider } from "react-redux";
import Counter from "./components/Counter";
import DestinationList from "./components/DestinationList";
import DestinationFacts from "./components/DestinationFacts";
import ResetApp from "./components/ResetApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">Main Content</main>
        <ResetApp />
        <Counter />

        <div className="col-12">
          <hr />
          <h4 className="text-success pb-4 text-center">Destinations List</h4>
          <DestinationList />
          <DestinationFacts />
        </div>
        <Footer />
      </div>
    </Provider>
  </StrictMode>,
);
