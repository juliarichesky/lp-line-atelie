import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/home/HomePage";

const App = () => {
  return (
    <div className="min-h-screen bg-[#f7ebe8]">
      <Header />
      <main>
        <HomePage />
      </main>
      <Footer />
    </div>
  );
};

export default App;
