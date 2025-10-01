import { Header, Navigation } from "../../components/layout";
import "./home.css";

function Home() {
  return (
    <>
      <Header />
      <div className="home-layout">
        <Navigation />
        <div className="home-content">
          <h1>Home</h1>
        </div>
      </div>
    </>
  );
}
export default Home;
