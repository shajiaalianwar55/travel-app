import DestinationData from "./DestinationData";
import "./DestinationStyles.css";
import dest1 from "../assets/dest-1.jpg";
import dest2 from "../assets/dest-2.jpg";
import dest3 from "../assets/dest-3.jpg";
import dest4 from "../assets/dest-4.jpg";

function Destination() {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the opportunity to see a lot, within a time frame.</p>

      <DestinationData
        cName="first-des"
        heading="Taal Volcano, Batangas"
        text="One of the most iconic views in Luzon, Mt. Taal boasts a volcano inside a lake inside an island. If you fancy a closer look, the hike up to the crater is a mere 45 minutes, and is easy enough for beginners. Guides will assist you most of the way, and you'll see the peculiar environment found on an active volcano, including volcanic rocks and steam vents. The hike can be dusty and hot, so plan for an early morning trip, and then unwind with some bulalo before heading back home!"
        img1={dest1}
        img2={dest2}
      />

      <DestinationData
        cName="first-des-reverse"
        heading="Mt. Daguldul, Batangas"
        text="If you're looking for a hike that's a little more challenging but still good for a beginner mountaineer, check out Mt. Daguldul in San Juan, Batangas. You'll start your hike from the beach and pass through tropical forest, different rock formations, and small streams. There's a small store halfway up the trail where you can take a break and buy drinks. The end of the trail offers a scenic view of the coast, and on a clear day you can even see Mindoro Island."
        img1={dest3}
        img2={dest4}
      />
    </div>
  );
}

export default Destination;
