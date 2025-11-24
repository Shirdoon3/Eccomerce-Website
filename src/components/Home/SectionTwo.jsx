import React, { useEffect, useState } from 'react';
import products from '../../assets/Data.json';
import List from './List';
import { fetchImages } from "../../api";
import { Link } from 'react-router-dom';

const SectionTwo = () => {
  const [images, setImages] = useState({}); // key: product id, value: image URL

  useEffect(() => {
    // Function-ka fetch gareynaya sawirro mid kasta product
    const getImages = async () => {
      const imgObj = {};
      for (let product of products) {
        try {
          const imgs = await fetchImages(product.name); // query = product name
          imgObj[product.id] = imgs[0] || product.image; // sawirka ugu horeeya ama JSON-ka hore
        } catch (err) {
          imgObj[product.id] = product.image; // error → isticmaal sawirka JSON
        }
      }
      setImages(imgObj);
    };

    getImages();
  }, []);

  return (
    <div className='max-w-4xl mx-auto'>
      <h1 className='text-2xl font-semibold text-gray-800 text-center my-6'>
        Products
      </h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
       {products.slice(0, 9).map((product) => (
  <List
    key={product.id}
    product={{
      ...product,
      image: images[product.id] || product.image, // sawirka dynamic ama JSON-ka
    }}
  />
))}
      </div>

      <div className='flex justify-center my-6'>
        <Link to="/product" className='border border-green-500 text-green-500 px-6 py-2 rounded-md
        hover:bg-green-500 hover:text-white transition-all duration-300
        '>
          Load More
        </Link>
      </div>
    </div>
  );
};

export default SectionTwo;
