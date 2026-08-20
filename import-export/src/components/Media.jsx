import img1 from "../assets/images/134044838157501896.jpg";
import whatappIcon from "../assets/images/whatsapp.png";
import sampleVideo from "../assets/videos/01_Cat_waking_up_in_bed_202608122333.mp4";
import foodData from "../assets/data/foodItems.json";
import data from "../assets/data/students.json";

export const Mediafiles = () => {
  console.log(data);
  return (
    <div>
      <p>Media files</p>
      <img src={img1} alt="image1" height={200} width={200} />
      <img src={whatappIcon} alt="image2" height={200} width={200} />
      <video controls>
        <source src={sampleVideo} />
      </video>
      <img src="bird.jpg" alt="Bird" height={200} width={200} />
      <img src="favicon.svg" alt="vite" />
      <ul>
        <li>{foodData.foodName}</li>
        <li>{foodData.cal}</li>
      </ul>
      {data.map((item, index) => (
        <div key={index} style={{ border: "1px solid green", width: "5rem" }}>
          <p>Name: {item.Name}</p>
          <p>Role:{item.role}</p>
        </div>
      ))}
    </div>
  );
};
