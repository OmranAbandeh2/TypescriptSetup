import Cards from "../../components/cards/Cards";
import GirdView from "../../components/grid_view/GirdView";
import "./styles.css";

const data = [
  { title: "title", describtion: "describtion" },
  { title: "title", describtion: "describtion" },
  { title: "title", describtion: "describtion" },
  { title: "title", describtion: "describtion" },
  { title: "title", describtion: "describtion" },
  { title: "title", describtion: "describtion" },
];
const Home = () => {
  return (
    <div className="main">
      <GirdView>
        {data.map((card, index) => (
          <Cards />
        ))}
      </GirdView>
    </div>
  );
};

export default Home;
