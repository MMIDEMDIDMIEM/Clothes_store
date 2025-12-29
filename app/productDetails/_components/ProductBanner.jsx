import React from 'react';
import Image from 'next/image';

function ProductBanner({ product }) {
  const imageUrl = product?.image?.formats?.medium?.url
    ? `http://localhost:1337${product.image.formats.medium.url}`
    : '/fallback.jpg';

  return (
    <div>
      <Image
        src={imageUrl}
        width={400}
        height={100}
        alt="product"

        className='rounded-2xl h-[350px] '
      />
    
    </div>
  );
}

export default ProductBanner;
