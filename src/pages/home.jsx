import React from 'react';
import perfume1 from '../assets/perfume-images/perfume1.jpg';
import perfume4 from '../assets/perfume-images/perfume4.jpg';
import perfume5 from '../assets/perfume-images/perfume5.jpg';
import perfume6 from '../assets/perfume-images/perfume6.jpg';
import perfume7 from '../assets/perfume-images/perfume7.jpg';
import perfume9 from '../assets/perfume-images/perfume9.jpg';
import perfume10 from '../assets/perfume-images/perfume10.jpg';

function Home() {
  const perfumes = [
    { img: perfume1, name: 'AuraMist', desc: 'soft & elegant fragrance feel' },
    { img: perfume5, name: 'Lush Essence', desc: 'rich perfume vibes' },
    { img: perfume9, name: 'Veloura', desc: 'smooth, velvety touch' },
    { img: perfume4, name: 'Malar Mist', desc: 'flower freshness' },
    { img: perfume9, name: 'Amora', desc: 'meaning love & beauty' },
    { img: perfume6, name: 'Celestia', desc: 'heavenly fragrance' },
    { img: perfume7, name: 'Sugam Scents', desc: 'pleasant essence' },
    { img: perfume5, name: 'BlissDrops', desc: 'sweet & youthful' },
    { img: perfume10, name: 'Blooméra', desc: 'stylish bloom-inspired, luxury touch' },
    { img: perfume4, name: 'Essentia', desc: 'pure essence, elegant feel' },
  ];

  return (
    <div className='background'>
      <h2 className="perfume">New Arrivals</h2>
      <div className="images">
        {perfumes.map((item, index) => (
          <div key={index} className="perfume-card">
            <img src={item.img} alt={item.name} className="perfume-lists" />
            <h4>{item.name}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;