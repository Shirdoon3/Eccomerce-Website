import React, { useEffect, useState } from 'react';
import { fetchImages } from '../../api';
import Product from './Product';
import products from '../../assets/Data.json';
import SkeletonProduct from './SkeletonProduct';

const ProductList = () => {
  const [images, setImages] = useState({}); // key: product id, value: image URL
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getImages = async () => {
      const imgObj = {};
      for (let product of products) {
        try {
          const imgs = await fetchImages(product.name);
          imgObj[product.id] = imgs[0] || product.image;
        } catch (err) {
          imgObj[product.id] = product.image;
        }
      }
      setImages(imgObj);
      setIsLoading(false); // ✅ Mark loading as complete
    };

    getImages();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {isLoading
          ? products.map((_, index) => <SkeletonProduct key={index} />)
          : products.map((product) => (
              <Product key={product.id} products={{ ...product, image: images[product.id] }} />
            ))}
      </div>
    </div>
  );
};

export default ProductList;