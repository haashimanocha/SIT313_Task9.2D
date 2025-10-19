import './home.css';
import Head from './Head'; 

import Card from './Card'
import { faker } from "@faker-js/faker";
import img1 from "./images/img1.webp";
import img2 from "./images/img2.webp";
import img3 from "./images/img3.webp";
import img4 from "./images/img4.webp";
import img5 from "./images/img5.webp";
import img6 from "./images/img6.webp";
import img7 from "./images/img7.webp";
import OIP from "./images/OIP.webp"
import Image from './Image';
import Comp from './Comp';
import Nav1 from './Nav1';
import Header from './Header';
import Last from './Last';



function Home() {
  return (
    <div>

<div>
  <img src={img1} alt="img" className="imagee" />
  <Head heading="Featured Articles" /> 
</div>

<div className='alignnn'> 
      <Card
        image={img1}
        title="React"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      <Card
        image={OIP}
        title="Node JS"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      <Card
        image={img4}
        title="JS6"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      
    </div>
    <Comp headd="See all articles" />

<Head heading="Featured Tutorials" /> 
<div className='alignnn'> 
      <Card
        image={img2}
        title="Express"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      <Card
        image={OIP}
        title="Node JS"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      <Card
        image={img3}
        title="React Router"
        description={faker.lorem.sentence()}
        author={faker.person.fullName()}
      />
      
    </div>
    <Comp headd="See all tutorials" />
<Nav1 />

<Header />
<div className='dev'>
  <Head heading="DEV@Deakin 2022" /> 
  </div>

  <Last />
    </div>
  );
}

export default Home;
